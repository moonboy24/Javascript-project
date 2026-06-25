
// DOM Elements
const startScreen = document.getElementById(`startScreen`);
const testScreen = document.getElementById(`testScreen`);
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const questionTxt = document.getElementById("questionTxt");
const answerContainer = document.getElementById("answerContainer");
const currentQnt = document.getElementById("currentQnt");
const totalQnt = document.getElementById("totalQnt");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("finalScore");
const maxScoreSpan = document.getElementById("maxScore");
const resultMessage = document.getElementById("resultMsg");
const restartBtn = document.getElementById("restartBtn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// Quiz State Vars

let currentQntIndex = 0;
let score = 0;
let answerDisabled = true;

totalQnt.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listener

startBtn.addEventListener("click" , startQuiz);
restartBtn.addEventListener("click" , restartQuiz);

function startQuiz(){
    console.log("Quiz Started");

    currentQntIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    testScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
  answerDisabled = false;

  const currentQuestion = quizQuestions[currentQntIndex];

  currentQnt.textContent = currentQntIndex +1;

  const progressPercent = [currentQntIndex/quizQuestions.length * 100];
  progressBar.style.width = progressPercent + "%";

  questionTxt.textContent = currentQuestion.question;

  answerContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answerBtn");

    // DataSet here = Helps to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click" , selectAnswer);

    answerContainer.appendChild(button);
  });
}

function selectAnswer(){
  if(answerDisabled) return

  answerDisabled = true;
  const selectedBtn = event.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  Array.from(answerContainer.children).forEach(button => {
    if(button.dataset.correct === "true"){
      button.classList.add("correct")
    }
    else if(button == selectedBtn){
      button.classList.add("wrong")
    }
  });

  if(isCorrect){
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQntIndex++;

    if(currentQntIndex < quizQuestions.length){
      showQuestion()
    }
    else{
      showResults();
    }
  }, 1000);
}

function showResults(){
  testScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score/quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz(){
    console.log("Quiz Restarted");

    resultScreen.classList.remove("active");

    startQuiz();
}