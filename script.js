
const userEmail = localStorage.getItem("userEmail");

if (!userEmail) {
    window.location.href = "login.html";
}

// Do NOT display email anywhere

const quizData = [
    {
        question: "Which language is used for web development?",
        a: "Python",
        b: "HTML",
        c: "C",
        d: "Java",
        correct: "b"
    },
    {
        question: "Which is not a programming language?",
        a: "Java",
        b: "Python",
        c: "HTML",
        d: "C++",
        correct: "c"
    },
    {
        question: "Which company developed JavaScript?",
        a: "Google",
        b: "Microsoft",
        c: "Netscape",
        d: "Apple",
        correct: "c"
    },
    {
        question: "Which language is used to create web pages?",
        a: "Python",
        b: "HTML",
        c: "C",
        d: "Java",
        correct: "b"
    },
    {
        question: "Which tag is used for inserting an image in HTML?",
        a: "<img>",
        b: "<image>",
        c: "<pic>",
        d: "<src>",
        correct: "a"
    },
    {
        question: "Which is not a programming language?",
        a: "Java",
        b: "Python",
        c: "HTML",
        d: "C++",
        correct: "c"
    },
    {
        question: "Which company developed JavaScript?",
        a: "Google",
        b: "Microsoft",
        c: "Netscape",
        d: "Apple",
        correct: "c"
    },
    {
        question: "CSS is used for?",
        a: "Logic",
        b: "Structure",
        c: "Styling",
        d: "Database",
        correct: "c"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        a: "<!-- -->",
        b: "//",
        c: "#",
        d: "**",
        correct: "b"
    },
    {
        question: "Which HTML tag is used for line break?",
        a: "<lb>",
        b: "<break>",
        c: "<br>",
        d: "<hr>",
        correct: "c"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        a: "var",
        b: "int",
        c: "string",
        d: "float",
        correct: "a"
    },
    {
        question: "Which CSS property is used to change text color?",
        a: "font-style",
        b: "color",
        c: "text-align",
        d: "background",
        correct: "b"
    },
    {
        question: "Which operator is used for comparison in JavaScript?",
        a: "=",
        b: "!=",
        c: "==",
        d: "== and ===",
        correct: "d"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        a: "<link>",
        b: "<a>",
        c: "<href>",
        d: "<url>",
        correct: "b"
    },
    {
        question: "Which CSS property controls text size?",
        a: "font-size",
        b: "text-style",
        c: "text-size",
        d: "size",
        correct: "a"
    },
    {
        question: "JavaScript runs on which side?",
        a: "Server side only",
        b: "Client side only",
        c: "Both client and server",
        d: "Database",
        correct: "c"
    },
    {
        question: "Which HTML tag is used to create a table?",
        a: "<table>",
        b: "<tab>",
        c: "<tr>",
        d: "<td>",
        correct: "a"
    },
    {
        question: "Which method is used to print output in JavaScript?",
        a: "console.log()",
        b: "print()",
        c: "echo()",
        d: "write()",
        correct: "a"
    }
];


let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answerEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

loadQuiz();

function loadQuiz() {
    deselectAnswers();

    const currentQuizData = quizData[currentQuiz];

    questionEl.innerText = currentQuizData.question;
    a_text.innerText = currentQuizData.a;
    b_text.innerText = currentQuizData.b;
    c_text.innerText = currentQuizData.c;
    d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
    answerEls.forEach(answer => answer.checked = false);
}

function getSelected() {
    let answer;
    answerEls.forEach(answerEl => {
        if (answerEl.checked) {
            answer = answerEl.id;
        }
    });
    return answer;
}

submitBtn.addEventListener("click", () => {
    const answer = getSelected();

    if (answer) {
        if (answer === quizData[currentQuiz].correct) {
            score++;
        }

        currentQuiz++;

        if (currentQuiz < quizData.length) {
            loadQuiz();
        } else {
            document.querySelector(".quiz-container").innerHTML =
                `<h2>You scored ${score}/${quizData.length}</h2>
                 <button onclick="location.reload()">Restart</button>`;
        }
    }
});
