function calculate(operation) {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const resultDisplay = document.getElementById('result');

    if (isNaN(n1) || isNaN(n2)) {
        resultDisplay.innerText = "Please enter valid numbers";
        return;
    }

    let result = 0;
    switch(operation) {
        case 'add': result = n1 + n2; break;
        case 'subtract': result = n1 - n2; break;
        case 'multiply': result = n1 * n2; break;
        case 'divide': 
            result = n2 !== 0 ? (n1 / n2).toFixed(2) : "Cannot divide by 0"; 
            break;
    }

    resultDisplay.innerText = `Result: ${result}`;
}