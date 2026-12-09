
/*
========================================
08 - ERROR HANDLING IN JAVASCRIPT
========================================

Topics:
1. What is an Error?
2. Common JavaScript Errors
3. try...catch
4. finally
5. throw keyword
6. Custom Errors
7. Error Object
8. ReferenceError
9. TypeError
10. SyntaxError
11. JSON Error Handling
12. Async/Await Error Handling
13. Promise Error Handling
14. Practical Registration System
15. Practical Login System
16. Practical API Request
========================================
*/


// ========================================
// 1. WHAT IS AN ERROR?
// ========================================

// An error is a problem that occurs during code execution.

// Example:
// console.log(username);
// ReferenceError: username is not defined.


// ========================================
// 2. TRY...CATCH
// ========================================

// try = code that may cause an error.
// catch = handles the error.

console.log("Example 1: TRY...CATCH");

try {

    console.log(username);

} catch (error) {

    console.log("Something went wrong!");

    console.log("Error:", error.message);

}

console.log("Application is still running!");


// ========================================
// 3. FINALLY
// ========================================

// finally always executes after try/catch,
// whether an error occurs or not.

console.log("\nExample 2: FINALLY");

try {

    console.log("Trying operation...");

} catch (error) {

    console.log("Error:", error.message);

} finally {

    console.log("Operation finished!");

}


// ========================================
// 4. THROW KEYWORD
// ========================================

// throw allows us to create our own errors.

console.log("\nExample 3: THROW");

function checkAge(age) {

    if (age < 18) {

        throw new Error("You must be 18 or older!");

    }

    return "Access granted!";

}

try {

    const result = checkAge(16);

    console.log(result);

} catch (error) {

    console.log("Error:", error.message);

}


// ========================================
// 5. CUSTOM ERROR VALIDATION
// ========================================

console.log("\nExample 4: CUSTOM VALIDATION");

function checkPassword(password) {

    if (password.length < 8) {

        throw new Error("Password must contain at least 8 characters!");

    }

    return "Password is valid!";

}

try {

    console.log(checkPassword("12345"));

} catch (error) {

    console.log("Validation Error:", error.message);

}


// ========================================
// 6. ERROR OBJECT
// ========================================

// Error object contains:
// name = error type
// message = error description
// stack = error details and call information

console.log("\nExample 5: ERROR OBJECT");

try {

    throw new Error("Something failed!");

} catch (error) {

    console.log("Error Name:", error.name);

    console.log("Error Message:", error.message);

    console.log("Error Stack:", error.stack);

}


// ========================================
// 7. REFERENCE ERROR
// ========================================

console.log("\nExample 6: REFERENCE ERROR");

try {

    console.log(userName);

} catch (error) {

    console.log(error.name);

    console.log(error.message);

}


// ========================================
// 8. TYPE ERROR
// ========================================

console.log("\nExample 7: TYPE ERROR");

try {

    let user = null;

    console.log(user.name);

} catch (error) {

    console.log(error.name);

    console.log(error.message);

}


// ========================================
// 9. SYNTAX ERROR
// ========================================

// Syntax errors in normal JavaScript source code
// are usually detected before execution.
// This example catches a parsing error from JSON.

console.log("\nExample 8: SYNTAX ERROR");

try {

    JSON.parse("{ name: Hamza }");

} catch (error) {

    console.log(error.name);

    console.log(error.message);

}


// ========================================
// 10. JSON ERROR HANDLING
// ========================================

// JSON.parse() converts JSON text into JavaScript data.
// Invalid JSON causes a SyntaxError.

console.log("\nExample 9: JSON ERROR HANDLING");

const jsonData = '{"name":"Hamza","role":"Developer"}';

try {

    const user = JSON.parse(jsonData);

    console.log("User Name:", user.name);

    console.log("User Role:", user.role);

} catch (error) {

    console.log("Invalid JSON:", error.message);

}


// ========================================
// 11. ASYNC/AWAIT ERROR HANDLING
// ========================================

// If an awaited Promise rejects,
// the error can be handled using try...catch.

console.log("\nExample 10: ASYNC/AWAIT");

