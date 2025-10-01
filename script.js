const buttonEl = document.getElementById("roll-button");
const diceEl = document.getElementById("dice");
const historyEl = document.getElementById("roll-history");

const diceFaces = ["&#9856;", "&#9857;", "&#9858;", "&#9859;", "&#9860;", "&#9861;"];

function rollDice() {
  // Random 1–6
  const roll = Math.floor(Math.random() * 6);

  // Show dice face
  diceEl.innerHTML = diceFaces[roll];

  // Add to history
  const li = document.createElement("li");
  li.innerHTML = `Roll: <span>${diceFaces[roll]}</span>`;
  historyEl.appendChild(li);
}

buttonEl.addEventListener("click", () => {
  // Animation start
  diceEl.classList.add("roll-animation");

  // After 1s animation -> remove class & roll dice
  setTimeout(() => {
    diceEl.classList.remove("roll-animation");
    rollDice();
  }, 1000);
});
const histroyEL=document.getElementById("history");
