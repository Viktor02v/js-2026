"use strict";
// Онлайн магазин
// - Назва магазину
// - список продавців (id продавця, ПІБ, рік реєстрації, рейтинг)
// - список покупців (id покупця,ПІБ, рейтинг, кількість покупок)
// - список складів (id складу, номер складу, адреса)
// - список товарів (назва, ціна, id продавця, id складу)
{
    class Seller {
        id;
        fullName;
        registrationYear;
        rating;
        constructor(id, fullName, registrationYear, rating) {
            this.id = id;
            this.fullName = fullName;
            this.registrationYear = registrationYear;
            this.rating = rating;
        }
        get getFullName() {
            return `${this.fullName.firstName}-${this.fullName.lastName}`;
        }
        toString() {
            return `<li>${this.id} / ${this.getFullName} / ${this.registrationYear} / ${this.rating}</li>`;
        }
    }
    const sellers = [
        new Seller(1, { firstName: 'First', lastName: 'Seller' }, 2026, 5),
        new Seller(2, { firstName: 'Second', lastName: 'Seller' }, 2026, 3),
        new Seller(3, { firstName: 'Third', lastName: 'Seller' }, 2026, 4),
    ];
    class Buyer {
        id;
        fullName;
        rating;
        purchasesNumber;
        constructor(id, fullName, rating, purchasesNumber) {
            this.id = id;
            this.fullName = fullName;
            this.rating = rating;
            this.purchasesNumber = purchasesNumber;
        }
        get getFullName() {
            return `${this.fullName.firstName}-${this.fullName.lastName}`;
        }
        toString() {
            return `<li>${this.id} / ${this.getFullName} / ${this.rating} / ${this.purchasesNumber}</li>`;
        }
    }
    const buyers = [
        new Buyer(1, { firstName: 'First', lastName: 'Buyer' }, 5, 0),
        new Buyer(2, { firstName: 'Second', lastName: 'Buyer' }, 3, 0),
        new Buyer(3, { firstName: 'Third', lastName: 'Buyer' }, 4, 0),
    ];
    class Warehouse {
        id;
        number;
        address;
        constructor(id, number, address) {
            this.id = id;
            this.number = number;
            this.address = address;
        }
        get getAdress() {
            return `${this.address.city} : ${this.address.street}`;
        }
        toString() {
            return `<li>${this.id} / ${this.number} / ${this.getAdress}</li>`;
        }
    }
    const warehouses = [
        new Warehouse(1, 19, { city: 'Kyiv', street: 'Gorodskya,125' }),
        new Warehouse(2, 15, { city: 'Lviv', street: 'Аntonovicha,48' }),
        new Warehouse(3, 11, { city: 'Ternopil', street: 'Bam,20' }),
    ];
    class Product {
        name;
        price;
        sellerId;
        warehouseId;
        constructor(name, price, sellerId, warehouseId) {
            this.name = name;
            this.price = price;
            this.sellerId = sellerId;
            this.warehouseId = warehouseId;
        }
        toString() {
            return `<li>${this.name} / ${this.price} / ${this.sellerId} / ${this.warehouseId}</li>`;
        }
    }
    const products = [
        new Product('Training Bottle', 190, sellers[0].id, warehouses[0].id),
        new Product('Proteine Powder 3kg', 5000, sellers[1].id, warehouses[1].id),
        new Product('Creatine Powder 360g', 1200, sellers[2].id, warehouses[2].id),
    ];
    class Store {
        name;
        sellersList;
        buyersList;
        warehousesList;
        productsList;
        constructor(name, sellersList, buyersList, warehousesList, productsList) {
            this.name = name;
            this.sellersList = sellersList;
            this.buyersList = buyersList;
            this.warehousesList = warehousesList;
            this.productsList = productsList;
        }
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
      `;
        }
    }
    const store = new Store('Some store', sellers, buyers, warehouses, products);
    document.write(`${store}`);
    // }
}
//# sourceMappingURL=e7.js.map