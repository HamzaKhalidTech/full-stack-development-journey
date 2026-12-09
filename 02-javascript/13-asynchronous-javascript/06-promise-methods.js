
/*
========================================
06 - PROMISE METHODS IN JAVASCRIPT
========================================

Topics:
1. Promise.all()
2. Promise.allSettled()
3. Promise.race()
4. Promise.any()
5. Promise.all() with async operations
6. Promise.allSettled() with errors
7. Practical DevTrack Dashboard
8. Practical API Requests
========================================
*/


// ========================================
// 1. PROMISE.ALL()
// ========================================

// Promise.all() waits for all Promises to fulfill.
// If even one Promise rejects, the returned Promise rejects.

const promise1 = Promise.resolve("User loaded");
const promise2 = Promise.resolve("Products loaded");
const promise3 = Promise.resolve("Orders loaded");

Promise.all([promise1, promise2, promise3])
    .then((results) => {

        console.log("Example 1: Promise.all()");
        console.log(results);

    })
    .catch((error) => {

        console.log("Example 1 Error:", error);

    });


// ========================================
// 2. PROMISE.ALL() WITH REJECTION
// ========================================

const userPromise = Promise.resolve("User data received");

const productPromise = Promise.reject("Products failed to load");

const orderPromise = Promise.resolve("Orders received");

Promise.all([
    userPromise,
    productPromise,
    orderPromise
])
    .then((results) => {

        console.log("Example 2 Results:", results);

    })
    .catch((error) => {

        console.log("Example 2 Error:", error);

    });


// ========================================
// 3. PROMISE.ALLSETTLED()
// ========================================

// allSettled() waits for every Promise to settle.
// It gives the status and result of each Promise.

const promise4 = Promise.resolve("Profile loaded");

const promise5 = Promise.reject("Courses failed");

const promise6 = Promise.resolve("Messages loaded");

Promise.allSettled([
    promise4,
    promise5,
    promise6
])
    .then((results) => {

        console.log("Example 3: Promise.allSettled()");

        results.forEach((result, index) => {

            console.log(`Promise ${index + 1}:`, result);

        });

    });


// ========================================
// 4. PROMISE.RACE()
// ========================================

// race() returns the result of the first Promise
// that settles, whether fulfilled or rejected.

const racePromise1 = new Promise((resolve) => {

    setTimeout(() => {

        resolve("First Promise completed");

    }, 2000);

});

const racePromise2 = new Promise((resolve) => {

    setTimeout(() => {

        resolve("Second Promise completed");

    }, 1000);

});

Promise.race([
    racePromise1,
    racePromise2
])
    .then((result) => {

        console.log("Example 4: Promise.race()");
        console.log(result);

    })
    .catch((error) => {

        console.log("Example 4 Error:", error);

    });


// ========================================
// 5. PROMISE.ANY()
// ========================================

// any() returns the first fulfilled Promise.
// Rejected Promises are ignored unless all reject.

const anyPromise1 = Promise.reject("Server 1 failed");

const anyPromise2 = Promise.resolve("Server 2 connected");

const anyPromise3 = Promise.resolve("Server 3 connected");

Promise.any([
    anyPromise1,
    anyPromise2,
    anyPromise3
])
    .then((result) => {

        console.log("Example 5: Promise.any()");
        console.log(result);

    })
    .catch((error) => {

        console.log("Example 5 Error:", error);

    });


// ========================================
// 6. PROMISE.ANY() WHEN ALL REJECT
// ========================================

const failed1 = Promise.reject("Server 1 unavailable");

const failed2 = Promise.reject("Server 2 unavailable");

const failed3 = Promise.reject("Server 3 unavailable");

Promise.any([
    failed1,
    failed2,
    failed3
])
    .then((result) => {

        console.log("Example 6:", result);

    })
    .catch((error) => {

        console.log("Example 6 Error:", error);

        console.log("All errors:", error.errors);

    });


// ========================================
// 7. PRACTICAL: DEVTRACK DASHBOARD
// ========================================

