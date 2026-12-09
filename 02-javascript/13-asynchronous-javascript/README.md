# 13 — Asynchronous JavaScript

A complete beginner-to-intermediate learning journey covering asynchronous JavaScript concepts, callbacks, Promises, async/await, and error handling.

## 📌 Overview

Asynchronous JavaScript allows applications to perform time-consuming operations without blocking the execution of other code.

In this section, I learned how JavaScript handles asynchronous operations using callbacks, timers, Promises, and async/await.

I also practiced real-world examples such as user registration, login systems, task loaders, API requests, and dashboard data loading.

## 📂 Folder Structure

```text
13-asynchronous-javascript/
│
├── 01-synchronous-vs-asynchronous.js
├── 02-setTimeout.js
├── 03-setInterval.js
├── 04-callbacks.js
├── 05-promises.js
├── 06-promise-methods.js
├── 07-async-await.js
├── 08-error-handling.js
│
└── README.md
```

## 📚 Topics Covered

### 01. Synchronous vs Asynchronous JavaScript

**File:** `01-synchronous-vs-asynchronous.js`

- What is synchronous JavaScript?
- What is asynchronous JavaScript?
- How JavaScript executes code
- Blocking vs non-blocking behavior
- Understanding execution order
- Introduction to the event loop
- Using `setTimeout()` to understand asynchronous execution

### 02. setTimeout()

**File:** `02-setTimeout.js`

- What is `setTimeout()`?
- Syntax and parameters
- Callback functions with timers
- Delay in milliseconds
- Multiple timers
- Nested `setTimeout()`
- Using `clearTimeout()`
- Practical delayed operations

### 03. setInterval()

**File:** `03-setInterval.js`

- What is `setInterval()`?
- Syntax and parameters
- Repeated execution
- Understanding interval timing
- Using `clearInterval()`
- Difference between `setTimeout()` and `setInterval()`
- Practical countdown timer

### 04. Callbacks

**File:** `04-callbacks.js`

- What is a callback function?
- Passing functions as arguments
- Named callbacks
- Anonymous callbacks
- Arrow function callbacks
- Synchronous callbacks
- Asynchronous callbacks
- Passing data through callbacks
- Multiple callbacks
- Callback hell
- Practical registration system
- Practical task loader

### 05. Promises

**File:** `05-promises.js`

- What is a Promise?
- Promise states:
  - Pending
  - Fulfilled
  - Rejected
- Creating Promises with `new Promise()`
- Understanding `resolve()`
- Understanding `reject()`
- Using `.then()`
- Using `.catch()`
- Using `.finally()`
- Promise chaining
- Returning values from Promises
- Asynchronous operations with `setTimeout()`
- Practical login system
- Practical task loader

### 06. Promise Methods

**File:** `06-promise-methods.js`

- `Promise.all()`
- `Promise.allSettled()`
- `Promise.race()`
- `Promise.any()`
- Handling multiple Promises
- Handling Promise rejections
- Parallel operations
- API timeout example
- Multiple server connections
- Practical DevTrack dashboard

**Promise Methods Comparison**

| Method | Purpose |
|---|---|
| `Promise.all()` | Waits for all Promises to fulfill |
| `Promise.allSettled()` | Waits for all Promises to settle |
| `Promise.race()` | Returns the first settled Promise |
| `Promise.any()` | Returns the first fulfilled Promise |

### 07. Async / Await

**File:** `07-async-await.js`

- What is `async`?
- What is `await`?
- Async functions return Promises
- Awaiting Promise results
- Async arrow functions
- Multiple await operations
- Sequential execution
- Parallel execution
- Using `Promise.all()` with async/await
- Returning data from async functions
- Error handling with `try...catch`
- Using `finally`
- Practical login system
- Practical product loader
- Practical DevTrack dashboard

### 08. Error Handling

**File:** `08-error-handling.js`

- What are JavaScript errors?
- `try...catch`
- `finally`
- `throw` keyword
- Creating custom errors
- Error object
- `error.name`
- `error.message`
- `error.stack`
- ReferenceError
- TypeError
- SyntaxError
- JSON error handling
- Promise error handling
- Async/await error handling
- Custom Error Classes
- Handling different error types
- Practical registration system
- Practical login system
- Practical API request

## 🛠️ Technologies & Concepts

- JavaScript (ES6+)
- Node.js
- Callbacks
- Promises
- Async/Await
- Event Loop
- Timers
- Error Handling
- Asynchronous Programming

## ▶️ How to Run

Make sure Node.js is installed on your system.

Open the project root directory in your terminal.

Run an individual file:

```bash
node 02-javascript/13-asynchronous-javascript/01-synchronous-vs-asynchronous.js
```

For example, to run the Promises lesson:

```bash
node 02-javascript/13-asynchronous-javascript/05-promises.js
```

To run the Async/Await lesson:

```bash
node 02-javascript/13-asynchronous-javascript/07-async-await.js
```

## 🎯 Learning Outcomes

After completing this section, I can:

- Understand synchronous and asynchronous execution.
- Work with JavaScript timers.
- Create and use callback functions.
- Understand callback hell.
- Create and manage Promises.
- Handle fulfilled and rejected Promises.
- Use Promise chaining.
- Work with multiple Promises.
- Understand `Promise.all()`, `Promise.allSettled()`, `Promise.race()`, and `Promise.any()`.
- Write asynchronous code using async/await.
- Execute independent asynchronous operations in parallel.
- Handle errors using try/catch/finally.
- Create custom errors.
- Build practical asynchronous workflows.

## 🚀 Practical Applications

During this section, I practiced building:

1. User registration system
2. Login authentication simulation
3. Task loading system
4. Product loading system
5. Countdown timer
6. Multiple API request simulation
7. DevTrack dashboard
8. Error handling and validation system
9. Multiple server connection simulation

## 📈 Learning Progress

- [x] Synchronous vs Asynchronous JavaScript
- [x] setTimeout()
- [x] setInterval()
- [x] Callbacks
- [x] Promises
- [x] Promise Methods
- [x] Async/Await
- [x] Error Handling
- [x] README Documentation

---

**Part of my Full Stack Development Journey**

GitHub Repository: [full-stack-development-journey](https://github.com/HamzaKhalidTech/full-stack-development-journey)

*Learning consistently, building projects, solving problems, and becoming a professional Full Stack Developer.*