# 12 - Modern JavaScript

This section covers important modern JavaScript (ES6+) features that make code cleaner, shorter, more readable, and easier to maintain.

The concepts are explained with practical examples and real-world use cases.

## Learning Objectives

By completing this section, I learned how to:

- Declare variables using `let` and `const`.
- Use template literals for dynamic strings.
- Extract values using array and object destructuring.
- Copy and merge arrays and objects using spread syntax.
- Collect multiple values using rest syntax.
- Safely access nested properties using optional chaining.
- Set fallback values using nullish coalescing.
- Organize JavaScript code using modules and imports/exports.

## Topics Covered

### 01. let and const

**File:** `01-let-const.js`

- `var`, `let`, and `const`
- Variable declaration and initialization
- Reassignment
- Block scope
- Constant variables
- Working with arrays and objects using `const`

### 02. Template Literals

**File:** `02-template-literals.js`

- Template literals using backticks
- String interpolation
- Embedding variables
- Embedding expressions
- Multiline strings
- Dynamic strings with objects

### 03. Destructuring

**File:** `03-destructuring.js`

- Array destructuring
- Object destructuring
- Skipping array elements
- Default values
- Renaming variables
- Nested destructuring
- Function parameter destructuring
- Swapping variables

### 04. Spread and Rest Operators

**File:** `04-spread-rest.js`

- Spread syntax with arrays
- Spread syntax with objects
- Copying arrays and objects
- Merging arrays and objects
- Updating objects
- Rest parameters in functions
- Collecting remaining array and object properties
- Shallow copying

### 05. Optional Chaining

**File:** `05-optional-chaining.js`

- Optional chaining operator (`?.`)
- Accessing object properties safely
- Accessing nested properties
- Accessing array elements safely
- Optional function calls
- Dynamic property access
- Handling `null` and `undefined`

### 06. Nullish Coalescing

**File:** `06-nullish-coalescing.js`

- Nullish coalescing operator (`??`)
- Difference between `??` and `||`
- Handling `null`
- Handling `undefined`
- Preserving valid values such as `0`, `false`, and empty strings
- Combining optional chaining with nullish coalescing

### 07. JavaScript Modules

**File:** `07-modules.js`

- What are JavaScript modules?
- Named exports
- Default exports
- Importing and exporting functions
- Renaming imports
- Importing multiple exports
- Organizing code into separate files
- Practical module implementation

## Practical Project

The concepts in this section also use practical examples inspired by a task management application called **DevTrack**.

These examples demonstrate how modern JavaScript features can be used in real-world applications.

## How to Run

Make sure Node.js is installed on your computer.

Run an individual JavaScript file from the project root:

```bash
node 02-javascript/12-modern-javascript/01-let-const.js
```

Replace the filename to run another topic.

For the practical modules example:

```bash
node 02-javascript/12-modern-javascript/modules-practice/app.js
```

For ES Modules, make sure the project's `package.json` has:

```json
{
  "type": "module"
}
```

If the project already has a `package.json`, add the `type` property without removing its existing configuration.

## Key JavaScript Operators

| Feature | Syntax | Purpose |
|---|---|---|
| Template Literals | `${}` | Insert dynamic values into strings |
| Destructuring | `[]`, `{}` | Extract values from arrays and objects |
| Spread | `...` | Expand iterable or object properties |
| Rest | `...` | Collect remaining values |
| Optional Chaining | `?.` | Safely access properties |
| Nullish Coalescing | `??` | Provide fallback for nullish values |
| Modules | `import/export` | Organize and reuse code |

## Learning Status

- [x] let and const
- [x] Template Literals
- [x] Destructuring
- [x] Spread and Rest Operators
- [x] Optional Chaining
- [x] Nullish Coalescing
- [x] JavaScript Modules

**Status: Completed**

---

Part of my Full Stack Development Journey.

**Repository:** [full-stack-development-journey](https://github.com/HamzaKhalidTech/full-stack-development-journey)