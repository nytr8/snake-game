let board = document.querySelector(".board");
let startPage = document.querySelector(".start-over");
let startBtn = document.querySelector(".start-btn");
let endBtn = document.querySelector(".end-btn");
let start = document.querySelector(".start");
let end = document.querySelector(".end");

let highscoreId = document.querySelector(".highscore");
let scoreId = document.querySelector(".score");
let timeId = document.querySelector(".time");

let time = `00-00`;
let highscore = localStorage.getItem("highscore") || 0;
highscoreId.innerText = highscore;
let score = 0;

let cubeHeight = 80;
let cubeWidth = 80;

let cols = Math.floor(board.clientWidth / cubeWidth);
let rows = Math.floor(board.clientHeight / cubeHeight);

let blocks = [];
let snake = [
  {
    x: 2,
    y: 4,
  },
];
let direction = "right";

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
let rndrIntervl = null;
let timeIntrvl = null;

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    let cubes = document.createElement("div");
    cubes.classList.add("cubes");
    board.appendChild(cubes);
    // cubes.innerText = `${row}:${col}`;
    blocks[`${row}-${col}`] = cubes;
  }
}

//render game
function render() {
  let head = null;

  // fod render
  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    // alert("game over");
    clearInterval(rndrIntervl);
    startPage.style.display = "flex";
    end.style.display = "block";
    start.style.display = "none";
  }

  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);

    score += 10;
    scoreId.innerText = score;

    if (score > highscore) {
      highscore = score;
      localStorage.setItem("highscore", highscore.toString());
    }
  }

  // snake.forEach((segment) => {
  //   blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  // });
  snake.forEach((part) => {
    blocks[`${part.x}-${part.y}`].classList.remove("head", "tail");
  });

  // 1. Remove all old classes
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove(
      "fill",
      "head",
      "tail"
    );
  });

  // 2. Update snake body
  snake.unshift(head);
  snake.pop();

  // 3. Add fill class to all snake parts
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });

  // 4. Add head class
  let headSegment = snake[0];
  blocks[`${headSegment.x}-${headSegment.y}`].classList.add("head");

  // 5. Add tail class
  let tailSegment = snake[snake.length - 1];
  blocks[`${tailSegment.x}-${tailSegment.y}`].classList.add("tail");
}

//start game btn
startBtn.addEventListener("click", (e) => {
  startPage.style.display = "none";
  rndrIntervl = setInterval(() => {
    render();
  }, 300);

  timeIntrvl = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);
    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }

    time = `${min}-${sec}`;
    timeId.innerText = time;
  }, 1000);
});

// restart game btn
endBtn.addEventListener("click", restart);

// restart fuction
function restart() {
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  startPage.style.display = "none";
  score = 0;
  time = `00-00`;
  scoreId.innerText = score;
  highscoreId.innerText = highscore;

  snake = [
    {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    },
  ];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  direction = "down";

  rndrIntervl = setInterval(() => {
    render();
  }, 300);
}

//key press game handle
addEventListener("keydown", (keys) => {
  if (keys.key === "ArrowLeft") {
    direction = "left";
  } else if (keys.key === "ArrowRight") {
    direction = "right";
  } else if (keys.key === "ArrowDown") {
    direction = "down";
  } else if (keys.key === "ArrowUp") {
    direction = "up";
  }
});
