"use strict";
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        return `Ten dong vat: ${this.name}`;
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("Woof, woof!");
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("Meow, meow!");
    }
}
const newCat = new Cat("Mimi");
console.log(newCat.printName());
;
newCat.makeNoise();
const newDog = new Dog("Milu");
console.log(newDog.printName());
;
newDog.makeNoise();
