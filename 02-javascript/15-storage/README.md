# JavaScript Storage

This module covers browser storage APIs and how to store JavaScript data in the browser.

## 📁 Folder Structure

```text
15-storage/
├── 01-localStorage.js
├── 02-sessionStorage.js
├── 03-json-storage.js
└── README.md
```

## 📚 Topics Covered

### 01. localStorage

- Introduction to localStorage
- `setItem()`
- `getItem()`
- `removeItem()`
- `clear()`
- `key()`
- `length`
- Persistent browser storage

### 02. sessionStorage

- Introduction to sessionStorage
- `setItem()`
- `getItem()`
- `removeItem()`
- `clear()`
- `key()`
- `length`
- Tab-based session storage

### 03. JSON Storage

- Introduction to JSON storage
- `JSON.stringify()`
- `JSON.parse()`
- Storing JavaScript objects
- Storing arrays
- Retrieving and updating stored data
- Handling missing storage values

## 🔍 localStorage vs sessionStorage

| Feature | localStorage | sessionStorage |
|---|---|---|
| Data lifetime | Until removed | Current page session |
| Page refresh | Data remains | Data remains |
| Tab close | Data remains | Normally cleared |
| Storage type | Strings | Strings |

## 💡 Important Concepts

- Browser storage stores data as strings.
- `JSON.stringify()` converts JavaScript objects and arrays into JSON strings.
- `JSON.parse()` converts JSON strings back into JavaScript values.
- Always check for missing values before parsing.
- Use `try...catch` when parsing data that may contain invalid JSON.

## 🎯 Learning Outcomes

After completing this module, I can:

- Store and retrieve data using localStorage.
- Understand sessionStorage and its tab-based behavior.
- Remove individual stored items.
- Convert objects and arrays into JSON strings.
- Parse JSON strings into JavaScript objects.
- Update stored arrays and objects.

## 🧪 Practice

- Save and retrieve a username.
- Store temporary session information.
- Build a student storage system.
- Store and update a task list.
- Practice JSON conversion.

## 🚀 Learning Journey

**Status:** Topics covered — practical challenges and independent understanding should be verified before marking this module complete.

**Next Module:** DOM Manipulation