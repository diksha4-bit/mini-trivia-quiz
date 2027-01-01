const timeElement = document.querySelector(".timer");
const questionNumber = document.getElementById("question-number");
const timeBar = document.getElementById("time-bar");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");

const welcomeScreen = document.getElementById("welcome-screen");
const startButton = document.getElementById("start-button");

const nextButton = document.getElementById("next-button");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");

// Question bank
const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "Madrid", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Lisbon", correct: false }
        ]
    },
    {
        question: "Who wrote Romeo and Juliet?",
        answers: [
            { text: "William Shakespeare", correct: true },
            { text: "Jane Austen", correct: false },
            { text: "Charles Dickens", correct: false },
            { text: "Mark Twain", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "How many sides does a hexagon have?",
        answers: [
            { text: "Five", correct: false },
            { text: "Six", correct: true },
            { text: "Seven", correct: false },
            { text: "Eight", correct: false }
        ]
    },
    {
        question: "Which is the largest ocean?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false }
        ]
    },
    {
    question: "Which language is primarily used to structure web pages?",
    answers: [
        { text: "CSS", correct: false },
        { text: "HTML", correct: true },
        { text: "Python", correct: false },
        { text: "Java", correct: false }
    ]
},
{
    question: "What is the boiling point of water at sea level?",
    answers: [
        { text: "50°C", correct: false },
        { text: "75°C", correct: false },
        { text: "100°C", correct: true },
        { text: "120°C", correct: false }
    ]
},
{
    question: "Which animal is known as the King of the Jungle?",
    answers: [
        { text: "Tiger", correct: false },
        { text: "Elephant", correct: false },
        { text: "Lion", correct: true },
        { text: "Leopard", correct: false }
    ]
},
{
    question: "Which company developed JavaScript's original implementation?",
    answers: [
        { text: "Microsoft", correct: false },
        { text: "Netscape", correct: true },
        { text: "Google", correct: false },
        { text: "Apple", correct: false }
    ]
},
{
    question: "How many continents are there on Earth?",
    answers: [
        { text: "Five", correct: false },
        { text: "Six", correct: false },
        { text: "Seven", correct: true },
        { text: "Eight", correct: false }
    ]
}
];

// Quiz variables
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;
let answered = false;

// Display question and answers
function showQuestion() {

    clearInterval(timer);
    answered = false;
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    questionNumber.textContent =
        `Q.${currentQuestionIndex + 1} of ${questions.length}`;
    answerButtons.innerHTML = "";
    nextButton.disabled = true;
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("btn");
        button.addEventListener("click", () => {
            if (answered) return;
            answered = true;
            clearInterval(timer);
            checkAnswer(answer, button, currentQuestion);
        });
        answerButtons.appendChild(button);
    });
    startTimer(currentQuestion);
}

// Check selected answer
function checkAnswer(answer, selectedButton, currentQuestion) {
    if (answer.correct) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("incorrect");
    }

    // Highlight the correct answer
    answerButtons.querySelectorAll(".btn").forEach(button => {
        const correctAnswer = currentQuestion.answers.find(
            a => a.text === button.textContent
        );
        if (correctAnswer.correct) {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.disabled = false;
}

// Start countdown timer
function startTimer(currentQuestion) {
    timeLeft = 10;
    timeElement.textContent = timeLeft;
    timeBar.style.width = "100%";
    timer = setInterval(() => {

        timeLeft--;
        timeElement.textContent = timeLeft;
        timeBar.style.width = `${timeLeft * 10}%`;
        if (timeLeft <= 0) {
            clearInterval(timer);
            answered = true;

            // Show correct answer when time runs out
            answerButtons.querySelectorAll(".btn").forEach(button => {
                const correctAnswer = currentQuestion.answers.find(
                    a => a.text === button.textContent
                );
                if (correctAnswer.correct) {
                    button.classList.add("correct");
                }
                button.disabled = true;
            });
            nextButton.disabled = false;
        }
    }, 1000);
}

// Move to next question
nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Display final result
function showResult() {
    clearInterval(timer);
    document.querySelector(".app").style.display = "none";
    resultBox.style.display = "block";
    finalScore.textContent = `${score}/${questions.length}`;
    if (score === questions.length) {
        resultMessage.textContent =
            "Perfect score! Excellent work!";
    } else if (score >= Math.ceil(questions.length / 2)) {
        resultMessage.textContent =
            "Good effort! Keep practising!";
    } else {
        resultMessage.textContent =
            "Keep learning. You can do better!";
    }
}

// Restart quiz
restartButton.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    resultBox.style.display = "none";
    document.querySelector(".app").style.display = "block";
    showQuestion();

});

// Start quiz
startButton.addEventListener("click", () => {
    welcomeScreen.style.display = "none";
    document.querySelector(".app").style.display = "block";
    currentQuestionIndex = 0;
    score = 0;

    showQuestion();
});
