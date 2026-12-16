/* QUIZ QUESTIONS */
const quizzes = {
  html: {
    title: "HTML & CSS",
    questions: [
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Management Language", "Home Tool Markup Language"], answer: 0 },
      { question: "Which tag creates the largest heading?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: 2 },
      { question: "Which language styles a webpage?", options: ["HTML", "CSS", "Java", "Python"], answer: 1 },
      { question: "Which CSS property changes text color?", options: ["font-size", "background", "color", "style"], answer: 2 },
      { question: "Which HTML tag creates a hyperlink?", options: ["<link>", "<a>", "<p>", "<img>"], answer: 1 }
    ]
  },
  javascript: {
    title: "JavaScript",
    questions: [
      { question: "What is JavaScript mainly used for?", options: ["Adding interactivity", "Creating images only", "Storing files only", "Designing hardware"], answer: 0 },
      { question: "Which keyword declares a variable?", options: ["style", "let", "html", "design"], answer: 1 },
      { question: "Which symbol starts a JavaScript comment?", options: ["<!-- -->", "**", "//", "##"], answer: 2 },
      { question: "Which method displays a message?", options: ["alert()", "printPage()", "showHTML()", "displayCSS()"], answer: 0 },
      { question: "Which event happens when a button is clicked?", options: ["onchange", "onclick", "onload", "onclose"], answer: 1 }
    ]
  },
  general: {
    title: "General Knowledge",
    questions: [
      { question: "What is the capital of the Philippines?", options: ["Cebu", "Davao", "Manila", "Baguio"], answer: 2 },
      { question: "How many days are in a week?", options: ["5", "6", "7", "8"], answer: 2 },
      { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: 1 },
      { question: "What is the largest ocean?", options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], answer: 3 },
      { question: "How many colors are in a rainbow?", options: ["5", "6", "7", "8"], answer: 2 }
    ]
  }
};

/* VARIABLES */
let playerName = "";
let currentQuiz = "";
let currentQuestion = 0;
let score = 0;
let answered = false;
let spinning = false;
let wheelRotation = 0;

const wheelLabels = ["HTML & CSS", "JavaScript", "General Knowledge"];
const wheelTopics = ["html", "javascript", "general"];
const wheelColors = ["#38bdf8", "#6366f1", "#f97316"];

/* ELEMENTS */
const playerInput = document.getElementById("playerName");
const topicsContainer = document.getElementById("topics");
const quizSection = document.getElementById("quiz");
const resultsSection = document.getElementById("results");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const canvas = document.getElementById("wheelCanvas");
const ctx = canvas.getContext("2d");

/* DISPLAY TOPICS */
function showTopics() {
  topicsContainer.innerHTML = "";

  const topicInfo = [
    { id: "html", icon: "🌐", title: "HTML & CSS", description: "Test your website design knowledge." },
    { id: "javascript", icon: "💻", title: "JavaScript", description: "Challenge your programming skills." },
    { id: "general", icon: "🧠", title: "General Knowledge", description: "Test what you already know." }
  ];

  topicInfo.forEach(topic => {
    const card = document.createElement("div");
    card.className = "topic-card";

    const icon = document.createElement("div");
    icon.className = "topic-icon";
    icon.textContent = topic.icon;

    const title = document.createElement("h3");
    title.textContent = topic.title;

    const description = document.createElement("p");
    description.textContent = topic.description;

    const button = document.createElement("button");
    button.className = "primary";
    button.textContent = "Start Quiz";
    button.type = "button";
    button.addEventListener("click", () => startQuiz(topic.id));

    card.append(icon, title, description, button);
    topicsContainer.appendChild(card);
  });
}

