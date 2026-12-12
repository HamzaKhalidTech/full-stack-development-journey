
console.log("===== JAVASCRIPT CLASSES =====");

// ===================================
// 1. BASIC CLASS
// ===================================

class Student {
  constructor(name, age, semester) {
    this.name = name;
    this.age = age;
    this.semester = semester;
  }

  introduce() {
    console.log(`My name is ${this.name}`);
  }

  study() {
    console.log(`${this.name} is studying JavaScript`);
  }

  getDetails() {
    return `${this.name} | Age: ${this.age} | Semester: ${this.semester}`;
  }
}

const student1 = new Student("Hamza", 22, 5);
const student2 = new Student("Ali", 21, 4);

student1.introduce();
student2.introduce();

student1.study();

console.log(student1.getDetails());


// ===================================
// 2. UPDATING OBJECT PROPERTIES
// ===================================

student1.age = 23;

console.log("Updated Age:", student1.age);


// ===================================
// 3. EMPLOYEE CLASS
// ===================================

class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }

  introduce() {
    console.log(`Employee: ${this.name}`);
    console.log(`Position: ${this.position}`);
  }

  increaseSalary(amount) {
    this.salary += amount;

    console.log("Updated Salary:", this.salary);
  }
}

const employee1 = new Employee(
  "Hamza",
  "Web Developer",
  50000
);

employee1.introduce();
employee1.increaseSalary(10000);


// ===================================
// 4. STATIC METHODS
// ===================================

class Calculator {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

console.log("Addition:", Calculator.add(10, 20));
console.log("Multiplication:", Calculator.multiply(5, 4));


// ===================================
// 5. INSTANCE CHECK
// ===================================

console.log(student1 instanceof Student);
console.log(employee1 instanceof Employee);


// ===================================
// 6. SHARED PROTOTYPE METHOD
// ===================================

console.log(
  "Shared Method:",
  student1.introduce === student2.introduce
);


// ===================================
// 7. CLASS NAME
// ===================================

console.log("Class Name:", student1.constructor.name);
