const startButton = document.getElementById('start-btn')
const nextButton = document.getElementById('next-btn')
const restartButton = document.getElementById('restart-btn')
const questionContainer = document.getElementById('question-container')
const questionElement = document.getElementById('question')
const answerButtonsElement = document.getElementById('answer-buttons')
const scoreContainer = document.getElementById('score-container')
const scoreElement = document.getElementById('score')

let currentQuestionIndex = 0
let score = 0

const questions = [
  {
    question: 'What does HTML stand for?',
    answers: [
      { text: 'Hyper Text Markup Language', correct: true },
      { text: 'Home Tool Markup Language', correct: false },
      { text: 'Hyperlinks and Text Markup Language', correct: false },
      { text: 'Hyperlinking Text Management Language', correct: false },
    ]
  },
  {
    question: 'Which CSS property controls layout in a grid?',
    answers: [
      { text: 'display: grid', correct: true },
      { text: 'position: grid', correct: false },
      { text: 'layout: grid', correct: false },
      { text: 'grid: true', correct: false },
    ]
  },
  {
    question: 'Which method adds an event listener in JavaScript?',
    answers: [
      { text: 'addEventListener()', correct: true },
      { text: 'addListener()', correct: false },
      { text: 'attachEvent()', correct: false },
      { text: 'onClick()', correct: false },
    ]
  }
]

startButton.addEventListener('click', startQuiz)
nextButton.addEventListener('click', () => {
  currentQuestionIndex++
  setNextQuestion()
})
restartButton.addEventListener('click', restartQuiz)

function startQuiz() {
  startButton.classList.add('hide')
  questionContainer.classList.remove('hide')
  scoreContainer.classList.add('hide')
  currentQuestionIndex = 0
  score = 0
  setNextQuestion()
}

function setNextQuestion() {
  resetState()
  if (currentQuestionIndex < questions.length) {
    showQuestion(questions[currentQuestionIndex])
  } else {
    showScore()
  }
}

function showQuestion(question) {
  questionElement.innerText = question.question
  question.answers.forEach(answer => {
    const button = document.createElement('button')
    button.innerText = answer.text
    button.classList.add('btn')
    if (answer.correct) {
      button.dataset.correct = answer.correct
    }
    button.addEventListener('click', selectAnswer)
    answerButtonsElement.appendChild(button)
  })
}

function resetState() {
  clearStatusClass(document.body)
  nextButton.classList.add('hide')
  while (answerButtonsElement.firstChild) {
    answerButtonsElement.removeChild(answerButtonsElement.firstChild)
  }
}

function selectAnswer(e) {
  const selectedButton = e.target
  const correct = selectedButton.dataset.correct === 'true'
  if (correct) score++
  Array.from(answerButtonsElement.children).forEach(button => {
    setStatusClass(button, button.dataset.correct === 'true')
  })
  if (currentQuestionIndex < questions.length - 1) {
    nextButton.classList.remove('hide')
  } else {
    showScore()
  }
}

function showScore() {
  questionContainer.classList.add('hide')
  scoreContainer.classList.remove('hide')
  scoreElement.innerText = `${score} / ${questions.length}`
}

function restartQuiz() {
  startQuiz()
}

function setStatusClass(element, correct) {
  clearStatusClass(element)
  if (correct) {
    element.style.backgroundColor = '#28a745'
  } else {
    element.style.backgroundColor = '#dc3545'
  }
}

function clearStatusClass(element) {
  element.style.backgroundColor = '#0077b5'
}

document.getElementById('year').textContent = new Date().getFullYear();
