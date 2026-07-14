// console.log("helo");
// class student{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
// }
// const s1 = new student("Arslan",30)
// console.log(s1.name);

// class Person{
//     constructor(name,age){
//         this.name = name;
//         this.age = age;
//     }
//     show(){
//         console.log(`Name: ${this.name}`);
//         console.log(`Age: ${this.age}`);
        
//     }
// }
// const p1 = new Person("Arslan",21)
// p1.show()

// class Car{
//     constructor(brand,modle){
//         this.brand = brand;
//         this.modle = modle;
//     }
//     detailes(){
//         console.log(`Brand: ${this.brand}`);
//         console.log(`Modle: ${this.modle}`);
//     }
// }

// const c1 = new Car("BMW","M5")
// const c2 = new Car("ALTO","000")
// c1.detailes()
// c2.detailes()

class Employee{
    constructor(name){
        this.name = name;
    }
    showname(){
console.log(`Name: ${this.name}`);

    }
}
class Manager extends Employee{
    constructor(name,department){
        super(name);
        this.department = department;
    }
    showDeparment(){
        // console.log(`Name: ${this.name}`);
        console.log(`Deparment: ${this.department}`);
    }
}
const m1 = new Manager("Arslan","IT")
m1.showname()
m1.showDeparment()