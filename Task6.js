class Student {
  constructor(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
  }

  getInfo() {
    return "Name: " + this.name + ", Age: " + this.age + ", Course: " + this.course;
  }
}

// creating multiple student objects
let s1 = new Student("Bharath", 24, "B.Tech");
let s2 = new Student("Vinay", 23, "MBA");
let s3 = new Student("Sameer", 21, "Diploma");

// printing details
console.log(s1.getInfo());
console.log(s2.getInfo());
console.log(s3.getInfo());