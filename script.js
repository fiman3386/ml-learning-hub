
// =====================================
// AMBREEN'S MACHINE LEARNING LAB
// MATH 461 - Interactive JavaScript
// =====================================

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();


// =====================================
// 1. LINEAR REGRESSION SIMULATOR
// =====================================

const slope = document.getElementById("slope");
const intercept = document.getElementById("intercept");
const slopeValue = document.getElementById("slopeValue");
const interceptValue = document.getElementById("interceptValue");
const equation = document.getElementById("equation");
const prediction = document.getElementById("prediction");
const canvas = document.getElementById("regressionChart");
const ctx = canvas.getContext("2d");

function drawRegression() {
  const m = Number(slope.value);
  const c = Number(intercept.value);

  slopeValue.textContent = m;
  interceptValue.textContent = c;

  equation.textContent =
    `y = ${m}x ${c < 0 ? "- " + Math.abs(c) : "+ " + c}`;

  prediction.textContent =
    `Prediction for x = 5: ${(m * 5 + c).toFixed(2)}`;

  const width = canvas.width;
  const height = canvas.height;
  const padding = 45;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#080d1c";
  ctx.fillRect(0, 0, width, height);

  const xMin = -6;
  const xMax = 6;
  const yMin = -35;
  const yMax = 35;

  const toX = x => padding +
    (x - xMin) / (xMax - xMin) * (width - 2 * padding);

  const toY = y => height - padding -
    (y - yMin) / (yMax - yMin) * (height - 2 * padding);

  // Grid lines
  ctx.strokeStyle = "#253047";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 10; i++) {
    const x = padding + i * (width - 2 * padding) / 10;
    const y = padding + i * (height - 2 * padding) / 10;

    ctx.beginPath();
    ctx.moveTo(x, padding);
    ctx.lineTo(x, height - padding);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = "#8590aa";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(padding, toY(0));
  ctx.lineTo(width - padding, toY(0));
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(toX(0), padding);
  ctx.lineTo(toX(0), height - padding);
  ctx.stroke();

  // Axis labels
  ctx.fillStyle = "#a1a9bd";
  ctx.font = "12px Arial";
  ctx.fillText("X", width - 22, toY(0) - 8);
  ctx.fillText("Y", toX(0) + 8, 18);

  // Illustrative observed points
  const points = [
    [-5,-9], [-4,-7], [-3,-3], [-2,-1],
    [-1,2], [0,0], [1,4], [2,5], [3,7], [4,9], [5,12]
  ];

  points.forEach(([x,y]) => {
    ctx.beginPath();
    ctx.arc(toX(x), toY(y), 5, 0, Math.PI * 2);
    ctx.fillStyle = "#58b9ff";
    ctx.fill();
  });

  // Regression prediction line
  ctx.beginPath();
  ctx.strokeStyle = "#a78bfa";
  ctx.lineWidth = 3;
  ctx.moveTo(toX(xMin), toY(m * xMin + c));
  ctx.lineTo(toX(xMax), toY(m * xMax + c));
  ctx.stroke();

  // Legend
  ctx.fillStyle = "#58b9ff";
  ctx.fillRect(15, 12, 9, 9);
  ctx.fillStyle = "#a1a9bd";
  ctx.fillText("Observed data", 29, 21);

  ctx.strokeStyle = "#a78bfa";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(150, 17);
  ctx.lineTo(170, 17);
  ctx.stroke();
  ctx.fillStyle = "#a1a9bd";
  ctx.fillText("Prediction line", 176, 21);
}

slope.addEventListener("input", drawRegression);
intercept.addEventListener("input", drawRegression);
drawRegression();


// =====================================
// 2. K-NEAREST NEIGHBORS DEMONSTRATION
// =====================================

// Illustrative labeled study dataset
const studentData = [
  { hours: 1, result: "Needs Improvement" },
  { hours: 2, result: "Needs Improvement" },
  { hours: 3, result: "Needs Improvement" },
  { hours: 4, result: "Average" },
  { hours: 5, result: "Average" },
  { hours: 6, result: "Average" },
  { hours: 7, result: "High Performance" },
  { hours: 8, result: "High Performance" },
  { hours: 9, result: "High Performance" },
  { hours: 10, result: "High Performance" }
];

