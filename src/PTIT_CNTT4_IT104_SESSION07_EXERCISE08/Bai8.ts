class Accounts2 {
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
class CheckingAccount extends Accounts2{
    private overdraftLimit: number;
    constructor(accountNumber: string, initialBalance: number, overdraftLimit: number) {
        super(accountNumber, initialBalance);
        this.overdraftLimit = overdraftLimit;
    }
    public override withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút ra phải lớn hơn 0");
            return;
        }
        if (this.balance - amount < -this.overdraftLimit) {
            console.log(`Không thể rút vì vượt hạn mức thấu chi ${this.overdraftLimit}`);
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
        console.log(`Đã rút ${amount}, số dư hiện tại: ${this.balance}`);
    }
}
const checking = new CheckingAccount("ACC123", 1000, 300);

checking.deposit(500);
checking.withdraw(200);
checking.withdraw(1300);
checking.withdraw(1);

checking.showHistory()