
console.log("===== CONSTRUCTOR FUNCTIONS =====");

// ===================================
// 1. STUDENT CONSTRUCTOR
// ===================================

function Student(name, age, semester) {
  this.name = name;
  this.age = age;
  this.semester = semester;
}

const student1 = new Student("Hamza", 22, 5);
const student2 = new Student("Ali", 21, 4);

console.log("Student 1:", student1);
console.log("Student 2:", student2);


// ===================================
// 2. ACCESSING OBJECT PROPERTIES
// ===================================

console.log("Name:", student1.name);
console.log("Age:", student1.age);


// ===================================
// 3. ADDING METHODS
// ===================================

function Employee(name, position, salary) {
  this.name = name;
  this.position = position;
  this.salary = salary;

  this.introduce = function () {
    console.log(`I am ${this.name}`);
    console.log(`Position: ${this.position}`);
  };

  this.increaseSalary = function (amount) {
    this.salary += amount;

    console.log("Updated Salary:", this.salary);
  };
}

const employee1 = new Employee(
  "Hamza",
  "Web Developer",
  50000
);

employee1.introduce();
employee1.increaseSalary(10000);


// ===================================
// 4. MULTIPLE OBJECTS
// ===================================

const employee2 = new Employee(
  "Ali",
  "Frontend Developer",
  60000
);

const employee3 = new Employee(
  "Ahmed",
  "Backend Developer",
  70000
);

console.log("Employee 2:", employee2);
console.log("Employee 3:", employee3);


// ===================================
// 5. CHECKING INSTANCE
// ===================================

console.log(
  "Is employee1 an Employee?",
  employee1 instanceof Employee
);

console.log(
  "Is student1 an Employee?",
  student1 instanceof Employee
);


// ===================================
// 6. ADDING NEW PROPERTY
// ===================================

employee1.department = "Software Development";

console.log("Department:", employee1.department);


// ===================================
// 7. LOOP THROUGH OBJECT
// ===================================

for (const key in employee1) {
  console.log(key, ":", employee1[key]);
}
