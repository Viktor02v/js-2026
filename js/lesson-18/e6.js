"use strict";
// Користувач задає кількість оцінок і натискає на кнопку «get table».
// В результаті формується таблиця з input, куди користувач вводить оцінки.
// Після цього натискає на кнопку “get sum” і знаходить середнє значення.
{
    const createTableBtn = document.getElementById('getTable');
    createTableBtn.onclick = () => {
        const priceNumberInp = document.getElementById('priceNumber');
        const priceNumberInpVal = Number(priceNumberInp.value);
        createTable(priceNumberInpVal, getSum);
    };
    function createTable(priceNumber, getSumFunc) {
        const calculator = document.querySelector('.calculator');
        const sumBtn = document.createElement('button');
        sumBtn.classList.add('button');
        sumBtn.innerText = 'Get Sum';
        sumBtn.id = 'getSum';
        for (let i = 0; i < priceNumber; i++) {
            const field = document.createElement('div');
            field.classList.add('calculator__field', 'field');
            const input = document.createElement('input');
            input.classList.add('field__input', 'table-input');
            field.append(input);
            calculator.append(field);
        }
        calculator.append(sumBtn);
        sumBtn.onclick = () => {
            getSumFunc(calculator);
        };
    }
    function getSum(calculator) {
        const tableInputs = document.getElementsByClassName('table-input');
        let sum = 0;
        for (let i = 0; i < tableInputs.length; i++) {
            sum += Number(tableInputs[i].value) / tableInputs.length;
        }
        const field = document.createElement('div');
        field.classList.add('calculator__field', 'field');
        const input = document.createElement('input');
        input.classList.add('field__input', 'field__input--result');
        input.value = String(sum);
        input.disabled = true;
        field.append(input);
        calculator.append(field);
        console.log(sum);
    }
}
//# sourceMappingURL=e6.js.map