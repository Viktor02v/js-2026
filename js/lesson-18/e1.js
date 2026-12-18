"use strict";
// Розробити калькулятор
{
    const addBtn = document.getElementById('add');
    const deduceBtn = document.getElementById('deduce');
    const multiplyBtn = document.getElementById('multiply');
    const divideBtn = document.getElementById('divide');
    const timerMiliseconds = 1000;
    const buttons = [
        { el: addBtn, operation: 'add' },
        { el: deduceBtn, operation: 'deduce' },
        { el: multiplyBtn, operation: 'multiply' },
        { el: divideBtn, operation: 'divide' },
    ];
    for (const button of buttons) {
        button.el.onclick = () => {
            getResult(button.operation, timerMiliseconds);
        };
    }
    function createOperationMessage(operation, timerMiliseconds) {
        const operationMessage = document.createElement('span');
        const caclulator = document.querySelector('.calculator');
        switch (operation) {
            case 'add': {
                operationMessage.innerText = 'Add operation was performed!';
                caclulator.append(operationMessage);
                setTimeout(() => {
                    operationMessage.remove();
                }, timerMiliseconds);
                break;
            }
            case 'deduce': {
                operationMessage.innerText = 'Deduce operation was performed!';
                caclulator.append(operationMessage);
                setTimeout(() => {
                    operationMessage.remove();
                }, timerMiliseconds);
                break;
            }
            case 'multiply': {
                operationMessage.innerText = 'Multiply operation was performed!';
                caclulator.append(operationMessage);
                setTimeout(() => {
                    operationMessage.remove();
                }, timerMiliseconds);
                break;
            }
            case 'divide': {
                operationMessage.innerText = 'Divide operation was performed!';
                caclulator.append(operationMessage);
                setTimeout(() => {
                    operationMessage.remove();
                }, timerMiliseconds);
                break;
            }
        }
    }
    function getResult(operation, timerMiliseconds) {
        const firstNumber = document.getElementById('firstNumber');
        const firstVal = Number(firstNumber.value);
        const secondNumber = document.getElementById('secondNumber');
        const secondVal = Number(secondNumber.value);
        const result = document.getElementById('result');
        switch (operation) {
            case 'add': {
                disableButton(operation, timerMiliseconds);
                createOperationMessage(operation, timerMiliseconds);
                return (result.value = String(firstVal + secondVal));
            }
            case 'deduce': {
                disableButton(operation, timerMiliseconds);
                createOperationMessage('deduce', timerMiliseconds);
                return (result.value = String(firstVal - secondVal));
            }
            case 'multiply': {
                disableButton(operation, timerMiliseconds);
                createOperationMessage('multiply', timerMiliseconds);
                return (result.value = String(firstVal * secondVal));
            }
            case 'divide': {
                disableButton(operation, timerMiliseconds);
                createOperationMessage('divide', timerMiliseconds);
                return (result.value = String(firstVal / secondVal));
            }
        }
    }
    function disableButton(operation, timerMiliseconds) {
        const button = buttons.find((el) => el.operation === operation);
        if (!button)
            return;
        button.el.disabled = true;
        setTimeout(() => {
            button.el.disabled = false;
        }, timerMiliseconds);
    }
}
//# sourceMappingURL=e1.js.map