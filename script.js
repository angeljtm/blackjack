let deck = [];
let playerHand = [];
let dealerHand = [];

const dealerCards = document.getElementById('dealer-cards');
const playerCards = document.getElementById('player-cards');
const dealerScore = document.getElementById('dealer-score');
const playerScore = document.getElementById('player-score');
const message = document.getElementById('message');

const dealBtn = document.getElementById('deal-btn');
const hitBtn = document.getElementById('hit-btn');
const standBtn = document.getElementById('stand-btn');
const restartBtn = document.getElementById('restart-btn');

// Deck & Hand Functions
function createDeck() {
  const suits = ["♠", "♥", "♦", "♣"];
  const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  deck = [];
  for (let suit of suits) {
    for (let value of values) {
      deck.push({ value, suit });
    }
  }
}

function drawCard() {
  const randomIndex = Math.floor(Math.random() * deck.length);
  const card = deck.splice(randomIndex, 1)[0];
  return card;
}

function handValue(hand) {
  let total = 0;
  let aces = 0;

  for (let card of hand) {
    if (["J", "Q", "K"].includes(card.value)) total += 10;
    else if (card.value === "A") {
      total += 11;
      aces++;
    } else {
      total += parseInt(card.value);
    }
  }

  // adjust Aces from 11 to 1 if needed
  while (total > 21 && aces > 0) {
    total -= 10;
    aces--;
  }

  return total;
}

// Game Logic
function startGame() {
  createDeck();
  playerHand = [drawCard(), drawCard()];
  dealerHand = [drawCard(), drawCard()];

  updateUI();

  dealBtn.disabled = true;
  hitBtn.disabled = false;
  standBtn.disabled = false;
  restartBtn.disabled = false;

  message.textContent = "Your move!";
}

function hit() {
  playerHand.push(drawCard());
  updateUI();

  if (handValue(playerHand) > 21) {
    message.textContent = "You busted! Dealer wins";
    endGame();
  }
}

function stand() {
  // Dealer draws until 17 or higher
  while (handValue(dealerHand) < 17) {
    dealerHand.push(drawCard());
  }

  const playerVal = handValue(playerHand);
  const dealerVal = handValue(dealerHand);

  if (dealerVal > 21 || playerVal > dealerVal) {
    message.textContent = "You win!";
  } else if (playerVal === dealerVal) {
    message.textContent = "Push! It's a tie.";
  } else {
    message.textContent = "Dealer wins!";
  }

  updateUI();
  endGame();
}

function endGame() {
  hitBtn.disabled = true;
  standBtn.disabled = true;
}

function restart() {
  createDeck();
  playerHand = [];
  dealerHand = [];
  message.textContent = "";
  dealerCards.textContent = "";
  playerCards.textContent = "";
  dealerScore.textContent = "";
  playerScore.textContent = "";

  dealBtn.disabled = false;
  hitBtn.disabled = true;
  standBtn.disabled = true;
  restartBtn.disabled = true;
}

function updateUI() {
  dealerCards.textContent = dealerHand.map(c => c.value + c.suit).join(" ");
  playerCards.textContent = playerHand.map(c => c.value + c.suit).join(" ");
  dealerScore.textContent = "Dealer: " + handValue(dealerHand);
  playerScore.textContent = "You: " + handValue(playerHand);
}

// Event Listeners
dealBtn.addEventListener('click', startGame);
hitBtn.addEventListener('click', hit);
standBtn.addEventListener('click', stand);
restartBtn.addEventListener('click', restart);
