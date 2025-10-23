const questions = [
  { text: "You get a message saying you won ₹1 lakh — click to claim!", answer: false },
  { text: "You enable two-factor authentication for your email.", answer: true },
  { text: "You share your birthday and phone number on Instagram bio.", answer: false },
  { text: "You create a strong password with letters, numbers & symbols.", answer: true },
  { text: "You click a link that says 'Free Movie Download!'", answer: false }
];

let index = 0;
let score = 0;
let answered = false; // prevents second click on same question

function loadQuestion() {
  const q = document.getElementById("question");
  const r = document.getElementById("result");
  const n = document.getElementById("nextBtn");

  q.innerText = questions[index].text;
  r.innerText = "";
  n.style.display = "none";
  answered = false; // reset for new question
}

function checkAnswer(userAnswer) {
  if (answered) return; // stop if already answered once

  const result = document.getElementById("result");
  const correct = questions[index].answer;

  if (userAnswer === correct) {
    result.innerText = "✅ Correct! Smart choice!";
    result.style.color = "#007f5f";
    score++;
  } else {
    result.innerText = "❌ Oops! That wasn’t safe.";
    result.style.color = "#d62828";
  }

  answered = true; // lock this question
  document.getElementById("nextBtn").style.display = "inline-block";
}

function nextQuestion() {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".game-box").innerHTML = `
      <h1>🎉 Great Job!</h1>
      <p>You’ve completed the Privacy Awareness Game.</p>
      <h2 style="color:#023e8a;">Your Score: ${score} / ${questions.length}</h2>
      <p>${
        score === questions.length
          ? "Perfect! You're a true privacy protector 🛡️"
          : score >= 3
          ? "Good job! You know how to stay safe online 👍"
          : "Keep learning — your privacy matters! 🔒"
      }</p>
    `;
  }
}

window.onload = loadQuestion;
