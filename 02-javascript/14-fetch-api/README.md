# 14 - Fetch API

This section covers the JavaScript Fetch API, which allows applications to communicate with servers and exchange data through HTTP requests.

Fetch API is commonly used in modern web applications to retrieve data, submit information, and interact with backend services.

## Learning Objectives

By completing this section, I learned how to:

- Understand the Fetch API and asynchronous HTTP requests.
- Send GET requests to retrieve data from APIs.
- Send POST requests to submit data to servers.
- Understand JSON (JavaScript Object Notation).
- Convert JavaScript objects into JSON strings using `JSON.stringify()`.
- Convert JSON strings into JavaScript objects using `JSON.parse()`.
- Handle HTTP errors using `response.ok`.
- Handle network errors using `.catch()`.
- Handle asynchronous API errors using `try...catch...finally`.
- Create reusable API request functions.

## Folder Structure

```text
14-fetch-api/
│
├── 01-fetch-basics.js
├── 02-get-request.js
├── 03-post-request.js
├── 04-json.js
├── 05-api-error-handling.js
└── README.md
```

## Topics Covered

### 01 - Fetch Basics

- Introduction to Fetch API.
- Understanding client-server communication.
- Sending basic HTTP requests.
- Understanding Fetch API Promises.
- Using `.then()` and `.catch()`.

### 02 - GET Request

- Understanding GET requests.
- Retrieving data from APIs.
- Handling API responses.
- Using `response.json()`.
- Iterating through API data using `forEach()`.

### 03 - POST Request

- Understanding POST requests.
- Sending data to a server.
- Using the `method` option.
- Setting HTTP headers.
- Understanding `Content-Type: application/json`.
- Sending request bodies using `JSON.stringify()`.

### 04 - JSON

- Introduction to JSON.
- Understanding JavaScript objects vs JSON.
- Using `JSON.stringify()`.
- Using `JSON.parse()`.
- Converting arrays and objects.
- Formatting JSON data.

### 05 - API Error Handling

- Understanding HTTP status codes.
- Handling 400, 401, 403, 404, and 500 errors.
- Checking API responses using `response.ok`.
- Throwing custom errors.
- Handling network errors.
- Using `.catch()` for Promise errors.
- Using `try...catch...finally` with async/await.
- Creating reusable API functions.

## Important JavaScript Concepts

| Concept            | Purpose                                     |
| ------------------ | ------------------------------------------- |
| `fetch()`          | Sends HTTP requests                         |
| `GET`              | Retrieves data                              |
| `POST`             | Sends data                                  |
| `response.json()`  | Converts response body into JavaScript data |
| `JSON.stringify()` | Converts JavaScript data into a JSON string |
| `JSON.parse()`     | Converts a JSON string into JavaScript data |
| `response.ok`      | Checks HTTP response status                 |
| `.catch()`         | Handles Promise rejections                  |
| `try...catch`      | Handles errors in asynchronous code         |
| `finally`          | Executes after success or failure           |

## HTTP Status Codes

| Status Code | Meaning               |
| ----------- | --------------------- |
| 200         | OK                    |
| 201         | Created               |
| 400         | Bad Request           |
| 401         | Unauthorized          |
| 403         | Forbidden             |
| 404         | Not Found             |
| 500         | Internal Server Error |

## Practice API

The following public testing API was used for practice:

**JSONPlaceholder**

[https://jsonplaceholder.typicode.com/](https://jsonplaceholder.typicode.com/)

Available endpoints:

- `/posts`
- `/posts/1`
- `/users`
- `/users/1`
- `/comments`

Note: JSONPlaceholder is a testing API. POST requests simulate data creation and do not permanently save records.

## Learning Outcomes

After completing this module, I can:

- Communicate with external APIs using JavaScript.
- Retrieve information from servers.
- Send JSON data through POST requests.
- Process API responses.
- Handle HTTP and network errors.
- Write reusable API functions.
- Understand the fundamentals of frontend-backend communication.

## Progress Checklist

- [x] 01 - Fetch Basics
- [x] 02 - GET Request
- [x] 03 - POST Request
- [x] 04 - JSON
- [x] 05 - API Error Handling
- [x] README Documentation

---

**Repository:** Full Stack Development Journey

**Module:** 14 - Fetch API

**Status:** Learning and Practice Completed
