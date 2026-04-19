const grid = document.getElementById("grid");
let cells = [];

// Default unsolved Sudoku
let defaultBoard = [
  [7,8,0,4,0,0,1,2,0],
  [6,0,0,0,7,5,0,0,9],
  [0,0,0,6,0,1,0,7,8],
  [0,0,7,0,4,0,2,6,0],
  [0,0,1,0,5,0,9,3,0],
  [9,0,4,0,6,0,0,0,5],
  [0,7,0,3,0,0,0,1,2],
  [1,2,0,0,0,7,4,0,0],
  [0,4,9,2,0,6,0,0,7]
];

// Create grid
for (let i = 0; i < 81; i++) {
  let input = document.createElement("input");
  input.disabled = true; // no user input
  grid.appendChild(input);
  cells.push(input);
}

// Show initial puzzle
function loadBoard(board) {
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      let val = board[i][j];
      cells[i * 9 + j].value = val === 0 ? "" : val;
    }
  }
}

// Set value
function setCell(row, col, value) {
  cells[row * 9 + col].value = value === 0 ? "" : value;
}

// Validate
function isValid(board, num, row, col) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num || board[i][col] === num) return false;
  }

  let br = Math.floor(row / 3) * 3;
  let bc = Math.floor(col / 3) * 3;

  for (let i = br; i < br + 3; i++) {
    for (let j = bc; j < bc + 3; j++) {
      if (board[i][j] === num) return false;
    }
  }

  return true;
}

// Store steps
let steps = [];

function solve(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, num, row, col)) {
            board[row][col] = num;
            steps.push({ row, col, num });

            if (solve(board)) return true;

            board[row][col] = 0;
            steps.push({ row, col, num: 0 });
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Animate solving
async function animateSteps() {
  for (let step of steps) {
    let index = step.row * 9 + step.col;

    cells[index].classList.add("active");
    setCell(step.row, step.col, step.num);

    await new Promise(r => setTimeout(r, 120));

    cells[index].classList.remove("active");
  }

  document.getElementById("status").innerText = "Solved ✅";
}

// Solve button
function solveSudoku() {
  steps = [];

  // Deep copy of board
  let board = JSON.parse(JSON.stringify(defaultBoard));

  document.getElementById("status").innerText = "Solving...";

  solve(board);
  animateSteps();
}

// Load initial puzzle on page load
loadBoard(defaultBoard);