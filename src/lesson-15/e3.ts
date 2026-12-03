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
    type Vehicle = {
      brand: string
      tankCapacity: number
      availableCapacity: number
      positionsNum: number
      passangersNum: number
      fillUpTank: (liters: number) => void
      getPassangerCount: () => string
      addPassanger: (newPassangers: number) => void
      removePassanger: (passangersNumToRemove: number) => void
    }

    const vehicle: Vehicle = {
      brand: 'Mercedes GLE',
      tankCapacity: 85,
      availableCapacity: 20,
      positionsNum: 4,
      passangersNum: 2,

      fillUpTank(liters: number): void {
        let freeTank = Math.floor(this.tankCapacity - this.availableCapacity)
        if (freeTank !== 0 && liters <= freeTank)
          this.availableCapacity += liters
      },
      getPassangerCount(): string {
        return this.passangersNum.toString()
      },
      addPassanger(newPassangers: number): void {
        let freePossitions = this.positionsNum - this.passangersNum
        if (freePossitions !== 0 && newPassangers <= freePossitions)
          this.passangersNum += newPassangers
      },
      removePassanger(passangersNumToRemove: number): void {
        if (passangersNumToRemove <= this.passangersNum)
          this.passangersNum -= passangersNumToRemove
        else this.passangersNum = 0
      },
    }
    console.table(vehicle)
    vehicle.fillUpTank(20)
    vehicle.addPassanger(1)
    vehicle.removePassanger(2)
    console.table(vehicle)
    document.write(`Passangers count: ${vehicle.getPassangerCount()}`)
  }
}
