const questions = [

    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Markup Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },

    {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        answer: 1
    },

    {
        question: "Which language makes a webpage interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },

    {
        question: "Which tag is used for a paragraph?",
        options: [
            "<p>",
            "<h1>",
            "<br>",
            "<para>"
        ],
        answer: 0
    },

    {
        question: "Which symbol represents an ID selector in CSS?",
        options: [
            ".",
            "#",
            "*",
            "@"
        ],
        answer: 1
    },

    {
        question: "Which symbol represents a class selector in CSS?",
        options: [
            "#",
            ".",
            "*",
            "$"
        ],
        answer: 1
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: [
            "var",
            "int",
            "string",
            "define"
        ],
        answer: 0
    },

    {
        question: "Which method displays a message in the console?",
        options: [
            "print()",
            "console.log()",
            "display()",
            "message()"
        ],
        answer: 1
    },

    {
        question: "Which HTML tag creates a hyperlink?",
        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],
        answer: 1
    },

    {
        question: "Which tag is used to display an image?",
        options: [
            "<image>",
            "<pic>",
            "<img>",
            "<src>"
        ],
        answer: 2
    },

    {
        question: "Which CSS property changes the background color?",
        options: [
            "color",
            "background-color",
            "bgcolor",
            "background-style"
        ],
        answer: 1
    },

    {
        question: "Which data type stores true or false?",
        options: [
            "String",
            "Number",
            "Boolean",
            "Array"
        ],
        answer: 2
    },

    {
        question: "Which operator checks strict equality?",
        options: [
            "=",
            "==",
            "===",
            "!="
        ],
        answer: 2
    },

    {
        question: "Which is the largest HTML heading?",
        options: [
            "<h6>",
            "<h3>",
            "<heading>",
            "<h1>"
        ],
        answer: 3
    },

    {
        question: "Which CSS property changes text size?",
        options: [
            "font-size",
            "text-size",
            "font",
            "size"
        ],
        answer: 0
    },

    {
        question: "Which keyword creates a constant in JavaScript?",
        options: [
            "constant",
            "let",
            "const",
            "fixed"
        ],
        answer: 2
    },

    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: 1
    },

    {
        question: "Which tag creates an unordered list?",
        options: [
            "<ol>",
            "<list>",
            "<ul>",
            "<li>"
        ],
        answer: 2
    },

    {
        question: "Which method adds an item to the end of an array?",
        options: [
            "push()",
            "add()",
            "append()",
            "insert()"
        ],
        answer: 0
    },

    {
        question: "Which event occurs when an element is clicked?",
        options: [
            "onchange",
            "onclick",
            "onhover",
            "onpress"
        ],
        answer: 1
    }

];

let currentQuestion = 0;

let userAnswers = new Array(questions.length).fill(null);


// Display question

function loadQuestion() {

    const data = questions[currentQuestion];

    document.getElementById("question").textContent =
        data.question;

    document.getElementById("questionCount").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    // Progress bar

    const percentage =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress").style.width =
        percentage + "%";


    // Options

    const options = document.getElementById("options");

    options.innerHTML = "";

    data.options.forEach((option, index) => {

        const div = document.createElement("div");

        div.className = "option";

        if (userAnswers[currentQuestion] === index) {
            div.classList.add("selected");
        }

        div.innerHTML = `
            <span>${String.fromCharCode(65 + index)}.</span>
            ${option}
        `;

        div.onclick = function () {
            selectAnswer(index);
        };

        options.appendChild(div);

    });


    // Back button

    document.getElementById("backBtn").disabled =
        currentQuestion === 0;


    // Next button

    document.getElementById("nextBtn").style.display =
        currentQuestion === questions.length - 1
            ? "none"
            : "block";


    createQuestionNumbers();

    updateScore();
}


// Select answer

function selectAnswer(index) {

    userAnswers[currentQuestion] = index;

    loadQuestion();

}


// Next

function nextQuestion() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    }

}


// Back

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

}


// Question numbers

function createQuestionNumbers() {

    const container =
        document.getElementById("questionNumbers");

    container.innerHTML = "";

    questions.forEach((question, index) => {

        const button =
            document.createElement("button");

        button.className = "number";

        button.textContent = index + 1;


        if (index === currentQuestion) {
            button.classList.add("current");
        }

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }


        button.onclick = function () {

            currentQuestion = index;

            loadQuestion();

        };

        container.appendChild(button);

    });

}


// Calculate score

function calculateScore() {

    let score = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            score++;
        }

    });

    return score;
}


// Live score

function updateScore() {

    document.getElementById("score").textContent =
        calculateScore();

}


// Submit

function submitQuiz() {

    const unanswered =
        userAnswers.filter(answer => answer === null).length;

    if (unanswered > 0) {

        const confirmSubmit = confirm(
            `You have ${unanswered} unanswered question(s). Submit anyway?`
        );

        if (!confirmSubmit) {
            return;
        }
    }


    const score = calculateScore();

    document.getElementById("finalScore").textContent =
        score;


    let message;

    if (score >= 18) {
        message = "Excellent work!";
    }
    else if (score >= 14) {
        message = "Great job!";
    }
    else if (score >= 10) {
        message = "Good effort. Keep practicing!";
    }
    else {
        message = "Keep learning and try again!";
    }


    document.getElementById("message").textContent =
        message;

    document.getElementById("result").classList.add("show");

}


// Restart

function restartQuiz() {

    currentQuestion = 0;

    userAnswers =
        new Array(questions.length).fill(null);

    document.getElementById("result")
        .classList.remove("show");

    loadQuestion();

}


// Keyboard navigation

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
        nextQuestion();
    }

    if (event.key === "ArrowLeft") {
        previousQuestion();
    }

});


// Start

loadQuestion();