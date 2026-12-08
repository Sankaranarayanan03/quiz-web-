# Five-Question Quiz Web Application

**EdBytes Full Stack Development Internship – Milestone 4**

## Description

A clean, responsive, and interactive Five-Question Quiz Web Application built with HTML5, CSS3, and Vanilla JavaScript. It generates fresh beginner-friendly web development questions with the Gemini API through a Vercel serverless function, tracks user progress in real time, validates answers before submission, calculates the final score, and displays detailed results with a one-click restart option.

## Technologies Used

- **HTML5** – Semantic structure and accessible form controls
- **CSS3** – Responsive layout, CSS variables, Flexbox/Grid, and dark-theme styling
- **Vanilla JavaScript (ES6)** – Dynamic DOM rendering, event handling, validation, and score calculation
- **Gemini API** – Generates a new set of five questions for each quiz
- **Vercel Functions** – Keeps the Gemini API key on the server, out of browser code

> No client-side frameworks or libraries are used.

## Features

- **Five Fresh Multiple-Choice Questions**: Gemini generates five web-development questions with four options (`A`, `B`, `C`, `D`) each.
- **Selected Option Highlighting**: Clearly highlights the currently selected option for each question.
- **Live Progress Indicator**: Displays answered count (`0 of 5 answered`) and an animated progress bar.
- **Submission Validation**: Prevents submission if any question is unanswered, displays a clear warning banner, and highlights unanswered question cards.
- **Detailed Results Summary**: Shows Final Score (e.g., `4/5`), Correct Answers, Incorrect Answers, Percentage, and a score-based performance message:
  - `5/5` – *Excellent! Perfect Score!*
  - `4/5` – *Great Job!*
  - `3/5` – *Good Try! Keep Practicing.*
  - `0/5`–`2/5` – *Don't Give Up! Try Again.*
- **Post-Submission Feedback**: Reveals correct and incorrect answers only after the quiz is submitted.
- **Restart Quiz**: Resets selections and results, then requests a different question set.
- **Visible Offline Fallback**: If Gemini is unavailable, the quiz uses local sample questions and reports the generation issue.
- **Responsive Design**: Adapts cleanly to mobile, tablet, and desktop screens.

## Folder Structure

```text
quiz-app/
│
├── index.html
├── style.css
├── script.js
├── api/
│   └── questions.js
└── README.md
```

## Instructions to Run the Application

1. Install the Vercel CLI and link the project with `vercel link`.
2. Add a `GEMINI_API_KEY` environment variable in the Vercel project settings. For local development, create `.env.local` with that variable; this file is ignored by Git.
3. Run `vercel dev` and open the local URL it prints. The `/api/questions` function is required for Gemini generation.
4. Select one answer for each question and click **Submit Quiz**. Use **Restart Quiz** to request a new set.

Never put the Gemini key in `script.js`, HTML, or any file committed to Git. After adding or changing the environment variable in Vercel, redeploy the project.

## Verification

- JavaScript syntax checked for the browser script and Vercel function.
- API handler checked with a mocked Gemini response, missing-key response, and unsupported-method response.
- Browser smoke test confirmed five questions render and sample questions remain available when the API is unavailable.
