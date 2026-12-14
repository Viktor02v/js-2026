"use strict";
// Задача. TMoney.
// Сума повинна зберігатися у вигляді доларового еквіваленту.
// Реалізувати методи:
// - додавання суми (додаємо гривні)
// - вилучення суми (вилучаємо гривні)
// - виведення курсу долара
// Курс долара зберігати
// у статичному полі
{
    // if (confirm('Start testing ?')) {
    class TMoney {
        static USD_TO_UAN = 45.3;
        #balance = 0;
        convertToUSD(sumToConvert, exhangeRate) {
            return Number((sumToConvert / exhangeRate).toFixed(2));
        }
        deposit(depositSum) {
            if (depositSum <= 0)
                throw new Error('Deposit error: Deposit value has to be more then 0!');
            this.#balance += this.convertToUSD(depositSum, TMoney.USD_TO_UAN);
        }
        withdraw(withdrawalSum) {
            if (withdrawalSum <= 0)
                throw new Error('Withdrawal error: Withdrawal value has to be more then 0!');
            const convertedWithdrawalSum = this.convertToUSD(withdrawalSum, TMoney.USD_TO_UAN);
            if (convertedWithdrawalSum > this.#balance)
                throw new Error(`Withdrawal error: Not sufficient balance for this operation, 
          requested sum : ${convertedWithdrawalSum} / available balance : ${this.#balance}!`);
            this.#balance -= convertedWithdrawalSum;
        }
        // - виведення курсу долара
        // We can check exchange rate with this toString(),
        // so, I decided not to add any additional method as it would be redundant
        toString() {
            return `
      <p>Balance : ${this.#balance} USD</p>
      <p>USD to UAN exchange rate : ${TMoney.USD_TO_UAN}</p>
      `;
        }
    }
    const bankomat = new TMoney();
    try {
        bankomat.deposit(100);
        bankomat.withdraw(34);
    }
    catch (e) {
        document.write(`${e}`);
    }
    document.write(`${bankomat}`);
    // }
}
//# sourceMappingURL=e5.1.js.map