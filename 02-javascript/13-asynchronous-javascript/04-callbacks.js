
/*
====================================================
04 - CALLBACKS IN JAVASCRIPT
====================================================

Topics:
1. What is a callback?
2. Function passed as an argument
3. Named callback
4. Anonymous callback
5. Arrow function callback
6. Synchronous callback
7. Asynchronous callback
8. Callback with parameters
9. Practical DevTrack example
10. Multiple callbacks
11. Callback Hell
====================================================
*/


// ==================================================
// 01. WHAT IS A CALLBACK?
// ==================================================

console.log("\n========== 01. BASIC CALLBACK ==========");

// A callback is a function passed as an argument
// to another function.

function greet(name) {
    console.log(`Hello ${name}!`);
}

function processUser(callback) {

    console.log("Processing user...");

    callback("Hamza");
}

processUser(greet);


// ==================================================
// 02. FUNCTION REFERENCE VS FUNCTION EXECUTION
// ==================================================

console.log("\n========== 02. FUNCTION REFERENCE ==========");

function sayHello() {
    console.log("Hello from callback!");
}

function executeFunction(callback) {

    console.log("Executing function...");

    callback();
}

// Passing function reference
executeFunction(sayHello);

// Important:
// sayHello   = Function reference
// sayHello() = Function execution


// ==================================================
// 03. CALLBACK WITH PARAMETERS
// ==================================================

console.log("\n========== 03. CALLBACK WITH PARAMETERS ==========");

function calculate(a, b, callback) {

    const result = a + b;

    callback(result);
}

function displayResult(answer) {

    console.log("Calculation result:", answer);
}

calculate(10, 20, displayResult);


// ==================================================
// 04. ANONYMOUS CALLBACK
// ==================================================

console.log("\n========== 04. ANONYMOUS CALLBACK ==========");

function calculatePrice(price, callback) {

    const finalPrice = price + 100;

    callback(finalPrice);
}

calculatePrice(500, function (amount) {

    console.log("Final price:", amount);

});


// ==================================================
// 05. ARROW FUNCTION CALLBACK
// ==================================================

console.log("\n========== 05. ARROW FUNCTION CALLBACK ==========");

function multiply(a, b, callback) {

    const result = a * b;

    callback(result);
}

multiply(5, 4, (result) => {

    console.log("Multiplication:", result);

});


// ==================================================
// 06. SYNCHRONOUS CALLBACK
// ==================================================

console.log("\n========== 06. SYNCHRONOUS CALLBACK ==========");

function firstTask(callback) {

    console.log("Task 1 started");

    callback();

    console.log("Task 1 completed");
}

function secondTask() {

    console.log("Task 2 executed");

}

firstTask(secondTask);


// ==================================================
// 07. ASYNCHRONOUS CALLBACK
// ==================================================

console.log("\n========== 07. ASYNCHRONOUS CALLBACK ==========");

function loadData(callback) {

    console.log("Loading data...");

    setTimeout(() => {

        console.log("Data received");

        callback();

    }, 2000);

}

function displayData() {

    console.log("Displaying data...");

}

loadData(displayData);


// ==================================================
// 08. CALLBACK WITH RETURNED DATA
// ==================================================

console.log("\n========== 08. CALLBACK WITH DATA ==========");

function getUser(callback) {

    setTimeout(() => {

        const user = {
            id: 1,
            name: "Hamza",
            role: "Developer"
        };

        callback(user);

    }, 1500);

}

function showUser(user) {

    console.log("User ID:", user.id);
    console.log("User Name:", user.name);
    console.log("User Role:", user.role);

}

getUser(showUser);


// ==================================================
// 09. PRACTICAL DEVTRACK REGISTRATION
// ==================================================

console.log("\n========== 09. DEVTRACK REGISTRATION ==========");

function registerUser(username, callback) {

    console.log("Registration started...");

    setTimeout(() => {

        console.log("Username:", username);

        console.log("Registration Complete");

        callback(username);

    }, 2000);

}

function displayWelcome(username) {

    console.log(
        `Welcome ${username}! Your account is created.`
    );

}

registerUser("Hamza", displayWelcome);


// ==================================================
// 10. PRACTICAL DEVTRACK TASK LOADER
// ==================================================

console.log("\n========== 10. DEVTRACK TASK LOADER ==========");

function loadTasks(callback) {

    console.log("Loading tasks...");

    setTimeout(() => {

        const tasks = [
            "Learn JavaScript",
            "Practice DSA",
            "Build Project"
        ];

        callback(tasks);

    }, 3000);

}

function displayTasks(tasks) {

    console.log("Tasks loaded:");

    tasks.forEach((task, index) => {

        console.log(`${index + 1}. ${task}`);

    });

}

loadTasks(displayTasks);


// ==================================================
// 11. MULTIPLE CALLBACKS
// ==================================================

console.log("\n========== 11. MULTIPLE CALLBACKS ==========");

function processOrder(order, onSuccess, onError) {

    console.log("Processing order...");

    setTimeout(() => {

        if (order) {

            onSuccess(order);

        } else {

            onError("Invalid order!");

        }

    }, 1000);

}

function orderSuccess(order) {

    console.log("Order completed:", order);

}

function orderError(error) {

    console.log("Error:", error);

}

processOrder("Laptop", orderSuccess, orderError);


// ==================================================
// 12. CALLBACK HELL
// ==================================================

console.log("\n========== 12. CALLBACK HELL ==========");

function loginUser(username, callback) {

    console.log("Logging in...");

    setTimeout(() => {

        const user = {
            id: 101,
            username: username
        };

        callback(user);

    }, 1000);

}

function getProfile(user, callback) {

    console.log("Getting profile...");

    setTimeout(() => {

        const profile = {
            userId: user.id,
            name: user.username,
            email: "hamza@example.com"
        };

        callback(profile);

    }, 1000);

}

function getUserTasks(profile, callback) {

    console.log("Getting user tasks...");

    setTimeout(() => {

        const tasks = [
            "Complete JavaScript",
            "Practice callbacks",
            "Build DevTrack"
        ];

        callback(tasks);

    }, 1000);

}

// Nested callbacks
loginUser("Hamza", (user) => {

    getProfile(user, (profile) => {

        getUserTasks(profile, (tasks) => {

            console.log("User:", profile.name);

            console.log("Email:", profile.email);

            console.log("Tasks:", tasks);

        });

    });

});


// ==================================================
// END OF CALLBACKS
// ==================================================

console.log("\n========== CALLBACKS FILE END ==========");
