"use strict";
// Exercise 1. Гараж-майстерня
// - Власник гаража
// - Адреса
//     - місто
//     - вулиця
//     - номер
// - масив автомобілів (марка, номер, тип поломки, телефон власника)
{
    // if (confirm('Start testing ?')) {
    class Address {
        city;
        street;
        houseNumber;
        constructor(city, street, houseNumber) {
            this.city = city;
            this.street = street;
            this.houseNumber = houseNumber;
        }
        toString() {
            return `${this.city} / ${this.street} / ${this.houseNumber}`;
        }
    }
    class VehicleInfo {
        brand;
        malfunctionType;
        ownerMobile;
        constructor(brand, malfunctionType, ownerMobile) {
            this.brand = brand;
            this.malfunctionType = malfunctionType;
            this.ownerMobile = ownerMobile;
        }
        toString() {
            return `${this.brand} / ${this.malfunctionType} / ${this.ownerMobile}`;
        }
    }
    class Garage {
        owner;
        address;
        vehiclesList;
        constructor(owner, address, vehiclesList) {
            this.owner = owner;
            this.address = address;
            this.vehiclesList = vehiclesList;
        }
        toString() {
            return `
      <p>Owner: ${this.owner}</p>
      <p>Address: ${this.address}</p>
      <p>Vehicle list: ${this.vehiclesList.map((el) => `
        <p>${el}</p>
        `)}</p>
      `;
        }
    }
    const garage = new Garage('Ivan', new Address('Kyiv', 'Khreschatyk', '#5'), [
        new VehicleInfo('Mercedes', 'medium', '+3809458673'),
        new VehicleInfo('BMW', 'low', '+3809958673'),
        new VehicleInfo('Audi', 'strong', '+3809384673'),
    ]);
    document.write(garage.toString());
    // }
}
//# sourceMappingURL=e1.js.map