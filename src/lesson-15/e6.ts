// Розробити клас «Керівник танців»
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Поля
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Масив імен хлопців
// Масив імен дівчат
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Методи
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Метод випадкового вибору імені хлопця
// Метод випадкового вибору імені дівчини
// Метод виведення пари для танців
// Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

{
  if (confirm('Start testing ?')) {
    type Names = string[]

    const boys: Names = ['Igor', 'Stepan', 'Ivan']
    const girls: Names = ['Ivana', 'Galina', 'Tanya']

    class DanceInstructor {
      boys: Names
      girls: Names
      constructor(boys: Names, girls: Names) {
        this.boys = boys
        this.girls = girls
      }
      getRandomBoyName(): number {
        return Math.floor(Math.random() * this.boys.length)
      }
      getRandomGirlName(): number {
        return Math.floor(Math.random() * this.girls.length)
      }
      showDanceCouple(): string {
        return `${this.boys[this.getRandomBoyName()]} : ${this.girls[this.getRandomGirlName()]}`
      }
      run() {
        setInterval(() => document.write(this.showDanceCouple() + '<br>'), 5000)
      }
    }

    const danceInstructor = new DanceInstructor(boys, girls)

    document.write(danceInstructor.showDanceCouple())
    danceInstructor.run()
  }
}
