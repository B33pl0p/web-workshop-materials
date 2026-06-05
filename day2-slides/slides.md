---
theme: default
title: "Day 2 — JavaScript Basics"
info: |
  Web Development Workshop — Session 2 (Full Day, 4 hrs)
  Add interactivity and personalization to the portfolio website
highlighter: shiki
head:
  - '<script src="/script.js" defer></script>'
lineNumbers: false
drawings:
  persist: false
transition: slide-left
mdc: true
---

# Web Development Workshop
## Day 2 — JavaScript Basics

**Session 2 · Full Day · 4 Hours**

*Goal: make your portfolio interactive and editable with JavaScript*

---
layout: center
---

# What We'll Cover Today

<v-clicks>

- ⚡ **What JavaScript is** — behavior on the web
- 📦 **Variables** — storing values
- 🧩 **Functions** — reusable blocks of code
- 🚦 **Conditions** — making decisions with `if` / `else`
- 📚 **Arrays & Objects** — storing multiple values and profile data
- 🌀 **Loops** — repeating work without copy-paste
- 🌳 **The DOM** — JavaScript talking to HTML
- 👆 **Events** — clicks, typing, submitting forms
- 🛠️ **Portfolio Feature** — let students change their own content

</v-clicks>

<br>

<v-click>

🏁 **Milestone:** your portfolio has at least one interactive feature and one part of the content can be changed by JavaScript.

</v-click>

---
layout: section
---

# Part 1
## What Is JavaScript?

---

# The 3 Parts of a Webpage

<v-clicks>

- **HTML** = structure
- **CSS** = styling
- **JavaScript** = behavior

</v-clicks>

<v-click>

> Simple analogy: HTML is the skeleton, CSS is the skin and clothes, JavaScript is the muscles that make it move.

</v-click>

---

# What JavaScript Does

JavaScript adds **interactivity** to websites.

<v-clicks>

- Show a message when a button is clicked
- Change text on the page
- Validate a form
- Open and close menus
- Toggle dark mode
- React when the user types, scrolls, or presses a key

</v-clicks>

<v-click>

It runs directly in the **browser**, so the page can respond immediately.

</v-click>

---

# Browser Exercise: First Click

Open a simple HTML page and try this in the browser console:

```js
alert("JavaScript is working!");
```

<v-clicks>

- Open DevTools with `F12`
- Go to the Console tab
- Paste the code and press Enter
- Notice how the browser responds right away

</v-clicks>

---
layout: section
---

# Part 2
## Variables, Functions, Conditions

---

# Variables = Boxes That Store Data

Use variables to store values your program needs.

| Keyword | Use case | Can change later? |
|---------|----------|-------------------|
| `const` | value should stay the same | No |
| `let` | value may change | Yes |
| `var` | old style, avoid it | Yes |

<v-click>

```js
const name = "Hari";
let age = 20;

age = 21;
```

</v-click>

<v-click>

> Best practice: use `const` by default. Switch to `let` only when the value needs to change.

</v-click>

---

# Browser Exercise: Edit a Value

Try changing these values in your own code:

```js
const name = "Your Name";
let score = 10;

score = 15;
console.log(name, score);
```

<v-clicks>

- Change the name to your own name
- Change the score to another number
- Add one more variable for your city or role

</v-clicks>

---

# Strings and Template Literals

Text is often stored in strings.

```js
const name = "Hari";
const message = `Hello, ${name}!`;
```

<v-clicks>

- Strings are written inside quotes
- Backticks let you insert variables with `${}`
- Template literals are great for greetings and dynamic text

</v-clicks>

---

# Arrays = Lists of Values

An array stores multiple items in one variable.

```js
const skills = ["HTML", "CSS", "JavaScript"];
const projects = ["Portfolio", "Calculator", "Blog"];
```

<v-clicks>

- Arrays use square brackets `[]`
- Each item has a position called an **index**
- The first item is at index `0`

</v-clicks>

---

# Objects = Group Related Data

Use objects when values belong together.

```js
const profile = {
  name: "Hari",
  role: "Frontend Developer",
  city: "Kathmandu"
};
```

<v-clicks>

