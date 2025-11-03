//your JS code here.

// Get elements
const questionsElement = document.getElementById("questions");
const submitButton = document.getElementById("submit");
const scoreDisplay = document.getElementById("score");

// Retrieve user progress from sessionStorage (if any)
let userAnswers = JSON.parse(sessionStorage.getItem("progress")) || {};

// Retrieve score from localStorage (if any)
const savedScore = localStorage.getItem("score");
if (savedScore !== null) {
  scoreDisplay.textContent = `Your score is ${savedScore} out of ${questions.length}.`;
}

// Function to save progress in sessionStorage
function saveProgress() {
  sessionStorage.setItem("progress", JSON.stringify(userAnswers));
}

// Display the quiz questions and restore progress
function renderQuestions() {
  questionsElement.innerHTML = ""; // Clear previous content

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    const questionElement = document.createElement("div");

    // Question text
    const questionText = document.createElement("p");
    questionText.textContent = question.question;
    questionElement.appendChild(questionText);

    // Create radio buttons for choices
    question.choices.forEach((choice) => {
      const label = document.createElement("label");
      const choiceElement = document.createElement("input");
      choiceElement.type = "radio";
      choiceElement.name = `question-${i}`;
      choiceElement.value = choice;

      // Restore saved answer (if any)
      if (userAnswers[i] === choice) {
        choiceElement.checked = true;
      }

      // Add event listener for progress saving
      choiceElement.addEventListener("change", () => {
        userAnswers[i] = choice;
        saveProgress();
      });

      label.appendChild(choiceElement);
      label.appendChild(document.createTextNode(choice));
      questionElement.appendChild(label);
      questionElement.appendChild(document.createElement("br"));
    });

    questionsElement.appendChild(questionElement);
  }
}

// Calculate score when submitted
function calculateScore() {
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    const userAnswer = userAnswers[i];
    const correctAnswer = questions[i].answer;

    if (userAnswer === correctAnswer) {
      score++;
    }
  }

  // Display score and save to localStorage
  scoreDisplay.textContent = `Your score is ${score} out of ${questions.length}.`;
  localStorage.setItem("score", score);
}

// Event listener for submit button
submitButton.addEventListener("click", () => {
  calculateScore();
});

// Initial render
renderQuestions();
