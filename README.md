# PennType 🎯⌨️

A typing test web application built with vanilla JavaScript, HTML, and CSS.

## Overview

In this assignment, you will build **PennType**, a typing test application similar to [MonkeyType](https://monkeytype.com/). Users will be presented with a sentence to type, and the application will provide feedback on their typing accuracy and words-per-minute (WPM) statistics.

**No external libraries are allowed** — you'll use only vanilla JavaScript, HTML, and CSS.

---

## Learning Objectives

By completing this assignment, you will learn:

- DOM manipulation using JavaScript
- Event handling (keyboard events, click events)
- Working with the Date API for timing
- Dynamic styling with CSS classes
- Basic state management in JavaScript
- String manipulation and comparison

---

## Getting Started

### Files Provided

```
hw2/
├── index.html    # HTML structure (scaffold provided)
├── style.css     # Styling (scaffold provided)
├── script.js     # JavaScript logic (you will implement)
└── README.md     # This file
```

### Running the Application

Simply open `index.html` in your web browser. No server or build tools required!

> **Tip:** Use "Live Server" extension in VS Code for auto-reload, or just refresh the browser after making changes.

---

## Requirements

### Core Features

1. **Display a sentence for the user to type**
2. **Capture user input in a text field**
3. **Calculate and display accuracy** (percentage of correct characters)
4. **Calculate and display WPM** (words per minute)
5. **Show results when the user finishes typing**

### Extra Credit

6. **Real-time feedback** — highlight correct/incorrect characters as the user types

---

## Step-by-Step Instructions

Follow these tasks in order. Each builds upon the previous one.

---

### Task 1: Set Up the HTML Structure

Create the basic structure for your typing test in `index.html`.

**You will need:**
- A container to display the sentence to type
- An input field for the user to type in
- A button to start/restart the test
- Areas to display WPM and accuracy statistics

**Relevant HTML elements:**
- `<div>` for containers
- `<span>` for inline text elements (useful for highlighting individual characters later)
- `<input>` for text input
- `<button>` for the start/restart button

📚 **MDN Resources:**
- [HTML Basics](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics)
- [Input element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input)

---

### Task 2: Style Your Application

Add CSS to make your application visually appealing in `style.css`.

**Consider styling:**
- The overall layout (centering content, spacing)
- The sentence display area (readable font, appropriate size)
- The input field (make it prominent and easy to use)
- Statistics display

📚 **MDN Resources:**
- [CSS Basics](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/CSS_basics)
- [Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox)
- [CSS Selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors)

---

### Task 3: Display the Sentence

In `script.js`, display a sentence for the user to type.

**Steps:**
1. Create an array of sample sentences
2. Select the DOM element where the sentence will be displayed
3. Display a sentence from your array

```javascript
// Example sentences array
const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Pack my box with five dozen liquor jugs.",
  "How vexingly quick daft zebras jump!",
  // Add more sentences...
];
```

📚 **MDN Resources:**
- [Document.getElementById()](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById)
- [Document.querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
- [Element.textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- [Element.innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)

---

### Task 4: Capture User Input

Listen for user input and store what they type.

**Steps:**
1. Select the input element
2. Add an event listener for the `input` event
3. Store the current value of the input

```javascript
// Hint: The 'input' event fires every time the input value changes
inputElement.addEventListener('input', function(event) {
  // event.target.value contains the current input value
});
```

📚 **MDN Resources:**
- [EventTarget.addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [Input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event)
- [Event.target](https://developer.mozilla.org/en-US/docs/Web/API/Event/target)

---

### Task 5: Implement Timing with Date API

Track when the user starts and finishes typing to calculate WPM.

**Steps:**
1. Record the start time when the user types their first character
2. Record the end time when the user completes the sentence
3. Calculate the elapsed time

```javascript
// Getting the current timestamp
const startTime = new Date();

// Later, to get elapsed time in milliseconds:
const endTime = new Date();
const elapsedMs = endTime - startTime;

// Convert to minutes for WPM calculation
const elapsedMinutes = elapsedMs / 1000 / 60;
```

📚 **MDN Resources:**
- [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [Date.now()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now)

---

### Task 6: Calculate Accuracy

Compare the user's input to the target sentence and calculate accuracy.

**Steps:**
1. Compare each character of the user's input to the target sentence
2. Count the number of correct characters
3. Calculate accuracy as a percentage

```javascript
// Hint: You can access individual characters using bracket notation
const char = "hello"[0]; // 'h'

// Or use string methods
const char = "hello".charAt(0); // 'h'
```

**Formula:**
```
accuracy = (correctCharacters / totalCharacters) * 100
```

📚 **MDN Resources:**
- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- [String.prototype.charAt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt)
- [String.prototype.length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)

---

### Task 7: Calculate WPM

Calculate words per minute based on the elapsed time.

**WPM Formula:**
```
WPM = (charactersTyped / 5) / elapsedMinutes
```

> **Note:** The standard convention is that a "word" is 5 characters (including spaces). This normalizes WPM across different word lengths.

**Steps:**
1. Count the total characters typed
2. Divide by 5 to get the "word" count
3. Divide by elapsed time in minutes

📚 **MDN Resources:**
- [Arithmetic operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#arithmetic_operators)
- [Math.round()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round)

---

### Task 8: Display Results

Show the user their WPM and accuracy when they complete the sentence.

**Steps:**
1. Detect when the user has finished typing (input length matches sentence length)
2. Calculate final WPM and accuracy
3. Update the DOM to display results
4. Optionally disable the input field

```javascript
// Check if typing is complete
if (userInput.length === targetSentence.length) {
  // Calculate and display results
}
```

📚 **MDN Resources:**
- [Element.classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- [HTMLInputElement.disabled](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/disabled)

---

### Task 9: Implement Restart Functionality

Add a button to restart the test with a new sentence.

**Steps:**
1. Add click event listener to the restart button
2. Reset all state variables (start time, user input, etc.)
3. Select a new random sentence
4. Clear the input field
5. Reset the display

```javascript
// Get a random sentence
const randomIndex = Math.floor(Math.random() * sentences.length);
const newSentence = sentences[randomIndex];
```

📚 **MDN Resources:**
- [Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random)
- [Math.floor()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor)
- [Click event](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event)

---

## Extra Credit: Real-Time Feedback ⭐

Provide visual feedback as the user types, highlighting correct characters in green and incorrect characters in red.

**Approach:**
1. Wrap each character of the target sentence in a `<span>` element
2. As the user types, compare each character
3. Add CSS classes to indicate correct/incorrect/current position

```javascript
// Creating span elements for each character
function renderSentence(sentence) {
  return sentence.split('').map((char, index) => {
    return `<span id="char-${index}">${char}</span>`;
  }).join('');
}

// Updating character styles
function updateCharacterFeedback(index, isCorrect) {
  const charElement = document.getElementById(`char-${index}`);
  if (isCorrect) {
    charElement.classList.add('correct');
    charElement.classList.remove('incorrect');
  } else {
    charElement.classList.add('incorrect');
    charElement.classList.remove('correct');
  }
}
```

**CSS for highlighting:**
```css
.correct {
  color: green;
}

.incorrect {
  color: red;
  text-decoration: underline;
}

.current {
  background-color: yellow;
}
```

📚 **MDN Resources:**
- [Array.prototype.map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
- [Array.prototype.join()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join)
- [String.prototype.split()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split)
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)

---

## Hints & Tips

### State Management

Keep track of your application state in variables at the top of your script:

```javascript
let currentSentence = "";
let startTime = null;
let isTestActive = false;
```

### Preventing Default Behavior

For some events, you may need to prevent the default browser behavior:

```javascript
event.preventDefault();
```

### Focus Management

Auto-focus the input field when the test starts:

```javascript
inputElement.focus();
```

📚 [HTMLElement.focus()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus)

### Handling Edge Cases

Consider these scenarios:
- What if the user hasn't started typing yet?
- What if the user types more characters than the sentence length?
- What happens on a restart?

---

## Testing Your Application

Before submitting, verify that:

- [ ] A sentence is displayed when the page loads
- [ ] The timer starts when the user begins typing
- [ ] Accuracy is calculated correctly
- [ ] WPM is calculated and displayed when finished
- [ ] The restart button works and loads a new sentence
- [ ] (Extra Credit) Characters highlight in real-time as the user types

---

## Submission

Submit your completed `index.html`, `style.css`, and `script.js` files.

---

## Resources Summary

| Topic             | MDN Link                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| HTML Basics       | [Link](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics)               |
| CSS Basics        | [Link](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/CSS_basics)                |
| JavaScript Basics | [Link](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/JavaScript_basics)         |
| DOM Manipulation  | [Link](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Manipulating_documents) |
| Events            | [Link](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events)                      |
| Date Object       | [Link](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                 |
| String Methods    | [Link](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)               |

---

Good luck, and happy typing! 🚀
