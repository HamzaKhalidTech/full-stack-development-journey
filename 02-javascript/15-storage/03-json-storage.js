
// ===================================
// 1. SAVE OBJECT IN LOCAL STORAGE
// ===================================

const user = {
  name: "Hamza",
  age: 22,
  course: "Full Stack Development"
};

// Convert object into JSON string
const userJSON = JSON.stringify(user);

// Save JSON string
localStorage.setItem("user", userJSON);


// ===================================
// 2. GET OBJECT FROM LOCAL STORAGE
// ===================================

const storedUser = localStorage.getItem("user");

if (storedUser !== null) {
  const parsedUser = JSON.parse(storedUser);

  console.log("User Name:", parsedUser.name);
  console.log("User Age:", parsedUser.age);
  console.log("User Course:", parsedUser.course);
}


// ===================================
// 3. SAVE ARRAY IN LOCAL STORAGE
// ===================================

const tasks = [
  "Learn JavaScript",
  "Practice DSA",
  "Build Projects"
];

localStorage.setItem("tasks", JSON.stringify(tasks));


// ===================================
// 4. GET ARRAY FROM LOCAL STORAGE
// ===================================

const storedTasks = localStorage.getItem("tasks");

if (storedTasks !== null) {
  const parsedTasks = JSON.parse(storedTasks);

  console.log("My Tasks:");

  parsedTasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });
}


// ===================================
// 5. UPDATE ARRAY IN LOCAL STORAGE
// ===================================

const currentTasks = JSON.parse(
  localStorage.getItem("tasks") || "[]"
);

currentTasks.push("Learn React");

localStorage.setItem("tasks", JSON.stringify(currentTasks));

console.log("Updated Tasks:", JSON.parse(localStorage.getItem("tasks")));


// ===================================
// 6. REMOVE DATA
// ===================================

localStorage.removeItem("user");

console.log("User after removal:", localStorage.getItem("user"));
