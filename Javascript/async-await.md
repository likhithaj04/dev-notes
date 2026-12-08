
# Async/Await in JavaScript

## 1. What Is Async/Await?

**Async/Await** is a feature in JavaScript that makes asynchronous code easier to write, read, and understand.

It provides a cleaner syntax for working with Promises and allows asynchronous code to look similar to synchronous code.

- `async` is used to declare an asynchronous function.
- `await` is used to wait for a Promise to settle and retrieve its fulfilled value.

**Async/Await does not replace Promises. It is built on top of Promises.**

---

## 2. Why Do We Need Async/Await?

Before Async/Await, asynchronous operations were commonly handled using callbacks and Promise chaining.

- **Callbacks:** Nested callbacks can lead to Callback Hell when multiple operations depend on one another.
- **Promises:** Promises improve the structure, but long `.then()` chains can still become difficult to follow.
- **Async/Await:** Provides cleaner syntax and makes asynchronous code easier to understand.

---

## 3. The `async` Keyword

The `async` keyword is used before a function declaration to make it an asynchronous function.

An async function **always returns a Promise**.

### Example

```javascript
async function greet() {
    return "Hello";
}

console.log(greet());
```

**Output:**

```text
Promise {
    'Hello'
}
```

The returned value is automatically wrapped in a fulfilled Promise.

This means:

```javascript
async function greet() {
    return "Hello";
}
```

is conceptually similar to:

```javascript
function greet() {
    return Promise.resolve("Hello");
}
```

---

## 4. The `await` Keyword

The `await` keyword is used to wait for a Promise to settle and retrieve its fulfilled value.

It can normally be used inside an async function.

### Example

```javascript
function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function displayData() {
    const result = await getData();
    console.log(result);
}

displayData();
```

**Output after approximately 2 seconds:**

```text
Data received
```

### How It Works

1. `getData()` returns a Promise.
2. `await getData()` waits for the Promise to settle.
3. When the Promise fulfills, `await` evaluates to its fulfilled value.
4. The value is stored in `result`.
5. The next statement executes.

**Important:** `await` pauses the execution of the async function, not the entire JavaScript thread.

Other JavaScript code can continue executing while the Promise is pending.

---

## 5. Async/Await Execution Flow

Consider the following example:

```javascript
function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data");
        }, 2000);
    });
}

async function fetchData() {
    console.log("Start");

    const result = await getData();

    console.log(result);
    console.log("End");
}

fetchData();

console.log("Outside");
```

**Output:**

```text
Start
Outside
Data
End
```

### Step-by-Step Execution

1. `fetchData()` is called.
2. `"Start"` is printed.
3. `getData()` returns a pending Promise.
4. `await` pauses `fetchData()` while waiting for the Promise.
5. Execution continues outside the async function.
6. `"Outside"` is printed.
7. After approximately 2 seconds, the Promise fulfills with `"Data"`.
8. The paused async function resumes.
9. `"Data"` and `"End"` are printed.

This demonstrates that `await` does not block the entire JavaScript program.

---

## 6. Sequential Execution Using Await

When multiple operations depend on one another, we can execute them sequentially using `await`.

### Example

```javascript
function getUser() {
    return Promise.resolve({
        id: 101,
        name: "Likhitha"
    });
}

function getJobs(userId) {
    return Promise.resolve(["Frontend Developer", "MERN Developer"]);
}

async function displayJobs() {
    const user = await getUser();
    const jobs = await getJobs(user.id);

    console.log(user.name);
    console.log(jobs);
}

displayJobs();
```

**Output:**

```text
Likhitha
[ 'Frontend Developer', 'MERN Developer' ]
```

Here:

1. The user information is retrieved.
2. The user ID is passed to `getJobs()`.
3. The jobs are retrieved.
4. The information is displayed.

This is useful when one asynchronous operation depends on the result of another.

---

## 7. Error Handling in Async/Await

Errors from rejected Promises can be handled using `try...catch`.

### Example

```javascript
function getData() {
    return Promise.reject("Failed to fetch data");
}

async function fetchData() {
    try {
        const result = await getData();
        console.log(result);
    } catch (error) {
        console.log("Error:", error);
    }
}

fetchData();
```

A single `try...catch` can handle errors from multiple awaited operations.

---

## 8. Sequential vs Concurrent Execution

Async/Await can be used for both sequential and concurrent asynchronous operations.

### Sequential Execution

```javascript
async function fetchData() {
    const result1 = await getData1();
    const result2 = await getData2();

    console.log(result1, result2);
}
```

Here, `getData2()` starts only after `getData1()` fulfills.

If both operations take 2 seconds, the total time may be approximately 4 seconds.

### Concurrent Execution Using Promise.all()

```javascript
async function fetchData() {
    const [result1, result2] = await Promise.all([
        getData1(),
        getData2()
    ]);

    console.log(result1, result2);
}
```

Here, both operations are started before waiting for their results.

If both take 2 seconds, the total time may be approximately 2 seconds.

### Comparison

| Sequential Execution | Concurrent Execution |
|---|---|
| Uses separate `await` statements | Uses `Promise.all()` |
| One operation starts after the previous one fulfills | Operations can run concurrently |
| Useful when operations depend on each other | Useful when operations are independent |
| Can take longer for independent tasks | Often reduces total waiting time |

**Important:** Use sequential `await` when the next operation needs the previous result. Use `Promise.all()` when operations are independent.

---

## 9. Async/Await vs Promises

| Async/Await | Promises |
|---|---|
| Syntax built on top of Promises | Underlying asynchronous abstraction |
| Uses `async` and `await` | Uses `.then()`, `.catch()`, and `.finally()` |
| Often easier to read for sequential operations | Useful for chaining and composing operations |
| Errors can be handled using `try...catch` | Errors can be handled using `.catch()` |
| Async functions return Promises | Promise methods return Promises |

Both approaches are useful, and Async/Await does not eliminate the need to understand Promises.

---

## 10. Important Concepts to Remember

- An async function always returns a Promise.
- `await` waits for a Promise to settle and evaluates to its fulfilled value.
- `await` pauses the current async function, not the entire JavaScript thread.
- Code outside the paused async function can continue executing.
- `await` can be used to write sequential asynchronous operations.
- `try...catch` is commonly used to handle errors from awaited Promises.
- `Promise.all()` can be used to run independent asynchronous operations concurrently.
- Async/Await is built on top of Promises.
- Async/Await does not make a synchronous CPU-heavy task non-blocking by itself.

---

## 11. Key Takeaways

- `async` declares an asynchronous function that returns a Promise.
- `await` waits for a Promise and gives access to its fulfilled value.
- Async/Await makes asynchronous code easier to read and maintain.
- Awaiting a Promise does not block the entire JavaScript thread.
- Errors from rejected Promises can be handled with `try...catch`.
- Multiple independent operations can be run concurrently using `Promise.all()`.
- Async/Await is syntax built on top of Promises, not a replacement for them.
