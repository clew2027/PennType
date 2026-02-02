# PennType Rubric

**Total Points: 100 (+ 15 Extra Credit)**

---

## HTML Structure (5 points)

| Criteria                                                     | Points |
| ------------------------------------------------------------ | ------ |
| Contains sentence display container, input field, and button | 3      |
| Has areas to display WPM and accuracy statistics             | 2      |

---

## CSS Styling (5 points)

| Criteria                                   | Points |
| ------------------------------------------ | ------ |
| Layout is clean and readable               | 3      |
| Input field and statistics are well-styled | 2      |

---

## Sentence Display (5 points)

| Criteria                                             | Points |
| ---------------------------------------------------- | ------ |
| Array of sample sentences is defined                 | 2      |
| Sentence is displayed on page load via DOM selection | 3      |

---

## User Input Handling (10 points)

| Criteria                                          | Points |
| ------------------------------------------------- | ------ |
| Event listener is added for `input` event         | 5      |
| User input value is correctly captured and stored | 5      |

---

## Timing Implementation (10 points)

| Criteria                                       | Points |
| ---------------------------------------------- | ------ |
| Start time is recorded when user begins typing | 5      |
| Elapsed time is calculated correctly           | 5      |

---

## Accuracy Calculation (10 points)

| Criteria                                                                        | Points |
| ------------------------------------------------------------------------------- | ------ |
| Character-by-character comparison is implemented                                | 5      |
| Accuracy percentage is calculated correctly (`correctChars / totalChars * 100`) | 5      |

---

## WPM Calculation (15 points)

| Criteria                                                              | Points |
| --------------------------------------------------------------------- | ------ |
| Standard word calculation is used (`characters / 5`)                  | 7      |
| WPM formula is correctly implemented (`(chars / 5) / elapsedMinutes`) | 8      |

---

## Results Display (10 points)

| Criteria                                                         | Points |
| ---------------------------------------------------------------- | ------ |
| Completion is detected when input length matches sentence length | 4      |
| Final WPM and accuracy are displayed                             | 6      |

---

## Restart Functionality (10 points)

| Criteria                                                      | Points |
| ------------------------------------------------------------- | ------ |
| Click event listener on restart button                        | 3      |
| State variables are reset and new random sentence is selected | 4      |
| Input field is cleared                                        | 3      |

---

## Code Quality - ESLint (15 points)

| Criteria                          | Points |
| --------------------------------- | ------ |
| No ESLint errors in `script.js`   | 10     |
| No ESLint warnings in `script.js` | 5      |

---

## Extra Credit: Real-Time Feedback (+15 points)

| Criteria                                         | Points |
| ------------------------------------------------ | ------ |
| Each character is wrapped in a `<span>` element  | 3      |
| Correct characters are highlighted (e.g., green) | 4      |
| Incorrect characters are highlighted (e.g., red) | 4      |
| Highlighting updates dynamically as user types   | 4      |

---

## Grading Summary

| Section               | Points  |
| --------------------- | ------- |
| HTML Structure        | 5       |
| CSS Styling           | 5       |
| Sentence Display      | 5       |
| User Input Handling   | 10      |
| Timing Implementation | 10      |
| Accuracy Calculation  | 10      |
| WPM Calculation       | 15      |
| Results Display       | 10      |
| Restart Functionality | 10      |
| Code Quality (ESLint) | 15      |
| **Total**             | **100** |
| Extra Credit          | +15     |

---

## Deductions

| Issue                                                     | Deduction |
| --------------------------------------------------------- | --------- |
| Console errors that break functionality                   | -5        |
| Missing required files (index.html, style.css, script.js) | -10       |
| Code does not run without modification                    | -10       |

---

## Testing Checklist

Before grading, verify:

- [ ] A sentence is displayed when the page loads
- [ ] Timer starts when user begins typing
- [ ] Accuracy is calculated correctly
- [ ] WPM is calculated and displayed when finished
- [ ] Restart button works and loads a new sentence
- [ ] ESLint passes on `script.js` with no errors/warnings
- [ ] (Extra Credit) Characters highlight in real-time as user types
