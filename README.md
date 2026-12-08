# Five-Question Quiz Web Application

**EdBytes Full Stack Development Internship – Milestone 4**

## Description

A clean, responsive, and interactive Five-Question Quiz Web Application built with pure HTML5, CSS3, and Vanilla JavaScript. It presents five beginner-friendly web development multiple-choice questions, tracks user progress in real time, validates that all questions are answered before submission, calculates the final score, and displays detailed results with a one-click restart option.

## Technologies Used

- **HTML5** – Semantic structure and accessible form controls
- **CSS3** – Responsive layout, CSS variables, Flexbox/Grid, and dark-theme styling
- **Vanilla JavaScript (ES6)** – Dynamic DOM rendering, event handling, validation, and score calculation

> No external frameworks, libraries, or backend services are used.

## Features

- **Five Multiple-Choice Questions**: Each question includes a question number and four options (`A`, `B`, `C`, `D`) with single-answer selection.
- **Selected Option Highlighting**: Clearly highlights the currently selected option for each question.
- **Live Progress Indicator**: Displays answered count (`0 of 5 answered`) and an animated progress bar.
- **Submission Validation**: Prevents submission if any question is unanswered, displays a clear warning banner, and highlights unanswered question cards.
- **Detailed Results Summary**: Shows Final Score (e.g., `4/5`), Correct Answers, Incorrect Answers, Percentage, and a score-based performance message:
  - `5/5` – *Excellent! Perfect Score!*
  - `4/5` – *Great Job!*
  - `3/5` – *Good Try! Keep Practicing.*
  - `0/5`–`2/5` – *Don't Give Up! Try Again.*
- **Post-Submission Feedback**: Reveals correct and incorrect answers only after the quiz is submitted.
- **Restart Quiz**: Resets all selections, progress, and results so the user can retake the quiz.
- **Responsive Design**: Adapts cleanly to mobile, tablet, and desktop screens.

## Folder Structure

```text
quiz-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Instructions to Run the Application

1. Download or clone the `quiz-app` folder to your computer.
2. Open `quiz-app/index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari).
3. Select one answer for each of the five questions and click **Submit Quiz**.
4. View your results and click **Restart Quiz** to try again.

## Testing Results

Automated verification of `script.js` logic and DOM interactions was executed using Node.js (`v22.23.1`) with a DOM mock covering all required scenarios:

| Test Scenario | Expected Result | Observed Result | Status |
| --- | --- | --- | --- |
| Missing Answer Validation | Warning shown, submission blocked | Warning displayed, results hidden | Passed |
| Test Run 1 – All Correct | `5/5` (`100%`), *Excellent! Perfect Score!* | `5/5`, `100%`, `5` correct, `0` incorrect | Passed |
| Test Run 2 – Mixed Answers | `4/5` (`80%`), *Great Job!* | `4/5`, `80%`, `4` correct, `1` incorrect | Passed |
| Score `3/5`, `1/5` & `0/5` Edge Cases | Matching percentages and performance messages | Percentage and message logic verified | Passed |
| Restart Quiz | Selections, progress, and results reset | Reset to `0 of 5 answered`, results hidden | Passed |
