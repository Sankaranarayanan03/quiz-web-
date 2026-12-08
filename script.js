/**
 * Five-Question Quiz Application
 * EdBytes Full Stack Development Internship - Milestone 4
 *
 * Generates five new multiple-choice questions through the server-side API.
 */

const QUESTIONS_PER_QUIZ = 5;
const MAX_QUESTION_HISTORY = 40;

const questionBank = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      { key: "A", text: "Hyper Text Markup Language" },
      { key: "B", text: "High Tech Modern Language" },
      { key: "C", text: "Hyperlink and Text Management Language" },
      { key: "D", text: "Home Tool Markup Language" },
    ],
    correctAnswer: "A",
  },
  {
    id: 2,
    question: "Which CSS property is used to change the text color of an element?",
    options: [
      { key: "A", text: "font-style" },
      { key: "B", text: "text-color" },
      { key: "C", text: "color" },
      { key: "D", text: "background-color" },
    ],
    correctAnswer: "C",
  },
  {
    id: 3,
    question: "Which keyword is used in JavaScript to declare a variable whose value cannot be reassigned?",
    options: [
      { key: "A", text: "var" },
      { key: "B", text: "let" },
      { key: "C", text: "const" },
      { key: "D", text: "static" },
    ],
    correctAnswer: "C",
  },
  {
    id: 4,
    question: "Which HTML tag is used to create a hyperlink?",
    options: [
      { key: "A", text: "<link>" },
      { key: "B", text: "<a>" },
      { key: "C", text: "<href>" },
      { key: "D", text: "<url>" },
    ],
    correctAnswer: "B",
  },
  {
    id: 5,
    question: "What does CSS stand for?",
    options: [
      { key: "A", text: "Computer Style Sheets" },
      { key: "B", text: "Creative Style System" },
      { key: "C", text: "Cascading Style Sheets" },
      { key: "D", text: "Colorful Styling Syntax" },
    ],
    correctAnswer: "C",
  },
  {
    id: 6,
    question: "Which HTML element is used to insert the largest heading?",
    options: [
      { key: "A", text: "<heading>" },
      { key: "B", text: "<h6>" },
      { key: "C", text: "<head>" },
      { key: "D", text: "<h1>" },
    ],
    correctAnswer: "D",
  },
  {
    id: 7,
    question: "In JavaScript, which method is used to print a message to the browser console?",
    options: [
      { key: "A", text: "console.log()" },
      { key: "B", text: "print.console()" },
      { key: "C", text: "document.writeLog()" },
      { key: "D", text: "window.log()" },
    ],
    correctAnswer: "A",
  },
  {
    id: 8,
    question: "Which CSS property controls the space inside an element's border?",
    options: [
      { key: "A", text: "margin" },
      { key: "B", text: "padding" },
      { key: "C", text: "spacing" },
      { key: "D", text: "gap" },
    ],
    correctAnswer: "B",
  },
  {
    id: 9,
    question: "Which data type in JavaScript represents a true or false value?",
    options: [
      { key: "A", text: "String" },
      { key: "B", text: "Number" },
      { key: "C", text: "Boolean" },
      { key: "D", text: "Undefined" },
    ],
    correctAnswer: "C",
  },
  {
    id: 10,
    question: "What does DOM stand for in web development?",
    options: [
      { key: "A", text: "Document Object Model" },
      { key: "B", text: "Data Object Management" },
      { key: "C", text: "Digital Ordinance Model" },
      { key: "D", text: "Display Output Module" },
    ],
    correctAnswer: "A",
  },
  {
    id: 11,
    question: "Which HTML attribute provides alternative text for an image if it fails to load?",
    options: [
      { key: "A", text: "title" },
      { key: "B", text: "src" },
      { key: "C", text: "alt" },
      { key: "D", text: "caption" },
    ],
    correctAnswer: "C",
  },
  {
    id: 12,
    question: "Which CSS layout mode is designed for one-dimensional row or column alignment?",
    options: [
      { key: "A", text: "Float" },
      { key: "B", text: "Flexbox" },
      { key: "C", text: "Positioning" },
      { key: "D", text: "Inline-table" },
    ],
    correctAnswer: "B",
  },
  {
    id: 13,
    question: "Which JavaScript operator checks both value and data type for equality?",
    options: [
      { key: "A", text: "==" },
      { key: "B", text: "=" },
      { key: "C", text: "!=" },
      { key: "D", text: "===" },
    ],
    correctAnswer: "D",
  },
  {
    id: 14,
    question: "What does HTTP stand for?",
    options: [
      { key: "A", text: "HyperText Transfer Protocol" },
      { key: "B", text: "High Transmission Text Process" },
      { key: "C", text: "Hyperlink Tracking Transport Protocol" },
      { key: "D", text: "Host Terminal Transfer Program" },
    ],
    correctAnswer: "A",
  },
  {
    id: 15,
    question: "Which array method in JavaScript adds a new element to the end of an array?",
    options: [
      { key: "A", text: "pop()" },
      { key: "B", text: "shift()" },
      { key: "C", text: "push()" },
      { key: "D", text: "unshift()" },
    ],
    correctAnswer: "C",
  },
];

