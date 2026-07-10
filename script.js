console.log("Just Checking!");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const randomNumber = Math.floor(Math.random()*3);
    if (randomNumber === 0) {
        return "rock";
        // console.log("Rock");
    } else if (randomNumber === 1){
        return "paper";
        // console.log("Paper");
    } else {
        // console.log("Scissor");
        return "scissor";
    }
}
// getComputerChoice();

function getHumanChoice(){
    let choices = prompt("Rock, Paper or Scissor ?", "");
    let threeChoices = choices.toLowerCase();
    // alert(choices);
    if (threeChoices === "rock"){
        return "rock";
        // console.log("Rock");
    } else if (threeChoices === "paper"){
        return "paper";
        // console.log("Paper");
    } else if (threeChoices === "scissor"){
        return "scissor";
        // console.log("Scissor");
    } else{
        return "Invalid Choice! Please enter the correct choice";
        // console.log("Invalid Choice! Please enter the correct choice");
    }
}
// getHumanChoice();

function playRound(humanChoice, computerChoice){
    if (humanChoice === "rock" && computerChoice === "scissor"){
        // return "You Win! Rock beats Scissor";
        console.log("You Win! Rock beats Scissor");
        humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "paper"){
        // return "You Lost! Paper beats Rock";
        console.log("You Lost! Paper beats Rock");
        computerScore++;
    } else if (humanChoice === "rock" && computerChoice === "rock"){
        console.log("It's a tie! So knock it off and go for another round");
        // return "It's a tie! So knock it off and go for another round";
    } else if (humanChoice === "paper" && computerChoice === "scissor"){
        // return "You Lost! Scissor beats Paper";
        console.log("You Lost! Scissor beats Paper");
        computerScore++;
    } else if(humanChoice === "paper" && computerChoice === "rock"){
        // return "You Win! Paper beats Rock";
        console.log("You Win! Paper beats Rock");
        humanScore++;
    } else if(humanChoice === "paper" && computerChoice === "paper"){
        // return "It's a tie! So knock it off and go for another round";
        console.log("It's a tie! So knock it off and go for another round");
    } else if(humanChoice === "scissor" && computerChoice === "paper"){
        // return "You Win! Scissor beats Paper";
        console.log("You Win! Scissor beats Paper");
        humanScore++;
    } else if(humanChoice === "scissor" && computerChoice === "rock"){
        // return "You Lost! Rock beats Scissor";
        console.log("You Lost! Rock beats Scissor");
        computerScore++;
    } else if(humanChoice === "scissor" && computerChoice === "scissor"){
        // return "It's a tie! So knock it off and go for another round";
        console.log("It's a tie! So knock it off and go for another round");
    } else {
        // return "Try to enter valuable value rather than just playing around";
        console.log("Don't play around!");
    }
    console.log(`Your Score ${humanScore}`);
    console.log(`Computer Score ${computerScore}`);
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
//     if(humanScore > computerScore){
//             console.log("Congrates Human! You won the game");
//         } else if(humanScore === computerScore){
//             console.log("It's a tie!")
//            } else {
//             console.log("Congrates Computer! You won the game");
//         }
// }
// playGames();


const buttonContainer = document.querySelector("#buttonContainer");

buttonContainer.addEventListener("click", (e) => {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
});
