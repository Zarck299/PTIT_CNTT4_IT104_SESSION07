"use strict";
class Account {
    constructor(id, userName, password, isLogin, role) {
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
class UserAcc extends Account {
    constructor(id, userName, password, isLogin, role, status) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }
    Login(password) {
        if (this.status === "banned") {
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
