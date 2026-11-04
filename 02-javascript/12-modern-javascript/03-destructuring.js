
// ==========================================
// 03 - DESTRUCTURING IN JAVASCRIPT
// ==========================================

// Destructuring:
// Array ya Object se values ko easily
// variables mein extract karna.

// ==========================================
// 1. ARRAY DESTRUCTURING
// ==========================================

console.log("\n--- 1. Array Destructuring ---");

const student = ["Hamza", 21, "Pakistan"];

const [name, age, country] = student;

console.log("Name:", name);
console.log("Age:", age);
console.log("Country:", country);


// ==========================================
// 2. SKIPPING ARRAY VALUES
// ==========================================

console.log("\n--- 2. Skipping Array Values ---");

const colors = ["Red", "Green", "Blue"];

const [firstColor, , thirdColor] = colors;

console.log("First:", firstColor);
console.log("Third:", thirdColor);


// ==========================================
// 3. DEFAULT VALUES
// ==========================================

console.log("\n--- 3. Default Values ---");

const userInfo = ["Hamza"];

const [userName, userAge = 20] = userInfo;

console.log("Name:", userName);
console.log("Age:", userAge);


// ==========================================
// 4. OBJECT DESTRUCTURING
// ==========================================

console.log("\n--- 4. Object Destructuring ---");

const employee = {
    employeeName: "Ali",
    salary: 50000,
    department: "IT"
};

const { employeeName, salary, department } = employee;

console.log("Employee:", employeeName);
console.log("Salary:", salary);
console.log("Department:", department);


// ==========================================
// 5. RENAMING VARIABLES
// ==========================================

console.log("\n--- 5. Renaming Variables ---");

const studentInfo = {
    name: "Hamza",
    age: 21
};

const {
    name: studentName,
    age: studentAge
} = studentInfo;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);


// ==========================================
// 6. OBJECT DEFAULT VALUES
// ==========================================

console.log("\n--- 6. Object Default Values ---");

const account = {
    username: "hamza123"
};

const {
    username,
    email = "Not Provided"
} = account;

console.log("Username:", username);
console.log("Email:", email);


// ==========================================
// 7. NESTED OBJECT DESTRUCTURING
// ==========================================

console.log("\n--- 7. Nested Destructuring ---");

const studentDetails = {
    name: "Hamza",
    address: {
        city: "Lahore",
        country: "Pakistan"
    }
};

const {
    address: { city, country: studentCountry }
} = studentDetails;

console.log("City:", city);
console.log("Country:", studentCountry);


// ==========================================
// 8. FUNCTION PARAMETER DESTRUCTURING
// ==========================================

console.log("\n--- 8. Function Parameter Destructuring ---");

const developer = {
    name: "Hamza",
    role: "Full Stack Developer",
    experience: "Beginner"
};

function displayDeveloper({ name, role, experience }) {
    console.log("Name:", name);
    console.log("Role:", role);
    console.log("Experience:", experience);
}

displayDeveloper(developer);


// ==========================================
// 9. ARRAY DESTRUCTURING IN FUNCTIONS
// ==========================================

console.log("\n--- 9. Array Destructuring in Functions ---");

function calculateTotal([price, quantity]) {
    return price * quantity;
}

const order = [1500, 3];

console.log("Total:", calculateTotal(order));


// ==========================================
// 10. SWAPPING VARIABLES
// ==========================================

console.log("\n--- 10. Swapping Variables ---");

let a = 10;
let b = 20;

[a, b] = [b, a];

console.log("A:", a);
console.log("B:", b);


// ==========================================
// 11. DEVTRACK PRACTICAL EXAMPLE
// ==========================================

console.log("\n--- 11. DevTrack Task ---");

const task = {
    id: 1,
    title: "Learn JavaScript",
    status: "Completed",
    priority: "High",
    assignedTo: {
        name: "Hamza",
        role: "Developer"
    }
};

const {
    id,
    title,
    status,
    priority,
    assignedTo: {
        name: assignedName,
        role
    }
} = task;

console.log("Task ID:", id);
console.log("Task Title:", title);
console.log("Status:", status);
console.log("Priority:", priority);
console.log("Assigned To:", assignedName);
console.log("Role:", role);


// ==========================================
// 12. PRACTICE CHALLENGE
// ==========================================

console.log("\n--- 12. Employee Practice ---");

const employeeData = {
    name: "Ali",
    salary: 50000,
    department: "IT",
    address: {
        city: "Lahore",
        country: "Pakistan"
    }
};

const {
    name: employeeFullName,
    salary: employeeSalary,
    department: jobTitle,
    address: {
        city: employeeCity,
        country: employeeCountry
    }
} = employeeData;

console.log("Name:", employeeFullName);
console.log("Salary:", employeeSalary);
console.log("Department:", jobTitle);
console.log("City:", employeeCity);
console.log("Country:", employeeCountry);



