const board = document.querySelector("#board");
const SIZE = 10;          
const MINES = 10;         
const TOTAL = SIZE * SIZE;
const divs = [];          
const minePosition = new Set(); 

//  Створює поле і міни
function render() {
  for (let i = 0; i < TOTAL; i++) {
    const tile = document.createElement('div');
    tile.addEventListener('click', () => onLeftClick(i));      
    tile.addEventListener('contextmenu', (e) => onRightClick(e, i)); 
    board.appendChild(tile);
    divs.push(tile); 
  }
  placeMines(); 
}

// Рандомно розставляє міни 
function placeMines() {
  while (minePosition.size < MINES) {
    const randomVal = Math.floor(Math.random() * TOTAL);
    minePosition.add(randomVal);
  }
  console.log(minePosition);
}

//  Обробка кліку відкриття клітинки
function onLeftClick(idx) {
  const tile = divs[idx];
  if (tile.classList.contains("revealed") || tile.textContent === "🚩") return;

  tile.classList.add("revealed");

  if (minePosition.has(idx)) {
    tile.classList.add("mine");
    tile.textContent = "💣";
    alert("💥 Гра закінчена!");
    revealAllMines();
    return;
  }


  const neighbors = getNeighbors(idx);
  const minesAround = neighbors.filter(n => minePosition.has(n)).length;

 
  if (minesAround > 0) {
    tile.textContent = minesAround;
  } else {
    neighbors.forEach(n => onLeftClick(n));
  }
  checkWin();
}

// Обробка кліку ставимо прапорець
function onRightClick(e, idx) {
  e.preventDefault();
  const tile = divs[idx];

  if (tile.classList.contains("revealed")) return; 

  
  if (tile.textContent === "🚩") {
    tile.textContent = ""; 
  } else {
    tile.textContent = "🚩"; 
  }
}

//  Відкриває всі міни після поразки 
function revealAllMines() {
  minePosition.forEach(idx => {
    const tile = divs[idx];
    tile.classList.add("mine");
    tile.textContent = "💣";
  });
}

// Знаходить сусідів клітинки 
function getNeighbors(idx) {
  const neighbors = [];
  const row = Math.floor(idx / SIZE);
  const col = idx % SIZE;

  const directions = [
    [-1, -1], [-1, 0], [-1, +1],
    [0, -1],           [0, +1],
    [+1, -1], [+1, 0], [+1, +1]
  ];

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;

    if (newRow >= 0 && newRow < SIZE && newCol >= 0 && newCol < SIZE) {
      const newIdx = newRow * SIZE + newCol;
      neighbors.push(newIdx);
    }
  }

  return neighbors;
}

//  Перевірка виграшу 
function checkWin() {
  const revealedCount = divs.filter(tile => tile.classList.contains("revealed")).length;
  if (revealedCount === TOTAL - MINES) {
    alert("🎉 Вітаю! Ти виграв!");
    revealAllMines();
  }
}


render(); 