function getUser() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            reject(new Error("User not found!"));

        }, 1000);

    });

}

async function displayUser() {

    try {

        console.log("Loading user...");

        const user = await getUser();

        console.log(user);

    } catch (error) {

        console.log("User Error:", error.message);

    } finally {

        console.log("User request completed.");

    }

}

displayUser();


// ========================================
// 12. PROMISE ERROR HANDLING
// ========================================

console.log("\nExample 11: PROMISE ERROR HANDLING");

const fetchData = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            reject(new Error("Failed to fetch data!"));

        }, 1000);

    });

};

fetchData()
    .then((result) => {

        console.log("Data:", result);

    })
    .catch((error) => {

        console.log("Fetch Error:", error.message);

    })
    .finally(() => {

        console.log("Fetch operation completed.");

    });


// ========================================
// 13. PRACTICAL REGISTRATION SYSTEM
// ========================================

console.log("\nExample 12: REGISTRATION SYSTEM");

function registerUser(username, email) {

    if (!username || username.trim() === "") {

        throw new Error("Username is required!");

    }

    if (!email || !email.includes("@")) {

        throw new Error("Please enter a valid email!");

    }

    return "Registration successful!";

}

try {

    const result = registerUser(
        "Hamza",
        "hamza@gmail.com"
    );

    console.log(result);

} catch (error) {

    console.log("Registration Error:", error.message);

} finally {

    console.log("Registration process completed.");

}


// ========================================
// 14. PRACTICAL LOGIN SYSTEM
// ========================================

console.log("\nExample 13: LOGIN SYSTEM");

function loginUser(email, password) {

    if (!email || !email.includes("@")) {

        throw new Error("Invalid email address!");

    }

    if (!password || password.length < 5) {

        throw new Error("Password must be at least 5 characters!");

    }

    if (
        email !== "admin@gmail.com" ||
        password !== "12345"
    ) {

        throw new Error("Incorrect email or password!");

    }

    return {

        message: "Login successful!",

        email: email

    };

}

try {

    const user = loginUser(
        "admin@gmail.com",
        "12345"
    );

    console.log(user.message);

    console.log("Logged in as:", user.email);

} catch (error) {

    console.log("Login Error:", error.message);

} finally {

    console.log("Login process completed.");

}


// ========================================
// 15. PRACTICAL API REQUEST
// ========================================

// Simulating an API request using a Promise.

const getProducts = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const products = [

                "Laptop",

                "Mobile",

                "Keyboard"

            ];

            if (products.length > 0) {

                resolve(products);

            } else {

                reject(new Error("No products found!"));

            }

        }, 2000);

    });

};


async function displayProducts() {

    try {

        console.log("Loading products...");

        const products = await getProducts();

        console.log("Products loaded:");

        products.forEach((product, index) => {

            console.log(`${index + 1}. ${product}`);

        });

    } catch (error) {

        console.log("Product Error:", error.message);

    } finally {

        console.log("Product request completed.");

    }

}

displayProducts();


// ========================================
// 16. CUSTOM ERROR CLASS
// ========================================

// We can create our own reusable error type.

console.log("\nExample 14: CUSTOM ERROR CLASS");

class ValidationError extends Error {

    constructor(message) {

        super(message);

        this.name = "ValidationError";

    }

}

function validateUsername(username) {

    if (username.length < 3) {

        throw new ValidationError(
            "Username must contain at least 3 characters!"
        );

    }

    return "Username is valid!";

}

try {

    console.log(validateUsername("Ha"));

} catch (error) {

    console.log(error.name + ":", error.message);

}


// ========================================
// 17. HANDLING DIFFERENT ERRORS
// ========================================

console.log("\nExample 15: DIFFERENT ERROR TYPES");

try {

    throw new TypeError("Invalid data type!");

} catch (error) {

    if (error instanceof TypeError) {

        console.log("Type Error:", error.message);

    } else if (error instanceof ReferenceError) {

        console.log("Reference Error:", error.message);

    } else {

        console.log("General Error:", error.message);

    }

}


// ========================================
// END OF ERROR HANDLING
// ========================================
