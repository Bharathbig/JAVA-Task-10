//Parent Class
class person {
    constructor(name,age) {
        this.name = name;this.age = age;
    }
    introduce() {
        return 'Hi,I am ${this.name} and I am ${this.age} years old.';
    }
}
//Child class extending person
class student extends person {
    constructor(name, age, grade) {
        super(name, age); //call parent constructor
        this.grade = grade;
    }
}
// create object of student
let students = newstudent("Bharath",24,"A");

//Call parent method
console.log(students.introduction());
// from person class

//Call child method
console.log(students.study());
// from student class