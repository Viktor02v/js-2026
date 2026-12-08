"use strict";
// Створити клас TDate для роботи із датами у форматі “день.місяць.рік”.
// Дата представляється структурою із трьома полями.
// Реалізувати методи збільшення/зменшення дати на певну кількість днів, місяців чи років.
// Введення та виведення дати реалізувати за допомогою методу  toString.
{
    // if (confirm('Start testing ?')) {
    class TDate {
        day = 0;
        month = 0;
        year = 0;
        constructor() {
            const dateObj = new Date();
            this.day = dateObj.getDate();
            this.month = dateObj.getMonth() + 1;
            this.year = dateObj.getFullYear();
        }
        getDateObject() {
            return new Date(this.year, this.month - 1, this.day);
        }
        updateDate(date) {
            this.day = date.getDate();
            this.month = date.getMonth() + 1;
            this.year = date.getFullYear();
        }
        increaseDayBy(days) {
            let increaseDay = this.getDateObject();
            let currentDay = increaseDay.getDate();
            increaseDay.setDate(currentDay + days);
            this.updateDate(increaseDay);
        }
        increaseMonthBy(months) {
            let increaseMonth = this.getDateObject();
            let currentMonth = increaseMonth.getMonth();
            increaseMonth.setMonth(currentMonth + months);
            this.updateDate(increaseMonth);
        }
        increaseYearBy(years) {
            let increaseYear = this.getDateObject();
            let currentYear = increaseYear.getFullYear();
            increaseYear.setFullYear(currentYear + years);
            this.updateDate(increaseYear);
        }
        toString() {
            return `${this.day}.${this.month}.${this.year}`;
        }
    }
    const date = new TDate();
    try {
        date.increaseDayBy(2);
        date.increaseMonthBy(-1);
        date.increaseYearBy(0);
        document.write(date.toString());
    }
    catch (e) {
        document.write(`${e}`);
    }
    // }
}
//# sourceMappingURL=e2.js.map