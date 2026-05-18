# Day 1 — Web Basics, HTML & CSS

> **Goal:** Understand how the web works, write structured HTML, style it with CSS, and ship a responsive portfolio homepage by end of day.

***

## 1. How the Web Works

### The Big Picture

The web is a system of connected computers that talk to each other over the internet. Every interaction starts with two players: a **client** (usually a browser on your device) and a **server** (a computer somewhere in the world that stores website files).[^1][^2]

When you type a URL and hit Enter, here's what happens:[^2]

1. Your browser (client) asks, *"Where does this website live?"*
2. It sends an **HTTP request** to the server
3. The server processes the request and sends back an **HTTP response** with the files
4. Your browser reads those files and renders the page on screen — all in milliseconds

Think of it like sending a letter: you are the client, the person you're writing to is the server, the letter is the request, the reply is the response, and the postal system is the internet.[^1]

### Key Terms

| Term | What it means |
|------|--------------|
| **Client** | The browser/device making requests[^1] |
| **Server** | The computer storing and serving files[^2] |
| **HTTP/HTTPS** | Rules governing how browsers and servers talk to each other[^2] |
| **Request** | Message from client asking for a resource[^1] |
| **Response** | Server's reply, usually with HTML/CSS/JS files[^3] |
| **URL** | The address of something on the web (Uniform Resource Locator)[^4] |

### Anatomy of a URL

```
https://www.example.com/about/index.html
  │         │                │
scheme    domain            path
```

- **Scheme** (`https`) — how the browser communicates (securely)[^2]
- **Domain** (`www.example.com`) — the server where the site lives[^4]
- **Path** (`/about/index.html`) — the specific file or page on that server[^4]

> 🔍 **Explore on your own:** Open DevTools (F12) → Network tab → reload any page. Watch the requests and responses fly by in real time.

***

## 2. Frontend vs Backend

The web has two sides:[^5]

- **Frontend (client-side):** Everything the user *sees and interacts with* — HTML structure, CSS styling, JavaScript behavior. Runs in the browser.[^6]
- **Backend (server-side):** Everything *under the hood* — databases, authentication, business logic, payment processing. Runs on the server.[^6]

A useful analogy: a restaurant's dining room (what customers see) is the frontend; the kitchen (where meals are prepared) is the backend.

**Day 1 focus is entirely on frontend.** Backend comes later.

| Frontend | Backend |
|----------|---------|
| HTML, CSS, JavaScript[^6] | Python, Node.js, PHP, Ruby[^6] |
| Runs in the browser | Runs on the server |
| Layout, colors, interactions | Databases, logic, APIs |
| What you see | What powers it |

***

## 3. HTML — Structuring the Web

### What HTML Does

HTML (HyperText Markup Language) controls the **structure and content** of a web page — headings, paragraphs, images, links, the overall content order. CSS handles looks; JavaScript handles behavior. HTML is the skeleton.[^2]

### Basic Document Structure

Every HTML file follows this skeleton:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Portfolio</title>
    " />
  </head>
  <body>
    <!-- Your visible content goes here -->
  </body>
</html>
```

- `<!DOCTYPE html>` — tells the browser this is HTML5
- `<head>` — metadata, page title, linked stylesheets (not visible)
- `<body>` — everything the user actually sees

### Tags, Attributes & Nesting

An HTML **element** = opening tag + content + closing tag:

```html
<p class="intro">Hello, world!</p>
```

- `<p>` is the **tag** (paragraph)
- `class="intro"` is an **attribute** (name + value pair)
- Elements can be **nested** inside one another — indentation keeps it readable:

```html
<ul>
  ><a href="/about">About</a></li>
  ><a href="/projects">Projects</a></li>
</ul>
```

> ⚠️ Always close your tags. Unclosed tags cause layout bugs that are hard to debug.

***

## 4. Semantic HTML

### Why It Matters

Semantic HTML means using elements that **describe their purpose**, not just their appearance. Instead of wrapping everything in generic `<div>` tags, you use elements like `<nav>` for navigation or `<article>` for a blog post.[^7]

Benefits:[^8]
- **Accessibility** — screen readers can navigate your page properly
- **SEO** — search engines better understand your content structure
- **Maintainability** — your team (and future-you) can read the code at a glance

### Common Semantic Elements

```html
<header>   <!-- Site logo, top nav -->
<nav>      <!-- Navigation links -->
<main>     <!-- Primary page content (only one per page) -->
<section>  <!-- Groups related content -->
<article>  <!-- Self-contained content (blog post, card) -->
<aside>    <!-- Sidebar or supplementary content -->
<footer>   <!-- Copyright, links, contact info -->
```

A typical page layout looks like:

```html
<body>
  <header>
    <nav>...</nav>
  </header>
  <main>
    <section id="hero">...</section>
    <section id="projects">...</section>
  </main>
  <footer>...</footer>
