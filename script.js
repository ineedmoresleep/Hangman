
// Selecting Elements from the Page

const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text b");
const keyboardDiv = document.querySelector(".keyboard");

const hangmanParts = document.querySelectorAll(".hangman-drawing .part");

const gameModal = document.querySelector(".game-modal");
const playAgainBtn = document.querySelector(".play-again");

const resultIcon = document.querySelector(".result-icon");
const resultTitle = document.querySelector(".result-title");
const resultMessage = document.querySelector(".result-message");

const hintText = document.querySelector(".hint-text b");


// Initializing Game Variables

let currentWord;
let correctLetters;
let wrongGuessCount;

const maxGuesses = hangmanParts.length;


// Function to Reset the Game

const resetGame = () => {

    correctLetters = new Set();

    wrongGuessCount = 0;

    // Reset the Hangman Drawing
    hangmanParts.forEach(part => {
        part.classList.remove("visible");
    });

    // Reset Guess Counter
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    // Create Empty Letter Slots
    wordDisplay.innerHTML = currentWord.split("").map(() =>
        `<li class="letter"></li>`
    ).join("");

    // Enable Keyboard Buttons
    keyboardDiv.querySelectorAll("button").forEach(button => {
        button.disabled = false;
    });

    // Hide Game Modal
    gameModal.classList.remove("show");

    gameModal.setAttribute("aria-hidden", "true");
};


// Function to Get a Random Word

const getRandomWord = () => {

    // Pick a Random Word and Hint
    const randomWord = wordList[
        Math.floor(Math.random() * wordList.length)
    ];

    // Set Current Word
    currentWord = randomWord.word.toLowerCase();

    // Display Hint
    hintText.innerText = randomWord.hint;

    // Reset Game
    resetGame();
};


// Function to Handle the End of the Game

const gameOver = (isVictory) => {

    // Update the Modal Icon
    resultIcon.innerText = isVictory ? "🎉" : "😢";

    // Update the Modal Heading
    resultTitle.innerText = isVictory ? "You Won!" : "Game Over!";

    // Update the Modal Message
    resultMessage.innerText = isVictory
        ? `You found the word: ${currentWord}`
        : `The correct word was: ${currentWord}`;

    // Show the Modal
    gameModal.classList.add("show");

    gameModal.setAttribute("aria-hidden", "false");

};


// Creating the Keyboard Buttons

for (const letter of "abcdefghijklmnopqrstuvwxyz") {

    const button = document.createElement("button");

    button.innerText = letter;

    button.type = "button";

    keyboardDiv.appendChild(button);

    // Add Click Event Listener
    button.addEventListener("click", () => {
        initGame(button, letter);
    });

}


// Function to Handle Game Logic When a Letter Is Clicked

const initGame = (button, clickedLetter) => {

    // Prevent Repeated Guesses
    if (button.disabled || !currentWord) return;

    button.disabled = true;


    // Check if Letter Is in the Current Word

    if (currentWord.includes(clickedLetter)) {

        // Update the Displayed Letters
        [...currentWord].forEach((letter, index) => {

            if (letter === clickedLetter) {

                correctLetters.add(letter);

                wordDisplay.children[index].innerText = letter;

                wordDisplay.children[index].classList.add("guessed");

            }

        });

    } else {

        // Update Wrong Guess Count
        wrongGuessCount++;

        // Show the Next Hangman Body Part
        hangmanParts[wrongGuessCount - 1].classList.add("visible");

    }


    // Update Guess Counter
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;


    // Check for a Loss
    if (wrongGuessCount === maxGuesses) {
        return gameOver(false);
    }


    // Check for a Win
    if ([...currentWord].every(letter => correctLetters.has(letter))) {
        return gameOver(true);
    }

};


// Start the Game

getRandomWord();


// Play Again Button

playAgainBtn.addEventListener("click", getRandomWord);