- Objects use curly braces `{}`
- Each piece of data is a **property**
- `profile.name` gets the name value

</v-clicks>

---

# Browser Exercise: Edit an Object

Try changing the properties in this object.

```js
const profile = {
  name: "Your Name",
  role: "Frontend Learner",
  city: "Your City"
};

console.log(profile.name);
console.log(profile.role);
console.log(profile.city);
```

<v-clicks>

- Change the `name`, `role`, and `city` values
- Add one more property like `hobby` or `favoriteColor`
- Print the new property with `console.log()`

</v-clicks>

---

# Loops = Repeat Work

If you want to do something again and again, use a loop.

```js
const skills = ["HTML", "CSS", "JavaScript"];

skills.forEach(function(skill) {
  console.log(skill);
});
```

<v-clicks>

- `forEach()` runs once for each item in the array
- Great for showing lists on the page
- Helps avoid repeating the same code three times

</v-clicks>

---

# Browser Exercise: Render a Skill List

Use a loop to print each skill in the console.

```js
const skills = ["HTML", "CSS", "JavaScript"];

skills.forEach(function(skill) {
  console.log("I know " + skill);
});
```

<v-clicks>

- Add one more skill to the array
- Replace `console.log()` with your own message
- Try `for...of` after this and compare the result

</v-clicks>

---

# Other Loop Types

There are a few common loop patterns you should recognize:

| Loop type | Best for |
|-----------|----------|
| `for` | repeating a known number of times |
| `while` | repeating until a condition changes |
| `for...of` | going through items in an array |
| `forEach()` | doing something for each item in an array |

<v-click>

> For beginners, `forEach()` and `for...of` are often the easiest to read.

</v-click>

---

# Loop Examples

```js
// for: count from 1 to 3
for (let i = 1; i <= 3; i++) {
  console.log(i);
}

// while: keep going while a condition is true
let count = 1;
while (count <= 3) {
  console.log(count);
  count++;
}

// for...of: loop through array items
const tools = ["HTML", "CSS", "JavaScript"];
for (const tool of tools) {
  console.log(tool);
}
```

<v-clicks>

- `for` is useful when you know how many times to repeat
- `while` is useful when you want to keep checking a condition
- `for...of` is a clean way to walk through arrays

</v-clicks>

---

# Common Data Types

```js
const username = "Hari";   // string
const score = 25;           // number
const isLoggedIn = true;    // boolean
let selectedTheme;          // undefined
```

<v-clicks>

- **String** = text in quotes
- **Number** = numeric value
- **Boolean** = `true` or `false`
- **Undefined** = declared, but no value yet

</v-clicks>

---

# Debugging With `console.log()`

When code behaves strangely, print values to the console.

```js
const name = "Hari";
console.log(name);
```

<v-clicks>

- `console.log()` shows values in the browser console
- It helps you understand what your code is doing
- Beginners should use it often while learning

</v-clicks>

---

# Functions = Reusable Code

When you need to do the same task more than once, put it in a function.

```js
function greet(name) {
  alert("Hello, " + name + "!");
}

greet("Hari");
greet("Asha");
```

<v-clicks>

- `name` is a **parameter**
- `greet("Hari")` is a **function call**
- One function can be reused with different inputs

</v-clicks>

---

# Browser Exercise: Write Your Own Function

Try making a function that greets a student.

```js
function greetStudent(name) {
  alert("Hello, " + name + "!");
}

greetStudent("Asha");
greetStudent("Ravi");
```

<v-clicks>

- Change the function name to something of your choice
- Replace the names in the calls with student names
- Try making the message say something different

</v-clicks>

---

# Returning a Value

Some functions do work and **send a value back** using `return`.

```js
function add(a, b) {
  return a + b;
}

const result = add(3, 5);
console.log(result);
```

<v-click>

`result` becomes `8`.

</v-click>

---

# Conditions = Making Decisions

Use `if` / `else` when code should behave differently in different situations.

```js
const score = 75;

if (score >= 50) {
  console.log("Passed!");
} else {
  console.log("Failed.");
}
```

<v-clicks>

- Conditions let code choose between different paths
- The part inside the parentheses must be `true` or `false`
- Comparisons are how we create those `true` / `false` values

