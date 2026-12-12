
console.log("===== JAVASCRIPT OBJECTS =====");

// ===================================
// 1. CREATING AN OBJECT
// ===================================

const student = {
  name: "Hamza",
  age: 22,
  semester: 5,
  university: "UCP"
};

console.log("Student:", student);

// ===================================
// 2. ACCESSING OBJECT PROPERTIES
// ===================================

console.log("Name:", student.name);
console.log("Age:", student.age);

console.log("University:", student["university"]);

// ===================================
// 3. ADDING NEW PROPERTIES
// ===================================

student.email = "hamza@example.com";

console.log("Email:", student.email);

// ===================================
// 4. UPDATING PROPERTIES
// ===================================

student.age = 23;

console.log("Updated Age:", student.age);

// ===================================
// 5. DELETING PROPERTIES
// ===================================

delete student.semester;

console.log("After Delete:", student);

// ===================================
// 6. OBJECT METHODS
// ===================================

const user = {
  name: "Hamza",
  role: "Developer",

  introduce() {
    console.log(`My name is ${this.name}`);
    console.log(`I am a ${this.role}`);
  }
};

user.introduce();

// ===================================
// 7. OBJECT WITH MULTIPLE METHODS
// ===================================

const car = {
  brand: "Toyota",
  model: "Corolla",
  speed: 0,

  start() {
    console.log("Car Started!");
  },

  accelerate() {
    this.speed += 20;

    console.log("Current Speed:", this.speed);
  },

  brake() {
    this.speed -= 10;

    console.log("Speed After Brake:", this.speed);
  }
};

car.start();
car.accelerate();
car.accelerate();
car.brake();

// ===================================
// 8. DYNAMIC PROPERTY ACCESS
// ===================================

const property = "name";

console.log("Dynamic Access:", student[property]);

// ===================================
// 9. CHECKING PROPERTY
// ===================================

console.log("Has Name:", "name" in student);
console.log("Has Semester:", "semester" in student);

// ===================================
// 10. LOOP THROUGH OBJECT
// ===================================

for (const key in student) {
  console.log(key, ":", student[key]);
}