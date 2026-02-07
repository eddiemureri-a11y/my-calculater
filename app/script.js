let display = document.querySelector('.display');
let expression = '';

function appendNumber(num) {
    expression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (expression === '') return;
    if (['+', '-', '*', '/', '.'].includes(expression[expression.length - 1])) {
        return;
    }
    expression += op;
    updateDisplay();
}

function deleteLast() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    updateDisplay();
}

function calculate() {
    if (expression === '') return;
    try {
        const result = eval(expression);
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        display.textContent = 'Error';
        expression = '';
    }
}

function updateDisplay() {
    display.textContent = expression || '0';
}
