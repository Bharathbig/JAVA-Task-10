class Student {
  constructor(name, age, gender, phone, email, course, marks) {
    this.name = name;
    this.age = age;
    this.gender = gender;
    this.phone = phone;
    this.email = email;
    this.course = course;
    this.marks = marks;
  }

  getInfo() {
    console.log( `\nName: ${this.name} Age: ${this.age} Gender: ${this.gender} Phone: ${this.phone} Email: ${this.email}Course: ${this.course}Marks: ${this.marks}`);
  }
}

let s1 = new Student("Vinay", 23, "Male", "7389068543", "vinay@gmail.com", "UI/UX", 90);

let s2 = new Student("Bharath", 24, "Male", "9642520578", "bharath@gmail.com", "UI/UX", 95);
let s3 = new Student("Sameer", 25, "Male", "9625068543", "sameer@gmail.com", "UI/UX", 92);
s1.getInfo()
s2.getInfo()
s3.getInfo()

