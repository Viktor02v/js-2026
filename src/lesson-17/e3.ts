// Створити службове авто (водій, марка, номер).
// Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.

{
  // if (confirm('Start testing ?')) {
  class ServiceCar {
    static serviceCarRef: ServiceCar
    constructor(
      public driver: string,
      public brand: string,
      public vehicleNumber: string,
    ) {
      if (ServiceCar.serviceCarRef) return ServiceCar.serviceCarRef
      ServiceCar.serviceCarRef = this
    }

    toString() {
      return `${this.driver} / ${this.brand} / ${this.vehicleNumber}`
    }
  }

  const some = new ServiceCar('some', 'some', 'some')
  const some1 = new ServiceCar('some1', 'some1', 'some1')

  document.write(`${some} <br>`)
  document.write(`${some1}`)
  // }
}
