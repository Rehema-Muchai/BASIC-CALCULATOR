// calculator.js

// Global state
let currentInput = '';
let previousInput = '';
let operator = '';
let shouldResetDisplay = false;

// Display element
const display = document.getElementById('display');

// Append input to display
function appendToDisplay(value) {
        if (shouldResetDisplay) {
                clearDisplay();
                shouldResetDisplay = false;
        }

        if (isOperator(value)) {
                handleOperator(value);
        } else if (value === '.') {
                handleDecimal();
        } else {
                handleNumber(value);
        }

        updateDisplay();
}

// Handle number input
function handleNumber(number) {
        if (currentInput.length < 15) {
                currentInput += number;
        }
}

// Handle decimal input
function handleDecimal() {
        if (!currentInput.includes('.')) {
                currentInput = currentInput || '0';
                currentInput += '.';
        }
}

// Handle operator input
function handleOperator(op) {
        if (currentInput !== '' && previousInput !== '' && operator !== '') {
                calculate();
        }

        if (currentInput !== '') {
                previousInput = currentInput;
                currentInput = '';
                operator = op;
        } else if (previousInput !== '') {
                operator = op;
        }
}

// Check if value is an operator
function isOperator(value) {
        return ['+', '-', '*', '/'].includes(value);
}

// Perform calculation
function calculate() {
        if (previousInput === '' || currentInput === '' || operator === '') return;

        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        let result;

        switch (operator) {
                case '+':
                        result = add(prev, current);
                        break;
                case '-':
                        result = subtract(prev, current);
                        break;
                case '*':
                        result = multiply(prev, current);
                        break;
                case '/':
                        result = divide(prev, current);
                        break;
                default:
                        result = 'Error';
        }

        currentInput = typeof result === 'string' ? result : parseFloat(result.toFixed(10)).toString();
        previousInput = '';
        operator = '';
        shouldResetDisplay = true;
        updateDisplay();
}

// Arithmetic operations
function add(a, b) {
        return a + b;
}
function subtract(a, b) {
        return a - b;
}
function multiply(a, b) {
        return a * b;
}
function divide(a, b) {
        return b === 0 ? 'Cannot divide by zero' : a / b;
}

// Clear all inputs
function clearDisplay() {
        currentInput = '';
        previousInput = '';
        operator = '';
        shouldResetDisplay = false;
        updateDisplay();
}

// Delete last character
function deleteLast() {
        if (currentInput.length > 0) {
                currentInput = currentInput.slice(0, -1);
                updateDisplay();
        }
}

// Update display with formatting
function updateDisplay() {
        let displayValue = currentInput || '0';

        if (!isNaN(displayValue) && displayValue !== '') {
                const num = parseFloat(displayValue);
                if (Math.abs(num) >= 1000) {
                        displayValue = num.toLocaleString();
                }
        }

        display.value = displayValue;
}

// Keyboard support
document.addEventListener('keydown', function (event) {
        const key = event.key;

        if (key >= '0' && key <= '9') {
                appendToDisplay(key);
        } else if (['+', '-', '*', '/'].includes(key)) {
                appendToDisplay(key);
        } else if (key === '.' || key === ',') {
                appendToDisplay('.');
        } else if (key === 'Enter' || key === '=') {
                calculate();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                clearDisplay();
        } else if (key === 'Backspace') {
                deleteLast();
        }
});

function calculateSquareRoot() {
        if (currentInput !== '') {
                const result = Math.sqrt(parseFloat(currentInput));
                currentInput = result.toString();
                shouldResetDisplay = true;
                updateDisplay();
        }
}

function calculateExponent() {
        if (currentInput !== '') {
                const result = Math.pow(parseFloat(currentInput), 2);
                currentInput = result.toString();
                shouldResetDisplay = true;
                updateDisplay();
        }
}

function calculateSine() {
        if (currentInput !== '') {
                const result = Math.sin(parseFloat(currentInput) * Math.PI / 180); // degrees to radians
                currentInput = result.toFixed(10).toString();
                shouldResetDisplay = true;
                updateDisplay();
        }
}

function calculateCosine() {
        if (currentInput !== '') {
                const result = Math.cos(parseFloat(currentInput) * Math.PI / 180);
                currentInput = result.toFixed(10).toString();
                shouldResetDisplay = true;
                updateDisplay();
        }
}

logHistory(`${previousInput} ${operator} ${currentInput}`, currentInput);
function logHistory(expression, result) {
        const history = document.getElementById('history');
        const entry = document.createElement('p');
        entry.textContent = `${expression} = ${result}`;
        history.prepend(entry); // newest on top
}

// Initialize display
updateDisplay();
