# Day 2 Workshop Material — JavaScript
**Session Type:** Short Day (2 hrs) | **Goal:** Add interactivity to your Portfolio website

***

## What is JavaScript?

JavaScript is a programming language that adds **interactivity** to websites. While HTML builds the structure and CSS handles the looks, JavaScript controls **behavior** — what happens when a user clicks a button, fills a form, or scrolls a page. It runs directly inside the browser, meaning no installation is needed to run JavaScript on a webpage.[^1][^2]

> **Simple analogy:** HTML is the skeleton, CSS is the skin and clothes, JavaScript is the muscles that make it move.

***

## 1. Variables

Variables are **containers for storing data**. In modern JavaScript, we use two keywords:[^3]

| Keyword | Use case | Can be changed? |
|---------|----------|-----------------|
| `let` | Values that may change | ✅ Yes |
| `const` | Values that stay the same | ❌ No |
| `var` | Old way (avoid it) | ✅ Yes |

**Best practice:** Always use `const` if the value won't change; use `let` if it will.[^3]

```js
const name = "Hari";       // won't change
let age = 20;              // may change
age = 21;                  // ✅ allowed with let
```

### Data Types (quick overview)
- **String** — text in quotes: `"Hello"`
- **Number** — numeric value: `25`
- **Boolean** — true or false: `true`
- **Undefined** — declared but no value yet[^3]

***

## 2. Functions

A function is a **reusable block of code** that performs a specific task. You define it once and call it whenever needed.[^1]

```js
function greet(name) {
  alert("Hello, " + name + "!");
}

greet("Hari");   // calls the function → shows "Hello, Hari!"
```

- The words inside `()` are called **parameters** (inputs to the function)
- `return` sends a value back from the function

```js
function add(a, b) {
  return a + b;
}

let result = add(3, 5);   // result = 8
```

***

## 3. Conditions (if / else)

Conditions let your code **make decisions**.[^1]

```js
let score = 75;

if (score >= 50) {
  console.log("Passed!");
} else {
  console.log("Failed.");
}
```

| Operator | Meaning |
|----------|---------|
| `==` | Equal to (loose) |
| `===` | Equal to (strict) |
| `>` / `<` | Greater / Less than |
| `>=` / `<=` | Greater or equal / Less or equal |
| `!=` | Not equal |

***

## 4. The DOM

**DOM** stands for **Document Object Model**. When a browser loads a webpage, it builds a tree-like structure of all the HTML elements — that tree is the DOM.[^4]

JavaScript uses the DOM to:
- **Find** HTML elements
- **Change** their content or style
- **React** to user actions[^4]

Think of the DOM as a live map of your webpage that JavaScript can read and edit.

### Selecting Elements

```js
// By ID — most common
const title = document.getElementById("myTitle");

// By CSS selector — flexible
const btn = document.querySelector(".myButton");
```

### Changing Content

```js
// Change text
title.textContent = "Welcome to My Portfolio!";

// Change HTML inside an element
title.innerHTML = "<em>Welcome!</em>";

// Change CSS style
title.style.color = "blue";
```

### Changing Classes (for CSS)

```js
btn.classList.add("active");      // add a class
btn.classList.remove("active");   // remove a class
btn.classList.toggle("dark");     // toggle on/off
```

***

## 5. Events and Event Listeners

An **event** is anything a user does on the page — click, type, hover, scroll. An **event listener** watches for that event and runs code when it happens.[^5][^6]

### Syntax

```js
element.addEventListener("event", function() {
  // code to run
});
```

### Common Events

| Event | When it fires |
|-------|--------------|
| `click` | User clicks an element[^5] |
| `mouseover` | Mouse enters an element[^5] |
| `keydown` | A keyboard key is pressed[^5] |
| `input` | User types in an input field[^5] |
| `submit` | A form is submitted[^5] |
| `load` | Page finishes loading[^6] |

### Example — Button Click

```js
const btn = document.getElementById("myBtn");

btn.addEventListener("click", function() {
  document.getElementById("message").textContent = "Button was clicked!";
});
```

### Why use `addEventListener()` instead of `onclick`?
- Allows **multiple listeners** on the same element[^7]
- Keeps HTML and JavaScript **separated** — cleaner code[^6]
- Gives access to the powerful **event object**[^5]

***

## Putting It Together — Portfolio Interactive Feature

Here's a simple real-world example you can add to your portfolio: a **dark mode toggle button**.

**HTML:**
```html
<button id="themeBtn">Toggle Dark Mode</button>
```

**CSS:**
```css
.dark {
  background-color: #111;
  color: #fff;
}
```

**JavaScript:**
```js
const btn = document.getElementById("themeBtn");

btn.addEventListener("click", function() {
  document.body.classList.toggle("dark");
});
```

> **Milestone check:** Once this works, you've completed Day 2's goal — your portfolio now has at least one interactive feature![^8]

***

## Quick Practice Ideas

1. **Click counter** — a button that counts how many times it's been clicked
2. **Name greeter** — an input field + button that shows "Hello, [name]!"
3. **Show/hide section** — a button that hides and shows a part of the page
4. **Color changer** — click to change the background color of the hero section

***

## Key Takeaways

- JavaScript makes websites **interactive and dynamic**[^2]
- Use `const` and `let` to store data; avoid `var`[^3]
- The **DOM** is the browser's live map of the HTML page[^4]
- `addEventListener()` is the recommended way to respond to user actions[^7][^6]
- Even a single interactive feature (like dark mode) shows real JavaScript in action[^8]

---

## References

1. [JavaScript Basics: Variables, Functions, and Loops](https://medium.com/@surajkumar.tpoint/javascript-basics-variables-functions-and-loops-0e678e71c96c) - Introduction:

2. [JavaScript basics - Learn web development | MDN](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/JavaScript_basics?retiredLocale=id) - JavaScript is a programming language that adds interactivity to your website. This happens in games,...

3. [JavaScript Variables - W3Schools](https://www.w3schools.com/js/js_variables.asp) - W3Schools offers free online tutorials, references and exercises in all the major languages of the w...

4. [JavaScript HTML DOM - W3Schools](https://www.w3schools.com/js/js_htmldom.asp) - Well organized and easy to understand Web building tutorials with lots of examples of how to use HTM...

5. [Understanding Event Listeners in JavaScript](https://dev.to/imoh_imohowo/-understanding-event-listeners-in-javascript-3063) - Event listeners are a fundamental part of interactive web development. They allow your JavaScript...

6. [JavaScript Events - W3Schools](https://www.w3schools.com/js/js_events.asp) - W3Schools offers free online tutorials, references and exercises in all the major languages of the w...

7. [JavaScript HTML DOM EventListener - W3Schools](https://www.w3schools.com/js/js_htmldom_eventlistener.asp) - W3Schools offers free online tutorials, references and exercises in all the major languages of the w...

8. [JavaScript Event Listeners for Beginners](https://dev.to/pugcondoin/javascript-event-listeners-for-beginners-2bm9) - What Are Events and Listeners? Visitors to our websites, and users of our applications, ar...

