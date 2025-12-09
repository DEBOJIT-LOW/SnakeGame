const board = document.querySelector('.board')
const highScoreElement = document.querySelector('#highScore')
const ScoreElement = document.querySelector('#score')
const TimeElement = document.querySelector('#time')
const startGameModal = document.querySelector('.start-game')
const modalElement = document.querySelector('.modal')
const startGameButton = document.querySelector('.btnStart')
const restartGameModal = document.querySelector('.restart-game')
const restartGameButton = document.querySelector('.btnRestart')
const cols = Math.floor(board.clientWidth / 40)
const rows = Math.floor(board.clientHeight / 40)

// for (let i = 0; i < rows * cols; i++) {
//     const block = document.createElement('div')
//     block.classList.add('block')
//     board.appendChild(block);
// }



let blocks = []
for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        const block = document.createElement('div')
        block.classList.add('block')
        board.appendChild(block);
        // let coords = block.innerHTML = i + ',' + j;
        blocks[`${i},${j}`] = block
    }
}

let snake = [{ x: 1, y: 2 }]
let direction = "right"
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
let score = 0
let highScore = localStorage.getItem('highScore') || 0
highScoreElement.innerHTML = highScore
let time = '00:00'
let intervalId = null;
let timerId = null;
function render() {
    let head = null
    blocks[`${food.x},${food.y}`].classList.add("food")

    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }
    else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        // alert("Game Over!")
        clearInterval(intervalId)
        modalElement.style.display = 'flex'
        startGameModal.style.display = 'none'
        restartGameModal.style.display = 'flex'
        score = 0
        ScoreElement.innerHTML = score

        return;
    }

    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x},${food.y}`].classList.remove("food")
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
        snake.unshift(head)
        score += 10;
        if (score > highScore) {
            highScore = score
            highScoreElement.innerHTML = highScore
            localStorage.setItem('highScore', highScore.toString())
        }
        ScoreElement.innerHTML = score
    }
    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.remove("fill")
    });
    snake.unshift(head)
    snake.pop()
    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.add("fill")
    });

}

// intervalId = setInterval(() => {

//     // render()
// }, 250);

startGameButton.addEventListener('click', () => {
    modalElement.style.display = 'none'
    intervalId = setInterval(() => {
        render()
    }, 250);
    timerId = setInterval(() => {
        let min = Number(time.split(':')[0])
        let sec = Number(time.split(':')[1])
        if (sec === 59) {
            sec = 0;
            min += 1;
        }
        else {
            sec += 1;
        }
        time = `${min.toString()}:${sec.toString()}`
        if (modalElement.style.display === 'none')
            TimeElement.innerHTML = time
    }, 1000);
})

restartGameButton.addEventListener('click', restartGame)

function restartGame() {

    blocks[`${food.x},${food.y}`].classList.remove('food')
    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.remove('fill')
    })

    modalElement.style.display = 'none'

    snake = [{ x: 1, y: 2 }]
    direction = "right"
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    time = '00:00'
    TimeElement.innerHTML = time
    intervalId = setInterval(() => {
        render()
    }, 250);
}

addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        if (direction != 'down')
            direction = 'up'
    }
    else if (event.key === 'ArrowDown') {
        if (direction != 'up')
            direction = "down"
    }
    else if (event.key === 'ArrowLeft') {
        if (direction != 'right')
            direction = "left"
    }
    else if (event.key === 'ArrowRight') {
        if (direction != 'left')
            direction = "right"
    }

})