class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;
    constructor(name: string, speed: number, id: number) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(amount: number): void{
        if(amount > 0){
            this.speed = Math.max(0, this.speed - amount);
            console.log(`Da giam toc do cua xe ${this.name} toc do hien tai la: ${this.speed}`);
        }
    }
    speedUp(amount: number): void{
        if(amount > 0){
            this.speed += amount;
            console.log(`Da tang toc do cua xe ${this.name}, toc do hien tai la: ${this.speed}`);
        }
    }
    showSpeed(): string{
        return `Ten xe: ${this.name}, Id: ${this.id}, Toc do hien tai: ${this.speed}`
    }
}
class Bicycle extends Vehicle{
    private gear: number;
    constructor(name: string, speed: number, id: number, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }
    public showInfo(): string{
        return `Ten xe: ${this.name}, Id: ${this.id}, Toc do hien tai: ${this.speed}, So banh rang: ${this.gear}`
    }
}

const newCar = new Vehicle("Porsche 356-A", 60, 1);
console.log(newCar.showSpeed());
const bike = new Bicycle("Xe đạp thể thao", 20, 2, 18);
console.log(bike.showInfo());
bike.speedUp(5);
console.log(bike.showInfo());