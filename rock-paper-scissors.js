
let userScore = 0;
let computerScore = 0;

const choices = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

function playGame(userChoice) {

    const computerOptions = ["rock", "paper", "scissors"];

    const computerChoice = computerOptions[
        Math.floor(Math.random() * computerOptions.length)
    ];

    const userDisplay = document.getElementById("user-choice");
    const computerDisplay = document.getElementById("computer-choice");
    const result = document.getElementById("result");

    userDisplay.textContent = choices[userChoice];
    computerDisplay.textContent = choices[computerChoice];

    result.className = "result";

    if (userChoice === computerChoice) {

        result.textContent = "It's a Draw!";
        result.classList.add("draw");

    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {

        userScore++;

        result.textContent = "Congratulations! You Win!";
        result.classList.add("win");

    } else {

        computerScore++;

        result.textContent = "Computer Wins! Try Again!";
        result.classList.add("lose");

    }

    document.getElementById("user-score").textContent = userScore;
    document.getElementById("computer-score").textContent = computerScore;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("user-score").textContent = 0;
    document.getElementById("computer-score").textContent = 0;

    document.getElementById("user-choice").textContent = "❔";
    document.getElementById("computer-choice").textContent = "❔";

    const result = document.getElementById("result");

    result.textContent = "Make Your Choice!";
    result.className = "result";
}

document.getElementById("year").textContent =
    new Date().getFullYear();