</body>
```

Use `<div>` only when no semantic element fits — treat it as a last resort.[^8]

> 🔍 **Explore on your own:** Inspect any popular website with DevTools. Look at what semantic tags they use. Notice how `<header>`, `<nav>`, `<main>`, and `<footer>` appear everywhere.

***

## 5. Forms & Inputs

Forms let users send data to a server — login screens, contact forms, search bars. The `<form>` element wraps all inputs.[^9]

```html
<form action="/submit" method="POST">
  abel for="name">Name</label>
  <input type="text" id="name" name="name" placeholder="Your name" required />

  abel for="email">Email</label>
  <input type="email" id="email" name="email" placeholder="you@example.com" />

  abel for="message">Message</label>
  <textarea id="message" name="message" rows="4"></textarea>

  <button type="submit">Send</button>
</form>
```

### Key Input Types

| Type | Use case |
|------|---------|
| `text` | Single-line text[^10] |
| `email` | Email address (with built-in validation)[^10] |
| `password` | Masked password field[^10] |
| `number` | Numeric input[^10] |
| `checkbox` | Multiple selections[^9] |
| `radio` | Single selection from a set[^10] |
| `date` | Date picker[^9] |
| `file` | File upload[^9] |
| `submit` | Submit the form[^9] |

### Important Attributes

- `placeholder` — hint text shown inside the field[^10]
- `required` — browser prevents submission if empty
- `id` + `for` — links a `abel>` to its `<input>` (important for accessibility)

> 🔍 **Explore on your own:** Build a contact form for your portfolio. Try adding `required` to fields and see what the browser does when you try to submit empty.

***

## 6. CSS — Styling the Web

### Selectors & Properties

CSS is a set of rules: *"select this element, apply these styles."*

```css
/* Element selector */
p {
  color: #333333;
  font-size: 16px;
}

/* Class selector */
.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
}

/* ID selector */
#navbar {
  background-color: #ffffff;
}

/* Descendant selector */
nav a {
  text-decoration: none;
  color: #0066cc;
}
```

Selector specificity order (low → high): element → class → ID → inline styles.

### Colors & Fonts

```css
/* Colors */
color: #2d3436;          /* hex */
color: rgb(45, 52, 54);  /* rgb */
color: hsl(195, 10%, 19%); /* hsl */

/* Google Fonts — add link in <head> first */
font-family: 'Inter', sans-serif;
font-size: 1rem;      /* 1rem = 16px by default */
font-weight: 400;     /* 400 = normal, 700 = bold */
line-height: 1.6;     /* breathing room between lines */
```

***

## 7. The CSS Box Model

Every HTML element on the page is a rectangular box. The **box model** has four layers (inside out):[^11][^12][^13]

```
┌─────────────── Margin ───────────────┐
│  ┌──────────── Border ─────────────┐ │
│  │  ┌────────── Padding ─────────┐ │ │
│  │  │   ┌──── Content ────┐     │ │ │
│  │  │   │  text / image   │     │ │ │
│  │  │   └─────────────────┘     │ │ │
│  │  └───────────────────────────┘ │ │
│  └─────────────────────────────────┘ │
└──────────────────────────────────────┘
```

- **Content** — your actual text or image[^13]
- **Padding** — space between content and border (inside the element)[^14]
- **Border** — the outline around padding + content[^14]
- **Margin** — space outside the element, separating it from neighbors[^14]

**Pro tip:** Always add this to your stylesheet:

```css
* {
  box-sizing: border-box;
}
```

With `border-box`, `width` includes padding and border — makes sizing far more predictable.[^11]

> 🔍 **Explore on your own:** Open DevTools → select any element → look at the "Computed" tab. You'll see a visual box model diagram with the actual values.

***

## 8. Responsive Design: Flexbox & Media Queries

### Flexbox

Flexbox makes it easy to align and distribute elements in a row or column without floats. You set `display: flex` on the **parent**, and the children become flex items.[^15][^16]

```css
/* Parent (flex container) */
.navbar {
  display: flex;
  justify-content: space-between;  /* spread items horizontally */
  align-items: center;             /* center vertically */
  gap: 1rem;
}

