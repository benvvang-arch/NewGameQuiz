const questions = [
    {
        question: "What is 5 + 7?",
        options: ["10", "11", "12", "13"],
        answer: "12"
    },
    {
        question: "What is 9 - 4?",
        options: ["3", "4", "5", "6"],
        answer: "5"
    },
    {
        question: "What is 6 * 3?",
        options: ["18", "20", "15", "16"],
        answer: "18"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    q.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsEl.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
        alert("Correct ✅");
    } else {
        alert(`Wrong ❌. The correct answer is ${questions[currentQuestion].answer}`);
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Finished!";
        optionsEl.innerHTML = "";
        nextBtn.style.display = "none";
        scoreEl.textContent = `Your final score: ${score} out of ${questions.length}`;
    }
}

nextBtn.onclick = () => loadQuestion();

loadQuestion();
