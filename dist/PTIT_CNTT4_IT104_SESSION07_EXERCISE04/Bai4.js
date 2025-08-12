"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Ten sinh vien: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Ten: ${this.name}, Ma sinh vien: ${this.id}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Ten: ${this.name}, Ten mon hoc: ${this.subject}`);
    }
}
const newStudent = new Student("Vu Hong Anh", 1);
const newTeacher = new Teacher("Tran An", "Cau truc du lieu giai thuat");
newStudent.displayInfo();
newTeacher.displayInfo();
