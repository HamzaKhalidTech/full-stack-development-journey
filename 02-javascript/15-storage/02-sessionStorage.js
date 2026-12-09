
// ======================================
// 02 - SESSION STORAGE
// ======================================


// Example 1: Save Data

sessionStorage.setItem("username", "Hamza");

sessionStorage.setItem("course", "JavaScript");


// Example 2: Read Data

const username = sessionStorage.getItem("username");

console.log("Username:", username);


// Example 3: Update Data

sessionStorage.setItem("username", "Hamza Khalid");

console.log(
    "Updated Username:",
    sessionStorage.getItem("username")
);


// Example 4: Check Data

if (sessionStorage.getItem("username") !== null) {
    console.log("User session exists!");
} else {
    console.log("User not found!");
}


// Example 5: Remove Specific Data

sessionStorage.removeItem("course");

console.log(
    "Course:",
    sessionStorage.getItem("course")
);


// Example 6: Storage Length

console.log("Total Items:", sessionStorage.length);


// Example 7: Get Key

console.log("First Key:", sessionStorage.key(0));


// Example 8: Clear Session Storage

// Warning: Removes all entries in the current tab's
// sessionStorage for this origin.

// sessionStorage.clear();
