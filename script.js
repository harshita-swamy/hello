const board = document.getElementById("gameBoard");
const movesCounter = document.getElementById("moves");
const message = document.getElementById("message");

const cardsArray = ["🍎","🍌","🍒","🍇","🍉","🍍","🍎","🍌","🍒","🍇","🍉","🍍"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    const shuffled = shuffle(cardsArray);
    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerText = "";
        card.dataset.symbol = symbol;
        card.addEventListener("click", flipCard);
        board.appendChild(card);
    });
}

function flipCard(e) {
    const card = e.target;

    if(card === firstCard || lockBoard || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    card.innerText = card.dataset.symbol;

    if(!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    lockBoard = true;
    moves++;
    movesCounter.innerText = moves;

    checkMatch();
}

function checkMatch() {
    if(firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard = null;
        secondCard = null;
        lockBoard = false;
        matchedPairs++;
        if(matchedPairs === cardsArray.length / 2) {
            message.innerText = `🎉 You won in ${moves} moves!`;
        }
    } else {
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            firstCard.innerText = "";
            secondCard.classList.remove("flipped");
            secondCard.innerText = "";
            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 1000);
    }
}

createBoard();