// Imagine a dashboard that needs:
// 1. User Profile
// 2. Tasks
// 3. Notifications

const getUser = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve({
                id: 1,
                name: "Hamza",
                role: "Developer"
            });

        }, 1000);

    });

};


const getTasks = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve([
                "Learn JavaScript",
                "Practice DSA",
                "Build a Project"
            ]);

        }, 2000);

    });

};


const getNotifications = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve([
                "New task assigned",
                "Profile updated",
                "New message received"
            ]);

        }, 1500);

    });

};


// Execute all three operations together.

Promise.all([
    getUser(),
    getTasks(),
    getNotifications()
])
    .then(([user, tasks, notifications]) => {

        console.log("Example 7: DEVTRACK DASHBOARD");

        console.log("User:", user);

        console.log("Tasks:", tasks);

        console.log("Notifications:", notifications);

    })
    .catch((error) => {

        console.log("Dashboard Error:", error);

    });


// ========================================
// 8. PRACTICAL: ALLSETTLED DASHBOARD
// ========================================

// Suppose one API fails.
// We still want the results of the other APIs.

const getProfile = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve({
                name: "Hamza",
                email: "hamza@gmail.com"
            });

        }, 1000);

    });

};


const getCourses = () => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            reject("Courses API is unavailable");

        }, 2000);

    });

};


const getMessages = () => {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve([
                "Hello Hamza",
                "Your task is pending"
            ]);

        }, 1500);

    });

};


Promise.allSettled([
    getProfile(),
    getCourses(),
    getMessages()
])
    .then((results) => {

        console.log("Example 8: ALLSETTLED DASHBOARD");

        results.forEach((result, index) => {

            if (result.status === "fulfilled") {

                console.log(`Request ${index + 1} Success:`, result.value);

            } else {

                console.log(`Request ${index + 1} Failed:`, result.reason);

            }

        });

    });


// ========================================
// 9. PRACTICAL: API TIMEOUT RACE
// ========================================

// race() can be used to implement a timeout.
// If the timeout rejects first, the race rejects.

const fetchData = new Promise((resolve) => {

    setTimeout(() => {

        resolve("API data received");

    }, 3000);

});

const timeout = new Promise((resolve, reject) => {

    setTimeout(() => {

        reject("Request timed out!");

    }, 2000);

});

Promise.race([
    fetchData,
    timeout
])
    .then((result) => {

        console.log("Example 9:", result);

    })
    .catch((error) => {

        console.log("Example 9 Error:", error);

    });


// ========================================
// 10. PRACTICAL: MULTIPLE SERVER CONNECTIONS
// ========================================

// any() is useful when trying multiple servers.
// We only need one successful response.

const server1 = new Promise((resolve, reject) => {

    setTimeout(() => {

        reject("Server 1 failed");

    }, 1000);

});

const server2 = new Promise((resolve, reject) => {

    setTimeout(() => {

        resolve("Server 2 connected successfully");

    }, 2000);

});

const server3 = new Promise((resolve, reject) => {

    setTimeout(() => {

        resolve("Server 3 connected successfully");

    }, 3000);

});

Promise.any([
    server1,
    server2,
    server3
])
    .then((result) => {

        console.log("Example 10:", result);

    })
    .catch((error) => {

        console.log("Example 10 Error:", error);

    });


// ========================================
// 11. PROMISE METHODS COMPARISON
// ========================================

/*
Promise.all()
- Waits for all to fulfill.
- Rejects if any Promise rejects.

Promise.allSettled()
- Waits for all to settle.
- Returns every Promise's status and result.

Promise.race()
- Returns the first settled result.
- Can fulfill or reject.

Promise.any()
- Returns the first fulfilled result.
- Rejects only when all Promises reject.
*/


// ========================================
// 12. IMPORTANT: EXECUTION ORDER
// ========================================

console.log("Example 11: Start");

Promise.resolve("Promise completed")
    .then((result) => {

        console.log("Example 11:", result);

    });

console.log("Example 11: End");


// ========================================
// END OF PROMISE METHODS
// ========================================
