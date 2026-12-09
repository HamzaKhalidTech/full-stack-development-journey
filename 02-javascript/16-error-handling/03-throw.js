
// ===================================
// EXAMPLE 1: BASIC THROW
// ===================================

try {
  throw new Error("This is a manually created error!");

} catch (error) {
  console.log("Error:", error.message);
}


// ===================================
// EXAMPLE 2: AGE VALIDATION
// ===================================

const age = 16;

try {
  if (age < 18) {
    throw new Error("Age must be 18 or above!");
  }

  console.log("You are eligible!");

} catch (error) {
  console.log("Validation Error:", error.message);
}


// ===================================
// EXAMPLE 3: LOGIN VALIDATION
// ===================================

const username = "Hamza";
const password = "";

try {
  if (!username) {
    throw new Error("Username is required!");
  }

  if (!password) {
    throw new Error("Password is required!");
  }

  console.log("Login successful!");

} catch (error) {
  console.log("Login Failed:", error.message);
}


// ===================================
// EXAMPLE 4: NUMBER VALIDATION
// ===================================

function calculateSquare(number) {
  if (typeof number !== "number") {
    throw new Error("Input must be a number!");
  }

  return number * number;
}

try {
  console.log("Square:", calculateSquare(5));

  console.log("Square:", calculateSquare("hello"));

} catch (error) {
  console.log("Calculation Error:", error.message);
}


// ===================================
// EXAMPLE 5: MULTIPLE CONDITIONS
// ===================================

function withdrawMoney(balance, amount) {
  if (typeof amount !== "number" || amount <= 0) {
    throw new Error("Enter a valid withdrawal amount!");
  }

  if (amount > balance) {
    throw new Error("Insufficient balance!");
  }

  return balance - amount;
}

try {
  const remainingBalance = withdrawMoney(5000, 6000);

  console.log("Remaining Balance:", remainingBalance);

} catch (error) {
  console.log("Transaction Failed:", error.message);
}
