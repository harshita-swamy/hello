const board = document.getElementById("gameBoard");
const movesCounter = document.getElementById("moves");
const message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;

// Emoji cards
const cardsArray = ["🍎","🍌","🍒","🍇","🍉","🍍","🍎","🍌","🍒","🍇","🍉","🍍"];

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    const shuffled = shuffle([...cardsArray]);

    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");

        // Store symbol in dataset
        card.dataset.symbol = symbol;

        // Hide content initially
        card.innerHTML = "";  

        card.addEventListener("click", flipCard);
        board.appendChild(card);
    });
}

function flipCard(e) {
    const card = e.currentTarget;

    if (card === firstCard || lockBoard || card.classList.contains("flipped"))
        return;

    // Show emoji when clicked
    card.innerHTML = card.dataset.symbol;
    card.classList.add("flipped");

    if (!firstCard) {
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
    const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {
        firstCard = null;
        secondCard = null;
        lockBoard = false;
        matchedPairs++;

        if (matchedPairs === cardsArray.length / 2) {
            message.innerText = `🎉 You won in ${moves} moves!`;
        }

    } else {
        setTimeout(() => {
            firstCard.innerHTML = "";
            secondCard.innerHTML = "";
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 1000);
    }
}

createBoard();
