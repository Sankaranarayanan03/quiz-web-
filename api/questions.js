const QUESTIONS_PER_QUIZ = 5;
const OPTION_KEYS = ["A", "B", "C", "D"];
const GEMINI_MODEL = "gemini-3.5-flash-lite";

function normalizeQuestionText(text) {
  return text.trim().toLowerCase();
}

function validateQuestions(rawQuestions, previousQuestions) {
  if (!Array.isArray(rawQuestions) || rawQuestions.length < QUESTIONS_PER_QUIZ) {
    throw new Error("Gemini did not return five questions.");
  }

  const seen = new Set(previousQuestions.map(normalizeQuestionText));
  const questions = [];

  for (const raw of rawQuestions) {
    if (
      !raw ||
      typeof raw.question !== "string" ||
      !raw.question.trim() ||
      raw.question.length > 300 ||
      !Array.isArray(raw.options) ||
      raw.options.length !== OPTION_KEYS.length ||
      !OPTION_KEYS.includes(raw.correctAnswer)
    ) {
      continue;
    }

    const options = raw.options.map((option, index) => {
      if (
        !option ||
        option.key !== OPTION_KEYS[index] ||
        typeof option.text !== "string" ||
        !option.text.trim() ||
        option.text.length > 300
      ) {
        return null;
      }
      return { key: option.key, text: option.text.trim() };
    });

    const questionText = raw.question.trim();
    const normalizedText = normalizeQuestionText(questionText);
    if (
      options.some((option) => option === null) ||
      seen.has(normalizedText)
    ) {
      continue;
    }

    seen.add(normalizedText);
    questions.push({
      question: questionText,
      options,
      correctAnswer: raw.correctAnswer,
    });
    if (questions.length === QUESTIONS_PER_QUIZ) break;
  }

  if (questions.length !== QUESTIONS_PER_QUIZ) {
    throw new Error("Gemini returned too few unique, valid questions.");
  }

  return questions;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST to request questions." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini is not configured. Add GEMINI_API_KEY to the Vercel project environment.",
    });
  }

  const previousQuestions = Array.isArray(req.body?.previousQuestions)
    ? req.body.previousQuestions
        .filter((question) => typeof question === "string")
        .map((question) => question.trim().slice(0, 300))
        .filter(Boolean)
        .slice(-40)
    : [];
  const avoidList = previousQuestions.length
    ? `Do not repeat or rephrase these previous questions:\n${previousQuestions
        .map((question) => `- ${question}`)
        .join("\n")}`
    : "";
  const prompt = [
    "Generate exactly five unique, beginner-friendly multiple-choice questions about web development fundamentals (HTML, CSS, JavaScript, and the web).",
    "Each question must have exactly four options labeled A, B, C, and D, and exactly one correctAnswer.",
    "Keep questions and options concise and factually correct.",
    avoidList,
  ]
    .filter(Boolean)
    .join("\n\n");

  let upstream;
  try {
    upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 1,
            maxOutputTokens: 2048,
            responseMimeType: "application/json",
            responseSchema: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  question: { type: "STRING" },
                  options: {
                    type: "ARRAY",
                    items: {
                      type: "OBJECT",
                      properties: {
                        key: { type: "STRING" },
                        text: { type: "STRING" },
                      },
                      required: ["key", "text"],
                    },
                  },
                  correctAnswer: { type: "STRING" },
                },
                required: ["question", "options", "correctAnswer"],
              },
            },
          },
        }),
      }
    );
  } catch (error) {
    console.error("Gemini API request failed:", error.message);
    return res.status(502).json({ error: "Could not connect to Gemini." });
  }

  if (!upstream.ok) {
    console.error(`Gemini API returned status ${upstream.status}.`);
    return res.status(502).json({
      error: `Gemini request failed (status ${upstream.status}). Check the API key and quota.`,
    });
  }

  let data;
  try {
    data = await upstream.json();
  } catch {
    return res.status(502).json({ error: "Gemini returned an unreadable response." });
  }

  const responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof responseText !== "string") {
    return res.status(502).json({ error: "Gemini returned no question data." });
  }

  let rawQuestions;
  try {
    rawQuestions = JSON.parse(responseText);
  } catch {
    return res.status(502).json({ error: "Gemini returned invalid question data." });
  }

  try {
    const questions = validateQuestions(rawQuestions, previousQuestions);
    return res.status(200).json({ questions });
  } catch (error) {
    return res.status(502).json({ error: error.message });
  }
};
