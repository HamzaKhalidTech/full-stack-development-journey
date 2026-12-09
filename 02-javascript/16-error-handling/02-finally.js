
// ===================================
// EXAMPLE 1: WITHOUT ERROR
// ===================================

try {
  console.log("Starting program");

  const result = 10 + 20;

  console.log("Result:", result);

} catch (error) {
  console.log("Error:", error.message);

} finally {
  console.log("Program execution completed");
}


// ===================================
// EXAMPLE 2: WITH ERROR
// ===================================

try {
  console.log("Trying to access user");

  const user = null;

  console.log(user.name);

} catch (error) {
  console.log("Something went wrong!");

} finally {
  console.log("Cleanup completed");
}


// ===================================
// EXAMPLE 3: LOADING SIMULATION
// ===================================

console.log("Loading data...");

try {
  const data = JSON.parse('{"name":"Hamza"}');

  console.log("Data:", data);

} catch (error) {
  console.log("Failed to load data:", error.message);

} finally {
  console.log("Loading finished!");
}


// ===================================
// EXAMPLE 4: FINALLY WITHOUT CATCH
// ===================================

try {
  console.log("Try block executed");

} finally {
  console.log("Finally block executed");
}
