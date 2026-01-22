const choice = ["rock", "paper", "scissor"];
const playerChoiceDisplay = document.getElementById("playerChoice");
const computerChoiceDisplay = document.getElementById("computerChoiceDisplay");
const result = document.getElementById("result");
var playerScoreDisplay = document.getElementById("playerScoreDisplay");
var computerScoreDisplay = document.getElementById("computerScoreDisplay");
let playerScore = 0;
let computerScore = 0;

function letsPlay(choiceOfPlayers) {
  const computersChoices = choice[Math.floor(Math.random() * 3)];
  let resultDisplay = "";

  if (choiceOfPlayers == computersChoices) {
    resultDisplay = "ITS TIE!!";
    result.textContent = resultDisplay;
  } else {
    switch (choiceOfPlayers) {
      case "rock":
        resultDisplay =
          computersChoices === "scissor" ? "YOU WIN" : "YOU LOOSE";
        break;

      case "paper":
        resultDisplay = computersChoices === "rock" ? "YOU WIN" : "YOU LOOSE";
        break;

      case "scissor":
        resultDisplay = computersChoices === "paper" ? "YOU WIN" : "YOU LOOSE";
        break;
    }
  }
  playerChoiceDisplay.textContent = `Player:${choiceOfPlayers}`;
  computerChoiceDisplay.textContent = `Player:${computersChoices}`;
  result.textContent = resultDisplay;

  result.classList.remove("greenText");
  result.classList.remove("redText");


  switch (resultDisplay) {
    case "YOU WIN":
      result.classList.add("greenText");
      playerScore++
      playerScoreDisplay.textContent = `playerScore:${playerScore}`;
      break;

    case "YOU LOOSE":
      result.classList.add("redText");
      computerScore++
      computerScoreDisplay.textContent = `computerScore:${computerScore}`;
      break;
  }

  console.log(result.classList.value)
}