/* PLAYER NAME */
document.getElementById("beginBtn").addEventListener("click", () => {
  const name = playerInput.value.trim();

  if (!name) {
    alert("Please enter your name first!");
    playerInput.focus();
    return;
  }

  playerName = name;
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

/* START QUIZ */
function startQuiz(topic) {
  if (!playerName) {
    alert("Please enter your name first!");
    document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    playerInput.focus();
    return;
  }

  if (!quizzes[topic]) return;

  currentQuiz = topic;
  currentQuestion = 0;
  score = 0;
  answered = false;

  resultsSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  showQuestion();
  quizSection.scrollIntoView({ behavior: "smooth" });
}

/* SHOW QUESTION */
function showQuestion() {
  const quiz = quizzes[currentQuiz];
  const question = quiz.questions[currentQuestion];

  answered = false;
  document.getElementById("quizTopic").textContent = quiz.title;
  document.getElementById("questionCount").textContent =
    `Question ${currentQuestion + 1} of ${quiz.questions.length}`;
  questionText.textContent = question.question;

  answersContainer.innerHTML = "";
  feedback.textContent = "";
  nextBtn.disabled = true;
  nextBtn.textContent =
    currentQuestion === quiz.questions.length - 1 ? "See Results" : "Next Question";

  progressBar.style.width =
    (currentQuestion / quiz.questions.length * 100) + "%";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(index, button));
    answersContainer.appendChild(button);
  });
}

/* CHECK ANSWER */
function checkAnswer(selectedIndex, selectedButton) {
  if (answered) return;

  answered = true;
  const question = quizzes[currentQuiz].questions[currentQuestion];
  const buttons = answersContainer.querySelectorAll(".answer-btn");

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
  });

  if (selectedIndex === question.answer) {
    score++;
    feedback.textContent = "✓ Correct Answer!";
    feedback.style.color = "#26b57c";
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent =
      "✗ Incorrect. Correct answer: " + question.options[question.answer];
    feedback.style.color = "#e65a5a";
  }

  nextBtn.disabled = false;
}

/* NEXT QUESTION */
nextBtn.addEventListener("click", () => {
  if (!answered) return;

  currentQuestion++;
  if (currentQuestion < quizzes[currentQuiz].questions.length) {
    showQuestion();
  } else {
    showResults();
  }
});

/* STAR RATINGS */
function getRating(percentage) {
  if (percentage >= 90) return { stars: 5, rating: "Excellent" };
  if (percentage >= 80) return { stars: 4, rating: "Very Good" };
  if (percentage >= 60) return { stars: 3, rating: "Good" };
  if (percentage >= 40) return { stars: 2, rating: "Keep Practicing" };
  return { stars: 1, rating: "Needs Improvement" };
}

/* SHOW RESULTS */
function showResults() {
  quizSection.classList.add("hidden");
  resultsSection.classList.remove("hidden");

  const total = quizzes[currentQuiz].questions.length;
  const percentage = Math.round((score / total) * 100);
  const result = getRating(percentage);

  document.getElementById("resultTitle").textContent = "Well done, " + playerName + "!";
  document.getElementById("resultMessage").textContent =
    "You completed the " + quizzes[currentQuiz].title + " quiz.";
  document.getElementById("finalScore").textContent =
    `${score} / ${total} (${percentage}%)`;
  document.getElementById("finalStars").textContent = "⭐".repeat(result.stars);
  document.getElementById("finalRating").textContent = result.rating;

  progressBar.style.width = "100%";
  saveScore(percentage, result);
  resultsSection.scrollIntoView({ behavior: "smooth" });
}

/* SAVE SCORE */
function saveScore(percentage, result) {
  let records = [];

  try {
    records = JSON.parse(localStorage.getItem("quizScores")) || [];
    if (!Array.isArray(records)) records = [];
  } catch (error) {
    records = [];
  }

  records.push({
    name: playerName,
    topic: quizzes[currentQuiz].title,
    score: score,
    total: quizzes[currentQuiz].questions.length,
    percentage: percentage,
    stars: result.stars,
    rating: result.rating
  });

  records.sort((a, b) => b.percentage - a.percentage || b.score - a.score);
  records = records.slice(0, 10);

  try {
    localStorage.setItem("quizScores", JSON.stringify(records));
  } catch (error) {
    alert("Your score could not be saved on this device.");
  }
}

