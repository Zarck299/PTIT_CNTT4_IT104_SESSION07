abstract class Animal {
    public name: string;
    constructor(name: string) {
        this.name = name;
    }
    printName(): string{
        return `Ten dong vat: ${this.name}`
    }
    abstract makeNoise(): void;
}
class Dog extends Animal {
    public makeNoise(): void {
        console.log("Woof, woof!");
    }
}
class Cat extends Animal {
    public makeNoise(): void {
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