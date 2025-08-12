abstract class Person{
    public name: string;
    constructor(name: string){
        this.name = name;
    }
    displayInfo(): void{
        console.log(`Ten sinh vien: ${this.name}`);
        
    }
}
class Student extends Person {
    protected id: number;
    constructor(name: string,id: number) {
       super(name);
       this.id = id;
    }
    public override displayInfo(): void {
        console.log(`Ten: ${this.name}, Ma sinh vien: ${this.id}`)
    }
}
class Teacher extends Person {
    protected subject: string;
    constructor(name: string,subject: string) {
       super(name);
       this.subject = subject;
    }
    public override displayInfo(): void {
        console.log(`Ten: ${this.name}, Ten mon hoc: ${this.subject}`);
        
    }
}
const newStudent = new Student("Vu Hong Anh", 1);
const newTeacher = new Teacher("Tran An", "Cau truc du lieu giai thuat");
newStudent.displayInfo();
newTeacher.displayInfo();