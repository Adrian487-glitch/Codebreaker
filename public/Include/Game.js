// Hemmelig kode lagres som string
let secret = "";

const CODE_LENGTH = 3;
const MAX_DIGIT = 9;

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeSecret(len = CODE_LENGTH) {
  let arr = [];
  console.log(typeof arr);

  for (let i = 0; i < len; i++) {
    const digit = String(randInt(0, MAX_DIGIT));

    if (!arr.includes(digit)) {
      arr.push(digit);
    } else {
      i--;
    }
  }

  return arr.join("");
}

// DOM-elementer
const guessInput = document.getElementById("guess");
const btnGuess = document.getElementById("btn-guess");
const btnNew = document.getElementById("btn-new");
const logEl = document.getElementById("log");

function addLog(msg) {
  const li = document.createElement("li");
  li.textContent = msg;
  logEl.appendChild(li);
}

function newGame() {
  secret = makeSecret();
  logEl.innerHTML = "";
  addLog("Ny hemmelig kode generert. Lykke til!");

  console.log("DEBUG: hemmelig kode =", secret);
  console.log(typeof secret);
  console.log(typeof CODE_LENGTH);
}

btnGuess.addEventListener("click", () => {
  const g = guessInput.value.trim();
  addLog(`Du gjetter: ${g}`);
});

btnNew.addEventListener("click", newGame);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", newGame);
} else {
  newGame();
}
