"use strict";
// Дано два об’єкта.
// Обидва містять масив цілих чисел.
// При цьому у одному з них є функція знаходження суми,
// а у іншому – функція для знаходження добутку тих,
// які знаходяться між заданими мінімальним і максимальних значенням.
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Використати обидва методи стосовно обидвох об’єктів (використати call, apply)
{
    if (confirm('Start testing ?')) {
        const obj1 = {
            numbers: [1, 2, 3, 4, 5, 5, 6, 7, 6, 7, 8, 9, 10],
            getSum() {
                return this.numbers.reduce((prev, current) => prev + current, 0);
            },
        };
        const obj2 = {
            numbers: [1, 2, 3, 4, 5, 5, 6, 7, 6, 7, 8, 9, 50],
            getProductBetween(min, max) {
                return this.numbers.reduce((prev, current) => {
                    if (current >= min && current <= max) {
                        prev *= current;
                    }
                    return prev;
                }, 1);
            },
        };
        console.log(obj1.getSum.call(obj1));
        console.log(obj2.getProductBetween.apply(obj2, [5, 10]));
        console.log(obj1.getSum.call(obj2));
        console.log(obj2.getProductBetween.apply(obj1, [5, 10]));
    }
}
//# sourceMappingURL=e1.js.map