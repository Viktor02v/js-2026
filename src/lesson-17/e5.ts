// Склад. База товарів, які зберігаються на складі:
// назва товару,
// одиниця виміру,
// кількість,
// фірма виробник (назва, реєстраційний номер).
// Організувати реєстрацію / відвантаження товарів,
// фільтрація за назвою товару,
// фільтрація за назвою фірми

{
  // if (confirm('Start testing ?')) {
  type MeasurementUnit = 'singular' | 'dozen' | 'hundred' | 'thousand'

  class ProductFirm {
    constructor(
      public name: string,
      public registrationNumber: string,
    ) {}
    toString() {
      return `<p>${this.name} / ${this.registrationNumber}</p>`
    }
  }

  class Product {
    #amount: number = 0
    firm: ProductFirm
    constructor(
      public name: string,
      public measurementUnit: MeasurementUnit,
      amount: number,
      public firmName: string,
      public firmRegistrationNumber: string,
    ) {
      this.firm = new ProductFirm(firmName, firmRegistrationNumber)
      this.amount = amount
    }
    get amount() {
      return this.#amount
    }

    set amount(newVal) {
      if (newVal < 0) throw new Error(`Product amount can't be less then 0!`)
      if (!Number.isInteger(newVal))
        throw new Error(`Product amount has to be an integer!`)
      this.#amount = newVal
    }

    toString() {
      return `<p>${this.name} / ${this.measurementUnit} / ${this.amount} / ${this.firmName} / ${this.firmRegistrationNumber}</p>`
    }
  }

  type ProductFilter = 'product-name' | 'firm-name'

  const products: Product[] = [
    new Product('pie', 'dozen', 2, 'Some Firm', '00htt013'),
    new Product('pencil', 'singular', 19, 'Some Firm2', 'ssstt019'),
  ]

  const productsToBuy: Product[] = [
    new Product('pie', 'singular', 2, 'Some Firm', '00htt013'),
    new Product('pencil', 'singular', 10, 'Some Firm2', 'ssstt019'),
  ]

  class Warehouse {
    products: Product[]
    constructor(products: Product[]) {
      this.products = products
    }

    getProducts(filteredBy: ProductFilter, target: string): Product[] {
      return filteredBy === 'product-name'
        ? this.products.filter((el) => el.name === target)
        : this.products.filter((el) => el.firmName === target)
    }

    private normalizeProductAmount(
      amount: number,
      measurementUnit: MeasurementUnit,
    ): number {
      switch (measurementUnit) {
        case 'singular':
          return amount
        case 'dozen':
          return amount * 12
        case 'hundred':
          return amount * 100
        case 'thousand':
          return amount * 1000
        default:
          throw new Error('Smth went worng!')
      }
    }

    private getProductsAmount(products: Product[], product: Product): number {
      const matchingProducts = products.filter(
        (el) =>
          el.name === product.name &&
          el.firmRegistrationNumber === product.firmRegistrationNumber,
      )

      return matchingProducts.reduce((prev, current) => {
        let normalizedProductsAmount = this.normalizeProductAmount(
          current.amount,
          current.measurementUnit,
        )
        prev += normalizedProductsAmount
        return prev
      }, 0)
    }

    registerProducts(stockProducts: Product[]) {
      if (stockProducts.length === 0)
        throw new Error('You have to register at least one product!')

      for (const product of stockProducts) {
        const productExists = this.products.some(
          (el) =>
            el.name === product.name &&
            el.firmRegistrationNumber === product.firmRegistrationNumber,
        )

        if (!productExists)
          throw new Error(
            `Product : ${product.name}", from : "${product.firmName}" doesn't exist!`,
          )

        let availableWarehouseAmount = this.getProductsAmount(
          this.products,
          product,
        )

        let requestedStockAmount = this.getProductsAmount(
          stockProducts,
          product,
        )

        if (availableWarehouseAmount < requestedStockAmount)
          throw new Error(
            `There is a shortage of ${product.name}, requested amount : ${requestedStockAmount},
            while available : ${availableWarehouseAmount}!`,
          )
      }

      this.shipProducts(stockProducts)
    }

    shipProducts(registeredProducts: Product[]) {
      for (const product of registeredProducts) {
        let productToShip = this.products.find(
          (el) =>
            el.name === product.name &&
            el.firmRegistrationNumber === product.firmRegistrationNumber,
        )

        let availableWarehouseAmount = this.getProductsAmount(
          this.products,
          product,
        )

        let registeredProductsAmount = this.getProductsAmount(
          registeredProducts,
          product,
        )

        if (productToShip) {
          productToShip.amount =
            availableWarehouseAmount - registeredProductsAmount
          productToShip.measurementUnit = 'singular'
        }

        document.write(`
          <p>Product Name: ${product.name}</p>
          <p>Amount to ship: ${product.amount}</p> <br>
          `)
      }

      document.write(`
        Products after shipind :
        <p>${this.products.join('')}</p>
        `)
    }

    toString() {
      return `${this.products.join('')}`
    }
  }

  const some = new Warehouse(products)
  try {
    document.write(`${some} <br>`)
    document.write(
      `Filtered : ${some.getProducts('firm-name', 'Some Firm')} <br>`,
    )
    some.registerProducts(productsToBuy)
  } catch (e) {
    document.write(`${e}`)
  }

  // }
}
