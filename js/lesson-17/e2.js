"use strict";
// Створити клас, що дозволяє виконувати такі операції над масивами:
// знаходження кількості додатних, кількості від’ємних,
// кількість входжень деякого числа (статичні методи).
{
    // if (confirm('Start testing ?')) {
    class ArrayOperations {
        static getPositiveNumbersCount(arr) {
            let val = 0;
            for (const el of arr) {
                if (el > 0)
                    val++;
            }
            return val;
        }
        static getNegativeNumbersCount(arr) {
            let val = 0;
            for (const el of arr) {
                if (el < 0)
                    val++;
            }
            return val;
        }
        static getRepeatedNumbersCount(arr, numberToCount) {
            return arr.reduce((prev, current) => {
                if (current === numberToCount)
                    prev++;
                return prev;
            }, 0);
        }
    }
    document.write(`${ArrayOperations.getPositiveNumbersCount([-1, -2, 3, 4, 5, 5])} <br>`);
    document.write(`${ArrayOperations.getNegativeNumbersCount([-1, -2, 3, 4, 5, 5])} <br>`);
    document.write(`${ArrayOperations.getRepeatedNumbersCount([-1, -2, 3, 4, 5, 5], 5)}`);
    // }
}
//# sourceMappingURL=e2.js.map