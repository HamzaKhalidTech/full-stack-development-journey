
// ==========================================
// 04 - SPREAD & REST OPERATORS
// ==========================================

// Spread Operator: Values ko expand karta hai.
// Rest Operator: Multiple values ko collect karta hai.

// ==========================================
// 1. SPREAD WITH ARRAYS
// ==========================================

console.log("\n--- 1. Spread with Arrays ---");

const numbers = [10, 20, 30];

console.log(...numbers);


// ==========================================
// 2. COPY AN ARRAY USING SPREAD
// ==========================================

console.log("\n--- 2. Copy an Array ---");

const original = [10, 20, 30];

const copy = [...original];

copy.push(40);

console.log("Original:", original);
console.log("Copy:", copy);


// ==========================================
// 3. MERGE TWO ARRAYS
// ==========================================

console.log("\n--- 3. Merge Arrays ---");

const frontend = ["HTML", "CSS", "JavaScript"];

const backend = ["Node.js", "Express", "MongoDB"];

const fullStack = [...frontend, ...backend];

console.log("Full Stack Skills:", fullStack);


// ==========================================
// 4. ADD NEW VALUES TO AN ARRAY
// ==========================================

console.log("\n--- 4. Add New Values ---");

const oldNumbers = [20, 30, 40];

const updatedNumbers = [10, ...oldNumbers, 50];

console.log("Updated Numbers:", updatedNumbers);


// ==========================================
// 5. SPREAD WITH OBJECTS
// ==========================================

console.log("\n--- 5. Spread with Objects ---");

const student = {
    name: "Hamza",
    age: 21
};

const studentCopy = { ...student };

console.log("Student:", student);
console.log("Student Copy:", studentCopy);


// ==========================================
// 6. UPDATE OBJECT PROPERTIES
// ==========================================

console.log("\n--- 6. Update Object ---");

const user = {
    name: "Hamza",
    age: 21,
    country: "Pakistan"
};

const updatedUser = {
    ...user,
    age: 22
};

console.log("Original User:", user);
console.log("Updated User:", updatedUser);


// ==========================================
// 7. MERGE TWO OBJECTS
// ==========================================

console.log("\n--- 7. Merge Objects ---");

const personalInfo = {
    name: "Hamza",
    age: 21
};

const professionalInfo = {
    role: "Full Stack Developer",
    skills: ["HTML", "CSS", "JavaScript"]
};

const profile = {
    ...personalInfo,
    ...professionalInfo
};

console.log("Complete Profile:", profile);


// ==========================================
// 8. REST WITH ARRAYS
// ==========================================

console.log("\n--- 8. Rest with Arrays ---");

const values = [10, 20, 30, 40, 50];

const [first, second, ...remaining] = values;

console.log("First:", first);
console.log("Second:", second);
console.log("Remaining:", remaining);


// ==========================================
// 9. REST WITH FUNCTIONS
// ==========================================

console.log("\n--- 9. Rest with Functions ---");

function calculateTotal(...numbers) {

    let total = 0;

    for (let number of numbers) {
        total += number;
    }

    return total;
}

console.log("Total 1:", calculateTotal(10, 20, 30));

console.log("Total 2:", calculateTotal(5, 10, 15, 20));


// ==========================================
// 10. REST WITH OBJECTS
// ==========================================

console.log("\n--- 10. Rest with Objects ---");

const employee = {
    name: "Hamza",
    age: 21,
    country: "Pakistan",
    role: "Developer"
};

const { name, ...otherDetails } = employee;

console.log("Name:", name);
console.log("Other Details:", otherDetails);


// ==========================================
// 11. FUNCTION WITH NORMAL + REST PARAMETERS
// ==========================================

console.log("\n--- 11. Normal and Rest Parameters ---");

function introduceDeveloper(name, ...skills) {

    console.log("Developer:", name);
    console.log("Skills:", skills);

}

introduceDeveloper(
    "Hamza",
    "HTML",
    "CSS",
    "JavaScript",
    "React"
);


// ==========================================
// 12. DEVTRACK PRACTICAL EXAMPLE
// ==========================================

console.log("\n--- 12. DevTrack Task Management ---");

const tasks = [
    {
        id: 1,
        title: "Learn HTML",
        completed: true
    },
    {
        id: 2,
        title: "Learn CSS",
        completed: true
    }
];

// Add a new task using Spread

const updatedTasks = [
    ...tasks,
    {
        id: 3,
        title: "Learn JavaScript",
        completed: false
    }
];

console.log("Original Tasks:", tasks);

console.log("Updated Tasks:", updatedTasks);


// ==========================================
// 13. UPDATE A SPECIFIC TASK
// ==========================================

console.log("\n--- 13. Update Specific Task ---");

const tasksAfterUpdate = updatedTasks.map(task => {

    if (task.id === 3) {

        return {
            ...task,
            completed: true
        };

    }

    return task;

});

console.log("Tasks After Update:", tasksAfterUpdate);


// ==========================================
// 14. PRACTICE CHALLENGE
// ==========================================

console.log("\n--- 14. Practice Challenge ---");

// Task 1: Array Copy

const fruits = ["Apple", "Mango", "Banana"];

const fruitsCopy = [...fruits, "Orange"];

console.log("Original Fruits:", fruits);
console.log("Copied Fruits:", fruitsCopy);


// Task 2: Object Update

const developer = {
    name: "Hamza",
    role: "Frontend Developer",
    country: "Pakistan"
};

const updatedDeveloper = {
    ...developer,
    role: "Full Stack Developer"
};

console.log("Original Developer:", developer);
console.log("Updated Developer:", updatedDeveloper);


// Task 3: Rest Function

function addNumbers(...numbers) {

    let sum = 0;

    for (const number of numbers) {
        sum += number;
    }

    return sum;

}

console.log("Sum:", addNumbers(10, 20, 30, 40));


