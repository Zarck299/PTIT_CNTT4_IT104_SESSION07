"use strict";
class Accounts {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    Login(password) {
        if (password === this.password) {
            this.isLogin = true;
            console.log("Dang nhap thanh cong!");
        }
        else {
            console.log("Sai mat khau!");
        }
    }
    Logout() {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("Dang xuat thanh cong!");
        }
    }
}
class UserAccs extends Accounts {
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    Login(password) {
        if (this.status === "banned") {
            console.log("Tai khoan nay da bi cam");
            return;
        }
        super.Login(password);
    }
    setStatus(status) {
        this.status = status;
    }
}
class AdminAcc extends Accounts {
    constructor(id, userName, password, role) {
        super(id, userName, password, "admin");
    }
    banUser(user) {
        user.setStatus("banned");
        console.log(`Admin ${this.userName} đã cấm tài khoản ${user.userName}.`);
    }
}
const user01 = new UserAccs(1, "NguyenVanA", "123456", "user", "active");
const user02 = new UserAccs(2, "TranThiB", "abcdef", "user", "banned");
const admin = new AdminAcc(1, "SuperNova", "11092006", "admin");
user01.Login("123456");
admin.banUser(user01);
user02.Login("abcdef");
