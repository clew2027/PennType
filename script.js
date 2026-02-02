// PennType - Typing Test Application
// ====================================

// Sample sentences for the typing test
const sentences = [
    "The quick brown fox jumps over the lazy dog.",
    "I really like JavaScript!",
    "HTML is not a programming language, it's a markup language.",
    "CSS is used to style HTML elements.",
    "DOM is the Document Object Model.",
    "DOM allows you to interact with the HTML elements on a page.",
    ".querySelector() is a method that returns the first element that matches the selector.",
    ".addEventListener() is a method that adds an event listener to an element.",
    "We use callbacks to handle events.",
    "Events propagate up the DOM tree.",
    // Feel free to add more sentences!
];

// ============================================
// STATE VARIABLES
// ============================================
// TODO: Task 5 - Add variables to track:
// - The current sentence being typed
// - The start time (for WPM calculation)
// - Whether the test is currently active


// ============================================
// DOM ELEMENT REFERENCES
// ============================================
// TODO: Task 3 - Get references to your DOM elements
// Example: 
const sentenceDisplay = document.getElementById('sentence-display');
const inputField = document.getElementById('input-field');
const wpmDisplay = document.getElementById('wpm-display');
const accuracyDisplay = document.getElementById('accuracy-display');
const restartBtn = document.getElementById('restart-btn');
let startTime = null;
let targetText = "";



// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * TODO: Task 3 - Display a sentence
 * Gets a random sentence from the array and displays it
 */
function displaySentence() {
    // TODO: Implement this function
    // 1. Get a random sentence from the sentences array
    // 2. Display it in the sentence display element
    randomIndex = Math.floor(Math.random() * sentences.length);
    targetText = sentences[randomIndex];
    sentenceDisplay.textContent = targetText;
    inputField.disabled = false;
}

/**
 * TODO: Task 6 - Calculate accuracy
 * Compares user input to the target sentence
 * @param {string} userInput - What the user has typed
 * @param {string} targetSentence - The sentence they should type
 * @returns {number} - Accuracy percentage (0-100)
 */
function calculateAccuracy(userInput, targetSentence) {
    // TODO: Implement this function
    // 1. Compare each character
    // 2. Count correct characters
    // 3. Return percentage    
    const minLength = Math.min(userInput.length, targetSentence.length);
    let correctCount = 0;

    //Compare each character
    for (let i = 0; i < minLength; i++) {
        if (userInput[i] === targetSentence[i]) {
            correctCount++;
        }
    }

    //Calculate accuracy 
    const accuracy = (correctCount / targetSentence.length) * 100;
    return accuracy.toFixed(2); //2 decimals
}

/**
 * TODO: Task 7 - Calculate WPM
 * Calculates words per minute based on characters typed and time elapsed
 * @param {number} charactersTyped - Number of characters the user typed
 * @param {Date} startTime - When the user started typing
 * @param {Date} endTime - When the user finished typing
 * @returns {number} - Words per minute
 */
function calculateWPM(charactersTyped, startTime, endTime) {
    // TODO: Implement this function
    // Formula: WPM = (charactersTyped / 5) / elapsedMinutes
    // Remember: 1 "word" = 5 characters (standard convention)
    return Math.round((charactersTyped / 5) / ((endTime - startTime)/1000/60));
}

/**
 * TODO: Task 8 - Display results
 * Shows the final WPM and accuracy to the user
 * @param {number} wpm - Words per minute
 * @param {number} accuracy - Accuracy percentage
 */
function displayResults(wpm, accuracy) {
    // TODO: Implement this function
    // Update the DOM to show the results
    wpmDisplay.textContent = `Words Per Minute: ${wpm}`;
    accuracyDisplay.textContent = `Accuracy: ${accuracy}%`;
    inputField.disabled = true;
}

/**
 * TODO: Task 9 - Reset/Restart the test
 * Resets all state and starts a new test
 */
function restartTest() {
    // TODO: Implement this function
    // 1. Reset state variables
    // 2. Clear the input field
    // 3. Display a new sentence
    // 4. Reset the statistics display
    startTime = null;
    inputField.value = '';
    wpmDisplay.textContent = '';
    accuracyDisplay.textContent = '';
    displaySentence();
}

// ============================================
// EXTRA CREDIT FUNCTIONS
// ============================================

/**
 * EXTRA CREDIT: Render sentence with individual character spans
 * Wraps each character in a span for individual styling
 * @param {string} sentence - The sentence to render
 */
function renderSentenceWithSpans(sentence) {
    // TODO: Implement for extra credit
    // 1. Split sentence into characters
    // 2. Wrap each in a <span> with a unique id
    // 3. Return the HTML string or update the DOM
    sentenceDisplay.innerHTML = '';
    for (let i = 0; i < sentence.length; i++) {
        const span = document.createElement('span');
        span.textContent = sentence[i];
        span.dataset.index = i;
        sentenceDisplay.appendChild(span);
    }
}

/**
 * EXTRA CREDIT: Update real-time feedback
 * Highlights characters as correct/incorrect while typing
 * @param {string} userInput - Current user input
 * @param {string} targetSentence - Target sentence
 */
function updateRealTimeFeedback(userInput, targetSentence) {
    // TODO: Implement for extra credit
    // 1. Loop through each character typed
    // 2. Compare to target sentence
    // 3. Add appropriate CSS class (correct/incorrect)
    renderSentenceWithSpans(targetText);
    const spans = sentenceDisplay.querySelectorAll('span');

    for (i = 0; i < userInput.length; i++) {
        if (i < userInput.length) {
            if (userInput[i] === targetSentence[i]) {
                spans[i].classList.add('correct');
                spans[i].classList.remove('incorrect');
                spans[i].classList.remove('current');
            } else {
                spans[i].classList.add('incorrect');
                spans[i].classList.remove('correct');
                spans[i].classList.remove('current');
            }
        } 
    }
    spans[userInput.length].classList.add('current');
    spans[userInput.length].classList.remove('correct');
    spans[userInput.length].classList.remove('incorrect');
    
}


// ============================================
// EVENT HANDLERS
// ============================================

/**
 * TODO: Task 4 - Handle user input
 * Called every time the user types in the input field
 * @param {Event} event - The input event
 */
function handleInput(event) {
    // TODO: Implement this function
    // 1. Get the current input value from event.target.value
    // 2. If this is the first character, record the start time
    // 3. Check if the user has finished typing
    // 4. If finished, calculate and display results

    // EXTRA CREDIT: Call updateRealTimeFeedback() here

    const input = event.target.value
    if (input.length === 1 && !startTime) {
        startTime = Date.now();
    }


    if (input.length >= targetText.length) {
        displayResults(calculateWPM(input.length, startTime, Date.now()), calculateAccuracy(input, targetText));
    }
    updateRealTimeFeedback(input, targetText);

}

/**
 * TODO: Task 9 - Handle restart button click
 * @param {Event} event - The click event
 */
function handleRestart(event) {
    // TODO: Implement this function
    restartTest();
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize the application
 * This function runs when the page loads
 */
function init() {
    // TODO: Set up the application
    // 1. Display the initial sentence
    // 2. Add event listeners:
    //    - Input field: 'input' event -> handleInput
    //    - Restart button: 'click' event -> handleRestart
    // 3. Focus the input field
    displaySentence();
    inputField.addEventListener('input', handleInput);
    restartBtn.addEventListener('click', handleRestart);


    console.log('PennType initialized!');
}

// Run init when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
