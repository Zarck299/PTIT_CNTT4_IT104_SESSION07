class Accounts {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role:  string;
    constructor(id: number, userName: string, password: string, role:  string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    public Login(password: string): void{
        if(password === this.password){
            this.isLogin = true;
            console.log("Dang nhap thanh cong!");
        } else{
            console.log("Sai mat khau!");
        }
    }
    public Logout(): void{
        if(this.isLogin){
            this.isLogin = false;
            console.log("Dang xuat thanh cong!");
        }
    }
}
class UserAccs extends Accounts{
    protected status: "active"|"banned";
    constructor(id: number, userName: string, password: string, role:  string, status: "active"|"banned") {
        super(id, userName, password,role);
        this.status = status;
    }
    public override Login(password: string): void {
        if(this.status === "banned"){
            console.log("Tai khoan nay da bi cam");
            return;
        }
        super.Login(password);
    }
    public setStatus(status: "active" | "banned"): void{
        this.status = status;
    }
}
class AdminAcc extends Accounts{
    constructor(id: number, userName: string, password: string, role: string) {
        super(id, userName, password,"admin");
    }
    public banUser(user: UserAccs): void{
        user.setStatus("banned");
        console.log(`Admin ${this.userName} đã cấm tài khoản ${user.userName}.`);
    }
}
const user01 = new UserAccs(1, "NguyenVanA", "123456", "user", "active");
const user02 = new UserAccs(2, "TranThiB", "abcdef", "user", "banned");
const admin = new AdminAcc(1, "SuperNova","11092006", "admin");

user01.Login("123456");
admin.banUser(user01);
user02.Login("abcdef");
