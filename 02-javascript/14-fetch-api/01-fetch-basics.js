
// ======================================
// 01 - FETCH API BASICS
// ======================================

// Example 1: Basic Fetch Request

console.log("Fetching data...");

fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
        console.log("Response received:");
        console.log(response);
    })
    .catch((error) => {
        console.log("Network Error:", error);
    });

console.log("Request sent...");
