function add(a,b){
    return a+b;
};

function subtract(a,b){
    return a-b;
};

function divide(a,b){
    return a/b;
};

function multiply(a,b){
    return a*b;
};

function operate(num1, op, num2) {
    let result;
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    if (isNaN(num1) || isNaN(num2)) {
        return 'Error';
    }

    switch(op) {
        case '/':
            if (num2 === 0) return 'Cannot divide by 0';
            result = divide(num1, num2);
            break;
        case '*':
            result = multiply(num1, num2);
            break;
        case '-':
            result = subtract(num1, num2);
            break;
        case '+':
            result = add(num1, num2);
            break;
        default:
            return 'Invalid operator';
    }
    return typeof result === 'number' ? Number(result.toFixed(4)) : result;
}

let num1 = 0;
let num2 = 0;
let op = '';
let displayExpression = '';

const display = document.querySelector('.display');
const btn = document.querySelectorAll('button');

btn.forEach((button) => {
    button.addEventListener("click", () => {
        expression(button.id);
    });
});

function updateDisplay(content) {
    display.textContent = content;
}

function expression(value){
    if (value >= '0' && value <= '9') {
        // If we just completed a calculation, start fresh with new number
        if (displayExpression === num1.toString() && !op) {
            displayExpression = value;
        } else {
            displayExpression += value;
        }
        updateDisplay(displayExpression);
    } else if (value === 'clear') {
        displayExpression = '';
        updateDisplay(displayExpression);
        num1 = 0;
        num2 = 0;
        op = '';
    } else if (value === 'equal') {
        if (op && displayExpression) {
            // Split by operator and get the second number
            const parts = displayExpression.split(op);
            if (parts.length > 1) {
                num2 = parseFloat(parts[1]);
                const result = operate(num1, op, num2);
                updateDisplay(result);
                num1 = parseFloat(result); // Store result for next operation
                displayExpression = result.toString(); // Show result in display
                op = ''; // Clear operator for next operation
            }
        }
    } else if (['+', '-', '*', '/'].includes(value)) {
        if (displayExpression) {
            if (op) {
                // If there's already an operator, evaluate the current expression first
                const parts = displayExpression.split(op);
                if (parts.length > 1) {
                    num2 = parseFloat(parts[1]);
                    const result = operate(num1, op, num2);
                    num1 = parseFloat(result);
                    displayExpression = result.toString();
                }
            } else {
                // First operator in the chain
                num1 = parseFloat(displayExpression);
            }
            op = value;
            displayExpression += ` ${value} `;
            updateDisplay(displayExpression);
        } else if (num1 !== 0) {
            // Continue calculation with previous result
            displayExpression = num1.toString() + ` ${value} `;
            op = value;
            updateDisplay(displayExpression);
        }
    } else if (value === 'frac') {
        // Check if the current part of expression already has a decimal point
        const parts = displayExpression.split(' ');
        const currentPart = parts[parts.length - 1];
        if (!currentPart.includes('.')) {
            displayExpression += '.';
            updateDisplay(displayExpression);
        }
    } else if (value === 'backspace') {
        if (displayExpression.length > 0) {
            // Remove the last character
            if (displayExpression.slice(-1) === ' ') {
                // If last char is space, remove the operator and spaces
                displayExpression = displayExpression.slice(0, -3);
                op = '';
            } else {
                displayExpression = displayExpression.slice(0, -1);
            }
            // If display is empty after backspace, show 0
            updateDisplay(displayExpression || '0');
        }
    }
}