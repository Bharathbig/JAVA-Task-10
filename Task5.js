class Student {
  // private property
  #marks;

  constructor(name, age, course, marks) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.#marks = marks; // private marks
  }

  // public method to show basic info
  getInfo() {
    return "Name: " + this.name + ", Age: " + this.age + ", Course: " + this.course;
  }

  // public method to show grade, not marks
  getGrade() {
    if (this.#marks >= 90) return "A+";
    else if (this.#marks >= 75) return "A";
    else if (this.#marks >= 60) return "B";
    else if (this.#marks >= 40) return "C";
    else return "Fail";
  }
}

// Example usage
let s1 = new Student("Bharath", 24, "B.Tech", 82);
console.log(s1.getInfo());
console.log("Grade:", s1.getGrade());

// ❌ Direct access not allowed: console.log(s1.#marks);