/* LEADERBOARD */
function renderLeaderboard() {
  const body = document.getElementById("leaderboardBody");
  body.innerHTML = "";

  let records = [];
  try {
    records = JSON.parse(localStorage.getItem("quizScores")) || [];
    if (!Array.isArray(records)) records = [];
  } catch (error) {
    records = [];
  }

  records.sort((a, b) => b.percentage - a.percentage || b.score - a.score);

  if (records.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 6;
    cell.textContent = "No scores yet. Play a quiz first!";
    cell.style.textAlign = "center";
    row.appendChild(cell);
    body.appendChild(row);
    return;
  }

  records.slice(0, 10).forEach((record, index) => {
    const row = document.createElement("tr");
    const rank = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : "#" + (index + 1);
    const values = [rank, record.name, record.topic, `${record.score}/${record.total}`];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const stars = document.createElement("td");
    stars.className = "stars";
    stars.textContent = "⭐".repeat(Number(record.stars) || 0);

    const rating = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "rating-label";
    badge.textContent = record.rating || "";
    rating.appendChild(badge);

    row.append(stars, rating);
    body.appendChild(row);
  });
}

/* BACK TO MENU */
function returnToMenu() {
  quizSection.classList.add("hidden");
  resultsSection.classList.add("hidden");
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("backBtn").addEventListener("click", returnToMenu);
document.getElementById("chooseTopicBtn").addEventListener("click", returnToMenu);

/* RETRY */
document.getElementById("retryBtn").addEventListener("click", () => {
  startQuiz(currentQuiz);
});

/* DARK MODE */
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeBtn").textContent =
    isDark ? "☀️ Light Mode" : "🌙 Theme";
});

/* DRAW WHEEL */
function drawWheel() {
  const center = 250;
  const radius = 235;
  const slice = (Math.PI * 2) / wheelLabels.length;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  wheelLabels.forEach((label, index) => {
    const start = index * slice + wheelRotation;
    const end = start + slice;

    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = wheelColors[index];
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(start + slice / 2);
    ctx.fillStyle = "white";
    ctx.font = "bold 19px Arial";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(label, radius - 18, 0);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(center, center, 35, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.fillStyle = "#6657e8";
  ctx.font = "bold 18px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("GO!", center, center);
}

/* SPIN WHEEL */
document.getElementById("spinBtn").addEventListener("click", () => {
  if (spinning) return;

  if (!playerName) {
    alert("Please enter your name first!");
    document.getElementById("home").scrollIntoView({ behavior: "smooth" });
    playerInput.focus();
    return;
  }

  spinning = true;
  const button = document.getElementById("spinBtn");
  const wheelResult = document.getElementById("wheelResult");
  button.disabled = true;
  wheelResult.textContent = "Spinning...";

  const slice = (Math.PI * 2) / wheelLabels.length;
  const selectedIndex = Math.floor(Math.random() * wheelLabels.length);
  const selectedCenter = selectedIndex * slice + slice / 2;
  const targetRotation =
    (Math.PI * 1.5 - selectedCenter + Math.PI * 2) % (Math.PI * 2);
  const difference =
    (targetRotation - (wheelRotation % (Math.PI * 2)) + Math.PI * 2) %
    (Math.PI * 2);
  const totalRotation = Math.PI * 2 * 5 + difference;
  const startRotation = wheelRotation;
  const duration = 4000;
  const startTime = performance.now();

  function animate(time) {
    const progress = Math.min((time - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    wheelRotation = startRotation + totalRotation * ease;
    drawWheel();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      wheelRotation = targetRotation;
      drawWheel();
      wheelResult.textContent = "🎉 You got: " + wheelLabels[selectedIndex];
      spinning = false;
      button.disabled = false;

      setTimeout(() => {
        startQuiz(wheelTopics[selectedIndex]);
      }, 1200);
    }
  }

  requestAnimationFrame(animate);
});

/* INITIALIZE */
showTopics();
drawWheel();
renderLeaderboard();
