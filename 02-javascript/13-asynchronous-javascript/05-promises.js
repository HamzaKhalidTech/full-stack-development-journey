
/*
========================================
05 - PROMISES IN JAVASCRIPT
========================================

Topics:
1. What is a Promise?
2. Promise States
3. Creating a Promise
4. resolve()
5. reject()
6. then()
7. catch()
8. finally()
9. Promise Chaining
10. Returning Values
11. Async Promise with setTimeout()
12. Practical Login Example
13. Practical Task Loader
14. Error Handling
15. Multiple Promises
========================================
*/


// ========================================
// 1. WHAT IS A PROMISE?
// ========================================

// Promise represents the future result of an asynchronous operation.

// A Promise can have three states:
// Pending   = Operation is still running
// Fulfilled = Operation completed successfully
// Rejected  = Operation failed


// ========================================
// 2. CREATING A SIMPLE PROMISE
// ========================================

const myPromise = new Promise((resolve, reject) => {

    resolve("Promise completed successfully!");

});

console.log("Example 1:", myPromise);


// ========================================
// 3. USING THEN()
// ========================================

// then() runs when Promise is fulfilled.

const promiseOne = new Promise((resolve, reject) => {

    resolve("Data received successfully!");

});

promiseOne.then((result) => {

    console.log("Example 2:", result);

});


// ========================================
// 4. USING REJECT() AND CATCH()
// ========================================

// reject() indicates that an operation failed.
// catch() handles the rejection.

const promiseTwo = new Promise((resolve, reject) => {

    reject("Something went wrong!");

});

promiseTwo
    .then((result) => {

        console.log("Example 3 Success:", result);

    })
    .catch((error) => {

        console.log("Example 3 Error:", error);

    });


// ========================================
// 5. ASYNCHRONOUS PROMISE
// ========================================

const promiseThree = new Promise((resolve, reject) => {

    console.log("Example 4: Loading data...");

    setTimeout(() => {

        resolve("Data loaded after 2 seconds!");

    }, 2000);

});

promiseThree.then((result) => {

    console.log("Example 4:", result);

});

console.log("Example 4: Other code is running...");


// ========================================
// 6. PROMISE CHAINING
// ========================================

// We can use multiple then() methods.
// Each then() can return a value for the next then().

const promiseFour = new Promise((resolve, reject) => {

    resolve(10);

});

promiseFour
    .then((number) => {

        console.log("Example 5 - First:", number);

        return number * 2;

    })
    .then((number) => {

        console.log("Example 5 - Second:", number);

        return number + 5;

    })
    .then((number) => {

        console.log("Example 5 - Final:", number);

    });


// ========================================
// 7. USING FINALLY()
// ========================================

// finally() runs whether Promise is fulfilled or rejected.

const promiseFive = new Promise((resolve, reject) => {

    resolve("Operation successful!");

});

promiseFive
    .then((result) => {

        console.log("Example 6:", result);

    })
    .catch((error) => {

        console.log("Example 6 Error:", error);

    })
    .finally(() => {

        console.log("Example 6: Operation finished.");

    });


// ========================================
// 8. PROMISE WITH CONDITIONAL LOGIC
// ========================================

const checkAge = (age) => {

    return new Promise((resolve, reject) => {

        if (age >= 18) {

            resolve("You are eligible!");

        } else {

            reject("You are not eligible!");

        }

    });

};

checkAge(20)
    .then((result) => {

        console.log("Example 7:", result);

    })
    .catch((error) => {

        console.log("Example 7 Error:", error);

    });


// ========================================
// 9. RETURNING DATA FROM A PROMISE
// ========================================

const getUser = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const user = {
                id: 1,
                name: "Hamza",
                email: "hamza@gmail.com"
            };

            resolve(user);

        }, 1500);

    });

};

getUser()
    .then((user) => {

        console.log("Example 8: User Data");
        console.log(user);

        return user.name;

    })
    .then((username) => {

        console.log("Example 8: Username:", username);

    })
    .catch((error) => {

        console.log("Example 8 Error:", error);

    });


// ========================================
// 10. PRACTICAL LOGIN SYSTEM
// ========================================

const loginUser = (email, password) => {

    return new Promise((resolve, reject) => {

        console.log("Example 9: Checking login details...");

        setTimeout(() => {

            if (
                email === "admin@gmail.com" &&
                password === "12345"
            ) {

                resolve({
                    message: "Login successful!",
                    email: email
                });

            } else {

                reject("Invalid email or password!");

            }

        }, 2000);

    });

};

loginUser("admin@gmail.com", "12345")
    .then((user) => {

        console.log("Example 9:", user.message);
        console.log("Logged in as:", user.email);

    })
    .catch((error) => {

        console.log("Example 9 Error:", error);

    })
    .finally(() => {

        console.log("Example 9: Login process completed.");

    });


// ========================================
// 11. PRACTICAL TASK LOADER
// ========================================

const loadTasks = () => {

    return new Promise((resolve, reject) => {

        console.log("Example 10: Loading tasks...");

        setTimeout(() => {

            const tasks = [
                "Learn JavaScript",
                "Practice DSA",
                "Build a Project",
                "Improve English"
            ];

            if (tasks.length > 0) {

                resolve(tasks);

            } else {

                reject("No tasks found!");

            }

        }, 2000);

    });

};

loadTasks()
    .then((tasks) => {

        console.log("Example 10: Tasks loaded!");

        tasks.forEach((task, index) => {

            console.log(`${index + 1}. ${task}`);

        });

    })
    .catch((error) => {

        console.log("Example 10 Error:", error);

    });


// ========================================
// 12. HANDLING ERRORS IN PROMISE CHAIN
// ========================================

const calculateResult = () => {

    return new Promise((resolve, reject) => {

        const marks = 85;

        if (marks >= 50) {

            resolve(marks);

        } else {

            reject("You failed!");

        }

    });

};

calculateResult()
    .then((marks) => {

        console.log("Example 11: Marks:", marks);

        return marks + 5;

    })
    .then((updatedMarks) => {

        console.log("Example 11: Updated Marks:", updatedMarks);

    })
    .catch((error) => {

        console.log("Example 11 Error:", error);

    });


// ========================================
// 13. MULTIPLE PROMISES
// ========================================

const firstPromise = new Promise((resolve) => {

    setTimeout(() => {

        resolve("First operation completed!");

    }, 1000);

});

const secondPromise = new Promise((resolve) => {

    setTimeout(() => {

        resolve("Second operation completed!");

    }, 2000);

});

firstPromise.then((result) => {

    console.log("Example 12:", result);

});

secondPromise.then((result) => {

    console.log("Example 12:", result);

});


// ========================================
// 14. PROMISE WITH ERROR
// ========================================

const checkServer = () => {

    return new Promise((resolve, reject) => {

        const serverOnline = false;

        if (serverOnline) {

            resolve("Server is running!");

        } else {

            reject("Server is currently offline!");

        }

    });

};

checkServer()
    .then((result) => {

        console.log("Example 13:", result);

    })
    .catch((error) => {

        console.log("Example 13 Error:", error);

    })
    .finally(() => {

        console.log("Example 13: Server check completed.");

    });


// ========================================
// 15. IMPORTANT: PROMISE EXECUTION ORDER
// ========================================

console.log("Example 14: Start");

const orderPromise = new Promise((resolve) => {

    console.log("Example 14: Promise executor");

    resolve("Promise resolved!");

});

orderPromise.then((result) => {

    console.log("Example 14:", result);

});

console.log("Example 14: End");


// ========================================
// END OF PROMISES
// ========================================
