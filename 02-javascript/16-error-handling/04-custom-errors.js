
// ===================================
// EXAMPLE 1: BASIC CUSTOM ERROR
// ===================================

class ValidationError extends Error {
  constructor(message) {
    super(message);

    this.name = "ValidationError";
  }
}

try {
  throw new ValidationError("Invalid user input!");

} catch (error) {
  console.log("Error Name:", error.name);
  console.log("Error Message:", error.message);
}


// ===================================
// EXAMPLE 2: LOGIN ERROR
// ===================================

class LoginError extends Error {
  constructor(message) {
    super(message);

    this.name = "LoginError";
  }
}

function login(username, password) {
  if (!username) {
    throw new LoginError("Username is required!");
  }

  if (!password) {
    throw new LoginError("Password is required!");
  }

  return "Login successful!";
}

try {
  console.log(login("Hamza", ""));

} catch (error) {
  console.log(error.name);
  console.log(error.message);
}


// ===================================
// EXAMPLE 3: MULTIPLE CUSTOM ERRORS
// ===================================

class InsufficientBalanceError extends Error {
  constructor(message) {
    super(message);

    this.name = "InsufficientBalanceError";
  }
}

class InvalidAmountError extends Error {
  constructor(message) {
    super(message);

    this.name = "InvalidAmountError";
  }
}

function withdraw(balance, amount) {
  if (amount <= 0) {
    throw new InvalidAmountError(
      "Amount must be greater than zero!"
    );
  }

  if (amount > balance) {
    throw new InsufficientBalanceError(
      "Insufficient account balance!"
    );
  }

  return balance - amount;
}

try {
  const remaining = withdraw(5000, 6000);

  console.log("Remaining Balance:", remaining);

} catch (error) {
  console.log("Error Type:", error.name);
  console.log("Message:", error.message);
}


// ===================================
// EXAMPLE 4: HANDLE DIFFERENT ERRORS
// ===================================

try {
  const remaining = withdraw(5000, -100);

  console.log("Remaining:", remaining);

} catch (error) {

  if (error instanceof InvalidAmountError) {
    console.log("Invalid Amount:", error.message);

  } else if (error instanceof InsufficientBalanceError) {
    console.log("Balance Error:", error.message);

  } else {
    console.log("Unexpected Error:", error.message);
  }
}
