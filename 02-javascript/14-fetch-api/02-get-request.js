
console.log("Fetching posts...");

fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => {
        return response.json();
    })
    .then((posts) => {
        console.log("Posts received:");

        posts.forEach((post) => {
            console.log("ID:", post.id);
            console.log("Title:", post.title);
            console.log("----------------");
        });
    })
    .catch((error) => {
        console.log("Error:", error);
    });
