"use strict";
// Створити клас Money для роботи з грошовими сумами.
// Сума повинна зберігатися у вигляді доларового еквіваленту.
// Реалізувати методи додавання/вилучення грошової маси,
// вказуючи необхідну суму у гривнях, та визначення курсу долара,
// при якому сума у гривнях збільшиться на 100.
// Курс долара зберігати в окремому полі.
{
    // if (confirm('Start testing ?')) {
    const USD_TO_UAN = 45.01;
    class Money {
        #sumInDolar = 0;
        #usdToUanRate = 0;
        constructor(usdToUanRate) {
            this.usdToUanRate = usdToUanRate;
        }
        get sumInDolar() {
            return this.#sumInDolar;
        }
        get usdToUanRate() {
            return this.#usdToUanRate;
        }
        set usdToUanRate(newVal) {
            if (newVal <= 0)
                throw new Error('USD to UAN Exange Rate cannot be less or equal 0!');
            this.#usdToUanRate = newVal;
        }
        convertToUsd(sumInGrivna) {
            return sumInGrivna / this.usdToUanRate;
        }
        convertToGrivna(sumInUsd) {
            return sumInUsd * this.usdToUanRate;
        }
        topUpBalance(sumInGrivna) {
            if (sumInGrivna <= 0)
                throw new Error('Sum of operation must be larger then 0!');
            this.#sumInDolar += this.convertToUsd(sumInGrivna);
        }
        withdrawFromBalance(sumInGrivna) {
            if (sumInGrivna <= 0)
                throw new Error('Sum of operation must be larger then 0!');
            if (sumInGrivna > this.convertToGrivna(this.sumInDolar))
                throw new Error(`Insufficient balance for this operation! 
          Current available balance UDS: ${this.sumInDolar}, 
          UAN: ${this.convertToGrivna(this.sumInDolar)}`);
            this.#sumInDolar -= this.convertToUsd(sumInGrivna);
        }
        determineExhangeRate(magnifier) {
            this.usdToUanRate =
                (this.convertToGrivna(this.sumInDolar) + magnifier) / this.sumInDolar;
        }
        toString() {
            return `
      <p>Current USD to UAN exachange rate : ${this.usdToUanRate.toFixed(2)}</p>
      -----------------------------------------------------
      <p>Balance in : <p>
      ----------------------------------
      <p>USD : ${this.sumInDolar.toFixed(2)}<p>
      <p>UAN : ${this.convertToGrivna(this.sumInDolar).toFixed(2)}<p>
      `;
        }
    }
    const money = new Money(USD_TO_UAN);
    try {
        money.topUpBalance(4501);
        money.withdrawFromBalance(45.01);
        money.determineExhangeRate(100);
        document.write(`${money.toString()}`);
    }
    catch (e) {
        document.write(`${e}`);
    }
    // }
}
//# sourceMappingURL=e3.js.map