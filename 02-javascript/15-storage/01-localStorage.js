
// ======================================
// 01 - LOCAL STORAGE
// ======================================

// Example 1: Save Data

localStorage.setItem("username", "Hamza");

localStorage.setItem("course", "Full Stack Development");


// Example 2: Read Data

const username = localStorage.getItem("username");

console.log("Username:", username);


// Example 3: Update Data

localStorage.setItem("username", "Hamza Khalid");

console.log(
    "Updated Username:",
    localStorage.getItem("username")
);


// Example 4: Check Data

if (localStorage.getItem("username") !== null) {
    console.log("Username exists!");
} else {
    console.log("Username not found!");
}


// Example 5: Remove Specific Data

localStorage.removeItem("course");

console.log("Course:", localStorage.getItem("course"));


// Example 6: Check Storage Length

console.log("Total Items:", localStorage.length);


// Example 7: Get Key by Index

console.log("First Key:", localStorage.key(0));


// Example 8: Clear All Data
// Warning: This removes all localStorage entries
// belonging to the current origin.

// localStorage.clear();
