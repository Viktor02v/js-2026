"use strict";
// Створити службове авто (водій, марка, номер).
// Створити клас таким чином, щоб можна було створити тільки один екземпляр цього класу.
{
    // if (confirm('Start testing ?')) {
    class ServiceCar {
        driver;
        brand;
        vehicleNumber;
        static serviceCarRef;
        constructor(driver, brand, vehicleNumber) {
            this.driver = driver;
            this.brand = brand;
            this.vehicleNumber = vehicleNumber;
            if (ServiceCar.serviceCarRef)
                return ServiceCar.serviceCarRef;
            ServiceCar.serviceCarRef = this;
        }
        toString() {
            return `${this.driver} / ${this.brand} / ${this.vehicleNumber}`;
        }
    }
    const some = new ServiceCar('some', 'some', 'some');
    const some1 = new ServiceCar('some1', 'some1', 'some1');
    document.write(`${some} <br>`);
    document.write(`${some1}`);
    // }
}
//# sourceMappingURL=e3.js.map