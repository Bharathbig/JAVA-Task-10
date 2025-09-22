class Student {
  #fees; // private field

  constructor(name, age, course, fees) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.#fees = fees;
  }

  setFees(newFees) {
    if (newFees > 0) {
      this.#fees = newFees;
    } else {
      console.log("Invalid fees amount");
    }
  }

  getFees() {
    return this.#fees;
  }

  getInfo() {
    return `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}, Fees: ${this.#fees}`;
  }
}

// Child class for school students
class SchoolStudent extends Student {
  constructor(name, age, course, fees, schoolName) {
    super(name, age, course, fees);
    this.schoolName = schoolName;
  }

  getInfo() {
    return `${super.getInfo()}, School: ${this.schoolName}`;
  }
}

// Child class for college students
class CollegeStudent extends Student {
  constructor(name, age, course, fees, collegeName) {
    super(name, age, course, fees);
    this.collegeName = collegeName;
  }

  getInfo() {
    return `${super.getInfo()}, College: ${this.collegeName}`;
  }
}

// Creating objects
let s1 = new SchoolStudent("Vinay", 16, "10th Grade", 20000, "Zph High School");
let s2 = new CollegeStudent("Bharath", 24, "B.tech", 70000, "Avanthi College");

// Display output
console.log(s1.getInfo());
console.log(s2.getInfo());
