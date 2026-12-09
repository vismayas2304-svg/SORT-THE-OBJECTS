
const levels = [
    {
        name: "Fruits and Vegetables",
        questions: [
            {
                emoji: "🍎",
                name: "Apple",
                answer: "Fruits",
                options: [
                    ["🍎", "Fruits"],
                    ["🥕", "Vegetables"]
                ]
            },
            {
                emoji: "🥕",
                name: "Carrot",
                answer: "Vegetables",
                options: [
                    ["🍌", "Fruits"],
                    ["🥕", "Vegetables"]
                ]
            },
            {
                emoji: "🍌",
                name: "Banana",
                answer: "Fruits",
                options: [
                    ["🍓", "Vegetables"],
                    ["🍌", "Fruits"]
                ]
            },
            {
                emoji: "🥦",
                name: "Broccoli",
                answer: "Vegetables",
                options: [
                    ["🥦", "Vegetables"],
                    ["🍊", "Fruits"]
                ]
            }
        ]
    },
    {
        name: "Land and Water Animals",
        questions: [
            {
                emoji: "🐘",
                name: "Elephant",
                answer: "Land Animals",
                options: [
                    ["🐘", "Land Animals"],
                    ["🐬", "Water Animals"]
                ]
            },
            {
                emoji: "🐟",
                name: "Fish",
                answer: "Water Animals",
                options: [
                    ["🐱", "Land Animals"],
                    ["🐟", "Water Animals"]
                ]
            },
            {
                emoji: "🦁",
                name: "Lion",
                answer: "Land Animals",
                options: [
                    ["🦁", "Land Animals"],
                    ["🐙", "Water Animals"]
                ]
            },
            {
                emoji: "🐬",
                name: "Dolphin",
                answer: "Water Animals",
                options: [
                    ["🐘", "Land Animals"],
                    ["🐬", "Water Animals"]
                ]
            }
        ]
    },
    {
        name: "Shapes",
        questions: [
            {
                emoji: "🔵",
                name: "Circle",
                answer: "Round Shapes",
                options: [
                    ["🔵", "Round Shapes"],
                    ["🔺", "Pointed Shapes"]
                ]
            },
            {
                emoji: "🔺",
                name: "Triangle",
                answer: "Pointed Shapes",
                options: [
                    ["⭐", "Pointed Shapes"],
                    ["🔺", "Round Shapes"]
                ]
            },
            {
                emoji: "⚪",
                name: "White Circle",
                answer: "Round Shapes",
                options: [
                    ["⚪", "Round Shapes"],
                    ["🔻", "Pointed Shapes"]
                ]
            },
            {
                emoji: "🔻",
                name: "Triangle",
                answer: "Pointed Shapes",
                options: [
                    ["🔵", "Round Shapes"],
                    ["🔻", "Pointed Shapes"]
                ]
            }
        ]
    }
];

let levelIndex = 0;
let questionIndex = 0;
let score = 0;
let answered = false;
let muted = false;

function speak(text) {
    if (muted || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
}

function toggleMute() {
    muted = !muted;

    document.getElementById("muteBtn").textContent =
        muted ? "🔇 Unmute" : "🔊 Mute";

    if (muted && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

function repeatQuestion() {
    const q = levels[levelIndex].questions[questionIndex];

    speak("This is a " + q.name +
          ". Which group does it belong to?");
}

function loadQuestion() {
    answered = false;

    const level = levels[levelIndex];
    const q = level.questions[questionIndex];

    document.getElementById("level").textContent =
        "Level " + (levelIndex + 1) + ": " + level.name;

    document.getElementById("progress").textContent =
        "Question " + (questionIndex + 1) + " of 4";

    document.getElementById("progressBar").style.width =
        ((levelIndex * 4 + questionIndex + 1) / 12 * 100) + "%";

    document.getElementById("instruction").textContent =
        "Which group does this belong to?";

    document.getElementById("objectBox").textContent = q.emoji;

    document.getElementById("message").textContent =
        "Choose the correct group!";

    document.getElementById("score").textContent =
        "Score: " + score;

    document.getElementById("nextBtn").disabled = true;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.innerHTML =
            `<span class="emoji">${option[0]}</span>${option[1]}`;

        button.onclick = () => checkAnswer(option[1], button);

        options.appendChild(button);
    });

    repeatQuestion();
}

function checkAnswer(selected, button) {
    if (answered) return;

    answered = true;

    const q = levels[levelIndex].questions[questionIndex];
    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach(btn => {
        btn.disabled = true;

        const correctOption = q.options.find(
            option => option[1] === q.answer
        );

        if (btn.textContent.trim() === correctOption[1]) {
            btn.classList.add("correct");
        }
    });

    if (selected === q.answer) {
        score++;

        document.getElementById("message").textContent =
            "🎉 Excellent! That's correct!";

        speak("Excellent! That's correct!");
    } else {
        button.classList.add("wrong");

        document.getElementById("message").textContent =
            "Good try! The correct group is " + q.answer + ".";

        speak("Good try! The correct group is " + q.answer);
    }

    document.getElementById("score").textContent =
        "Score: " + score;

    document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    questionIndex++;

    if (questionIndex >= 4) {
        levelIndex++;
        questionIndex = 0;
    }

    if (levelIndex >= levels.length) {
        showFinalScreen();
    } else {
        loadQuestion();
    }
}

function showFinalScreen() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    document.querySelector(".game-container").innerHTML = `
        <h1>🎉 Amazing Work! 🎉</h1>
        <div style="font-size:75px;">🍎 🐘 🔵</div>
        <h2>You completed all 3 levels!</h2>
        <h2>Your Score: ${score} / 12</h2>
        <p class="subtitle">You are a sorting superstar!</p>
        <button class="restart-btn" onclick="restartGame()">
            🔄 Play Again
        </button>
    `;

    speak("Amazing work! You completed all three levels!");
}

function restartGame() {
    levelIndex = 0;
    questionIndex = 0;
    score = 0;
    answered = false;

    document.querySelector(".game-container").innerHTML = `
        <h1>🧺 Sort the Objects</h1>
        <p class="subtitle">Look at the object and find its group!</p>
        <div class="top-bar">
            <span id="level">Level 1</span>
            <span id="progress">Question 1 of 4</span>
            <button id="muteBtn" onclick="toggleMute()">🔊 Mute</button>
        </div>
        <div class="progress-container">
            <div id="progressBar"></div>
        </div>
        <h2 id="instruction"></h2>
        <div id="objectBox" class="object-box"></div>
        <button class="listen-btn" onclick="repeatQuestion()">
            🔊 Listen Again
        </button>
        <div id="options" class="options"></div>
        <p id="message"></p>
        <button id="nextBtn" onclick="nextQuestion()" disabled>
            Next Question ➜
        </button>
        <h3 id="score">Score: 0</h3>
    `;

    loadQuestion();
}

loadQuestion();
