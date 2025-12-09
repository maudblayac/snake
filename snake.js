// script.js

var canvas = document.getElementById('game');
var context = canvas.getContext('2d');
var scoreDisplay = document.getElementById('score'); // Récupère l'élément du score

var grid = 16;
var count = 0;
var score = 0; // Nouvelle variable pour le score

var snake = {
  x: 160,
  y: 160,

  dx: grid,
  dy: 0,

  cells: [],
  maxCells: 4
};
var apple = {
  x: 320,
  y: 320
};

// Fonction pour mettre à jour l'affichage du score
function updateScore() {
    scoreDisplay.textContent = 'Score: ' + score;
}

// get random whole numbers in a specific range
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Fonction de réinitialisation du jeu (avec réinitialisation du score)
function resetGame() {
    snake.x = 160;
    snake.y = 160;
    snake.cells = [];
    snake.maxCells = 4;
    snake.dx = grid;
    snake.dy = 0;
    
    // Réinitialisation du score
    score = 0;
    updateScore();

    apple.x = getRandomInt(0, 25) * grid;
    apple.y = getRandomInt(0, 25) * grid;
}

// game loop
function loop() {
  requestAnimationFrame(loop);

  if (++count < 4) {
    return;
  }

  count = 0;
  context.clearRect(0,0,canvas.width,canvas.height);

  // move snake by it's velocity
  snake.x += snake.dx;
  snake.y += snake.dy;

  // wrap snake position horizontally on edge of screen
  if (snake.x < 0) {
    snake.x = canvas.width - grid;
  }
  else if (snake.x >= canvas.width) {
    snake.x = 0;
  }

  // wrap snake position vertically on edge of screen
  if (snake.y < 0) {
    snake.y = canvas.height - grid;
  }
  else if (snake.y >= canvas.height) {
    snake.y = 0;
  }

  // keep track of where snake has been. front of the array is always the head
  snake.cells.unshift({x: snake.x, y: snake.y});

  // remove cells as we move away from them
  if (snake.cells.length > snake.maxCells) {
    snake.cells.pop();
  }

  // draw apple (style Google Snake : rose/orange)
  context.fillStyle = '#ff5722'; // Orange vif
  context.fillRect(apple.x, apple.y, grid-1, grid-1);

  // draw snake one cell at a time (style Google Snake : vert/bleu-vert)
  context.fillStyle = '#4CAF50'; // Vert doux
  snake.cells.forEach(function(cell, index) {

    // drawing 1 px smaller than the grid creates a grid effect
    context.fillRect(cell.x, cell.y, grid-1, grid-1);

    // snake ate apple
    if (cell.x === apple.x && cell.y === apple.y) {
      snake.maxCells++;
      
      // Mise à jour du score
      score += 10; 
      updateScore(); // Afficher le nouveau score

      // canvas is 400x400 which is 25x25 grids
      apple.x = getRandomInt(0, 25) * grid;
      apple.y = getRandomInt(0, 25) * grid;
    }

    // check collision with all cells after this one (modified bubble sort)
    for (var i = index + 1; i < snake.cells.length; i++) {

      // snake occupies same space as a body part. reset game
      if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
        resetGame();
      }
    }
  });
}

// listen to keyboard events to move the snake
document.addEventListener('keydown', function(e) {
  // left arrow key (37)
  if (e.which === 37 && snake.dx === 0) {
    snake.dx = -grid;
    snake.dy = 0;
  }
  // up arrow key (38)
  else if (e.which === 38 && snake.dy === 0) {
    snake.dy = -grid;
    snake.dx = 0;
  }
  // right arrow key (39)
  else if (e.which === 39 && snake.dx === 0) {
    snake.dx = grid;
    snake.dy = 0;
  }
  // down arrow key (40)
  else if (e.which === 40 && snake.dy === 0) {
    snake.dy = grid;
    snake.dx = 0;
  }
});

// Initialisation de l'affichage du score au démarrage
updateScore(); 

// start the game
requestAnimationFrame(loop);