</v-clicks>

---

# `==` vs `===`

This is one of the most important JavaScript differences for beginners.

| Operator | Meaning | What it checks |
|----------|---------|----------------|
| `==` | loose equality | values after type conversion |
| `===` | strict equality | values and types exactly |

<v-click>

```js
console.log(5 == "5");   // true
console.log(5 === "5");  // false
```

</v-click>

<v-click>

> Use `===` in almost all beginner code. It is safer and easier to reason about.

</v-click>

---

# Browser Exercise: Compare Values

Open the console and test these yourself.

```js
console.log(0 == false);
console.log(0 === false);
console.log("5" == 5);
console.log("5" === 5);
```

<v-clicks>

- Predict the result before pressing Enter
- Write down which ones are `true` and which are `false`
- Change the values and test more examples

</v-clicks>

---

# Comparison Operators

| Operator | Meaning |
|----------|---------|
| `==` | loosely equal |
| `===` | exactly equal |
| `!==` | not equal |
| `>` | greater than |
| `<` | less than |
| `>=` | greater than or equal |
| `<=` | less than or equal |

<v-click>

> Prefer `===` over `==` for beginners. It is more predictable and avoids confusing type conversion.

</v-click>

---
layout: section
---

# Part 3
## The DOM

---

# What Is the DOM?

**DOM** stands for **Document Object Model**.

<v-clicks>

- When the browser loads HTML, it builds a tree of elements
- JavaScript can use that tree to find and change things
- That live tree is called the DOM

</v-clicks>

<v-click>

> Think of the DOM as a live map of your webpage that JavaScript can read and edit.

</v-click>

---

# JavaScript Can Talk to HTML

With the DOM, JavaScript can:

<v-clicks>

- **Find** elements
- **Change** text
- **Change** styles
- **Add or remove classes**
- **React** to user actions

</v-clicks>

---

# Selecting Elements

`querySelector()` is usually the best first choice because it can target classes, ids, tags, and nested elements.

```js
const heroName = document.querySelector(".hero-content h1");
const heroTagline = document.querySelector(".hero-tagline");
const contactLink = document.querySelector('a[href="#contact"]');
```

<v-clicks>

- `querySelector()` uses CSS selector syntax
- It can find elements by class, id, tag, attribute, or a combination of selectors
- It works well with real HTML like your portfolio structure

</v-clicks>

<v-click>

> `querySelectorAll()` is the next tool to learn when you want more than one matching element.

</v-click>

---

# querySelector Syntax Guide

| Selector Type | Syntax | Example |
|---------------|--------|---------|
| **ID** | `#idName` | `document.querySelector("#header")` |
| **Class** | `.className` | `document.querySelector(".hero")` |
| **Tag** | `tagName` | `document.querySelector("button")` |
| **Attribute** | `[attribute]` | `document.querySelector('[type="email"]')` |
| **Multiple classes** | `.class1.class2` | `document.querySelector(".card.active")` |
| **Nested** | `parent child` | `document.querySelector(".hero h1")` |
| **Direct child** | `parent > child` | `document.querySelector(".nav > li")` |
```js
// Examples in action
const btn = document.querySelector("#submitBtn");        // by ID
const hero = document.querySelector(".hero");            // by class
const input = document.querySelector('input[name="email"]'); // by attribute
const title = document.querySelector(".hero-content h1"); // nested
```

</v-click>

---

# Updating Content

```js
heroName.textContent = "Welcome to My Portfolio!";
heroTagline.textContent = "I build things for the web.";
contactLink.textContent = "Get in touch";
```

<v-clicks>

- `querySelector()` gives you the right element to update
- `textContent` changes plain text safely
- Keep using `innerHTML` only when you truly need to insert HTML

</v-clicks>

<v-click>

> For beginners: prefer `textContent` unless you specifically need to insert HTML.

</v-click>

---

# Changing Visual Style

Once you can select an element, you can also change how it looks.

```js
document.querySelector(".hero-content h1").style.fontSize = "clamp(2.5rem, 6vw, 4.5rem)";
document.querySelector(".hero-content h1").style.fontFamily = "Georgia, serif";
document.querySelector(".hero-tagline").style.color = "#475569";
document.querySelector(".hero").style.backgroundColor = "#f8fafc";
```

