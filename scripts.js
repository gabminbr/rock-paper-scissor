function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    let numChoice = getRandomInt(3);
    let compChoice;

    if (numChoice == 0){
        compChoice = "rock";
    } else if (numChoice == 1) {
        compChoice = "paper";
    } else {
        compChoice = "scissors";
    }

    return compChoice;
}

function getHumanChoice() {
    return prompt("YOU: ");
}

function playGame() {
    let humanScore = 0;
    let compScore = 0;

    function playRound(humanChoice, compChoice) {
        let human = humanChoice.toLowerCase();
        let computer = compChoice.toLowerCase();

        let winner;
        if ((human === "rock" && computer === "scissors") || (human === "scissors" && computer === "paper") || (human === "paper" && computer === "rock")){
            winner = 0;
        } else if (human === computer) {
            winner = 1;
        } else {
            winner = 2;
        }

        if (winner === 0){
            console.log(`You win! ${human} beats ${computer}`);
            humanScore++;
        } else if (winner === 1) {
            console.log(`Draw!`);
        } else {
            console.log(`You lose! ${computer} beats ${human}`);
            compScore++;
        }
    }
    let humanSelect, compSelect;

    humanSelect = getHumanChoice();
    compSelect = getComputerChoice();
    playRound(humanSelect, compSelect);

    humanSelect = getHumanChoice();
    compSelect = getComputerChoice();
    playRound(humanSelect, compSelect);

    humanSelect = getHumanChoice();
    compSelect = getComputerChoice();
    playRound(humanSelect, compSelect);
    
    humanSelect = getHumanChoice();
    compSelect = getComputerChoice();
    playRound(humanSelect, compSelect);

    humanSelect = getHumanChoice();
    compSelect = getComputerChoice();
    playRound(humanSelect, compSelect);

    if (humanScore > compScore) {
        console.log(`Congratulations! You win the game, score: ${humanScore} x ${compScore}`);
    } else if (compScore > humanScore) {
        console.log(`You lose! The score was ${humanScore} x ${compScore}`)
    } else {
        console.log("DRAW!");
    }
}

playGame();
