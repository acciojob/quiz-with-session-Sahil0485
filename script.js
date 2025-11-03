// Get DOM elements
const questionsElement = document.getElementById("questions");
const submitBtn = document.getElementById("submit");
const scoreDiv = document.getElementById("score");

// Retrieve saved progress (if any)
let userAnswers = JSON.parse(sessionStorage.getItem("progress")) || {};

// Function to render all questions
function renderQuestions() {
  questionsElement.innerHTML = ""; // Clear existing

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const questionDiv = document.createElement("div");

    // Question text
    const questionText = document.createElement("p");
    questionText.textContent = q.question;
    questionDiv.appendChild(questionText);

    // Each choice
    q.choices.forEach(choice => {
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question-${i}`;
      input.value = choice;

      // Restore saved answer (persisted)
      if (userAnswers[i] === choice) {
        input.checked = true;
      }

      // Save progress when user selects an option
      input.addEventListener("change", () => {
        userAnswers[i] = input.value;
        sessionStorage.setItem("progress", JSON.stringify(userAnswers));
      });

      const label = document.createElement("label");
      label.textContent = choice;

      questionDiv.appendChild(input);
      questionDiv.appendChild(label);
    });

    questionsElement.appendChild(questionDiv);
  }
}

// Function to calculate and display score
function calculateScore() {
  let score = 0;

  questions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) {
      score++;
    }
  });

  const resultText = `Your score is ${score} out of ${questions.length}.`;
  scoreDiv.textContent = resultText;

  // Store final score in localStorage
  localStorage.setItem("score", score);
}

// Submit event
submitBtn.addEventListener("click", () => {
  calculateScore();
});

// Render questions on load
renderQuestions();

// If there's a stored score, display it on reload
const savedScore = localStorage.getItem("score");
if (savedScore !== null) {
  scoreDiv.textContent = `Your score is ${savedScore} out of ${questions.length}.`;
}
