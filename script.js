let playerScore = 0;
let cpuScore = 0;

function playRound(playerChoice) {
    const options = ['rock', 'paper', 'scissors'];
    const cpuChoice = options[Math.floor(Math.random() * 3)];
    const resultDisplay = document.getElementById('result-message');

    if (playerChoice === cpuChoice) {
        resultDisplay.innerText = `It's a tie! Both chose ${playerChoice}.`;
    } else if (
        (playerChoice === 'rock' && cpuChoice === 'scissors') ||
        (playerChoice === 'paper' && cpuChoice === 'rock') ||
        (playerChoice === 'scissors' && cpuChoice === 'paper')
    ) {
        playerScore++;
        document.getElementById('player-score').innerText = playerScore;
        resultDisplay.innerText = `You win! ${playerChoice} beats ${cpuChoice}.`;
    } else {
        cpuScore++;
        document.getElementById('cpu-score').innerText = cpuScore;
        resultDisplay.innerText = `You lose! ${cpuChoice} beats ${playerChoice}.`;
    }
}

function resetGame() {
    playerScore = 0;
    cpuScore = 0;
    document.getElementById('player-score').innerText = '0';
    document.getElementById('cpu-score').innerText = '0';
    document.getElementById('result-message').innerText = 'Game reset. Choose your weapon!';
}