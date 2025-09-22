class Student {
  #fees;   // private field

  constructor(name, age, course, fees) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.#fees = fees;  // private field initialized
  }

  // method to update fees
  setFees(newFees) {
    if (newFees > 0) {
      this.#fees = newFees;
    } else {
      console.log("Invalid fees amount");
    }
  }

  // method to view fees
  getFees() {
    return this.#fees;
  }

  getInfo() {
    return "Name: " + this.name + 
           ", Age: " + this.age + 
           ", Course: " + this.course + 
           ", Fees: " + this.#fees;
  }
}

// create student objects
let s1 = new Student("Bharath", 24, "B.Tech", 50000);
let s2 = new Student("Sameer", 22, "MBA", 70000);

// show details
console.log(s1.getInfo());
console.log(s2.getInfo());

// update fees
s1.setFees(55000);
console.log("Updated Bharath's Fees: " + s1.getFees());