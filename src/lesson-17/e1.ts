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
    constructor(
      public city: string,
      public street: string,
      public houseNumber: string,
    ) {}
    toString() {
      return `${this.city} / ${this.street} / ${this.houseNumber}`
    }
  }

  type MalfunctionType = 'low' | 'medium' | 'strong'

  class VehicleInfo {
    constructor(
      public brand: string,
      public malfunctionType: MalfunctionType,
      public ownerMobile: string,
    ) {}

    toString() {
      return `${this.brand} / ${this.malfunctionType} / ${this.ownerMobile}`
    }
  }

  class Garage {
    constructor(
      public owner: string,
      public address: Address,
      public vehiclesList: VehicleInfo[],
    ) {}
    toString() {
      return `
      <p>Owner: ${this.owner}</p>
      <p>Address: ${this.address}</p>
      <p>Vehicle list: ${this.vehiclesList.map(
        (el) => `
        <p>${el}</p>
        `,
      )}</p>
      `
    }
  }

  const garage = new Garage('Ivan', new Address('Kyiv', 'Khreschatyk', '#5'), [
    new VehicleInfo('Mercedes', 'medium', '+3809458673'),
    new VehicleInfo('BMW', 'low', '+3809958673'),
    new VehicleInfo('Audi', 'strong', '+3809384673'),
  ])
  document.write(garage.toString())
  // }
}
