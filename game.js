const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
highScoreEl.textContent = highScore;

let snake = [];
let food = {};
let direction = 'right';
let gameLoop;
let isRunning = false;

function init() {
    snake = [{x:10,y:10},{x:9,y:10},{x:8,y:10}];
    score = 0;
    direction = 'right';
    scoreEl.textContent = score;
    placeFood();
    draw();
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    for(let s of snake) if(s.x===food.x && s.y===food.y) placeFood();
}

function draw() {
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    snake.forEach((s,i) => {
        ctx.fillStyle = i===0?'#00ff88':'#00aa55';
        ctx.beginPath();
        ctx.roundRect(s.x*gridSize+1,s.y*gridSize+1,gridSize-2,gridSize-2,5);
        ctx.fill();
    });
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(food.x*gridSize+10,food.y*gridSize+10,8,0,Math.PI*2);
    ctx.fill();
}

function moveSnake() {
    const head = {...snake[0]};
    if(direction==='up') head.y--;
    if(direction==='down') head.y++;
    if(direction==='left') head.x--;
    if(direction==='right') head.x++;
    if(head.x<0||head.x>=tileCount||head.y<0||head.y>=tileCount||snake.some(s=>s.x===head.x&&s.y===head.y)){
        isRunning=false;clearInterval(gameLoop);alert('游戏结束！得分:'+score);return;
    }
    snake.unshift(head);
    if(head.x===food.x&&head.y===food.y){score+=10;scoreEl.textContent=score;placeFood();}
    else snake.pop();
    draw();
}

function startGame(){if(!isRunning){init();isRunning=true;gameLoop=setInterval(moveSnake,100);}}
function restartGame(){isRunning=false;clearInterval(gameLoop);init();}

document.addEventListener('keydown',e=>{
    if(e.key==='ArrowUp'&&direction!=='down') direction='up';
    if(e.key==='ArrowDown'&&direction!=='up') direction='down';
    if(e.key==='ArrowLeft'&&direction!=='right') direction='left';
    if(e.key==='ArrowRight'&&direction!=='left') direction='right';
});

startBtn.addEventListener('click',startGame);
restartBtn.addEventListener('click',restartGame);
init();
