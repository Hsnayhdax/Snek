const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");

const box = 15;
const gridCount = canvas.width / box;

let snake, food, d, score, gameLoop;

function initGame() {
  snake = [{ x: 10 * box, y: 10 * box }];
  food = spawnFood();
  d = "RIGHT";
  score = 0;
  scoreElement.innerText = "Score: " + score;
  restartBtn.style.display = "none";
  
  if (gameLoop) clearInterval(gameLoop);
  gameLoop = setInterval(draw, 100);
}

function spawnFood() {
  return {
    x: Math.floor(Math.random() * gridCount) * box,
    y: Math.floor(Math.random() * gridCount) * box
  };
}

document.addEventListener("keydown", direction);
restartBtn.addEventListener("click", initGame);

function direction(event) {
  if (event.keyCode == 37 && d != "RIGHT") d = "LEFT";
  else if (event.keyCode == 38 && d != "DOWN") d = "UP";
  else if (event.keyCode == 39 && d != "LEFT") d = "RIGHT";
  else if (event.keyCode == 40 && d != "UP") d = "DOWN";
}

function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x == array[i].x && head.y == array[i].y) return true;
  }
  return false;
}

function draw() {
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i == 0 ? "#4caf50" : "#81c784";
    ctx.fillRect(snake[i].x, snake[i].y, box - 1, box - 1);
  }

  ctx.fillStyle = "#ff5252";
  ctx.fillRect(food.x, food.y, box - 1, box - 1);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (d == "LEFT") snakeX -= box;
  if (d == "UP") snakeY -= box;
  if (d == "RIGHT") snakeX += box;
  if (d == "DOWN") snakeY += box;

  if (snakeX == food.x && snakeY == food.y) {
    score++;
    scoreElement.innerText = "Score: " + score;
    food = spawnFood();
  } else {
    snake.pop();
  }

  let newHead = { x: snakeX, y: snakeY };

  if (
    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= canvas.width ||
    snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(gameLoop);
    restartBtn.style.display = "inline-block";
    return;
  }

  snake.unshift(newHead);
}

initGame();
