const board = document.querySelector(".main-section__board");
console.log(board);
const startBtn = document.querySelector(".modal__btn-start");
const restartBtn = document.querySelector(".modal__btn-restart");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".modal__start-game");
const gameOverModal = document.querySelector(".modal__game-over");

const highScoreElem = document.querySelector("#high-score");
const scoreElem = document.querySelector("#score");
const timeElem = document.querySelector("#time");

const blockHeight = 20;
const blockWidth = 20;

let highScore = localStorage.getItem("highScore")
    ? parseInt(localStorage.getItem("highScore"))
    : 0;
let score = 0;
let time = `00:00`;

highScoreElem.innerText = `${parseInt(highScore)}`;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
};

const blocks = [];

let snake = [
    { x: 1, y: 3 },
    { x: 1, y: 4 },
    { x: 1, y: 5 },
];

let direction = "down";

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("main-section__block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    // Check for wall collision
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);

        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";

        return;
    }

    // Check for food consumption
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols),
        };
        blocks[`${food.x}-${food.y}`].classList.add("food");

        snake.unshift(head);

        score += 10;
        scoreElem.innerText = `${score}`;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
            highScoreElem.innerText = `${parseInt(highScore)}`;
        }
    }

    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    snake.unshift(head);
    snake.pop();

    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    });
}

// Start Button Logic
startBtn.addEventListener("click", () => {
    modal.style.display = "none";

    intervalId = setInterval(() => {
        render();
    }, 100);

    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split(":").map(Number);

        if (sec == 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}:${sec < 10 ? "0" + sec : sec}`;
        timeElem.innerText = `${time}`;
    }, 1000);
});

function restartGame() {
    // Reset game state

    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    modal.style.display = "none";
    direction = "down";

    score = 0;
    time = `00:00`;

    scoreElem.innerText = parseInt(score);
    timeElem.innerText = parseInt(time);

    snake = [
        { x: 1, y: 3 },
        { x: 1, y: 4 },
        { x: 1, y: 5 },
    ];

    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
    };

    intervalId = setInterval(() => {
        render();
    }, 100);
}

restartBtn.addEventListener("click", restartGame);

document.addEventListener("keydown", (event) => {
    event.preventDefault();

    if (event.key === "ArrowUp") {
        direction = "up";
    } else if (event.key === "ArrowRight") {
        direction = "right";
    } else if (event.key === "ArrowLeft") {
        direction = "left";
    } else if (event.key === "ArrowDown") {
        direction = "down";
    }
});
