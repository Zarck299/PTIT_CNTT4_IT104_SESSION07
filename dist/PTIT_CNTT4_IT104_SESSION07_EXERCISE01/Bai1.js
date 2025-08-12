"use strict";
class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        return `Name: ${this.name}, Company: ${this.company}, Phone number: ${this.phone}`;
    }
}
class Manager extends Employee {
    constructor(name, company, phone, teamsize) {
        super(name, company, phone);
        this.teamsize = teamsize;
    }
    printInfo() {
        return `${super.printInfo()}So thanh vien trong nhom: ${this.teamsize}`;
    }
}
const newMem = new Manager("Anh", "PTIT", "0976260744", 12);
console.log(newMem);
