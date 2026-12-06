
// QUIZ QUESTIONS

const questions = [
    {
        question: "Which language is used to structure a webpage?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Google", "Netscape", "Apple"],
        answer: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },
    {
        question: "Which data structure uses LIFO?",
        options: ["Queue", "Stack", "Array", "Tree"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        answer: 0
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        question: "Which of these is NOT a programming language?",
        options: ["Python", "Java", "HTML", "C++"],
        answer: 2
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which method is used to print something in the browser console?",
        options: [
            "print()",
            "console.log()",
            "display()",
            "write.console()"
        ],
        answer: 1
    }
];


// DOM ELEMENTS

const welcomeSection = document.getElementById("welcome");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const questionCount = document.getElementById("question-count");
const questionNumber = document.getElementById("question-number");

const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

const feedback = document.getElementById("feedback");


// QUIZ VARIABLES

let currentQuestion = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);
let submittedAnswers = new Array(questions.length).fill(false);


// START QUIZ

startBtn.addEventListener("click", () => {

    welcomeSection.classList.add("hidden");
    quizSection.classList.remove("hidden");

    showQuestion();

});


// DISPLAY QUESTION

function showQuestion() {

    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionCount.textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

    questionNumber.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${Math.round(progress)}%`;

    optionsContainer.innerHTML = "";

    feedback.classList.add("hidden");

    // CREATE OPTIONS

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("option");

        button.innerHTML = `
            <span class="option-letter">
                ${String.fromCharCode(65 + index)}
            </span>
            <span>${escapeHTML(option)}</span>
        `;

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        if (submittedAnswers[currentQuestion]) {

            button.disabled = true;

            if (index === current.answer) {
                button.classList.add("correct");
            }

            if (
                index === userAnswers[currentQuestion] &&
                index !== current.answer
            ) {
                button.classList.add("wrong");
            }

        } else {

            button.addEventListener("click", () => {
                selectAnswer(index);
            });

        }

        optionsContainer.appendChild(button);

    });

    // SHOW FEEDBACK IF ALREADY ANSWERED

    if (submittedAnswers[currentQuestion]) {
        showFeedback();
    }

    // BUTTON STATES

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz ✓"
        : "Next Question →";

}


// SELECT ANSWER

function selectAnswer(index) {

    if (submittedAnswers[currentQuestion]) return;

    userAnswers[currentQuestion] = index;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach((option, i) => {

        option.classList.toggle("selected", i === index);

    });

    // Update the selected answer in the array

}


// CHECK ANSWER

function checkAnswer() {

    if (userAnswers[currentQuestion] === null) {
        feedback.textContent = "Please select an answer first!";
        feedback.className = "feedback wrong";
        return false;
    }

    submittedAnswers[currentQuestion] = true;

    if (
        userAnswers[currentQuestion] ===
        questions[currentQuestion].answer
    ) {
        score++;
    }

    showQuestion();

    return true;

}


// FEEDBACK

function showFeedback() {

    const isCorrect =
        userAnswers[currentQuestion] ===
        questions[currentQuestion].answer;

    feedback.classList.remove("hidden");

    if (isCorrect) {

        feedback.textContent = "✓ Excellent! Your answer is correct.";

        feedback.className = "feedback right";

    } else {

        const correctAnswer =
            questions[currentQuestion].options[
                questions[currentQuestion].answer
            ];

        feedback.textContent =
            `✗ Incorrect! Correct answer: ${correctAnswer}`;

        feedback.className = "feedback wrong";

    }

}


// NEXT BUTTON

nextBtn.addEventListener("click", () => {

    if (!submittedAnswers[currentQuestion]) {

        if (!checkAnswer()) return;

        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();

    }

});


// PREVIOUS BUTTON

prevBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

});


// SHOW FINAL RESULT

function showResult() {

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    const correct = score;
    const incorrect = questions.length - score;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    document.getElementById("final-score").textContent =
        `${score}/${questions.length}`;

    document.getElementById("correct-count").textContent =
        correct;

    document.getElementById("incorrect-count").textContent =
        incorrect;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    // RESULT MESSAGE

    let message = "";

    if (percentage >= 80) {
        message = "🌟 Outstanding Performance!";
    } else if (percentage >= 60) {
        message = "👏 Great Work! Keep Going!";
    } else if (percentage >= 40) {
        message = "👍 Good Try! Keep Practicing!";
    } else {
        message = "💪 Don't Give Up! Try Again!";
    }

    document.getElementById("result-message").textContent =
        message;

    // UPDATE SCORE CIRCLE

    document.querySelector(".score-circle").style.background =
        `conic-gradient(#7566ee ${percentage}%, #eeeefe ${percentage}%)`;

}


// RESTART QUIZ

restartBtn.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;

    userAnswers = new Array(questions.length).fill(null);
    submittedAnswers = new Array(questions.length).fill(false);

    resultSection.classList.add("hidden");
    welcomeSection.classList.remove("hidden");

});


// SAFELY DISPLAY QUESTION OPTIONS

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}
