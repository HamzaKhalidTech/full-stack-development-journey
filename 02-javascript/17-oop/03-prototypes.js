
console.log("===== JAVASCRIPT PROTOTYPES =====");

// ===================================
// 1. CONSTRUCTOR FUNCTION
// ===================================

function Student(name, age, semester) {
  this.name = name;
  this.age = age;
  this.semester = semester;
}


// ===================================
// 2. ADDING PROTOTYPE METHODS
// ===================================

Student.prototype.introduce = function () {
  console.log(`My name is ${this.name}`);
};

Student.prototype.getDetails = function () {
  return `${this.name}, Age: ${this.age}, Semester: ${this.semester}`;
};


// ===================================
// 3. CREATING OBJECTS
// ===================================

const student1 = new Student("Hamza", 22, 5);
const student2 = new Student("Ali", 21, 4);

student1.introduce();
student2.introduce();

console.log(student1.getDetails());
console.log(student2.getDetails());


// ===================================
// 4. SHARED PROTOTYPE METHOD
// ===================================

console.log(
  "Same Method:",
  student1.introduce === student2.introduce
);


// ===================================
// 5. CHECKING PROTOTYPE
// ===================================

console.log(
  "Prototype Check:",
  Object.getPrototypeOf(student1) === Student.prototype
);


// ===================================
// 6. OWN PROPERTY CHECK
// ===================================

console.log(
  "Has Own Name:",
  Object.hasOwn(student1, "name")
);

console.log(
  "Has Own Introduce:",
  Object.hasOwn(student1, "introduce")
);


// ===================================
// 7. PROTOTYPE INHERITANCE
// ===================================

Student.prototype.university = "UCP";

console.log("University:", student1.university);
console.log("University:", student2.university);


// ===================================
// 8. ADDING METHOD AFTER OBJECT CREATION
// ===================================

Student.prototype.study = function () {
  console.log(`${this.name} is studying JavaScript`);
};

student1.study();
student2.study();


// ===================================
// 9. PROTOTYPE CHAIN
// ===================================

console.log(
  "Student Prototype:",
  Object.getPrototypeOf(student1) === Student.prototype
);

console.log(
  "Object Prototype:",
  Object.getPrototypeOf(Student.prototype) === Object.prototype
);