document.getElementById("classifyBtn").addEventListener("click", () => {
  const input = document.getElementById("studyHours");
  const result = document.getElementById("classificationResult");
  const hours = Number(input.value);

  if (input.value === "" || !Number.isFinite(hours) || hours < 0 || hours > 12) {
    result.textContent = "Please enter a value between 0 and 12.";
    return;
  }

  // Calculate distances
  const nearest = studentData
    .map(student => ({
      ...student,
      distance: Math.abs(student.hours - hours)
    }))
    .sort((a,b) => a.distance - b.distance)
    .slice(0,3);

  // Majority voting
  const votes = {};

  nearest.forEach(student => {
    votes[student.result] = (votes[student.result] || 0) + 1;
  });

  const prediction = Object.entries(votes)
    .sort((a,b) => b[1] - a[1])[0][0];

  result.innerHTML = `
    <div>
      <div style="font-size:12px;color:#a1a9bd">
        K = 3 · NEAREST NEIGHBORS
      </div>
      <div style="font-size:21px;margin:10px 0">
        ${prediction}
      </div>
      <div style="font-size:11px;color:#a1a9bd">
        Nearest observations: ${nearest.map(s => s.hours).join(", ")}
      </div>
    </div>
  `;
});


// =====================================
// 3. MACHINE LEARNING KNOWLEDGE QUIZ
// =====================================

const questions = [
  {
    question: "Which type of learning uses labeled data?",
    options: [
      "Unsupervised Learning",
      "Supervised Learning",
      "Reinforcement Learning",
      "Deep Learning"
    ],
    answer: 1,
    explanation: "Supervised learning uses input-output pairs with known labels."
  },
  {
    question: "Which algorithm is commonly used for predicting continuous values?",
    options: [
      "K-Means",
      "Linear Regression",
      "KNN Classification",
      "Decision Tree Classification"
    ],
    answer: 1,
    explanation: "Linear Regression predicts numerical continuous outcomes."
  },
  {
    question: "What does K represent in K-Means?",
    options: [
      "Number of features",
      "Number of observations",
      "Number of clusters",
      "Number of equations"
    ],
    answer: 2,
    explanation: "K represents the number of clusters to create."
  },
  {
    question: "Which mathematical concept is used in gradient descent?",
    options: [
      "Differentiation",
      "Integration only",
      "Set Theory",
      "Geometry only"
    ],
    answer: 0,
    explanation: "Gradient descent uses derivatives to update model parameters."
  },
  {
    question: "What is the main goal of unsupervised learning?",
    options: [
      "Use labeled data",
      "Discover hidden patterns",
      "Maximize rewards only",
      "Predict only continuous values"
    ],
    answer: 1,
    explanation: "Unsupervised learning discovers structures in unlabeled data."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("quizOptions");
const feedbackElement = document.getElementById("quizFeedback");
const nextButton = document.getElementById("nextQuestion");
const progressElement = document.getElementById("quizProgress");
const progressFill = document.getElementById("progressFill");
const scoreElement = document.getElementById("quizScore");
const restartButton = document.getElementById("restartQuiz");

function loadQuestion() {
  answered = false;

  const current = questions[currentQuestion];

  questionElement.textContent = current.question;
  progressElement.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  progressFill.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  feedbackElement.textContent = "";
  optionsElement.innerHTML = "";
  nextButton.disabled = true;

  current.options.forEach((option,index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    optionsElement.appendChild(button);
  });
}

function checkAnswer(selected, selectedButton) {
  if (answered) return;

  answered = true;

  const current = questions[currentQuestion];
  const buttons = optionsElement.querySelectorAll("button");

  buttons.forEach(button => button.disabled = true);

  if (selected === current.answer) {
    score++;
    selectedButton.classList.add("correct");
    feedbackElement.textContent = "✓ Correct! " + current.explanation;
    feedbackElement.style.color = "#3ed5a0";
  } else {
    selectedButton.classList.add("wrong");
    buttons[current.answer].classList.add("correct");
    feedbackElement.textContent = "✗ Not quite. " + current.explanation;
    feedbackElement.style.color = "#ff8585";
  }

  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  questionElement.textContent = "Quiz Completed!";
  optionsElement.innerHTML = "";
  feedbackElement.textContent = "Thank you for participating in the ML Lab.";
  progressElement.textContent = "Completed";
  progressFill.style.width = "100%";

  scoreElement.hidden = false;
  scoreElement.textContent =
    `Your Score: ${score} / ${questions.length}`;

  nextButton.hidden = true;
  restartButton.hidden = false;
}

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  nextButton.hidden = false;
  restartButton.hidden = true;
  scoreElement.hidden = true;
  loadQuestion();
});

loadQuestion();


// =====================================
// END OF AMBREEN'S MACHINE LEARNING LAB
// =====================================
