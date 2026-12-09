
// ======================================
// 04 - JSON IN JAVASCRIPT
// ======================================

// Example 1: JavaScript Object

const user = {
    name: "Hamza",
    age: 22,
    email: "hamza@example.com"
};

console.log("JavaScript Object:");
console.log(user);


// Example 2: JSON.stringify()

const jsonData = JSON.stringify(user);

console.log("JSON String:");
console.log(jsonData);

console.log("Type:", typeof jsonData);


// Example 3: JSON.parse()

const convertedUser = JSON.parse(jsonData);

console.log("Converted Object:");
console.log(convertedUser);

console.log("Username:", convertedUser.name);


// Example 4: Array to JSON

const skills = ["HTML", "CSS", "JavaScript"];

const skillsJSON = JSON.stringify(skills);

console.log("Skills JSON:", skillsJSON);


// Example 5: JSON to Array

const convertedSkills = JSON.parse(skillsJSON);

console.log("Converted Skills:");

convertedSkills.forEach((skill) => {
    console.log(skill);
});


// Example 6: Formatting JSON

const formattedJSON = JSON.stringify(user, null, 2);

console.log("Formatted JSON:");
console.log(formattedJSON);
