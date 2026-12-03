"use strict";
//  Створити об’єкт «Авто».
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Поля(властивості):
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Марка
// Розмір бака
// Кількість наявних літрів
// Кількість місць
// Кількість пасажирів
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Методи (дії):
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Заправка на вказану кількість літрів
// Виведення кількості пасажирів
// Додавання пасажирів
// Висадка пасажирів
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
{
    if (confirm('Start testing ?')) {
        const vehicle = {
            brand: 'Mercedes GLE',
            tankCapacity: 85,
            availableCapacity: 20,
            positionsNum: 4,
            passangersNum: 2,
            fillUpTank(liters) {
                let freeTank = Math.floor(this.tankCapacity - this.availableCapacity);
                if (freeTank !== 0 && liters <= freeTank)
                    this.availableCapacity += liters;
            },
            getPassangerCount() {
                return this.passangersNum.toString();
            },
            addPassanger(newPassangers) {
                let freePossitions = this.positionsNum - this.passangersNum;
                if (freePossitions !== 0 && newPassangers <= freePossitions)
                    this.passangersNum += newPassangers;
            },
            removePassanger(passangersNumToRemove) {
                if (passangersNumToRemove <= this.passangersNum)
                    this.passangersNum -= passangersNumToRemove;
                else
                    this.passangersNum = 0;
            },
        };
        console.table(vehicle);
        vehicle.fillUpTank(20);
        vehicle.addPassanger(1);
        vehicle.removePassanger(2);
        console.table(vehicle);
        document.write(`Passangers count: ${vehicle.getPassangerCount()}`);
    }
}
//# sourceMappingURL=e3.js.map