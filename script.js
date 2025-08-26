/* script.js */
const board = document.getElementById('board');
const winnerText = document.getElementById('winner');
let currentPlayer = 'X';
let cells = ['', '', '', '', '', '', '', '', ''];

function createBoard() {
  board.innerHTML = '';
  cells.forEach((value, index) => {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = index;
    cell.textContent = value;
    cell.addEventListener('click', handleClick);
    board.appendChild(cell);
  });
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (cells[index] === '' && !checkWinner()) {
    cells[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    if (checkWinner()) {
      winnerText.textContent = `Player ${currentPlayer} Wins!`;
    } else if (!cells.includes('')) {
      winnerText.textContent = "It's a Draw!";
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
  }
}

function checkWinner() {
  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  return winningCombinations.some(combination => {
    const [a, b, c] = combination;
    return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
  });
}

function resetBoard() {
  cells = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  winnerText.textContent = '';
  createBoard();
}

createBoard();