// ─── Fixed 5 Questions ───
const QUESTIONS = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Make Link", "Home Tool Markup Language"],
    correct: 0,
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "foreground"],
    correct: 2,
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["//", "/*", "#", "--"],
    correct: 0,
  },
  {
  question: "Which HTML tag is used for a hyperlink?",
  options: ["&lt;link&gt;", "&lt;a&gt;", "&lt;href&gt;", "&lt;url&gt;"],
  correct: 1,
},
  {
    question: "Which JavaScript method displays a popup message?",
    options: ["console.log()", "prompt()", "alert()", "message()"],
    correct: 2,
  },
];

// ─── State ───
let answers = Array(QUESTIONS.length).fill(-1);
let current = 0;

// ─── Elements ───
const quizView = document.getElementById("quizView");
const resultView = document.getElementById("resultView");
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const optionsGrid = document.getElementById("optionsGrid");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const scoreNum = document.getElementById("scoreNum");
const scoreDen = document.getElementById("scoreDen");
const feedbackEl = document.getElementById("feedback");
const reviewList = document.getElementById("reviewList");
const tryAgainBtn = document.getElementById("tryAgainBtn");
const themeToggle = document.getElementById("themeToggle");

// ─── Feedback message based on score ───
function getFeedback(score) {
  const map = {
    5: "Excellent! You're a Web Development Star! 🌟",
    4: "Very Good! Great Job! 🎉",
    3: "Good Work! Keep Practicing 👍",
    2: "Nice Try! You Can Do Better 😊",
  };
  if (score <= 1) return "Better Luck Next Time! Keep Learning 🚀";
  return map[score] || "Keep Learning! 📚";
}

// ─── Confetti animation ───
function launchConfetti() {
  const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9"];
  const container = document.createElement("div");
  container.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;overflow:hidden;";
  document.body.appendChild(container);

  let count = 0;
  const max = 120;
  const interval = setInterval(() => {
    if (count >= max) {
      clearInterval(interval);
      setTimeout(() => container.remove(), 2500);
      return;
    }
    const el = document.createElement("div");
    const size = Math.random() * 10 + 6;
    const left = Math.random() * 100;
    const dur = Math.random() * 2 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = Math.random() > 0.5 ? "50%" : "0";
    el.style.cssText = `position:absolute;top:-20px;left:${left}vw;width:${size}px;height:${size}px;background:${color};border-radius:${shape};opacity:0.9;animation:confettiFall ${dur}s linear forwards;`;
    container.appendChild(el);
    count++;
  }, 25);
}

// ─── Render current question ───
function renderQuestion() {
  const q = QUESTIONS[current];
  const total = QUESTIONS.length;

  progressLabel.textContent = `Question ${current + 1} of ${total}`;
  progressFill.style.width = `${((current + 1) / total) * 100}%`;
  questionText.textContent = q.question;

  // Re-trigger fade animation
  quizView.classList.remove("anim-fade");
  void quizView.offsetWidth;
  quizView.classList.add("anim-fade");

  // Options
  optionsGrid.innerHTML = "";
  q.options.forEach((opt, oi) => {
    const btn = document.createElement("button");
    btn.className = "option-btn" + (answers[current] === oi ? " selected" : "");
    btn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + oi)}</span><span class="opt-text">${opt}</span>`;
    btn.addEventListener("click", () => {
      answers[current] = oi;
      renderQuestion();
    });
    optionsGrid.appendChild(btn);
  });

  // Nav buttons
  prevBtn.disabled = current === 0;
  const isLast = current === total - 1;
  nextBtn.textContent = isLast ? "Submit Quiz" : "Next →";
  nextBtn.disabled = answers[current] === -1;
}

// ─── Show results ───
function showResults() {
  const total = QUESTIONS.length;
  const score = answers.reduce((acc, a, i) => acc + (a === QUESTIONS[i].correct ? 1 : 0), 0);

  quizView.style.display = "none";
  resultView.style.display = "block";
  resultView.classList.add("anim-pop");

  scoreNum.textContent = score;
  scoreDen.textContent = `/${total}`;
  feedbackEl.textContent = getFeedback(score);

  // Review list
  reviewList.innerHTML = "";
  QUESTIONS.forEach((rq, qi) => {
    const userAns = answers[qi];
    const right = userAns === rq.correct;
    const item = document.createElement("div");
    item.className = "review-item";
    item.innerHTML = `
      <p class="review-q">${qi + 1}. ${rq.question}</p>
      <p class="review-ans ${right ? "ok" : "bad"}">Your answer: ${rq.options[userAns]} ${right ? "✓" : "✗"}</p>
      ${right ? "" : `<p class="review-correct">Correct: ${rq.options[rq.correct]}</p>`}
    `;
    reviewList.appendChild(item);
  });

  if (score >= 4) launchConfetti();
}

// ─── Navigation handlers ───
prevBtn.addEventListener("click", () => {
  current = Math.max(0, current - 1);
  renderQuestion();
});

nextBtn.addEventListener("click", () => {
  const isLast = current === QUESTIONS.length - 1;
  if (isLast) {
    if (answers.some((a) => a === -1)) {
      alert("Please answer all questions before submitting!");
      return;
    }
    showResults();
  } else {
    current = Math.min(QUESTIONS.length - 1, current + 1);
    renderQuestion();
  }
});

// ─── Try again ───
tryAgainBtn.addEventListener("click", () => {
  answers = Array(QUESTIONS.length).fill(-1);
  current = 0;
  resultView.style.display = "none";
  quizView.style.display = "block";
  renderQuestion();
});

// ─── Theme toggle ───
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☀️" : "🌙";
});

// ─── Init ───
renderQuestion();
