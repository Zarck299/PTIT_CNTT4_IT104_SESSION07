class Account {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role:  string;
    constructor(id: number, userName: string, password: string, isLogin: boolean, role:  string) {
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
class UserAcc extends Account{
    protected status: "active"|"banned";
    constructor(id: number, userName: string, password: string, isLogin: boolean, role:  string, status: "active"|"banned") {
        super(id, userName, password, isLogin,role);
        this.status = status;
    }
    public override Login(password: string): void {
        if(this.status === "banned"){
            console.log("Tai khoan nay da bi cam");
            return;
        }
        super.Login(password);
    }
}
const user1 = new UserAcc(1, "NguyenVanA", "123456", false, "user", "active");
const user2 = new UserAcc(2, "TranThiB", "abcdef", false, "user", "banned");

user1.Login("123456");
user1.Logout();
user2.Login("abcdef");