<v-clicks>

- `fontSize` changes the text size
- `fontFamily` changes the font
- `color` changes text color
- `backgroundColor` changes the background color

</v-clicks>

<v-click>

> Use camelCase for style properties: `backgroundColor`, not `bgcolor`.

</v-click>

---

# Browser Exercise: Style Your Hero Section

Try making the hero section match your own design.

```js
const heroTitle = document.querySelector(".hero-content h1");
const heroTagline = document.querySelector(".hero-tagline");
const heroSection = document.querySelector(".hero");

heroTitle.style.fontSize = "3.5rem";
heroTitle.style.fontFamily = "Georgia, serif";
heroTitle.style.color = "#0f172a";
heroTagline.style.color = "#475569";
heroSection.style.backgroundColor = "#f8fafc";
```

<v-clicks>

- Change the font size and see how the layout feels
- Pick a font that matches the mood of the portfolio
- Try changing the background color of the hero section

</v-clicks>

---

# Browser Exercise: Change the Portfolio Text

Try updating visible text on the page.

```js
document.querySelector(".hero-content h1").textContent = "Your Name";
document.querySelector(".hero-tagline").textContent = "I build things for the web.";
document.querySelector("#aboutText").textContent = "I am learning JavaScript step by step.";
```

<v-clicks>

- Change the words to match your own profile
- Try targeting a class, a tag, and an id with the same pattern
- Refresh the page and see what changes

</v-clicks>


---
layout: section
---

# Part 4
## Events and Event Listeners

---

# What Is an Event?

An **event** is something the user does on the page (clicks, types, moves the mouse, etc.).

---

# Your Project Setup

Create a folder with these three files:

```
my-portfolio/
  ├── index.html
  ├── style.css
  └── script.js
```

---

# Step 1: Add Buttons to Your HTML

Add these three buttons to your existing `index.html`:

```html
<!-- Add these buttons inside your hero section -->
<button id="colorBtn">Change Color</button>
<button id="alertBtn">Show Alert</button>
<button id="hoverBtn">Hover Me</button>

<!-- Add script tag at the bottom, before closing body tag -->
<script src="script.js"></script>
```

The `<script>` tag goes **before `</body>`** so HTML loads first.

---

# Step 2: Create script.js

Create `script.js` in the same folder as `index.html`:

```js {maxHeight:'400px'}
// script.js - save this file next to index.html

// 1. Select the elements
const colorBtn = document.querySelector('#colorBtn');
const alertBtn = document.querySelector('#alertBtn');
const hoverBtn = document.querySelector('#hoverBtn');
const hero = document.querySelector('.hero');

// 2. Click event: change background color
colorBtn.addEventListener('click', function() {
  hero.style.backgroundColor = '#f0f9ff';
  console.log('Color changed!');
});

// 3. Click event: show alert
alertBtn.addEventListener('click', function() {
  alert('Hello from JavaScript!');
});

// 4. Hover events: change button color
hoverBtn.addEventListener('mouseover', function() {
  hoverBtn.style.backgroundColor = '#3b82f6';
  hoverBtn.style.color = 'white';
});

hoverBtn.addEventListener('mouseout', function() {
  hoverBtn.style.backgroundColor = '';
  hoverBtn.style.color = '';
});
```

---

# How It Works

<v-clicks>

1. **HTML** has three buttons with IDs: `colorBtn`, `alertBtn`, `hoverBtn`
2. **Script tag** at bottom loads `script.js` after HTML is ready
3. **JavaScript** uses `querySelector()` to find the buttons
4. **addEventListener()** tells buttons what to do when clicked or hovered
5. Open `index.html` in your browser and click the buttons!

</v-clicks>

---

# Common Events You'll Use

| Event | When it fires | Example |
|-------|---------------|---------|
| `click` | User clicks element | Button clicks |
| `mouseover` | Mouse enters element | Hover effects |
| `mouseout` | Mouse leaves element | Remove hover |
| `input` | User types in field | Form validation |
| `submit` | Form is submitted | Process form data |

---

# Practice Exercise 1: Click Counter