// State
let quizQuestions = [];
let userAnswers = {};
let isSubmitted = false;
let askedQuestionTexts = [];

// DOM Elements
const quizForm = document.getElementById("quiz-form");
const questionsContainer = document.getElementById("questions-container");
const warningMessage = document.getElementById("warning-message");
const warningText = document.getElementById("warning-text");
const submitBtn = document.getElementById("submit-btn");

const progressCount = document.getElementById("progress-count");
const progressFill = document.getElementById("progress-fill");
const progressBarTrack = document.getElementById("progress-bar-track");

const resultsSection = document.getElementById("results-section");
const performanceMessage = document.getElementById("performance-message");
const finalScoreEl = document.getElementById("final-score");
const scorePercentageEl = document.getElementById("score-percentage");
const correctCountEl = document.getElementById("correct-count");
const incorrectCountEl = document.getElementById("incorrect-count");
const percentageStatEl = document.getElementById("percentage-stat");
const restartBtn = document.getElementById("restart-btn");

/**
 * Normalize question text for duplicate checking.
 * @param {string} text
 * @returns {string}
 */
function normalizeQuestionText(text) {
  return text.trim().toLowerCase();
}

/**
 * Validate questions returned by the same-origin API.
 * @param {unknown} questions
 * @returns {Array}
 */
function validateGeneratedQuestions(questions) {
  if (!Array.isArray(questions) || questions.length !== QUESTIONS_PER_QUIZ) {
    throw new Error("Gemini did not return exactly five questions.");
  }

  const keys = ["A", "B", "C", "D"];
  const seen = new Set(askedQuestionTexts.map(normalizeQuestionText));
  const normalized = questions.map((item, index) => {
    if (
      !item ||
      typeof item.question !== "string" ||
      !item.question.trim() ||
      !Array.isArray(item.options) ||
      item.options.length !== keys.length ||
      !keys.includes(item.correctAnswer)
    ) {
      throw new Error(`Gemini returned an invalid question (${index + 1}).`);
    }

    const options = item.options.map((option, optionIndex) => {
      if (
        !option ||
        option.key !== keys[optionIndex] ||
        typeof option.text !== "string" ||
        !option.text.trim()
      ) {
        throw new Error(`Gemini returned invalid options for question ${index + 1}.`);
      }
      return { key: option.key, text: option.text.trim() };
    });

    const normalizedText = normalizeQuestionText(item.question);
    if (seen.has(normalizedText)) {
      throw new Error("Gemini repeated a question from this quiz session.");
    }
    seen.add(normalizedText);

    return {
      id: Date.now() + index,
      question: item.question.trim(),
      options,
      correctAnswer: item.correctAnswer,
    };
  });

  return normalized;
}

/**
 * Request a new question set without exposing the Gemini key to the browser.
 * @returns {Promise<Array>}
 */
async function requestGeneratedQuestions() {
  let response;
  try {
    response = await fetch("/api/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        previousQuestions: askedQuestionTexts.slice(-MAX_QUESTION_HISTORY),
      }),
    });
  } catch {
    throw new Error("Could not connect to the quiz API.");
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("The quiz API returned an unreadable response.");
  }

  if (!response.ok) {
    const message =
      result && typeof result.error === "string"
        ? result.error
        : `Question generation failed with status ${response.status}.`;
    throw new Error(message);
  }

  return validateGeneratedQuestions(result && result.questions);
}

/**
 * Shuffle an array using Fisher-Yates algorithm.
 * @param {Array} items
 * @returns {Array}
 */
