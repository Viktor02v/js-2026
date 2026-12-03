// Розробити клас MultChecker для перевірки таблиці множення
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Поля
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Число, яке перевіряємо (наприклад, перевірка частини таблиці множення на 7)
// Кількість правильних відповідей
// Кількість неправильних відповідей
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Методи
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Генерування прикладу (метод випадковим чином визначає друге число, перше число фіксоване)
// Перевірка правильності вказаної відповіді
// render - виведення інформації про тестування на екран
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

{
  if (confirm('Start testing ?')) {
    class MultChecker {
      numberToCheck: number
      correctCount: number
      wrongCount: number
      constructor(
        numberToCheck: number,
        correctCount: number,
        wrongCount: number,
      ) {
        this.numberToCheck = numberToCheck
        this.correctCount = correctCount
        this.wrongCount = wrongCount
      }
      generateExercise(): {
        randomSecondNumber: number
        exerciseToShow: string
        sum: number
      } {
        if (this.numberToCheck < 0)
          throw new Error(`Please enter a number that is greater then 0!`)
        const randomSecondNumber = 1 + Math.floor(Math.random() * (20 - 1 + 1))
        const sum = this.numberToCheck * randomSecondNumber
        const exerciseToShow = `${this.numberToCheck} * ${randomSecondNumber}`
        return { randomSecondNumber, exerciseToShow, sum }
      }
      checkAnswer(userAnswer: number) {
        if (userAnswer === this.generateExercise().sum) this.correctCount++
        else this.wrongCount++
      }
      render() {
        document.write(
          `<p>${this.generateExercise().exerciseToShow} = ${this.generateExercise().sum}</p>
        <p>${this.correctCount}</p> 
        <p>${this.wrongCount}</p>`,
        )
      }
    }

    let obj = new MultChecker(4, 0, 0)

    obj.generateExercise()
    obj.checkAnswer(12)
    obj.render()
  }
}
