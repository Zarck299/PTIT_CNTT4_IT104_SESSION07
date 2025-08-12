class Employee {
    public name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(): string {
        return `Name: ${this.name}, Company: ${this.company}, Phone number: ${this.phone}`
    }
}
class Manager extends Employee {
    public teamsize: number;
    constructor(name: string, company: string, phone: string, teamsize: number) {
        super(name, company, phone);
        this.teamsize = teamsize;
    }
    public override printInfo(): string {
        return `${super.printInfo()}So thanh vien trong nhom: ${this.teamsize}`
    }
}
const newMem = new Manager("Anh", "PTIT", "0976260744", 12);
console.log(newMem)
