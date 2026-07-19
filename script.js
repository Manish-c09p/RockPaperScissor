console.log("Just Checking!");

let humanS = 0;
let computerS = 0;
let updateRound = 0;


function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0) {
        return "rock";
    } else if (randomNumber === 1) {
        return "paper";
    } else {
        return "scissor";
    }
}

const buttonContainer = document.querySelector("#buttonContainer");
const rock = document.querySelector("#rock");
const paper = document.querySelector("#paper");
const scissor = document.querySelector("#scissor");

// Code below is basically the human choice

rock.addEventListener("click", () => {
    const computersChoice = getComputerChoice();
    playRound("rock", computersChoice);
});
paper.addEventListener("click", () => {
    const computersChoice = getComputerChoice();
    playRound("paper", computersChoice);
});
scissor.addEventListener("click", () => {
    const computersChoice = getComputerChoice();
    playRound("scissor", computersChoice);
});


const humanScore = document.querySelector("#humanScore");
const computerScore = document.querySelector("#computerScore");
const message = document.querySelector("#message");
const winner = document.querySelector("#winner");

function updateScore(){
    humanScore.textContent = `Human Score: ${humanS}`;
    computerScore.textContent = `Computer Score: ${computerS}`;
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === "rock" && computerChoice === "scissor") {
        message.textContent = "You Win! Rock beats Scissor";
        console.log("You Win! Rock beats Scissor");
        humanS++;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        message.textContent = "You Lost! Paper beats Rock";
        console.log("You Lost! Paper beats Rock");
        computerS++;
    } else if (humanChoice === "rock" && computerChoice === "rock") {
        console.log("It's a tie! So knock it off and go for another round");
        message.textContent = "It's a tie! So knock it off and go for another round";
    } else if (humanChoice === "paper" && computerChoice === "scissor") {
        message.textContent = "You Lost! Scissor beats Paper";
        console.log("You Lost! Scissor beats Paper");
        computerS++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
        message.textContent = "You Win! Paper beats Rock";
        console.log("You Win! Paper beats Rock");
        humanS++;
    } else if (humanChoice === "paper" && computerChoice === "paper") {
        message.textContent = "It's a tie! So knock it off and go for another round";
        console.log("It's a tie! So knock it off and go for another round");
    } else if (humanChoice === "scissor" && computerChoice === "paper") {
        message.textContent = "You Win! Scissor beats Paper";
        console.log("You Win! Scissor beats Paper");
        humanS++;
    } else if (humanChoice === "scissor" && computerChoice === "rock") {
        message.textContent = "You Lost! Rock beats Scissor";
        console.log("You Lost! Rock beats Scissor");
        computerS++;
    } else {
        message.textContent = "It's a tie! So knock it off and go for another round";
        console.log("It's a tie! So knock it off and go for another round");
    }

    console.log(`Your Score ${humanS}`);
    console.log(`Computer Score ${computerS}`);
    updateScore();

    updateRound++;

    if (updateRound >= 5){
        message.textContent = "Game Over! Boy";
        if(humanS > computerS){
            winner.textContent = `You Won! Your Score: ${humanS} and Computer Score: ${computerS}`;
        } else if(computerS > humanS) {
            winner.textContent = `Better luck next time! Computer Score: ${computerS} and Your Score: ${humanS}`;
        } else {
            winner.textContent = "It's a tie!";
        }
    }

}

// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();

// playRound(humanSelection, computerSelection);

// function playGames(){
//     for (let i = 0; i < 5; i++){
//         const humanSelection = getHumanChoice();
//         const computerSelection = getComputerChoice();
//         playRound(humanSelection, computerSelection);
//     }
//     console.log("RESULT:");
//     if(humanS > computerS){
//             console.log("Congrates Human! You won the game");
//         } else if(humanS === computerS){
//             console.log("It's a tie!")
//            } else {
//             console.log("Congrates Computer! You won the game");
//         }
// }
// playGames();


// buttonContainer.addEventListener("click", (e) => {
//     const humanSelection = getHumanChoice();
//     const computerSelection = getComputerChoice();

//     playRound(humanSelection, computerSelection);
// });


