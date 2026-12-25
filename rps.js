let score = loadScore();

updateScore();

function playGame(playerMove){
    if (!['rock', 'paper', 'scissors'].includes(playerMove)) {
        return;
    }

    const computerMove = pickComputerMove();

    let result = '';

    if(playerMove === 'rock'){

        if(computerMove === 'rock'){
            result = 'Tie';
        }
        else if(computerMove === 'paper'){
            result = 'You Lose';
        }
        else{
            result = 'You Win';
        }

    }

    else if(playerMove === 'paper'){

        if(computerMove === 'rock'){
            result = 'You Win';
        }
        else if(computerMove === 'paper'){
            result = 'Tie';
        }
        else{
            result = 'You Lose';
        }

    }

    else if(playerMove === 'scissors'){

        if(computerMove === 'rock'){
            result = 'You Lose';
        }
        else if(computerMove === 'paper'){
            result = 'You Win';
        }
        else{
            result = 'Tie';
        }

    }

    if(result === 'You Win'){
        score.wins++;
    }
    else if(result === 'You Lose'){
        score.losses++;
    }
    else{
        score.ties++;
    }

    localStorage.setItem('score', JSON.stringify(score));

    document.querySelector('.result').textContent = result;

    const moveDisplay = document.querySelector('.move-display');
    moveDisplay.replaceChildren();

    moveDisplay.append('You ');
    moveDisplay.append(createMoveImage(playerMove));
    moveDisplay.append(createMoveImage(computerMove));
    moveDisplay.append(' Computer');

    updateScore();
}

function updateScore(){
    document.querySelector('.score').textContent =
        `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function resetScore(){
    score = createEmptyScore();
    saveScore();
    document.querySelector('.result').textContent = '';
    document.querySelector('.move-display').replaceChildren();
    updateScore();
}

function createEmptyScore(){
    return { wins: 0, losses: 0, ties: 0 };
}

function loadScore(){
    try {
        const savedScore = JSON.parse(localStorage.getItem('score'));
        if (
            savedScore &&
            Number.isInteger(savedScore.wins) &&
            savedScore.wins >= 0 &&
            Number.isInteger(savedScore.losses) &&
            savedScore.losses >= 0 &&
            Number.isInteger(savedScore.ties) &&
            savedScore.ties >= 0
        ) {
            return savedScore;
        }
    } catch (error) {
        localStorage.removeItem('score');
    }

    return createEmptyScore();
}

function saveScore(){
    localStorage.setItem('score', JSON.stringify(score));
}

function createMoveImage(move){
    const image = document.createElement('img');
    image.src = `${move}.png`;
    image.className = 'moves';
    image.alt = move[0].toUpperCase() + move.slice(1);
    return image;
}

function pickComputerMove(){

    const randomNumber = Math.random();

    if(randomNumber < 1/3){
        return 'rock';
    }
    else if(randomNumber < 2/3){
        return 'paper';
    }
    else{
        return 'scissors';
    }
}