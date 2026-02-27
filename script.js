let display = document.getElementById('display');
let currentInput = '';

function appendNumber(num){
    if(num === '.' && currentInput.includes('.')) return;
    currentInput += num;
    updateDisplay();
}

function appendOperator(op){
    if(currentInput === '') return;
    if(['+', '-', '*', '/'].includes(currentInput.slice(-1))) return; 
    currentInput += op;
    updateDisplay();
}

function clearDisplay(){
    currentInput = '';
    updateDisplay();
}

function deleteLast(){
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculateResult(){
    try{
        currentInput = eval(currentInput).toString();
        updateDisplay();
    }catch{
        display.innerText = 'Error';
        currentInput = '';
    }
}

function updateDisplay(){
    display.innerText = currentInput || '0';
}