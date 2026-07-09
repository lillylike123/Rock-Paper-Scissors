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

function showRandomEvent() {
    const events = [
        "You're doing great... I think!",
        "Woah... nice umm game...",
        "Hey you click a lot... it's annoying.",
        "Come on, why stopping am I BOTHERING YOU...",
        "RANDOM RANDOM RANDOM MWAHAHAH!"
    ];

    const div = document.createElement('div');
    div.innerText = events[Math.floor(Math.random() * events.length)];


    div.style.setProperty('position', 'fixed', 'important');
    div.style.setProperty('top', (Math.random() * 80) + 'vh', 'important');
    div.style.setProperty('left', (Math.random() * 80) + 'vw', 'important');
    div.style.setProperty('background-color', `hsl(${Math.random() * 360}, 70%, 80%)`, 'important');
    div.style.setProperty('padding', (Math.random() * 20 + 10) + 'px', 'important');
    div.style.setProperty('border', '3px solid black', 'important');
    div.style.setProperty('font-size', (Math.random() * 20 + 15) + 'px', 'important');
    div.style.setProperty('z-index', '1000', 'important');
    div.style.setProperty('transform', `rotate(${Math.random() * 40 - 20}deg)`, 'important');
    div.style.setProperty('border-radius', '10px', 'important');

    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 5000); 
}

setInterval(showRandomEvent, 10000);