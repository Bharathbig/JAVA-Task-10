//Base class
class student {
    constructor(name) {
        this.name = name;
    }
    getrole() {
        return '${this.name} is a student.';
    }
} 
//Subclass 1
class Schoolstudent extends student {
    getrole() {
        return '${this.name} is a school student.';
    }
}
//Subclass 2
class Collegestudent extends student {
    getrole() {
        return '${this.name} is a College student.';
    }
}
//Objects create
let Students1 = new Schoolstudent("Bharath");
let Students2 = new Collegestudent("Sameer");

//Polymorphism: same method name - different behaviour
console.log(Students1.getrole());
console.log(Students2.getrole());