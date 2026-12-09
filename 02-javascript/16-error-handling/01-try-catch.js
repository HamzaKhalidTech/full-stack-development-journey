
console.log("Program Started");

// =================================
// EXAMPLE 1: BASIC TRY-CATCH
// =================================

try {
  const user = null;

  console.log(user.name);

} catch (error) {
  console.log("Error handled!");
  console.log("Message:", error.message);
}

console.log("Program continues...");


// =================================
// EXAMPLE 2: INVALID JSON
// =================================

const jsonData = '{"name": "Hamza", "age": 22}';

try {
  const user = JSON.parse(jsonData);

  console.log("User Name:", user.name);

} catch (error) {
  console.log("Invalid JSON:", error.message);
}


// =================================
// EXAMPLE 3: INVALID JSON INPUT
// =================================

const invalidJSON = '{"name": "Hamza", age: 22}';

try {
  const data = JSON.parse(invalidJSON);

  console.log(data);

} catch (error) {
  console.log("JSON Parsing Failed!");
  console.log(error.message);
}


// =================================
// EXAMPLE 4: ERROR OBJECT DETAILS
// =================================

try {
  let result = undefined;

  console.log(result.name);

} catch (error) {
  console.log("Error Name:", error.name);
  console.log("Error Message:", error.message);
}

console.log("Program Ended");
