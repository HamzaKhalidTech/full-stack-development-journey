
// ======================================
// 1. Bank Account Class
// ======================================

class BankAccount {
  #accountHolder;
  #balance;

  constructor(accountHolder, initialBalance) {
    this.#accountHolder = accountHolder;

    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }

    this.#balance = initialBalance;
  }

  // Getter for account holder
  get accountHolder() {
    return this.#accountHolder;
  }

  // Getter for balance
  get balance() {
    return this.#balance;
  }

  // Deposit money
  deposit(amount) {
    if (amount <= 0) {
      console.log("Deposit amount must be positive.");
      return;
    }

    this.#balance += amount;

    console.log(`${amount} deposited successfully.`);
  }

  // Withdraw money
  withdraw(amount) {
    if (amount <= 0) {
      console.log("Withdrawal amount must be positive.");
      return;
    }

    if (amount > this.#balance) {
      console.log("Insufficient balance.");
      return;
    }

    this.#balance -= amount;

    console.log(`${amount} withdrawn successfully.`);
  }

  // Display account information
  getAccountDetails() {
    console.log(`
Account Holder: ${this.#accountHolder}
Current Balance: ${this.#balance}
    `);
  }
}

// ======================================
// 2. Create Account
// ======================================

const account1 = new BankAccount("Hamza", 50000);

// ======================================
// 3. Read Account Information
// ======================================

console.log("Account Holder:", account1.accountHolder);
console.log("Balance:", account1.balance);

// ======================================
// 4. Deposit
// ======================================

account1.deposit(10000);

// ======================================
// 5. Withdraw
// ======================================

account1.withdraw(5000);

// ======================================
// 6. Invalid Operations
// ======================================

account1.deposit(-1000);
account1.withdraw(100000);

// ======================================
// 7. Final Account Details
// ======================================

account1.getAccountDetails();

// ======================================
// 8. Check Private Property
// ======================================

console.log(
  "Balance is protected:",
  Object.hasOwn(account1, "#balance")
); // false
