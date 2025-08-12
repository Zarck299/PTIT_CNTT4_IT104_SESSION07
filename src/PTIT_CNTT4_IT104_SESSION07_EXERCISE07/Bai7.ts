class Account2 {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: "active" | "closed";
    constructor(accountNumber: string, initialBalance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    public deposit(amount: number): void{
        if(amount <= 0){
            console.log("So tien nap vao phai lon hon 0");
            return;
        }
        this.balance += amount;
        this.history.push(`Nap ${amount} | So du tai khoan: ${this.balance}`);
        console.log(`Da nap ${amount} , So du tai khoan: ${this.balance}`);
        
    }
    public withdraw(amount: number): void{
        if(amount <= 0){
            console.log("So tien rut ra phai lon hon 0");
            return;
        }
        if (amount > this.balance) {
            console.log("Số dư không đủ!");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rut ${amount} | So du tai khoan: ${this.balance}`);
        console.log(`Da rut ${amount} , So du tai khoan: ${this.balance}`);
        
    }
    public showHistory(): void{
        console.log(`Lich su giao dich tai khoan:  ${this.accountNumber}`);
        this.history.forEach((record, index) => {
            console.log(`${index + 1}: ${record}`);
        })
    }
}
class SavingAccount extends Account2{
    private interestRate: number;
    constructor(accountNumber: string, initialBalance: number, interestRate: number) {
        super(accountNumber, initialBalance);
        this.interestRate = interestRate;
    }
    public override withdraw(amount: number): void {
        if (amount <= 0) {
            console.log(`So tien rut ra phai lon hon 0`);
            return;
        }
        if (amount > this.balance) {
            console.log(`So tien rut ra phai nho hon so tien dang co`);
            return;
        }
        this.balance -= amount;
        this.history.push(`Rut: ${amount} | So du: ${this.balance}`);
        console.log(`Da rut ${amount} VND, So du trong tai khoan hien tai: ${this.balance}`);
    }
}
const saving = new SavingAccount("ACC123", 1000, 0.05);

saving.deposit(500);
saving.withdraw(200);
saving.withdraw(1300);
saving.withdraw(1);

saving.showHistory()