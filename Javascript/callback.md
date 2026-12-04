
# Callbacks in JavaScript

## 1. What Is a Callback Function?

A **callback function** is a function passed as an argument to another function so that it can be called later.

In simple terms, instead of executing a function immediately, we pass it to another function and let that function decide when to execute it.

### Example

```javascript
function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    const name = "Likhitha";
    callback(name);
}

processUser(greet);
```

**Output:**

```text
Hello Likhitha
```

**Important:** We pass `greet`, not `greet()`, because we want to pass the function itself rather than execute it immediately.

---

## 2. Why Do We Need Callbacks?

Callbacks are useful when one function needs to execute another function at a particular point in its execution.

They are commonly used for:

- Executing code after another operation finishes.
- Handling user events.
- Performing asynchronous operations.
- Processing data after it becomes available.
- Reusing functions by passing different behaviors.

### Example: Performing an Operation After Calculation

```javascript
function calculate(a, b, callback) {
    const result = a + b;
    callback(result);
}

function display(result) {
    console.log("Result:", result);
}

calculate(10, 20, display);
```

**Output:**

```text
Result: 30
```

Here, `calculate()` performs the addition and calls the callback with the result.

We can pass a different callback without changing the `calculate()` function:

```javascript
function calculate(a, b, callback) {
    const result = a + b;
    callback(result);
}

calculate(10, 20, result => {
    console.log(result * 2);
});
```

**Output:**

```text
60
```

This makes callbacks useful for writing reusable functions.

---

## 3. Callback Hell

**Callback Hell** occurs when multiple callbacks are nested inside one another, making the code difficult to read, understand, and maintain.

It is also commonly called the **Pyramid of Doom**.

### Example

Imagine an application that needs to:

1. Fetch a user.
2. Fetch that user's job applications.
3. Fetch details of an interview.
4. Display the interview information.

Using nested callbacks:

```javascript
getUser(userId, function(user) {

    getJobs(user.id, function(jobs) {

        getInterview(jobs[0].id, function(interview) {

            displayInterview(interview);

        });

    });

});
```

### Why Is This Problematic?

- Deeply nested code.
- Difficult to understand execution flow.
- Error handling becomes complicated.
- Changes can make the code harder to maintain.
- Reusing and testing individual operations becomes more difficult.

### Visual Representation

```text
getUser()
    |
    └── getJobs()
            |
            └── getInterview()
                    |
                    └── displayInterview()
```

As more dependent asynchronous operations are added, the nesting increases.

---

## 4. Important Concepts to Remember

### A Callback Does Not Necessarily Mean Asynchronous

A callback is simply a function passed to another function.

A callback can be:

- **Synchronous:** Called immediately during the execution of the receiving function.
- **Asynchronous:** Called later, after an operation or event completes.

The timing depends on when the receiving function invokes the callback.

---

## 5. Key Takeaways

- A callback is a function passed as an argument to another function.
- The receiving function decides when to invoke the callback.
- Callbacks can be synchronous or asynchronous.
- `map()`, `filter()`, and `forEach()` use callbacks.
- `setTimeout()` uses an asynchronous callback.
- Node.js commonly uses the Error-First Callback Pattern.
- Deeply nested callbacks can lead to Callback Hell.
- Promises provide a more structured way to handle asynchronous operations.
- `async/await` provides readable syntax for working with Promises.
- Promise methods also accept callback functions.
