let result = document.getElementById('result');

function appendNumber(number) {
    if (result.value === 'Error') {
        result.value = '';
    }
    result.value += number;
}

function appendOperator(operator) {
    if (result.value === 'Error') {
        result.value = '';
    }
    const lastChar = result.value.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        result.value = result.value.slice(0, -1) + operator;
    } else if (result.value !== '') {
        result.value += operator;
    }
}

function clearScreen() {
    result.value = '';
}

function deleteChar() {
    if (result.value === 'Error') {
        result.value = '';
    } else {
        result.value = result.value.toString().slice(0, -1);
    }
}

function calculate() {
    try {
        if (result.value === '') return;
        // Evaluate the mathematical expression
        // Using Function constructor is safer than eval() for this simple case, 
        // but for a real app we might want a proper parser.
        // For this simple tutorial, eval or Function is acceptable if inputs are controlled.
        // We will use Function to avoid using 'eval'.
        let expression = result.value;
        // Handle percentage calculation if needed roughly, though standard JS eval handles % as modulo.
        // If user wants percentage as in 100 * 10% = 10, that's complex.
        // For simple calculator, % is usually Modulo in programming.
        // Let's stick to standard JS evaluation for simplicity.
        
        const calculated = new Function('return ' + expression)();
        
        if (isFinite(calculated)) {
            result.value = calculated;
        } else {
            result.value = 'Error';
        }
    } catch (error) {
        result.value = 'Error';
    }
}