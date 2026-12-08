"use strict";
// Створити клас Bankomat, який моделює роботу банкомата.
// Клас повинен містити поля для зберігання кількості
// купюр кожного із номіналів від 5 до 200 гривень.
// Реалізувати методи знаходження максимальної та мінімальної сум,
// які може видати банкомат, та метод зняття деякої суми.
{
    class Bankomat {
        #fiveBillQuantity = 10;
        #tenBillQuantity = 10;
        #twentyBillQuantity = 10;
        #fiftyBillQuantity = 10;
        #hundredBillQuantity = 10;
        #twoHundredBillQuantity = 10;
        constructor() { }
        // Five
        get fiveBillQuantity() {
            return this.#fiveBillQuantity;
        }
        set fiveBillQuantity(newVal) {
            if (newVal < 0 || !Number.isInteger(newVal))
                throw new Error('Value has to be an integer and freater then 0!');
            this.#fiveBillQuantity = newVal;
        }
        // Ten
        get tenBillQuantity() {
            return this.#tenBillQuantity;
        }
        set tenBillQuantity(newVal) {
            if (newVal < 0 || !Number.isInteger(newVal))
                throw new Error('Value has to be an integer and freater then 0!');
            this.#tenBillQuantity = newVal;
        }
        // Twenty
        get twentyBillQuantity() {
            return this.#twentyBillQuantity;
        }
        set twentyBillQuantity(newVal) {
            if (newVal < 0 || !Number.isInteger(newVal))
                throw new Error('Value has to be an integer and freater then 0!');
            this.#twentyBillQuantity = newVal;
        }
        // Fifty
        get fiftyBillQuantity() {
            return this.#fiftyBillQuantity;
        }
        set fiftyBillQuantity(newVal) {
            if (newVal < 0 || !Number.isInteger(newVal))
                throw new Error('Value has to be an integer and freater then 0!');
            this.#fiftyBillQuantity = newVal;
        }
        // Hundred
        get hundredBillQuantity() {
            return this.#hundredBillQuantity;
        }
        set hundredBillQuantity(newVal) {
            if (newVal < 0 || !Number.isInteger(newVal))
                throw new Error('Value has to be an integer and freater then 0!');
            this.#hundredBillQuantity = newVal;
        }
        // Two Hundreds
        get twoHundredBillQuantity() {
            return this.#twoHundredBillQuantity;
        }
        set twoHundredBillQuantity(newVal) {
            if (newVal < 0 || !Number.isInteger(newVal))
                throw new Error('Value has to be an integer and freater then 0!');
            this.#twoHundredBillQuantity = newVal;
        }
        getMaxMinSum(mode) {
            let sum = 0;
            if (mode === 'max') {
                sum =
                    this.fiveBillQuantity * 5 +
                        this.tenBillQuantity * 10 +
                        this.twentyBillQuantity * 20 +
                        this.fiftyBillQuantity * 50 +
                        this.hundredBillQuantity * 100 +
                        this.twoHundredBillQuantity * 200;
            }
            else {
                sum =
                    this.fiveBillQuantity > 0
                        ? 5
                        : this.tenBillQuantity > 0
                            ? 10
                            : this.twentyBillQuantity > 0
                                ? 20
                                : this.fiftyBillQuantity > 0
                                    ? 50
                                    : this.hundredBillQuantity > 0
                                        ? 100
                                        : this.twoHundredBillQuantity > 0
                                            ? 200
                                            : 0;
            }
            return sum;
        }
        withdraw(sum) {
            let total = this.getMaxMinSum('max');
            if (sum <= 0 || sum > total || !Number.isInteger(sum) || sum % 5 !== 0)
                throw new Error(`Please enter a valid sum, that is an intager greater then 0 and devides by 5 `);
        }
        toString() {
            return `
      <ul>
      <li>Five bills quantity : ${this.fiveBillQuantity}</li>
      <li>Ten bills quantity : ${this.tenBillQuantity}</li>
      <li>Twenty bills quantity : ${this.twentyBillQuantity}</li>
      <li>Fifty bills quantity : ${this.fiftyBillQuantity}</li>
      <li>Hundred bills quantity : ${this.hundredBillQuantity}</li>
      <li>Two hundred bills quantity : ${this.twoHundredBillQuantity}</li>
      </ul>
      `;
        }
    }
    const bankomat = new Bankomat();
    try {
        document.write(`${bankomat.toString()}`);
        document.write(`<p>Max available sum for withdrawing : ${bankomat.getMaxMinSum('max')}</p>`);
        document.write(`<p>Min available sum for withdrawing : ${bankomat.getMaxMinSum('min')}</p>`);
        bankomat.withdraw(200);
    }
    catch (e) {
        document.write(`${e}`);
    }
    // }
}
//# sourceMappingURL=e5.js.map