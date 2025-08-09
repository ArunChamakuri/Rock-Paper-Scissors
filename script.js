const Rock_img = document.getElementById("Rock");
const Paper_img = document.getElementById("Paper");
const Scissors_img = document.getElementById("Scissors");

const userImg = document.getElementById("user-img");
const compImg = document.getElementById("comp-img");
const resultMsg = document.getElementById("resultMsg");

const getComputerChoice = () => {
  const choices = ["Rock", "Paper", "Scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
};

const determineWinner = (user, comp) => {
  if (user === comp) return "It's a Draw!";
  if (
    (user === "Rock" && comp === "Scissors") ||
    (user === "Paper" && comp === "Rock") ||
    (user === "Scissors" && comp === "Paper")
  ) {
    return "You Won!";
  }
  return "You Lose!";
};

const playGame = (userChoice) => {
  // Set user image
  userImg.src = `${userChoice.toLowerCase()}.png`;

  // Set computer image
  const compChoice = getComputerChoice();
  compImg.src = `${compChoice.toLowerCase()}.png`;

  // Determine result
  const result = determineWinner(userChoice, compChoice);
  resultMsg.textContent = result;
};

// Add event listeners
Rock_img.addEventListener("click", () => playGame("Rock"));
Paper_img.addEventListener("click", () => playGame("Paper"));
Scissors_img.addEventListener("click", () => playGame("Scissors"));
