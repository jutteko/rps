
// computer kiest
function getComputerChoice (){
    const numberChoise = Math.floor((Math.random()*3));
    
    switch (numberChoise){
        case 0: return 'rock';
        case 1: return 'paper';
        case 2: return 'scissors';
    }
}
// gebruiker kiest
function getHumanChoice(){
const humanChoise = prompt('Write rock, paper or scissors');
return humanChoise.toLowerCase();
}

// 1 ronde
function playRound(computerChoise,humanChoise){
if(computerChoise === humanChoise){
    return `It's a tie you both chose ${humanChoise}`;
}
else if(computerChoise === 'rock' && humanChoise==='scissors' || computerChoise === 'paper' && humanChoise==='rock' || computerChoise === 'scissors' && humanChoise==='paper'){
    computerScore++;
    return `Computer wins ${computerChoise} against ${humanChoise}`;
}
else{
    humanScore++;
return `You win ${humanChoise} against ${computerChoise}`;    
}
}

//een spelletje van 5 rondes
// de tellers op nul
let computerScore = 0 ;
let humanScore = 0;

// 5 keer loopen

for(let i = 0; i<5;i++){
    const computerKeuze = getComputerChoice();
    const humanKeuze = getHumanChoice();
    console.log(playRound(computerKeuze,humanKeuze));
    console.log(`computer: ${computerScore} points | you: ${humanScore} points`)
}

