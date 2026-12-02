
// ==========================================
// 05 - OPTIONAL CHAINING IN JAVASCRIPT
// ==========================================

// Optional Chaining (?.):
// Null ya undefined property access se
// hone wale TypeError se bachata hai.

// ==========================================
// 1. NORMAL PROPERTY ACCESS
// ==========================================

console.log("\n--- 1. Normal Property Access ---");

const student = {
    name: "Hamza",
    age: 21
};

console.log("Name:", student.name);
console.log("Age:", student.age);


// ==========================================
// 2. PROBLEM WITHOUT OPTIONAL CHAINING
// ==========================================

console.log("\n--- 2. Missing Property ---");

const user = {
    name: "Hamza"
};

// address available nahi hai.
// Isliye address?.city use karenge.

console.log("City:", user.address?.city);


// ==========================================
// 3. OPTIONAL CHAINING BASICS
// ==========================================

console.log("\n--- 3. Optional Chaining Basics ---");

const userInfo = {
    name: "Ali"
};

console.log("Name:", userInfo.name);
console.log("City:", userInfo.address?.city);
console.log("Phone:", userInfo.contact?.phone);


// ==========================================
// 4. NESTED OPTIONAL CHAINING
// ==========================================

console.log("\n--- 4. Nested Optional Chaining ---");

const employee = {
    name: "Hamza",
    address: {
        location: {
            city: "Lahore",
            country: "Pakistan"
        }
    }
};

console.log("City:", employee.address?.location?.city);
console.log("Country:", employee.address?.location?.country);


// Missing nested properties

const employee2 = {
    name: "Ali"
};

console.log("City:", employee2.address?.location?.city);


// ==========================================
// 5. OPTIONAL CHAINING WITH ARRAYS
// ==========================================

console.log("\n--- 5. Optional Chaining with Arrays ---");

const students = [
    {
        name: "Hamza"
    },
    {
        name: "Ali"
    }
];

console.log("First Student:", students[0]?.name);
console.log("Second Student:", students[1]?.name);
console.log("Third Student:", students[2]?.name);


// ==========================================
// 6. OPTIONAL CHAINING WITH FUNCTIONS
// ==========================================

console.log("\n--- 6. Optional Chaining with Functions ---");

const account = {
    name: "Hamza",

    login() {
        console.log("User logged in!");
    }
};

account.login?.();

const account2 = {
    name: "Ali"
};

// login method missing hai.
// Error nahi aayega.

account2.login?.();


// ==========================================
// 7. OPTIONAL CHAINING WITH DYNAMIC PROPERTIES
// ==========================================

console.log("\n--- 7. Dynamic Properties ---");

const profile = {
    name: "Hamza",
    email: "hamza@example.com"
};

const property = "email";

console.log("Email:", profile?.[property]);

const missingProperty = "phone";

console.log("Phone:", profile?.[missingProperty]);


// ==========================================
// 8. OPTIONAL CHAINING WITH NULL
// ==========================================

console.log("\n--- 8. Optional Chaining with Null ---");

const customer = {
    name: "Ahmed",
    address: null
};

console.log("Address:", customer.address?.city);


// ==========================================
// 9. OPTIONAL CHAINING WITH FUNCTION RETURN
// ==========================================

console.log("\n--- 9. Function Return Example ---");

const application = {
    getUser() {
        return {
            name: "Hamza",
            role: "Developer"
        };
    }
};

console.log("User:", application.getUser()?.name);


// ==========================================
// 10. DEVTRACK PRACTICAL EXAMPLE
// ==========================================

console.log("\n--- 10. DevTrack Task Management ---");

const task = {
    id: 1,
    title: "Learn JavaScript",
    status: "In Progress",

    assignedTo: {
        name: "Hamza",

        profile: {
            city: "Lahore",
            country: "Pakistan"
        }
    }
};

console.log("Task ID:", task.id);
console.log("Task Title:", task.title);
console.log("Status:", task.status);

console.log("Assigned To:", task.assignedTo?.name);

console.log("City:", task.assignedTo?.profile?.city);


// ==========================================
// 11. DEVTRACK UNASSIGNED TASK
// ==========================================

console.log("\n--- 11. Unassigned Task ---");

const unassignedTask = {
    id: 2,
    title: "Learn React",
    status: "Pending"
};

console.log("Task:", unassignedTask.title);

console.log(
    "Assigned User:",
    unassignedTask.assignedTo?.name
);


// ==========================================
// 12. OPTIONAL CHAINING WITH NULLISH DATA
// ==========================================

console.log("\n--- 12. Optional Chaining with Missing Data ---");

const dashboard = {
    user: {
        name: "Hamza"
    }
};

console.log("Username:", dashboard.user?.name);
console.log("Email:", dashboard.user?.email);
console.log("Phone:", dashboard.user?.contact?.phone);


// ==========================================
// 13. PRACTICE CHALLENGE
// ==========================================

console.log("\n--- 13. Employee Practice ---");

const employeeData = {
    name: "Ali",

    department: {
        name: "IT",

        manager: {
            name: "Ahmed"
        }
    }
};

// 1. Employee name

console.log("Employee:", employeeData.name);

// 2. Department name

console.log("Department:", employeeData.department?.name);

// 3. Manager name

console.log("Manager:", employeeData.department?.manager?.name);

// 4. Missing phone number

console.log("Phone:", employeeData.contact?.phone);

// 5. Missing property

console.log("Email:", employeeData.email?.address);


// ==========================================
// END OF OPTIONAL CHAINING
// ==========================================
