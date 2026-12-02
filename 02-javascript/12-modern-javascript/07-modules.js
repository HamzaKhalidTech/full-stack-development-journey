
// ==========================================
// 07 - JAVASCRIPT MODULES
// ==========================================

// Modules allow us to divide code into
// multiple files and reuse it using import/export.

// ==========================================
// 1. MODULES CONCEPT
// ==========================================

console.log("\n--- 1. JavaScript Modules ---");

console.log("Modules help us organize and reuse code.");


// ==========================================
// 2. NAMED EXPORT CONCEPT
// ==========================================

// math.js example:
//
// export const PI = 3.14159;
//
// export function add(a, b) {
//     return a + b;
// }

// Named exports can export multiple values.


// ==========================================
// 3. NAMED IMPORT CONCEPT
// ==========================================

// app.js example:
//
// import { PI, add } from "./math.js";
//
// console.log(PI);
// console.log(add(10, 20));


// ==========================================
// 4. DEFAULT EXPORT CONCEPT
// ==========================================

// user.js example:
//
// const user = {
//     name: "Hamza",
//     role: "Developer"
// };
//
// export default user;

// Import:
//
// import user from "./user.js";


// ==========================================
// 5. RENAME IMPORT CONCEPT
// ==========================================

// import { calculateTotal as total } from "./math.js";
//
// console.log(total(100, 200));


// ==========================================
// 6. IMPORT EVERYTHING CONCEPT
// ==========================================

// import * as MathUtils from "./math.js";
//
// console.log(MathUtils.PI);
// console.log(MathUtils.add(10, 20));


// ==========================================
// 7. WHY MODULES ARE IMPORTANT
// ==========================================

console.log("\n--- 7. Benefits of Modules ---");

const benefits = [
    "Code Reusability",
    "Code Organization",
    "Easy Maintenance",
    "Separation of Responsibilities",
    "Better Project Structure"
];

benefits.forEach((benefit, index) => {
    console.log(`${index + 1}. ${benefit}`);
});


// ==========================================
// 8. REAL WORLD PROJECT STRUCTURE
// ==========================================

console.log("\n--- 8. Real World Modules ---");

console.log("users.js     - User functionality");
console.log("products.js  - Product functionality");
console.log("math.js      - Mathematical functions");
console.log("app.js       - Main application");


// ==========================================
// END OF MODULES CONCEPTS
// ==========================================
