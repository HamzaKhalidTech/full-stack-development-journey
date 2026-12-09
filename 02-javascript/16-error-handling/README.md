# JavaScript Error Handling

This module covers JavaScript error handling techniques, including handling built-in errors, throwing errors, and creating custom error classes.

## 📁 Folder Structure

```text
16-error-handling/
├── 01-try-catch.js
├── 02-finally.js
├── 03-throw.js
├── 04-custom-errors.js
└── README.md
```

## 📚 Topics Covered

### 01. Try-Catch

- Introduction to error handling
- `try` block
- `catch` block
- Error object
- `error.name`
- `error.message`
- Handling runtime errors
- Handling invalid JSON

### 02. Finally

- Introduction to `finally`
- How finally works with try-catch
- Finally with errors
- Finally without catch
- Cleanup operations
- Execution flow

### 03. Throw

- Introduction to `throw`
- Manually generating errors
- `throw new Error()`
- Throwing errors with conditions
- Input validation
- Handling thrown errors with try-catch

### 04. Custom Errors

- Introduction to custom errors
- Creating custom error classes
- Extending the built-in `Error` class
- Using `constructor()`
- Using `super()`
- Custom error names and messages
- Using `instanceof`
- Handling multiple custom errors

## 🔍 Important Concepts

| Concept | Description |
|---|---|
| `try` | Executes code that may produce an error |
| `catch` | Handles errors from the try block |
| `finally` | Normally executes after try/catch |
| `throw` | Manually generates an error |
| `Error` | Built-in JavaScript error class |
| `extends` | Inherits properties and methods from another class |
| `super()` | Calls the parent class constructor |
| `instanceof` | Checks whether an object belongs to a class |

## 💡 Types of JavaScript Errors

- `Error`
- `TypeError`
- `ReferenceError`
- `SyntaxError`
- `RangeError`

## 🧪 Practical Examples

- Handling null and undefined errors
- Parsing invalid JSON safely
- Building a safe calculator
- Validating login credentials
- Validating bank withdrawals