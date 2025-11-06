function playRPS(playerChoice) {
    const options = ["Rock", "Paper", "Scissors"];

    const computerChoice = options[Math.floor(Math.random() * options.length)];

    console.log("Player chose:", playerChoice);
    console.log("Computer chose:", computerChoice);

    if (playerChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {
        return "Player wins!";
    } else {
        return "Computer wins!";
    }
}

console.log(playRPS("Rock"));
console.log(playRPS("Paper"));
console.log(playRPS("Scissors"));
