class Student {
    #fees;

    constructor(name, age, course, fees) {
        this.name = name;
        this.age = age;
        this.course = course;
        this.#fees = fees;
    }

    // Private method
    #applyDiscount() {
        // 10% discount
        return this.#fees - (this.#fees * 0.1);
    }

    // Public method to calculate final fees
    calculateFinalFees() {
        return this.#applyDiscount();
    }

    getInfo() {
        return `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}, Base Fees: ${this.#fees}`;
    }
}

// Example usage
let s1 = new Student("Bharath", 24, "B.Tech", 80000);
let s2 = new Student("Vinay", 21, "MBA", 50000);

console.log(s1.getInfo());
console.log("Final Fees (after discount): " + s1.calculateFinalFees());

console.log(s2.getInfo());
console.log("Final Fees (after discount): " + s2.calculateFinalFees());
