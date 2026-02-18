const board = document.getElementById("gameBoard");
const movesCounter = document.getElementById("moves");
const message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;

// Original emoji array
const cardsArray = ["🍎","🍌","🍒","🍇","🍉","🍍","🍎","🍌","🍒","🍇","🍉","🍍"];

// ===== OPTIONAL: Flower images version =====
// Uncomment below lines to use flower images instead of emoji
/*
const cardsArray = [
    'assets/flower1.png','assets/flower2.png','assets/flower3.png',
    'assets/flower4.png','assets/flower5.png','assets/flower6.png',
    'assets/flower1.png','assets/flower2.png','assets/flower3.png',
    'assets/flower4.png','assets/flower5.png','assets/flower6.png'
];
*/

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    const shuffled = shuffle(cardsArray);
    shuffled.forEach(symbol => {
        const card = document.createElement("div");
        card.classList.add("card");

        // ===== ADDITION: For flower images =====
        if(symbol.includes("assets/")) {  // if it's an image path
            const img = document.createElement("img");
            img.src = symbol;
            card.appendChild(img);
            card.dataset.src = symbol;
        } else { // original emoji version
            card.innerText = symbol;
            card.dataset.symbol = symbol;
        }

        card.addEventListener("click", flipCard);
        board.appendChild(card);
    });
}

function flipCard(e) {
    const card = e.currentTarget;
    if(card === firstCard || lockBoard || card.classList.contains("flipped")) return;

    card.classList.add("flipped");

    // ===== ADDITION: Show image only for flower version =====
    // no need to set innerText for images, CSS handles display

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
    let isMatch;
    if(firstCard.dataset.symbol && secondCard.dataset.symbol) {
        isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
    } else {
        isMatch = firstCard.dataset.src === secondCard.dataset.src;
    }

    if(isMatch) {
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
            secondCard.classList.remove("flipped");
            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 1000);
    }
}

createBoard();
