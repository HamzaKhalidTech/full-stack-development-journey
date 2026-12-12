
// ==================================
// 1. Parent Class
// ==================================

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`My name is ${this.name}.`);
  }

  getAge() {
    console.log(`My age is ${this.age}.`);
  }
}

// ==================================
// 2. Student Child Class
// ==================================

class Student extends Person {
  constructor(name, age, semester, university) {
    super(name, age);

    this.semester = semester;
    this.university = university;
  }

  study() {
    console.log(`${this.name} is studying JavaScript.`);
  }

  getDetails() {
    console.log(`
Student Name: ${this.name}
Age: ${this.age}
Semester: ${this.semester}
University: ${this.university}
    `);
  }
}

// ==================================
// 3. Employee Child Class
// ==================================

class Employee extends Person {
  constructor(name, age, salary, position) {
    super(name, age);

    this.salary = salary;
    this.position = position;
  }

  work() {
    console.log(`${this.name} is working as ${this.position}.`);
  }

  getSalary() {
    console.log(`Salary: ${this.salary}`);
  }
}

// ==================================
// 4. Method Overriding
// ==================================

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    super.introduce();
    console.log(`I teach ${this.subject}.`);
  }
}

// ==================================
// 5. Create Objects
// ==================================

const student1 = new Student(
  "Hamza",
  22,
  5,
  "UCP"
);

const employee1 = new Employee(
  "Ali",
  28,
  80000,
  "Developer"
);

const teacher1 = new Teacher(
  "Ahmed",
  35,
  "Computer Science"
);

// ==================================
// 6. Test Student
// ==================================

console.log("----- STUDENT -----");

student1.introduce();
student1.getAge();
student1.study();
student1.getDetails();

// ==================================
// 7. Test Employee
// ==================================

console.log("----- EMPLOYEE -----");

employee1.introduce();
employee1.work();
employee1.getSalary();

// ==================================
// 8. Test Teacher
// ==================================

console.log("----- TEACHER -----");

teacher1.introduce();

// ==================================
// 9. instanceof
// ==================================

console.log(
  student1 instanceof Student
); // true

console.log(
  student1 instanceof Person
); // true

console.log(
  employee1 instanceof Employee
); // true

console.log(
  employee1 instanceof Person
); // true

console.log(
  student1 instanceof Employee
); // false
