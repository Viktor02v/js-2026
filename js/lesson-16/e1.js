"use strict";
// Exercise 1
{
    // if (confirm('Start testing ?')) {
    // --------------------------------------------------------------------------------------------------------------------------------------------
    // Наплічник
    // Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг.
    // --------------------------------------------------------------------------------------------------------------------------------------------
    // type Item = {
    //   name: string
    //   weight: number
    // }
    // const items: Item[] = [
    //   {
    //     name: 'Pencil',
    //     weight: 0.15,
    //   },
    //   {
    //     name: 'Laptop',
    //     weight: 9,
    //   },
    // ]
    // class Backpack {
    //   #weight: number = 0
    //   #items: Item[] = []
    //   constructor() {}
    //   get weight() {
    //     return this.#weight
    //   }
    //   set weight(newValue) {
    //     if (newValue > 10)
    //       throw new Error(`Backpack weight should not exceed 10kg!`)
    //     if (newValue < 0)
    //       throw new Error(`Backpack weight should be greater or equal 0!`)
    //     this.#weight = newValue
    //   }
    //   get items(): Item[] {
    //     return this.#items
    //   }
    //   set items(newItems: Item[]) {
    //     for (const item of newItems) {
    //       const newWeight = this.weight + item.weight
    //       if (newWeight > 10) {
    //         throw new Error('Backpack capacity is exceeded!')
    //       }
    //       this.#items.push(item)
    //       this.weight = newWeight
    //     }
    //   }
    //   toString() {
    //     return `
    //     Backpack weight: ${this.weight} <br>
    //     Backpack items: ${this.items.length === 0 ? 0 : this.items.length}
    //     `
    //   }
    // }
    // const bakcpack = new Backpack()
    // try {
    //   bakcpack.items = items
    //   document.write(bakcpack.toString())
    // } catch (e) {
    //   document.write(`${e}`)
    // }
    // --------------------------------------------------------------------------------------------------------------------------------------------
    // 	Магазин
    // Клас із полями #stock (масив з товарами (назва, кількість)) і #revenue.
    // Дозвольте продавати товар, якщо є запас.
    // --------------------------------------------------------------------------------------------------------------------------------------------
    // type StockItem = {
    //   name: string
    //   quantity: number
    //   price: number
    // }
    // const stock: StockItem[] = [
    //   {
    //     name: 'Pencil',
    //     quantity: 15,
    //     price: 10,
    //   },
    //   {
    //     name: 'Laptop',
    //     quantity: 10,
    //     price: 1200,
    //   },
    // ]
    // class Store {
    //   #stock: StockItem[] = []
    //   #revenue: number = 0
    //   constructor(stock: StockItem[]) {
    //     this.stock = stock
    //   }
    //   get stock(): StockItem[] {
    //     return this.#stock
    //   }
    //   set stock(newStock: StockItem[]) {
    //     this.#stock = [...newStock]
    //   }
    //   get revenue(): number {
    //     return this.#revenue
    //   }
    //   set revenue(newVal: number) {
    //     this.#revenue += newVal
    //   }
    //   sellProduct(productName: string, productQuantity: number) {
    //     const product = this.stock.find((item) => item.name === productName)
    //     if (!product || product.quantity < productQuantity) {
    //       throw new Error('Product is not found or insufficient in stock!')
    //     }
    //     product.quantity -= productQuantity
    //     this.revenue = productQuantity * product.price
    //   }
    //   toString() {
    //     return `
    //       <p>Stock Items Length: ${this.stock.length}</p>
    //       <ul>
    //       ${this.stock.map((item) => `<li>${item.name}: ${item.quantity}</li>`).join('')}
    //       </ul>
    //       <p>Revenue: ${this.revenue}</p>
    //     `
    //   }
    // }
    // const store = new Store(stock)
    // try {
    //   store.sellProduct('Pencil', 2)
    //   store.sellProduct('Laptop', 2)
    //   document.write(store.toString())
    // } catch (e) {
    //   document.write(`${e}`)
    // }
    // --------------------------------------------------------------------------------------------------------------------------------------------
    // 	Піцерія
    //  Клас із полями #ingredients і #orders. Замовлення можливі, якщо є інгредієнти.
    // --------------------------------------------------------------------------------------------------------------------------------------------
    // type Ingridient = {
    //   name: string
    //   quantity: number
    // }
    // type OrderName = 'burger' | 'burger-xl'
    // type Order = {
    //   number: number
    //   name: OrderName
    // }
    // const ingredients: Ingridient[] = [
    //   { name: 'Burger bun', quantity: 1 },
    //   { name: 'Beef patty', quantity: 1 },
    //   { name: 'Cheddar cheese', quantity: 2 },
    //   { name: 'Lettuce', quantity: 1 },
    //   { name: 'Tomato', quantity: 2 },
    //   { name: 'Onion', quantity: 3 },
    //   { name: 'Pickles', quantity: 3 },
    //   { name: 'Ketchup', quantity: 15 },
    //   { name: 'Mustard', quantity: 10 },
    //   { name: 'Mayonnaise', quantity: 10 },
    // ]
    // const burderRecepy = [
    //   { name: 'Burger bun', quantity: 1 },
    //   { name: 'Beef patty', quantity: 1 },
    //   { name: 'Cheddar cheese', quantity: 1 },
    //   { name: 'Lettuce', quantity: 1 },
    //   { name: 'Tomato', quantity: 2 },
    //   { name: 'Onion', quantity: 2 },
    //   { name: 'Pickles', quantity: 2 },
    //   { name: 'Ketchup', quantity: 5 },
    //   { name: 'Mustard', quantity: 5 },
    //   { name: 'Mayonnaise', quantity: 5 },
    // ]
    // const burderXLRecepy = [
    //   { name: 'Burger bun', quantity: 1 },
    //   { name: 'Beef patty', quantity: 1 },
    //   { name: 'Cheddar cheese', quantity: 2 },
    //   { name: 'Lettuce', quantity: 1 },
    //   { name: 'Tomato', quantity: 2 },
    //   { name: 'Onion', quantity: 3 },
    //   { name: 'Pickles', quantity: 3 },
    //   { name: 'Ketchup', quantity: 15 },
    //   { name: 'Mustard', quantity: 10 },
    //   { name: 'Mayonnaise', quantity: 10 },
    // ]
    // class Pizzeria {
    //   #ingridients: Ingridient[] = []
    //   #orders: Order[] = []
    //   constructor(ingridients: Ingridient[]) {
    //     this.ingridients = ingridients
    //   }
    //   get ingridients() {
    //     return this.#ingridients
    //   }
    //   set ingridients(newIngridients: Ingridient[]) {
    //     this.#ingridients = [...newIngridients]
    //   }
    //   get orders() {
    //     return this.#orders
    //   }
    //   placeOrder(orderName: OrderName) {
    //     const recipe = orderName === 'burger' ? burderRecepy : burderXLRecepy
    //     for (const recipeItem of recipe) {
    //       let ingredient = this.ingridients.find(
    //         (el) => el.name === recipeItem.name,
    //       )
    //       if (!ingredient) {
    //         throw new Error(
    //           `MIssing ingredients for this order, please order something else!`,
    //         )
    //       }
    //       if (ingredient.quantity < recipeItem.quantity) {
    //         throw new Error(`Not enough ${recipeItem.name} in inventory!`)
    //       }
    //     }
    //     for (const recipeItem of recipe) {
    //       let ingredient = this.ingridients.find(
    //         (el) => el.name === recipeItem.name,
    //       )
    //       ingredient!.quantity -= recipeItem.quantity
    //     }
    //     this.#orders.push({
    //       name: orderName,
    //       number: Math.floor(Math.random() * 1000),
    //     })
    //   }
    //   toString() {
    //     return `
    //     <p>Ingredients :</p>
    //     <ul>
    //     ${this.ingridients.map((el) => `<li>${el.name} - ${el.quantity}</li>`).join('')}
    //     </ul>
    //     <br>
    //     <p>Orders :</p>
    //     <ul>
    //     ${this.orders.map((el) => `<li>${el.name} - ${el.number}</li>`).join('')}
    //     </ul>
    //     `
    //   }
    // }
    // const pizzeria = new Pizzeria(ingredients)
    // try {
    //   pizzeria.placeOrder('burger-xl')
    //   document.write(pizzeria.toString())
    // } catch (e) {
    //   document.write(`${e}`)
    // }
    // }
}
//# sourceMappingURL=e1.js.map