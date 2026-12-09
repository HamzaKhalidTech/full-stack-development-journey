
/*
========================================
07 - ASYNC / AWAIT IN JAVASCRIPT
========================================

Topics:
1. What is Async?
2. What is Await?
3. Async function returning Promise
4. Await with Promise
5. Async Arrow Function
6. Multiple Await Operations
7. Sequential vs Parallel Execution
8. Promise.all() with Async/Await
9. Returning Data
10. Error Handling with Try/Catch
11. Finally with Async/Await
12. Practical Login System
13. Practical Product Loader
14. Practical DevTrack Dashboard
========================================
*/


// ========================================
// 1. WHAT IS ASYNC?
// ========================================

// async makes a function return a Promise.

async function greet() {

    return "Hello Hamza!";

}

greet().then((result) => {

    console.log("Example 1:", result);

});


// ========================================
// 2. ASYNC FUNCTION WITH RETURN VALUE
// ========================================

async function getNumber() {

    return 100;

}

getNumber().then((number) => {

    console.log("Example 2:", number);

});


// ========================================
// 3. WHAT IS AWAIT?
// ========================================

// await waits for a Promise to settle inside
// an async function before continuing that function.

function getUser() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("Hamza");

        }, 2000);

    });

}

async function displayUser() {

    console.log("Example 3: Loading user...");

    const user = await getUser();

    console.log("Example 3: User:", user);

    console.log("Example 3: Welcome!");

}

displayUser();

console.log("Example 3: Other code is running...");


// ========================================
// 4. ASYNC ARROW FUNCTION
// ========================================

const getMessage = async () => {

    return "Learning Async/Await";

};

getMessage().then((message) => {

    console.log("Example 4:", message);

});


// ========================================
// 5. AWAIT WITH PROMISE
// ========================================

const getData = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("Data received successfully!");

        }, 1500);

    });

};

async function displayData() {

    console.log("Example 5: Fetching data...");

    const data = await getData();

    console.log("Example 5:", data);

}

displayData();


// ========================================
// 6. MULTIPLE AWAIT OPERATIONS
// ========================================

const getProfile = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("Profile loaded");

        }, 1000);

    });

};


const getTasks = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("Tasks loaded");

        }, 2000);

    });

};


async function loadDashboardSequentially() {

    console.log("Example 6: Dashboard loading...");

    const profile = await getProfile();

    console.log(profile);

    const tasks = await getTasks();

    console.log(tasks);

    console.log("Example 6: Dashboard ready!");

}

loadDashboardSequentially();


// ========================================
// 7. SEQUENTIAL VS PARALLEL EXECUTION
// ========================================

// Sequential:
// First operation completes, then second starts.

const getUserProfile = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("User profile received");

        }, 1000);

    });

};


const getUserTasks = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("User tasks received");

        }, 2000);

    });

};


async function sequentialExecution() {

    console.log("Example 7: Sequential started");

    const profile = await getUserProfile();

    const tasks = await getUserTasks();

    console.log(profile);

    console.log(tasks);

    console.log("Example 7: Sequential completed");

}

sequentialExecution();


// ========================================
// 8. PARALLEL EXECUTION WITH PROMISE.ALL()
// ========================================

// Both operations start together.
// Total time is approximately the duration
// of the slower operation.

async function parallelExecution() {

    console.log("Example 8: Parallel started");

    const [profile, tasks] = await Promise.all([

        getUserProfile(),

        getUserTasks()

    ]);

    console.log(profile);

    console.log(tasks);

    console.log("Example 8: Parallel completed");

}

parallelExecution();


// ========================================
// 9. RETURNING DATA FROM ASYNC FUNCTION
// ========================================

async function getStudent() {

    return {

        id: 1,

        name: "Hamza",

        department: "Computer Science",

        semester: 4

    };

}

async function displayStudent() {

    const student = await getStudent();

    console.log("Example 9: Student Data");

    console.log(student);

    console.log("Student Name:", student.name);

}

displayStudent();


// ========================================
// 10. ERROR HANDLING WITH TRY/CATCH
// ========================================

// try = code that may produce an error
// catch = handles the error

const checkUser = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            reject("User not found!");

        }, 1000);

    });

};


async function handleUser() {

    try {

        console.log("Example 10: Checking user...");

        const user = await checkUser();

        console.log(user);

    } catch (error) {

        console.log("Example 10 Error:", error);

    }

}

handleUser();


// ========================================
// 11. FINALLY WITH ASYNC/AWAIT
// ========================================

// finally executes whether operation succeeds or fails.

const fetchProfile = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            resolve("Profile fetched successfully!");

        }, 1000);

    });

};


async function loadProfile() {

    try {

        const profile = await fetchProfile();

        console.log("Example 11:", profile);

    } catch (error) {

        console.log("Example 11 Error:", error);

    } finally {

        console.log("Example 11: Request completed.");

    }

}

loadProfile();


// ========================================
// 12. PRACTICAL LOGIN SYSTEM
// ========================================

const loginUser = (email, password) => {

    return new Promise((resolve, reject) => {

        console.log("Example 12: Checking login details...");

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


async function handleLogin() {

    try {

        const user = await loginUser(
            "admin@gmail.com",
            "12345"
        );

        console.log("Example 12:", user.message);

        console.log("Logged in as:", user.email);

    } catch (error) {

        console.log("Example 12 Error:", error);

    } finally {

        console.log("Example 12: Login process completed.");

    }

}

handleLogin();


// ========================================
// 13. PRACTICAL PRODUCT LOADER
// ========================================

const getProducts = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            const products = [

                "Laptop",

                "Mobile",

                "Keyboard"

            ];

            resolve(products);

        }, 2000);

    });

};


async function displayProducts() {

    try {

        console.log("Example 13: Loading products...");

        const products = await getProducts();

        console.log("Products loaded:");

        products.forEach((product, index) => {

            console.log(`${index + 1}. ${product}`);

        });

    } catch (error) {

        console.log("Example 13 Error:", error);

    }

}

displayProducts();


// ========================================
// 14. PRACTICAL DEVTRACK DASHBOARD
// ========================================

const getDashboardUser = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve({

                id: 1,

                name: "Hamza",

                role: "Full Stack Developer"

            });

        }, 1000);

    });

};


const getDashboardTasks = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve([

                "Learn JavaScript",

                "Practice DSA",

                "Build Full Stack Project"

            ]);

        }, 2000);

    });

};


const getDashboardNotifications = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve([

                "New task assigned",

                "Profile updated"

            ]);

        }, 1500);

    });

};


async function loadDevTrackDashboard() {

    try {

        console.log("Example 14: Loading DevTrack Dashboard...");

        // Load all independent data together.

        const [
            user,
            tasks,
            notifications
        ] = await Promise.all([

            getDashboardUser(),

            getDashboardTasks(),

            getDashboardNotifications()

        ]);

        console.log("Dashboard Loaded!");

        console.log("User:", user);

        console.log("Tasks:", tasks);

        console.log("Notifications:", notifications);

    } catch (error) {

        console.log("Example 14 Error:", error);

    } finally {

        console.log("Example 14: Dashboard request completed.");

    }

}

loadDevTrackDashboard();


// ========================================
// 15. IMPORTANT EXECUTION ORDER
// ========================================

console.log("Example 15: Start");

async function executionOrder() {

    console.log("Example 15: Inside async function");

    await Promise.resolve();

    console.log("Example 15: After await");

}

executionOrder();

console.log("Example 15: End");


// ========================================
// END OF ASYNC / AWAIT
// ========================================
