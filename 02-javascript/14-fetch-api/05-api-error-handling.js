
// ======================================
// 05 - API ERROR HANDLING
// ======================================


// Example 1: Basic HTTP Error Handling

fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return response.json();
    })
    .then((data) => {
        console.log("Post:", data);
    })
    .catch((error) => {
        console.log("Error:", error.message);
    });


// Example 2: Handling 404 Error

fetch("https://jsonplaceholder.typicode.com/posts/999999999")
    .then((response) => {

        if (!response.ok) {
            throw new Error(`Post not found! Status: ${response.status}`);
        }

        return response.json();
    })
    .then((data) => {
        console.log("Post found:", data);
    })
    .catch((error) => {
        console.log("Request failed:", error.message);
    });


// Example 3: Async/Await with Try/Catch

async function getPosts() {

    try {
        console.log("Loading posts...");

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const posts = await response.json();

        console.log("Posts loaded successfully!");

        posts.forEach((post) => {
            console.log(post.id, post.title);
        });

    } catch (error) {
        console.log("Failed to load posts:", error.message);
    } finally {
        console.log("Request process completed.");
    }
}

getPosts();


// Example 4: Reusable API Function

async function fetchData(url) {

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `Request failed with status ${response.status}`
            );
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.log("API Error:", error.message);
        return null;
    }
}


// Calling reusable function

async function displayUser() {

    const user = await fetchData(
        "https://jsonplaceholder.typicode.com/users/1"
    );

    if (user === null) {
        console.log("User data unavailable.");
        return;
    }

    console.log("Username:", user.name);
    console.log("Email:", user.email);
}

displayUser();