/* Children automatically arrange in a row */
```

Key flex properties:

| Property | What it does |
|----------|-------------|
| `display: flex` | Activates flexbox on the container[^15] |
| `flex-direction` | Row (horizontal) or column (vertical)[^15] |
| `justify-content` | Alignment along the main axis (start, center, space-between)[^16] |
| `align-items` | Alignment on the cross axis (center, stretch)[^16] |
| `flex-wrap: wrap` | Allows items to wrap to next line[^15] |
| `gap` | Space between flex items |

### Media Queries

Media queries apply styles only when the screen meets certain conditions — the foundation of responsive design.[^17]

```css
/* Base styles (mobile-first) */
.grid {
  display: flex;
  flex-direction: column;
}

/* Tablet and up */
@media (min-width: 768px) {
  .grid {
    flex-direction: row;
    flex-wrap: wrap;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .grid {
    gap: 2rem;
  }
}
```

**Mobile-first approach:** write your base styles for small screens, then use `min-width` queries to add styles as screens get larger. This is the modern standard.[^18]

> 🔍 **Explore on your own:** In DevTools, click the device toolbar icon (Ctrl+Shift+M) to simulate different screen sizes. Watch your layout adapt.

***

## 9. Milestone: Portfolio Homepage

By the end of Day 1, students should have a **styled, responsive portfolio homepage**. Here's the recommended structure:

### File Structure

```
portfolio/
├── index.html
└── style.css
```

### Suggested HTML Layout

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Name | Portfolio</title>
  " />
</head>
<body>

  <header>
    <nav>
      <span class="logo">YourName</span>
      <ul>
        ><a href="#about">About</a></li>
        ><a href="#projects">Projects</a></li>
        ><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section id="hero">
      <h1>Hi, I'm <span class="highlight">Your Name</span></h1>
      <p>I build things for the web.</p>
      <a href="#projects" class="btn">See My Work</a>
    </section>

    <section id="about">
      <h2>About Me</h2>
      <p>A short paragraph about yourself.</p>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <div class="project-grid">
        <article class="card">
          <h3>Project One</h3>
          <p>Short description of what it does.</p>
        </article>
        <article class="card">
          <h3>Project Two</h3>
          <p>Short description of what it does.</p>
        </article>
      </div>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your message" rows="4"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  </main>

  <footer>
    <p>© 2026 Your Name</p>
  </footer>

</body>
</html>
```

### Starter CSS

```css
/* Reset & base */
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Inter', sans-serif;
  color: #2d3436;
  line-height: 1.6;
}

/* Navbar */
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  border-bottom: 1px solid #eee;
}
nav ul { display: flex; list-style: none; gap: 1.5rem; }
nav a { text-decoration: none; color: #2d3436; }

/* Hero */
#hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 6rem 2rem;
  background: #f9f9f9;
}
#hero h1 { font-size: 3rem; margin-bottom: 1rem; }
.btn {
  display: inline-block;
  margin-top: 1.5rem;
  padding: 0.75rem 2rem;
  background: #6c5ce7;
  color: #fff;
  border-radius: 6px;
  text-decoration: none;
}

/* Project grid */
.project-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}
.card {
  flex: 1 1 280px;   /* grow, shrink, min 280px */
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
}

/* Sections */
section { padding: 4rem 2rem; max-width: 900px; margin: 0 auto; }

/* Form */
form { display: flex; flex-direction: column; gap: 1rem; max-width: 500px; }
input, textarea {
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}
button[type="submit"] {
  padding: 0.75rem;
  background: #6c5ce7;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 600px) {
  #hero h1 { font-size: 2rem; }
  nav ul { display: none; }   /* students can later add a hamburger menu */
}
```

***

## Student Exploration Prompts

These are **things to try and figure out yourself** — the goal is to break things, fix them, and understand why they work:

1. **HTML:** Add a `<picture>` element with your own photo to the hero section. What happens without `alt` text?
2. **Semantic HTML:** Try replacing your `<nav>` with `<div>`. Does anything visually change? Why still matters?
3. **Box Model:** Add a 5px red border to `.card`. How does it affect the card's total width? Now add `box-sizing: border-box` and compare.
4. **Flexbox:** Change `justify-content` on `.project-grid` to `center`, `flex-start`, and `space-around`. Observe each result.
5. **Media queries:** Add a breakpoint that makes the navbar background turn yellow on screens smaller than 480px.
6. **Forms:** Add a `<select>` dropdown asking "How did you find me?" with 3 options.
7. **Colors & Fonts:** Pick a Google Font. Add it to your portfolio and apply it to headings only.
8. **Responsive test:** Resize your browser to 320px wide. What breaks? Fix it.

***

## Useful References

| Topic | Resource |
|-------|---------|
| HTML elements | [MDN HTML Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element) |
| CSS properties | [MDN CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference) |
| Flexbox visual guide | [CSS Tricks — Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) |
| Flexbox game | [Flexbox Froggy](https://flexboxfroggy.com/) |
| Responsive design | [web.dev Responsive Design](https://web.dev/learn/design/) |
| HTML validator | [W3C Validator](https://validator.w3.org/) |
| Color tool | [coolors.co](https://coolors.co) |
| Google Fonts | [fonts.google.com](https://fonts.google.com) |

---

## References

1. [Intro to How the Web Works - Back-End Engineering Curriculum](https://backend.turing.edu/module1/lessons/intro_to_how_the_web_works) - Open source curriculum for the Turing School of Software and Design's back end engineering program.

2. [How the Web Works: Clients, Servers, Browsers, and Files Explained](https://www.youtube.com/watch?v=KVBfmtQ2Wlk) - To design and build websites effectively, it’s important to understand how the web actually works.

...

3. [GitHub - learn-co-students/how-the-web-works-readme-london-web-111918](https://github.com/learn-co-students/how-the-web-works-readme-london-web-111918) - Contribute to learn-co-students/how-the-web-works-readme-london-web-111918 development by creating a...

4. [How The Web Works - Stanford University](https://web.stanford.edu/class/cs101/network-4-web.html)

5. [Frontend vs Backend Development: What's The Difference?](https://careerfoundry.com/en/blog/web-development/whats-the-difference-between-frontend-and-backend/) - Wondering what's the difference between frontend and backend coding? Here Nicole, one of our coding ...

6. [Front end and back end - Wikipedia](https://en.wikipedia.org/wiki/Front_end_and_back_end)

7. [Semantic Html Best Practices](https://weblifter.com.au/developer-training/semantic-html-best-practices) - Learn semantic html best practices through practical guidance from Web Lifter to improve technical s...

8. [Think before you reach for that div - Joe Attardi](https://joeattardi.dev/think-before-you-reach-for-that-div) - In the past, web user interfaces were constructed largely using <div> and <span> elements. These are...

9. [List of Input Elements in HTML - GeeksforGeeks](https://www.geeksforgeeks.org/html/list-of-input-elements-in-html/) - In this comprehensive guide, we explore the 'input element in HTML'. Web forms use HTML input elemen...

10. [Input Types | HTML Tutorial - CodeWithHarry](https://www.codewithharry.com/tutorial/html-input-types) - In this blog, we'll explore common HTML input types: text, password, radio, and checkbox. Text Input...

11. [The CSS Box Model: Margin, Border, Padding & Content](https://dev.to/sharique_siddiqui_8242dad/the-css-box-model-margin-border-padding-content-4e78) - When you style web pages with CSS, every element on the page is treated as a box. This is known as.....

12. [CSS box model - MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model) - The CSS box model module defines the margin and padding properties, which along with the height, wid...

13. [CSS Box Model (With Examples) - Programiz](https://www.programiz.com/css/box-model) - The CSS box model is a fundamental concept that defines how the element’s dimensions and spacing are...

14. [CSS Box Model: Understanding Margins, Borders, Padding, and ...](https://blog.mikecodeur.com/post/css-box-model-understanding-margins-borders-padding-and-content) - - Detailed explanation of the CSS box model. - Illustrations to show how each property affects an el...

15. [Learn CSS Flexbox & Media Queries - NeoITO](https://learn.neoito.com/ui-mastery/7-flexbox-and-media-query/)

16. [Getting Started With CSS Flexbox Using Practical Examples](https://speckyboy.com/getting-started-css-flexbox/) - Learn the basics, understand the syntax, and dive into the advanced techniques for creating flexible...

17. [CSS Media Queries Examples - W3Schools](https://www.w3schools.com/css/css3_mediaqueries_ex.asp) - W3Schools offers free online tutorials, references and exercises in all the major languages of the w...

18. [CSS Responsive Flexbox - W3Schools](https://www.w3schools.com/css/css3_flexbox_responsive.asp) - W3Schools offers free online tutorials, references and exercises in all the major languages of the w...

