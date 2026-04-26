<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body { margin:0; background:black; overflow:hidden; }
canvas { display:block; margin:auto; background:#111; }
</style>
</head>
<body>
<canvas id="game"></canvas>
<script>
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 400;

let snake = [{x:200,y:200}];
let dx = 20, dy = 0;
let food = {x:100,y:100};

document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && dy === 0){dx=0;dy=-20;}
  if (e.key === "ArrowDown" && dy === 0){dx=0;dy=20;}
  if (e.key === "ArrowLeft" && dx === 0){dx=-20;dy=0;}
  if (e.key === "ArrowRight" && dx === 0){dx=20;dy=0;}
});

function game(){
  ctx.fillStyle="black";
  ctx.fillRect(0,0,400,400);

  let head = {x: snake[0].x + dx, y: snake[0].y + dy};
  snake.unshift(head);

  if(head.x === food.x && head.y === food.y){
    food = {
      x: Math.floor(Math.random()*20)*20,
      y: Math.floor(Math.random()*20)*20
    };
  } else {
    snake.pop();
  }

  ctx.fillStyle="lime";
  snake.forEach(s => ctx.fillRect(s.x,s.y,20,20));

  ctx.fillStyle="red";
  ctx.fillRect(food.x,food.y,20,20);
}

setInterval(game,100);
</script>
</body>
</html>

<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Game</title>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      background: black;
      overflow: hidden;
    }
  </style>
</head>
<body>

<script src="game.js"></script>

</body>
</html>
