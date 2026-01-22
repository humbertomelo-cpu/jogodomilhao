const questions = [
    {
        question: "Qual é o maior planeta do sistema solar?",
        options: ["Terra", "Marte", "Júpiter", "Saturno"],
        correct: 2,
        prize: 1000
    },
    {
        question: "Quem descobriu o Brasil?",
        options: ["Pedro Álvares Cabral", "Cristóvão Colombo", "Dom Pedro I", "Tiradentes"],
        correct: 0,
        prize: 5000
    },
    {
        question: "Qual é a capital do Japão?",
        options: ["Pequim", "Seul", "Tóquio", "Bangkok"],
        correct: 2,
        prize: 10000
    },
    {
        question: "Quantos lados tem um hexágono?",
        options: ["5", "6", "7", "8"],
        correct: 1,
        prize: 50000
    },
    {
        question: "Quem escreveu Dom Casmurro?",
        options: ["José de Alencar", "Machado de Assis", "Clarice Lispector", "Graciliano Ramos"],
        correct: 1,
        prize: 1000000
    }
];

let currentQuestion = 0;
let prize = 0;
let usedEliminate = false;
let usedUniversitarios = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const prizeEl = document.getElementById("prize");
const messageEl = document.getElementById("message");
const startBtn = document.getElementById("startBtn");
const eliminarBtn = document.getElementById("eliminarBtn");
const universitariosBtn = document.getElementById("universitariosBtn");

startBtn.addEventListener("click", startGame);
eliminarBtn.addEventListener("click", eliminarAlternativas);
universitariosBtn.addEventListener("click", ajudaUniversitarios);

function startGame() {
    currentQuestion = 0;
    prize = 0;
    usedEliminate = false;
    usedUniversitarios = false;
    eliminarBtn.disabled = false;
    universitariosBtn.disabled = false;
    messageEl.textContent = "";
    startBtn.style.display = "none";
    showQuestion();
}

function showQuestion() {
    answersEl.innerHTML = "";
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    prizeEl.textContent = `Prêmio atual: R$ ${prize}`;

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(btn, index);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(button, index) {
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answers button");
    buttons.forEach(btn => btn.disabled = true);

    if (index === q.correct) {
        button.classList.add("correct");
        prize = q.prize;
        messageEl.textContent = "Resposta correta! 🎉";
        setTimeout(() => {
            currentQuestion++;
            messageEl.textContent = "";
            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                endGame(true);
            }
        }, 1200);
    } else {
        button.classList.add("wrong");
        buttons[q.correct].classList.add("correct");
        messageEl.textContent = "Resposta errada! ❌";
        endGame(false);
    }
}

function endGame(won) {
    setTimeout(() => {
        answersEl.innerHTML = "";
        if (won) {
            questionEl.textContent = "Parabéns! Você ganhou o Show do Milhão! 🏆";
            prizeEl.textContent = `Prêmio final: R$ ${prize}`;
        } else {
            questionEl.textContent = "Você foi eliminado!";
            prizeEl.textContent = "Prêmio final: R$ 0";
        }
        startBtn.textContent = "Jogar Novamente";
        startBtn.style.display = "block";
    }, 1200);
}

// Ajuda: Eliminar alternativas (sorteio aleatório)
function eliminarAlternativas() {
    if (usedEliminate) return;

    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answers button");
    let eliminated = 0;

    while (eliminated < 2) {
        const rand = Math.floor(Math.random() * 4);
        if (rand !== q.correct && !buttons[rand].classList.contains("disabled")) {
            buttons[rand].classList.add("disabled");
            eliminated++;
        }
    }

    usedEliminate = true;
    eliminarBtn.disabled = true;
}

// Ajuda: Universitários
function ajudaUniversitarios() {
    if (usedUniversitarios) return;

    alert("Ajuda dos universitários: pergunte para alguém fora do jogo e escolha a alternativa sugerida.");
    usedUniversitarios = true;
    universitariosBtn.disabled = true;
}
