
console.log("Sending new post...");

const newPost = {
    title: "Learning Fetch API",
    body: "I am learning POST requests in JavaScript.",
    userId: 1
};

fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(newPost)
})
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log("Post created successfully!");
        console.log("Response:", data);
        console.log("Post ID:", data.id);
        console.log("Title:", data.title);
    })
    .catch((error) => {
        console.log("Error:", error);
    });
