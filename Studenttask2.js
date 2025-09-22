// Student class with encapsulation
class Student {
  // private property
  #marks;

  constructor(name, age, gender, phone, email, course, marks) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.phone = phone;
    this.email = email;
    this.course = course;
    this.#marks = marks;  // private
  }

  // getter method for marks
  getMarks() {
    return this.#marks;
  }

  // setter method for marks (with validation)
  setMarks(newMarks) {
    if(newMarks >= 0 && newMarks <= 100) {
      this.#marks = newMarks;
    } else {
      console.log("Invalid marks! Must be between 0 and 100.");
    }
  }

  // display student info
  getInfo() {
    return `
Name   : ${this.name}
Age    : ${this.age}
Gender : ${this.gender}
Phone  : ${this.phone}
Email  : ${this.email}
Course : ${this.course}
Marks  : ${this.#marks}
-----------------------------
    `;
  }
}

// Example usage
let s1 = new Student("Bharath", 24, "Male", "9642520578", "bharath@mail.com", "Ui/Ux", 95);

console.log(s1.getInfo());       // Shows student info
console.log(s1.getMarks());      // Access marks via getter

s1.setMarks(95);                 // Update marks
console.log(s1.getMarks());      // New marks = 95

s1.setMarks(150);                // Invalid, won’t update