Add this button to your HTML:

```html
<button id="counterBtn">Click me!</button>
<p id="count">Clicks: 0</p>
```

Add this to your `script.js`:

```js
let clicks = 0;
const counterBtn = document.querySelector('#counterBtn');
const countDisplay = document.querySelector('#count');

counterBtn.addEventListener('click', function() {
  clicks++;
  countDisplay.textContent = 'Clicks: ' + clicks;
});
```


---
layout: section
---

# Part 5
## Build One Interactive Feature

---

# Dark Theme Toggle

Let's build a dark theme toggle button for your portfolio!

---

# What We'll Build

<v-clicks>

1. A button that toggles between light and dark themes
2. Dark background and light text colors
3. JavaScript that adds/removes a CSS class
4. All changes happen instantly when you click

</v-clicks>

---

# Step 1: Add the Button

Add this button to your HTML (in the hero section):

```html
<button id="themeBtn">🌙 Dark Mode</button>
```

---

# Step 2: Add Dark Theme CSS

Add this to your `style.css`:

```css
/* Dark theme styles */
body.dark {
  background-color: #1a1a1a;
  color: #f0f0f0;
}

body.dark .hero {
  background-color: #2d2d2d;
}

body.dark button {
  background-color: #444;
  color: #f0f0f0;
  border: 1px solid #666;
}
```

---

# Step 3: Add the JavaScript

Add this to your `script.js`:

```js
// Select the theme button
const themeBtn = document.querySelector('#themeBtn');

// Add click event listener
themeBtn.addEventListener('click', function() {
  // Toggle the 'dark' class on body
  document.body.classList.toggle('dark');
  
  // Change button text
  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = '☀️ Light Mode';
  } else {
    themeBtn.textContent = '🌙 Dark Mode';
  }
});
```

---

# How It Works

<v-clicks>

1. **querySelector** finds the button by its ID
2. **addEventListener** listens for clicks
3. **classList.toggle()** adds or removes the `dark` class from `<body>`
4. **classList.contains()** checks if the class exists
5. **CSS** automatically applies dark styles when the class is present

</v-clicks>

---

# Try It Now!

<v-clicks>

1. Open your `index.html` in the browser
2. Click the theme button
3. Watch the page change to dark mode
4. Click again to switch back to light mode
5. Check DevTools → Elements to see the class toggle on `<body>`

</v-clicks>

---

# Challenge: Improve It

<v-clicks>

- Change the dark theme colors to your preference
- Add transitions for smooth color changes (`transition: all 0.3s;`)
- Make cards and other sections change colors too
- Save the theme preference in localStorage (advanced!)

</v-clicks>

---
layout: center
---

# 🎉 You Did It!

You've learned:
- Variables, functions, and conditions
- The DOM and querySelector
- Event listeners
- Building a complete interactive feature

**Your portfolio is now interactive!**

---

# Further Topics to Explore

<v-clicks>

**Intermediate JavaScript:**
- **Arrow Functions** — shorter function syntax: `() => {}`
- **Array Methods** — `map()`, `filter()`, `reduce()` for transforming data
- **Template Literals** — cleaner string concatenation with backticks
- **Destructuring** — extract values from objects and arrays easily
- **Async/await** — handle asynchronous operations cleanly

</v-clicks>

---

# More Topics to Explore

<v-clicks>

**DOM & Browser APIs:**
- **LocalStorage** — save data in the browser
- **Fetch API** — get data from external APIs
- **Forms** — validate and submit form data
- **Animations** — CSS animations triggered by JavaScript
- **Intersection Observer** — detect when elements scroll into view

</v-clicks>

---

# More Topics to Explore (cont.)

<v-clicks>

**Frameworks & Tools:**
- **React** — component-based UI library
- **Vue** — progressive JavaScript framework
- **Tailwind CSS** — utility-first CSS framework
- **Git & GitHub** — version control and collaboration
- **Build Tools** — Vite, Webpack for modern development

</v-clicks>

---
layout: center
class: text-center
---

# Next Steps

Keep building! Try adding:
- Show/hide sections
- Smooth scroll navigation
- Form validation
- Dynamic content loading

<br>

**Questions?**