function shuffleArray(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

/**
 * Pick a visibly announced local fallback if Gemini is unavailable.
 * @returns {Array}
 */
function pickFallbackQuestions() {
  const asked = new Set(askedQuestionTexts.map(normalizeQuestionText));
  let available = questionBank.filter(
    (item) => !asked.has(normalizeQuestionText(item.question))
  );
  if (available.length < QUESTIONS_PER_QUIZ) {
    available = questionBank;
  }

  return shuffleArray(available)
    .slice(0, QUESTIONS_PER_QUIZ)
    .map((item, index) => ({ ...item, id: Date.now() + index }));
}

/**
 * Load five new questions and report API failures while keeping the quiz usable.
 */
async function loadNewQuiz() {
  quizQuestions = [];
  userAnswers = {};
  submitBtn.disabled = true;
  questionsContainer.innerHTML = `
    <div class="loading-card" aria-live="polite">
      <div class="spinner" aria-hidden="true"></div>
      <p>Generating 5 fresh questions for you...</p>
    </div>
  `;
  hideWarning();

  try {
    quizQuestions = await requestGeneratedQuestions();
    askedQuestionTexts = [
      ...askedQuestionTexts,
      ...quizQuestions.map((item) => item.question),
    ].slice(-MAX_QUESTION_HISTORY);
  } catch (error) {
    console.error("Gemini question generation failed:", error.message);
    quizQuestions = pickFallbackQuestions();
    askedQuestionTexts = [
      ...askedQuestionTexts,
      ...quizQuestions.map((item) => item.question),
    ].slice(-MAX_QUESTION_HISTORY);
    warningText.textContent = `${error.message} Showing sample questions instead. Gemini questions require the Vercel API endpoint and a GEMINI_API_KEY environment variable.`;
    warningMessage.hidden = false;
  }

  renderQuestions();
  updateProgress();
  submitBtn.disabled = false;
}

/**
 * Render the 5 selected quiz questions into the DOM.
 */
function renderQuestions() {
  questionsContainer.innerHTML = "";

  quizQuestions.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "question-card";
    card.id = `question-card-${item.id}`;

    const header = document.createElement("div");
    header.className = "question-header";

    const numberSpan = document.createElement("span");
    numberSpan.className = "question-number";
    numberSpan.textContent = `Question ${index + 1} of ${quizQuestions.length}`;

    const statusSpan = document.createElement("span");
    statusSpan.className = "question-status";
    statusSpan.id = `status-${item.id}`;

    header.appendChild(numberSpan);
    header.appendChild(statusSpan);

    const questionText = document.createElement("h2");
    questionText.className = "question-text";
    questionText.textContent = item.question;

    const optionsList = document.createElement("div");
    optionsList.className = "options-list";
    optionsList.setAttribute("role", "radiogroup");
    optionsList.setAttribute("aria-label", `Question ${index + 1}`);

    item.options.forEach((option) => {
      const label = document.createElement("label");
      label.className = "option-label";
      label.dataset.questionId = String(item.id);
      label.dataset.optionKey = option.key;

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question-${item.id}`;
      radio.value = option.key;
      radio.className = "option-input";

      radio.addEventListener("change", () => {
        handleOptionSelect(item.id, option.key);
      });

      const letterBadge = document.createElement("span");
      letterBadge.className = "option-letter";
      letterBadge.textContent = option.key;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = option.text;

      label.appendChild(radio);
      label.appendChild(letterBadge);
      label.appendChild(textSpan);
      optionsList.appendChild(label);
    });

    card.appendChild(header);
    card.appendChild(questionText);
    card.appendChild(optionsList);
    questionsContainer.appendChild(card);
  });
}

/**
 * Handle selecting an answer option for a specific question.
 * @param {number} questionId
 * @param {string} selectedKey
 */
function handleOptionSelect(questionId, selectedKey) {
  if (isSubmitted) return;

  userAnswers[questionId] = selectedKey;

  const card = document.getElementById(`question-card-${questionId}`);
  const labels = card.querySelectorAll(".option-label");

  labels.forEach((label) => {
    if (label.dataset.optionKey === selectedKey) {
      label.classList.add("selected");
    } else {
      label.classList.remove("selected");
    }
  });

  card.classList.remove("unanswered-highlight");
  if (Object.keys(userAnswers).length === quizQuestions.length) {
    hideWarning();
  }

  updateProgress();
}

/**
 * Update the progress bar and answered count text.
 */
function updateProgress() {
  const answeredCount = Object.keys(userAnswers).length;
  const totalCount = quizQuestions.length || QUESTIONS_PER_QUIZ;
  const percent = (answeredCount / totalCount) * 100;

  progressCount.textContent = `${answeredCount} of ${totalCount} answered`;
  progressFill.style.width = `${percent}%`;
  progressBarTrack.setAttribute("aria-valuenow", String(answeredCount));
}

/**
 * Show a validation warning when one or more questions are unanswered.
 * @param {Array<{id: number, number: number}>} missingItems
 */
function showWarning(missingItems) {
  const missingNumbers = missingItems
    .map((item) => `Question ${item.number}`)
    .join(", ");
  warningText.textContent = `Please answer all questions before submitting. Missing: ${missingNumbers}.`;
  warningMessage.hidden = false;

  missingItems.forEach((item) => {
    const card = document.getElementById(`question-card-${item.id}`);
    if (card) {
      card.classList.add("unanswered-highlight");
    }
  });
}

/**
 * Hide the validation warning banner.
 */
function hideWarning() {
  warningMessage.hidden = true;
}

/**
 * Return the performance message corresponding to the user's score.
 * @param {number} score
 * @returns {string}
 */
function getPerformanceMessage(score) {
  if (score === 5) {
    return "Excellent! Perfect Score!";
  } else if (score === 4) {
    return "Great Job!";
  } else if (score === 3) {
    return "Good Try! Keep Practicing.";
  } else if (score === 2) {
    return "Keep Practicing.";
  } else if (score === 1) {
    return "Good Try! Keep Practicing.";
  } else {
    return "Don't Give Up! Try Again.";
  }
}

/**
 * Calculate the quiz score, reveal feedback on each card, and display results.
 */
function calculateAndDisplayResults() {
  let correctCount = 0;
  const totalQuestions = quizQuestions.length;

  quizQuestions.forEach((item) => {
    const selectedKey = userAnswers[item.id];
    const isCorrect = selectedKey === item.correctAnswer;

    if (isCorrect) {
      correctCount += 1;
    }

    const card = document.getElementById(`question-card-${item.id}`);
    const statusBadge = document.getElementById(`status-${item.id}`);
    const labels = card.querySelectorAll(".option-label");

    if (isCorrect) {
      statusBadge.textContent = "Correct";
      statusBadge.classList.add("status-correct");
    } else {
      statusBadge.textContent = "Incorrect";
      statusBadge.classList.add("status-incorrect");
    }

    labels.forEach((label) => {
      const optionKey = label.dataset.optionKey;
      const input = label.querySelector(".option-input");
      input.disabled = true;

      if (optionKey === item.correctAnswer) {
        label.classList.add("correct-answer");
      } else if (optionKey === selectedKey && !isCorrect) {
        label.classList.add("wrong-answer");
      }
    });
  });

  const incorrectCount = totalQuestions - correctCount;
  const rawPercentage = (correctCount / totalQuestions) * 100;
  const formattedPercentage = Number.isInteger(rawPercentage)
    ? `${rawPercentage}%`
    : `${rawPercentage.toFixed(2)}%`;

  performanceMessage.textContent = getPerformanceMessage(correctCount);
  finalScoreEl.textContent = `${correctCount}/${totalQuestions}`;
  scorePercentageEl.textContent = formattedPercentage;
  correctCountEl.textContent = String(correctCount);
  incorrectCountEl.textContent = String(incorrectCount);
  percentageStatEl.textContent = formattedPercentage;

  isSubmitted = true;
  quizForm.classList.add("quiz-submitted");
  submitBtn.hidden = true;
  resultsSection.hidden = false;

  resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/**
 * Handle quiz submission with validation.
 * @param {Event} event
 */
function handleFormSubmit(event) {
  event.preventDefault();

  if (isSubmitted || quizQuestions.length === 0) return;

  const missingItems = quizQuestions
    .map((item, index) => ({ id: item.id, number: index + 1 }))
    .filter((item) => !userAnswers[item.id]);

  if (missingItems.length > 0) {
    showWarning(missingItems);
    const firstMissingCard = document.getElementById(
      `question-card-${missingItems[0].id}`
    );
    if (firstMissingCard) {
      firstMissingCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  hideWarning();
  calculateAndDisplayResults();
}

/**
 * Reset the quiz state and show the five questions again.
 */
async function restartQuiz() {
  userAnswers = {};
  isSubmitted = false;

  quizForm.classList.remove("quiz-submitted");
  submitBtn.hidden = false;
  resultsSection.hidden = true;
  hideWarning();

  window.scrollTo({ top: 0, behavior: "smooth" });
  await loadNewQuiz();
}

// Event Listeners
quizForm.addEventListener("submit", handleFormSubmit);
restartBtn.addEventListener("click", restartQuiz);

// Initialize the quiz on page load
loadNewQuiz();
