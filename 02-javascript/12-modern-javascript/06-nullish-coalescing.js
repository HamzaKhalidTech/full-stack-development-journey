
// ==========================================
// 06 - NULLISH COALESCING IN JAVASCRIPT
// ==========================================

// Nullish Coalescing Operator (??):
// Sirf null ya undefined hone par
// default value provide karta hai.

// ==========================================
// 1. BASIC NULLISH COALESCING
// ==========================================

console.log("\n--- 1. Basic Nullish Coalescing ---");

const username = null;

const displayName = username ?? "Guest";

console.log("Username:", displayName);


// ==========================================
// 2. NULL VALUE
// ==========================================

console.log("\n--- 2. Null Value ---");

const userName = null;

console.log(userName ?? "Default User");


// ==========================================
// 3. UNDEFINED VALUE
// ==========================================

console.log("\n--- 3. Undefined Value ---");

let email;

console.log(email ?? "No Email Provided");


// ==========================================
// 4. ZERO VALUE
// ==========================================

console.log("\n--- 4. Zero Value ---");

const price = 0;

const finalPrice = price ?? 100;

console.log("Price:", finalPrice);


// ==========================================
// 5. FALSE VALUE
// ==========================================

console.log("\n--- 5. False Value ---");

const isLoggedIn = false;

const loginStatus = isLoggedIn ?? true;

console.log("Login Status:", loginStatus);


// ==========================================
// 6. EMPTY STRING
// ==========================================

console.log("\n--- 6. Empty String ---");

const message = "";

const finalMessage = message ?? "Default Message";

console.log("Message:", finalMessage);


// ==========================================
// 7. OR OPERATOR (||) VS NULLISH (??)
// ==========================================

console.log("\n--- 7. OR vs Nullish ---");

console.log("OR with 0:", 0 || 100);

console.log("Nullish with 0:", 0 ?? 100);

console.log("OR with false:", false || true);

console.log("Nullish with false:", false ?? true);

console.log("OR with empty string:", "" || "Default");

console.log("Nullish with empty string:", "" ?? "Default");

console.log("OR with null:", null || "Default");

console.log("Nullish with null:", null ?? "Default");


// ==========================================
// 8. OPTIONAL CHAINING + NULLISH COALESCING
// ==========================================

console.log("\n--- 8. Optional Chaining + Nullish ---");

const user = {
    name: "Hamza"
};

const city = user.address?.city ?? "Unknown City";

console.log("City:", city);


// ==========================================
// 9. NESTED OPTIONAL CHAINING + NULLISH
// ==========================================

console.log("\n--- 9. Nested Optional Chaining ---");

const employee = {
    name: "Ali",
    address: {
        city: null
    }
};

const employeeCity =
    employee.address?.city ?? "City Not Available";

console.log("Employee City:", employeeCity);


// ==========================================
// 10. USER SETTINGS EXAMPLE
// ==========================================

console.log("\n--- 10. User Settings ---");

const settings = {
    username: "Hamza",
    fontSize: 0,
    darkMode: false,
    language: null
};

const settingUsername = settings.username ?? "Guest";

const fontSize = settings.fontSize ?? 16;

const darkMode = settings.darkMode ?? true;

const language = settings.language ?? "English";

console.log("Username:", settingUsername);
console.log("Font Size:", fontSize);
console.log("Dark Mode:", darkMode);
console.log("Language:", language);


// ==========================================
// 11. DEVTRACK PRACTICAL EXAMPLE
// ==========================================

console.log("\n--- 11. DevTrack Task ---");

const task = {
    id: 1,
    title: "Learn JavaScript",
    progress: 0,
    completed: false,
    description: null
};

const taskProgress = task.progress ?? 50;

const taskCompleted = task.completed ?? true;

const taskDescription =
    task.description ?? "No description";

console.log("Task ID:", task.id);
console.log("Task Title:", task.title);
console.log("Progress:", taskProgress);
console.log("Completed:", taskCompleted);
console.log("Description:", taskDescription);


// ==========================================
// 12. MULTIPLE DEFAULT VALUES
// ==========================================

console.log("\n--- 12. Multiple Default Values ---");

const profile = {
    name: null,
    email: undefined,
    phone: "03001234567"
};

const profileName = profile.name ?? "Unknown";

const profileEmail = profile.email ?? "No Email";

const profilePhone = profile.phone ?? "No Phone";

console.log("Name:", profileName);
console.log("Email:", profileEmail);
console.log("Phone:", profilePhone);


// ==========================================
// 13. PRACTICE CHALLENGE
// ==========================================

console.log("\n--- 13. Product Practice ---");

const product = {
    name: "Laptop",
    price: 0,
    available: false,
    category: null
};

const productName = product.name ?? "Unknown Product";

const productPrice = product.price ?? 50000;

const productAvailable = product.available ?? true;

const productCategory = product.category ?? "Electronics";

console.log("Product:", productName);
console.log("Price:", productPrice);
console.log("Available:", productAvailable);
console.log("Category:", productCategory);


// ==========================================
// 14. COMBINED PRACTICAL EXAMPLE
// ==========================================

console.log("\n--- 14. Combined Example ---");

const dashboard = {
    user: {
        name: "Hamza",
        settings: {
            theme: null,
            notifications: false
        }
    }
};

const dashboardName = dashboard.user?.name ?? "Guest";

const theme =
    dashboard.user?.settings?.theme ?? "Light";

const notifications =
    dashboard.user?.settings?.notifications ?? true;

console.log("User:", dashboardName);
console.log("Theme:", theme);
console.log("Notifications:", notifications);


// ==========================================
// END OF NULLISH COALESCING
// ==========================================


