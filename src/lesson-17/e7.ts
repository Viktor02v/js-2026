// Онлайн магазин
// - Назва магазину
// - список продавців (id продавця, ПІБ, рік реєстрації, рейтинг)
// - список покупців (id покупця,ПІБ, рейтинг, кількість покупок)
// - список складів (id складу, номер складу, адреса)
// - список товарів (назва, ціна, id продавця, id складу)

{
  // if (confirm('Start testing ?')) {
  type FullName = {
    firstName: string
    lastName: string
  }

  // I could also add a validation to the crucial fields like : registrationYear,  rating, etc...,
  // but decided to not overcomplicate it as if we don't have any methods here and looks like this task is for
  // to work on the decomposition abilities :)

  type RatingSystem = 0 | 1 | 2 | 3 | 4 | 5

  class Seller {
    constructor(
      public id: number,
      public fullName: FullName,
      public registrationYear: number,
      public rating: RatingSystem,
    ) {}

    private get getFullName() {
      return `${this.fullName.firstName}-${this.fullName.lastName}`
    }

    toString() {
      return `<li>${this.id} / ${this.getFullName} / ${this.registrationYear} / ${this.rating}</li>`
    }
  }

  const sellers: Seller[] = [
    new Seller(1, { firstName: 'First', lastName: 'Seller' }, 2026, 5),
    new Seller(2, { firstName: 'Second', lastName: 'Seller' }, 2026, 3),
    new Seller(3, { firstName: 'Third', lastName: 'Seller' }, 2026, 4),
  ]

  class Buyer {
    constructor(
      public id: number,
      public fullName: FullName,
      public rating: RatingSystem,
      public purchasesNumber: number,
    ) {}
    private get getFullName() {
      return `${this.fullName.firstName}-${this.fullName.lastName}`
    }
    toString() {
      return `<li>${this.id} / ${this.getFullName} / ${this.rating} / ${this.purchasesNumber}</li>`
    }
  }

  const buyers: Buyer[] = [
    new Buyer(1, { firstName: 'First', lastName: 'Buyer' }, 5, 0),
    new Buyer(2, { firstName: 'Second', lastName: 'Buyer' }, 3, 0),
    new Buyer(3, { firstName: 'Third', lastName: 'Buyer' }, 4, 0),
  ]

  type Address = {
    city: string
    street: string
  }

  class Warehouse {
    constructor(
      public id: number,
      public number: number,
      public address: Address,
    ) {}
    private get getAdress() {
      return `${this.address.city} : ${this.address.street}`
    }
    toString() {
      return `<li>${this.id} / ${this.number} / ${this.getAdress}</li>`
    }
  }

  const warehouses: Warehouse[] = [
    new Warehouse(1, 19, { city: 'Kyiv', street: 'Gorodskya,125' }),
    new Warehouse(2, 15, { city: 'Lviv', street: 'Аntonovicha,48' }),
    new Warehouse(3, 11, { city: 'Ternopil', street: 'Bam,20' }),
  ]

  class Product {
    constructor(
      public name: string,
      public price: number,
      public sellerId: number,
      public warehouseId: number,
    ) {}
    toString() {
      return `<li>${this.name} / ${this.price} / ${this.sellerId} / ${this.warehouseId}</li>`
    }
  }

  const products: Product[] = [
    new Product('Training Bottle', 190, sellers[0]!.id, warehouses[0]!.id),
    new Product('Proteine Powder 3kg', 5000, sellers[1]!.id, warehouses[1]!.id),
    new Product(
      'Creatine Powder 360g',
      1200,
      sellers[2]!.id,
      warehouses[2]!.id,
    ),
  ]

  class Store {
    constructor(
      public name: string,
      public sellersList: Seller[],
      public buyersList: Buyer[],
      public warehousesList: Warehouse[],
      public productsList: Product[],
    ) {}
    toString() {
      return `
      <p>Sales: </p>
      <ul>
      ${this.sellersList.join('')}
      </ul>

      <p>Buyers: </p>
      <ul>
      ${this.buyersList.join('')}
      </ul>

      <p>Warehouses: </p>
      <ul>
      ${this.warehousesList.join('')}
      </ul>

      <p>Products: </p>
      <ul>
      ${this.productsList.join('')}
      </ul>
      `
    }
  }

  const store = new Store('Some store', sellers, buyers, warehouses, products)

  document.write(`${store}`)
  // }
}
