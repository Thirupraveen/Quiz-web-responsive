const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let questions = [];
let currentIndex = 0;
let score = 0;

async function loadQuizAPI() {
    const url = "https://opentdb.com/api.php?amount=10&type=multiple";

    const res = await fetch(url);
    const data = await res.json();

    questions = data.results.map(q => {
        const options = [...q.incorrect_answers, q.correct_answer];
        options.sort(() => Math.random() - 0.5);
        return {
            question: q.question,
            options: options.map(opt => ({
                text: opt,
                correct: opt === q.correct_answer
            }))
        };
    });

    startQuiz();
}

function startQuiz() {
    currentIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentIndex];
    questionEl.innerHTML = currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.innerHTML = option.text;
        button.classList.add("btn");
        if (option.correct) {
            button.dataset.correct = "true";
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";

    if (correct) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(btn => {
        if (btn.dataset.correct === "true") {
            btn.classList.add("correct");
        }
        btn.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionEl.innerHTML = "You scored " + score + " out of " + questions.length;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentIndex < questions.length) {
        nextQuestion();
    } else {
        startQuiz();
    }
});

loadQuizAPI();
