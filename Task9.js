class Student {
  #fees;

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

  // Base method
  getDetails() {
    return `${this.name} has joined the course: ${this.course}`;
  }
}

// SchoolStudent overrides getDetails()
class SchoolStudent extends Student {
  constructor(name, age, course, fees, schoolName) {
    super(name, age, course, fees);
    this.schoolName = schoolName;
  }

  getInfo() {
    return `${super.getInfo()}, School: ${this.schoolName}`;
  }

  // overriding
  getDetails() {
    return `${this.name} is a School Student at ${this.schoolName}, enrolled in ${this.course}`;
  }
}

// CollegeStudent overrides getDetails()
class CollegeStudent extends Student {
  constructor(name, age, course, fees, collegeName) {
    super(name, age, course, fees);
    this.collegeName = collegeName;
  }

  getInfo() {
    return `${super.getInfo()}, College: ${this.collegeName}`;
  }

  // overriding
  getDetails() {
    return `${this.name} is a College Student at ${this.collegeName}, pursuing ${this.course}`;
  }
}

// Objects
let s1 = new SchoolStudent("Vinay", 16, "10th Grade", 30000, "Zph High School");
let s2 = new CollegeStudent("Bharath", 24, "B.tech", 80000, "Avanthi College");

// Output
console.log(s1.getInfo());
console.log(s1.getDetails());

console.log(s2.getInfo());
console.log(s2.getDetails());
