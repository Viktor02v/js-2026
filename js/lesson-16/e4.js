"use strict";
// Об’єкт “Фірма” (використати члени-класи)
// ----------------------------------------------------------------------------------------------------------------------------------
// поля
// ----------------------------------------------------------------------------------------------------------------------------------
// назва фірми;
// дата заснування (рік, місяць);
// послуги (назва послуги, вартість, термін виконання);
// адреси філіалів (країна, місто, вулиця, номер будинку);
// ----------------------------------------------------------------------------------------------------------------------------------
// методи
// ----------------------------------------------------------------------------------------------------------------------------------
// визначення кількості років існування фірми;
// виведення всіх філіалів фірми у вказаному місті;
// виведення на екран послуг, що можуть бути виконані за вказану суму грошей та вказаний термін часу;
// ----------------------------------------------------------------------------------------------------------------------------------
{
    class FoundationDate {
        #year = 0;
        #month = 0;
        constructor(year, month) {
            this.year = year;
            this.month = month;
        }
        get year() {
            return this.#year;
        }
        set year(newVal) {
            if (newVal <= 0 || newVal < 1973)
                throw new Error('Please enter a correct year!');
            this.#year = newVal;
        }
        get month() {
            return this.#month;
        }
        set month(newVal) {
            if (newVal <= 0 || newVal > 12)
                throw new Error('Please enter a correct month number!');
            this.#month = newVal;
        }
        toString() {
            return `
      <p>${this.year}</p>
      <p>${this.month}</p>
      `;
        }
    }
    class Service {
        #name = '';
        #cost = 0;
        #executionTime = 0;
        #executionTimeMark = 'h';
        constructor(name, cost, executionTime, executionTimeMark) {
            this.name = name;
            this.cost = cost;
            this.executionTime = executionTime;
            this.executionTimeMark = executionTimeMark;
        }
        // name
        get name() {
            return this.#name;
        }
        set name(newVal) {
            if (newVal.length === 0)
                throw new Error('Name field cannot be empty!');
            this.#name = newVal;
        }
        // cost
        get cost() {
            return this.#cost;
        }
        set cost(newVal) {
            if (newVal < 0)
                throw new Error('Nagative numbers are restricted!');
            this.#cost = newVal;
        }
        // execution time
        get executionTime() {
            return this.#executionTime;
        }
        set executionTime(newVal) {
            if (newVal < 0)
                throw new Error('Nagative numbers are restricted!');
            this.#executionTime = newVal;
        }
        // execution time mark
        get executionTimeMark() {
            return this.#executionTimeMark;
        }
        set executionTimeMark(newVal) {
            this.#executionTimeMark = newVal;
        }
        toString() {
            return `
      <p>Service name: ${this.name}</p>
      <p>Service Cost: ${this.cost}</p>
      <p>Service Time: ${this.executionTime} ${this.executionTimeMark}</p>
      `;
        }
    }
    class Branch {
        country;
        city;
        street;
        houseNumber;
        constructor(country, city, street, houseNumber) {
            this.country = country;
            this.city = city;
            this.street = street;
            this.houseNumber = houseNumber;
        }
        toString() {
            return `
      <p>${this.country}</p>
      <p>${this.city}</p>
      <p>${this.street}</p>
      <p>${this.houseNumber}</p>
      `;
        }
    }
    const firmName = 'Some Firm';
    const foundationDate = new FoundationDate(2016, 9);
    const services = [
        new Service('Design', 10000, 4, 'h'),
        new Service('Landing page', 7000, 2, 'h'),
        new Service('Hosting', 2300, 1, 'h'),
        new Service('Admin Panel', 100000, 2, 'w'),
    ];
    const branches = [
        new Branch('Ukraine', 'Lviv', 'some1', 10),
        new Branch('Ukraine', 'Dnipro', 'some2', 12),
        new Branch('Ukraine', 'Dnipro', 'some3', 45),
    ];
    class Firm {
        name;
        foundationDate;
        services;
        branches;
        constructor(name, foundationDate, services, branches) {
            this.name = name;
            this.foundationDate = foundationDate;
            this.services = services;
            this.branches = branches;
        }
        getFirmFoundationDate() {
            const MONTHS_IN_YEAR = 12;
            const dateObj = new Date();
            const currentMonth = dateObj.getMonth() + 1;
            const currentYear = dateObj.getFullYear();
            const currentTotalMonths = currentYear * MONTHS_IN_YEAR + currentMonth;
            const foundationDateTotalMonths = this.foundationDate.year * MONTHS_IN_YEAR + this.foundationDate.month;
            const difference = currentTotalMonths - foundationDateTotalMonths;
            const years = Math.floor(difference / MONTHS_IN_YEAR);
            const months = difference % 12;
            return `${years}.${months} yo`;
        }
        getBranchesFrom(branchCity) {
            const formatedBranchCity = branchCity.trim().toLowerCase();
            if (formatedBranchCity.length === 0)
                throw new Error(`Value can't be empty`);
            let branches = this.branches.filter((el) => el.city.trim().toLowerCase() === formatedBranchCity);
            if (branches.length === 0)
                throw new Error(`No branches with city "${branchCity}" has been found!`);
            for (const branch of branches) {
                document.write(`
          <p>${branch.country}</p>
          <p>${branch.city}</p>
          <p>${branch.street}</p>
          <p>${branch.houseNumber}</p>
          <br>
          `);
            }
        }
        convertToHours(time, mark) {
            const HOURS_IN_DAY = 24;
            const HOURS_IN_WEEK = HOURS_IN_DAY * 7;
            const HOURS_IN_MONTH = HOURS_IN_DAY * 30;
            const HOURS_IN_YEAR = HOURS_IN_MONTH * 12;
            switch (mark) {
                case 'h':
                    return time;
                case 'd':
                    return time * HOURS_IN_DAY;
                case 'w':
                    return time * HOURS_IN_WEEK;
                case 'm':
                    return time * HOURS_IN_MONTH;
                case 'y':
                    return time * HOURS_IN_YEAR;
            }
        }
        getSrvicesWithin(servicePrice, serviceTime, serviceTimeMark) {
            if (servicePrice <= 0)
                throw new Error('Service price has to be greater then 0!');
            if (serviceTime <= 0)
                throw new Error('Service execution time has to be greater then 0!');
            const availableServices = this.services.filter((el) => {
                const elExecutionTime = this.convertToHours(el.executionTime, el.executionTimeMark);
                const searchExecutionTime = this.convertToHours(serviceTime, serviceTimeMark);
                if (el.cost <= servicePrice && elExecutionTime <= searchExecutionTime)
                    return el;
            });
            if (availableServices.length === 0)
                throw new Error(`No services by this criterias: price ${servicePrice}, 
          time ${serviceTime}${serviceTimeMark}
          has been found!`);
            for (const service of availableServices) {
                document.write(`<h4>${service.name}</h4>`);
                document.write('<ul>');
                document.write(`
          <li>${service.cost}</li>
          <li>${service.executionTime}${service.executionTimeMark}</li>
          `);
                document.write('</ul><br>');
            }
        }
        toString() {
            return `${this.name}`;
        }
    }
    const company = new Firm(firmName, foundationDate, services, branches);
    try {
        document.write(`${company.toString()} <br>`);
        document.write(`Firm exists within: ${company.getFirmFoundationDate()} <br>`);
        company.getBranchesFrom('dnipro');
        company.getSrvicesWithin(10000, 5, 'h');
    }
    catch (e) {
        document.write(`${e}`);
    }
    // }
}
//# sourceMappingURL=e4.js.map