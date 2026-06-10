let score = JSON.parse(localStorage.getItem('score')) || 
        {
            wins : 0,
            losses : 0,
            ties : 0
        };

updateScore();

/*if(score === null){
    score={
        wins : 0,
        losses : 0,
        ties : 0
    }
}
*/

function pickComputerMove(){
    const RandomNumber = Math.random();
    let computerMove='';

    
    if(RandomNumber < 1/3){
        computerMove='rock';
    }
    else if(RandomNumber >= 1/3 && RandomNumber < 2/3){
        computerMove='paper';
    }
    else{
        computerMove='scissors';
    }

    return computerMove;

}

function playGame(playerMove){

    const computerMove =pickComputerMove();

    let result='';
    if(playerMove=='scissors'){

        if(computerMove === 'rock'){
            result = 'You lose';
        }
        else if(computerMove === 'paper'){
            result = 'You win';
        }
        else if(computerMove === 'scissors'){
            result = 'Tie';
        }
    }

    else if(playerMove=='rock'){
        if(computerMove === 'rock'){
            result = 'Tie';
        }
        else if(computerMove === 'paper'){
            result = 'You lose';
        }
        else if(computerMove === 'scissors'){
            result = 'You win';
        }
    } 

    else if(playerMove=='paper'){
        if(computerMove === 'rock'){
            result = 'You win';
        }
        else if(computerMove === 'paper'){
            result = 'Tie';
        }
        else if(computerMove === 'scissors'){
            result = 'You lose';
        }
    }

    if(result === 'You win') score.wins++;
    else if(result === 'You lose') score.losses++;
    else score.ties++;

    localStorage.setItem('score', JSON.stringify(score));

    updateScore();

    document.querySelector('.Js-result')
        .innerHTML = result;

    document.querySelector('.Js-moves')
        .innerHTML = `You
<img src="images/${playerMove}-emoji.png" class="move-icons">
<img src="images/${computerMove}-emoji.png" class="move-icons">
Computer `;
    
}

function updateScore(){
    document.querySelector('.Js-score')
        .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;

}