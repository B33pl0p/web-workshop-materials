---
theme: default
title: "Day 1 — Web Basics, HTML & CSS"
info: |
  Web Development Workshop — Session 1 (Full Day, 4 hrs)
  Building a personal portfolio website
highlighter: shiki
lineNumbers: false
drawings:
  persist: false
transition: slide-left
mdc: true
---

# Web Development Workshop
## Day 1 — Web Basics, HTML & CSS

**Session 1 · Full Day · 4 Hours**

*Project: Personal Portfolio Website*

<!--
Welcome everyone! Today is our first full 4-hour session.
By the end, your portfolio homepage will be styled and responsive.
-->

---
layout: center
---

# What We'll Cover Today

<v-clicks>

- 🌐 **How the Web Works** — browser, server, HTTP, URL
- ⚔️ **Frontend vs Backend** — what's the difference?
- 📄 **HTML** — structure, tags, semantic elements
- 📝 **Forms** — contact forms for your portfolio
- 🎨 **CSS** — selectors, box model, colors, fonts
- 📱 **Responsive Design** — Flexbox & media queries

</v-clicks>

<br>

<v-click>

🏁 **Milestone:** A styled, responsive portfolio homepage — by end of day!

</v-click>

---
layout: section
---

# Part 1
## How the Web Works

---

# The Big Picture

Think of the web like **sending a letter** ✉️

<v-clicks>

- **You** = the client (your browser)
- **The address** = the URL
- **The postal system** = the internet
- **The recipient** = the server
- **Their reply** = HTML, CSS, JS files
- **Reading the reply** = your browser rendering the page

</v-clicks>

<!--
This analogy really resonates with beginners — tie back to it throughout the lesson.
-->

---

# What Happens When You Type a URL?

<v-clicks>

1. You type `https://example.com` and press Enter
2. Browser asks DNS: *"What's the IP address of example.com?"*
3. Browser sends an **HTTP request** to that server
4. Server reads the request and sends back an **HTTP response**
5. Response contains HTML, CSS, JS files
6. Browser **renders** those files into the page you see

</v-clicks>

<v-click>

> All of this happens in **milliseconds** 🚀

</v-click>

<!--
Tip: Open DevTools → Network tab → reload any page. Students can watch requests fly by in real time!
-->

---

# Anatomy of a URL

```
https://www.example.com/about/index.html
  │         │                │
scheme    domain            path
```

<v-clicks>

- **Scheme** (`https`) — *how* to communicate. The `s` means **secure** (encrypted)
- **Domain** (`www.example.com`) — *which server* to talk to
- **Path** (`/about/index.html`) — *which file* on that server to get

</v-clicks>

<v-click>

> 🔍 **Try it:** Look at the URL bar right now. Can you spot the scheme, domain, and path?

</v-click>

---

# HTTP: Request & Response

```
Browser (client)                    Server
       │                               │
       │──── GET /index.html ────────▶ │
       │                               │
       │ ◀─── 200 OK + HTML content ── │
       │                               │
```

<v-clicks>

- **GET** — asking for something (a page, an image)
- **POST** — sending data to the server (a login form, a contact message)

</v-clicks>

<v-click>

**Common status codes:**

| Code | Meaning |
|------|---------|
| `200 OK` | Success ✅ |
| `404 Not Found` | Page doesn't exist ❌ |
| `500 Server Error` | Something broke on the server 💥 |

</v-click>

---

# Frontend vs Backend

<div class="grid grid-cols-2 gap-8 mt-2">

<div>

### 🖥️ Frontend
*The dining room — what customers see*

- **HTML** — structure (the skeleton)
- **CSS** — styling (the looks)
- **JavaScript** — behavior (the interactions)
- Runs in your **browser**

</div>

<div>

### ⚙️ Backend
*The kitchen — what customers don't see*

- Server-side logic
- Databases
- Authentication
- Payment processing
- Runs on a **server**

</div>

</div>

<br>

<v-click>

> **Day 1 focus is entirely on Frontend.** Backend comes in Session 4!

</v-click>

---
layout: section
---

# Part 2
## HTML — The Skeleton of Every Webpage

---

# What is HTML?

**H**yper**T**ext **M**arkup **L**anguage

<v-clicks>

- HTML controls the **structure and content** of a webpage
- Think of it as the **skeleton** — CSS is the skin, JavaScript is the muscles
- Made up of **tags** that wrap your content

</v-clicks>

<v-click>

```html
<tagname attribute="value">Content goes here</tagname>
   ↑                             ↑                 ↑
opening tag               the content          closing tag
```

</v-click>

<v-click>

```html
<h1 class="title">Hello, World!</h1>
<p>This is a paragraph.</p>
<a href="https://google.com">Click me</a>
```

</v-click>

---

# Every HTML File Looks Like This

```html {all|1|2-3|4-8|9-12|all}
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Portfolio</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <!-- Your visible content goes here -->
    <h1>Hello, I'm a developer!</h1>
  </body>
</html>
```

<v-clicks>

- `<!DOCTYPE html>` — tells the browser: this is HTML5
- `<head>` — invisible metadata: title, linked CSS, fonts
- `<body>` — everything the user actually **sees**

</v-clicks>

---

# Common HTML Tags

<div class="grid grid-cols-2 gap-4">

<div>

**Text & Headings**
```html
<h1>Main Title</h1>       <!-- biggest -->
<h2>Subtitle</h2>
<p>A paragraph.</p>
<strong>Bold</strong>
<em>Italic</em>
```

**Links & Images**
```html
<a href="about.html">About me</a>
<img src="photo.jpg" alt="My photo" />
```

</div>

<div>

**Lists**
```html
<ul>             <!-- bullet list -->
  <li>HTML</li>
  <li>CSS</li>
</ul>

<ol>             <!-- numbered list -->
  <li>First</li>
  <li>Second</li>
</ol>
```

**Grouping**
```html
<div class="card">
  <p>A content block</p>
</div>
```

</div>

</div>

---

# Tags, Attributes & Nesting

Elements can be **nested** inside each other — indentation keeps it readable:

```html
<ul>
  <li><a href="/about">About</a></li>
  <li><a href="/projects">Projects</a></li>
</ul>
```

<v-click>

**Attributes** give elements extra information:

```html
<!-- href = where the link goes -->
<a href="https://github.com">My GitHub</a>

<!-- src = image source, alt = description (important!) -->
<img src="profile.jpg" alt="Photo of me smiling" />

<!-- class = used by CSS to target the element -->
<p class="intro">Welcome to my portfolio.</p>
```

</v-click>

<v-click>

> ⚠️ **Always close your tags** — unclosed tags cause layout bugs that are hard to track down!

</v-click>

---

# Semantic HTML

### Why not just use `<div>` for everything?

<v-clicks>

- 🔍 **SEO** — search engines understand your content structure better
- ♿ **Accessibility** — screen readers can navigate your page properly
- 👀 **Readability** — your code tells a story anyone can read

</v-clicks>

<v-click>

```html
<!-- ❌ Not semantic -->
<div class="header">
  <div class="nav">...</div>
</div>

<!-- ✅ Semantic -->
<header>
  <nav>...</nav>
</header>
```

</v-click>

---

# Semantic Elements Reference

```html
<header>   <!-- Site logo, top navigation -->
<nav>      <!-- Navigation links -->
<main>     <!-- Primary page content (only ONE per page) -->
<section>  <!-- Groups related content -->
<article>  <!-- Self-contained piece (blog post, card) -->
<aside>    <!-- Sidebar or supplementary content -->
<footer>   <!-- Copyright, contact info, links -->
```

<v-click>

A typical portfolio layout:

```html
<body>
  <header>
    <nav>...</nav>
  </header>
  <main>
    <section id="hero">...</section>
    <section id="projects">...</section>
    <section id="contact">...</section>
  </main>
  <footer>...</footer>
</body>
```

</v-click>

<v-click>

> Use `<div>` only when **no semantic element fits** — treat it as a last resort.

</v-click>

---

# Forms & Inputs

Forms let users **send data** — logins, contact messages, search bars.

```html {all|1|2-4|5-7|8-10|11|all}
<form action="/submit" method="POST">

  <label for="name">Your Name:</label>
  <input type="text" id="name" name="name" placeholder="John Doe" required />

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" placeholder="you@example.com" />

  <label for="message">Message:</label>
  <textarea id="message" name="message" rows="4"></textarea>

  <button type="submit">Send Message</button>
</form>
```

---

# Common Input Types

| Type | Use case |
|------|---------|
| `text` | Single-line text |
| `email` | Email (browser validates format automatically) |
| `password` | Masked password field |
| `number` | Numeric input |
| `checkbox` | Multiple selections (tick boxes) |
| `radio` | Single selection from a group |
| `date` | Date picker |
| `file` | File upload |

<v-click>

**Key attributes:**
- `placeholder` — hint text inside the field
- `required` — browser blocks submission if empty
- `id` + `for` — links `<label>` to `<input>` (important for accessibility!)

</v-click>

<v-click>

> 🔍 **Try it:** Add `required` to a field and submit the empty form. What does the browser do?

</v-click>

---
layout: section
---

# Part 3
## CSS — Making It Look Great

---

# What is CSS?

**C**ascading **S**tyle **S**heets

<v-clicks>

- CSS controls the **visual appearance** of HTML
- Rule format: *"select this element → apply these styles"*
- Three ways to add CSS — always use an **external file**:

</v-clicks>

<v-click>

```html
<!-- 1. Inline (avoid) -->
<p style="color: red;">Text</p>

<!-- 2. Internal (ok for quick tests) -->
<style> p { color: red; } </style>

<!-- 3. External ✅ best practice -->
<link rel="stylesheet" href="style.css" />
```

</v-click>

---

# CSS Selectors

```css {all|1-3|5-8|10-12|14-16|all}
/* Element — targets ALL <p> tags */
p {
  color: #333333;
}

/* Class — targets anything with class="card" */
.card {
  background: white;
  border-radius: 8px;
}

/* ID — targets the element with id="navbar" */
#navbar {
  background-color: #ffffff;
}

/* Descendant — only <a> inside <nav> */
nav a {
  text-decoration: none;
  color: #0066cc;
}
```

---

# Specificity: Which Rule Wins?

When multiple rules target the same element, CSS picks the most **specific** one.

<v-click>

```html
<p class="intro" id="lead">Hello!</p>
```

</v-click>

<v-click>

```css
p       { color: black; }  /* element — lowest */
.intro  { color: blue;  }  /* class — wins over element */
#lead   { color: red;   }  /* ID — wins over class */
```

</v-click>

<v-click>

**Order (low → high):** element → class → ID → inline style

> 💡 Tip: Use **classes** for most styling. IDs are best saved for JavaScript and anchor links.

</v-click>

---

# The CSS Box Model

Every element is a **rectangular box** with 4 layers:

```
┌─────────────── MARGIN ───────────────┐
│  ┌──────────── BORDER ─────────────┐ │
│  │  ┌────────── PADDING ─────────┐ │ │
│  │  │   ┌──── CONTENT ────┐      │ │ │
│  │  │   │  your text/img  │      │ │ │
│  │  │   └─────────────────┘      │ │ │
│  │  └───────────────────────────┘  │ │
│  └─────────────────────────────────┘ │
└──────────────────────────────────────┘
```

<v-clicks>

- **Content** — your actual text or image
- **Padding** — space *inside* the element (between content and border)
- **Border** — the outline around the element
- **Margin** — space *outside* the element (separates it from neighbors)

</v-clicks>

---

# Box Model in Practice

```css
.card {
  width: 300px;
  padding: 16px;           /* space inside */
  border: 2px solid #ddd;  /* outline */
  margin: 24px auto;       /* outside spacing, centered */
}
```

<v-click>

**One rule you should always add:**

```css
* {
  box-sizing: border-box;
}
```

Without it: `width: 300px` = content only → border + padding make it wider than expected 😤

With it: `width: 300px` = content + padding + border → much more predictable ✅

</v-click>

<v-click>

> 🔍 **Try it:** DevTools → click any element → "Computed" tab → see the live box model diagram!

</v-click>

---

# Colors & Fonts

<div class="grid grid-cols-2 gap-4">

<div>

**Colors**
```css
color: red;                  /* named */
color: #2d3436;              /* hex (most common) */
color: rgb(45, 52, 54);      /* rgb */
background: rgba(0,0,0,0.5); /* transparent */
color: hsl(195, 10%, 19%);   /* hsl */
```

> 💡 [coolors.co](https://coolors.co) for great palettes

</div>

<div>

**Fonts**
```css
/* 1. Add to <head>: */
/* <link href="https://fonts.googleapis.com/
   css2?family=Inter:wght@400;700"
   rel="stylesheet"> */

/* 2. Use in CSS: */
body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  line-height: 1.6;
}
h1 { font-size: 2.5rem; font-weight: 700; }
```

</div>

</div>

<v-click>

> 💡 Use `rem` instead of `px` for font sizes — it respects the user's browser text size settings.

</v-click>

---
layout: section
---

# Part 4
## Responsive Design — One Site, Every Screen

---

# What is Responsive Design?

Your site should look great on a **phone, tablet, laptop, and TV**.

<v-click>

Two tools make this possible:

</v-click>

<v-clicks>

1. **Flexbox** — arrange elements in rows/columns that adjust automatically
2. **Media Queries** — apply different styles at different screen sizes

</v-clicks>

<v-click>

> 🔍 **Try it:** In DevTools, press `Ctrl+Shift+M` (device toolbar). Drag the screen width — watch how good sites adapt!

</v-click>

---

# Flexbox — The Most Useful Layout Tool

Set `display: flex` on the **parent container** — children arrange automatically.

```css {all|1-5|7-12|14-18|all}
/* Navbar */
.navbar {
  display: flex;
  justify-content: space-between;  /* spread items apart */
  align-items: center;             /* center vertically */
  gap: 1rem;
}

/* Hero — center everything */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Cards — wrap when they run out of space */
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}
```

---

# Flexbox Cheatsheet

| Property | What it does |
|----------|-------------|
| `display: flex` | Activates flexbox on the container |
| `flex-direction: row` | Children go left → right (default) |
| `flex-direction: column` | Children go top → bottom |
| `justify-content: center` | Center along main axis |
| `justify-content: space-between` | Spread with space between |
| `align-items: center` | Center on the cross axis |
| `flex-wrap: wrap` | Wrap items to next line |
| `gap` | Space between flex items |

<v-click>

> 🎮 **Learn by playing:** [flexboxfroggy.com](https://flexboxfroggy.com) — a game that teaches every flex property!

</v-click>

---

# Media Queries

Apply styles **only when the screen meets a condition**.

```css {all|1-4|6-12|14-19|all}
/* Default — mobile first (small screens) */
.cards {
  display: flex;
  flex-direction: column;
}

/* Tablet and up (≥ 768px) */
@media (min-width: 768px) {
  .cards {
    flex-direction: row;
    flex-wrap: wrap;
  }
  nav ul { display: flex; }
}

/* Desktop and up (≥ 1024px) */
@media (min-width: 1024px) {
  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
}
```

---

# Mobile-First: The Right Way

<v-clicks>

1. Write **base styles for small screens**
2. Use `min-width` media queries to **add** styles as screen gets bigger
3. This is the modern industry standard

</v-clicks>

<v-click>

```css
/* Mobile (default) */
#hero h1 { font-size: 2rem; }
nav ul { display: none; }      /* hide long nav on mobile */

/* Tablet / Desktop */
@media (min-width: 768px) {
  #hero h1 { font-size: 3rem; }
  nav ul { display: flex; }    /* show nav on bigger screens */
}
```

</v-click>

<v-click>

> 💡 Start small, layer up — much easier than the other way around!

</v-click>

---
layout: section
---

# Part 5
## Building the Portfolio

---

# Time to Build! But first...

### What is Prompt Engineering?

<v-clicks>

- AI tools like ChatGPT, GitHub Copilot, and Claude can **write code for you**
- But the quality of the output depends entirely on **how well you ask**
- Writing a clear, specific prompt = **prompt engineering**
- It's a real skill — and it's becoming as important as coding itself

</v-clicks>

<v-click>

> 💡 Think of AI as a very capable intern. A vague request gives vague results. A precise request gives great results.

</v-click>

---

# What Makes a Good Prompt?

A strong prompt has **4 ingredients:**

<v-clicks>

1. **Role** — tell the AI what kind of expert to be
2. **Context** — describe your situation and what you're building
3. **Requirements** — list exactly what you need (technologies, structure, constraints)
4. **Output format** — specify what the result should look like

</v-clicks>

<v-click>

| ❌ Weak prompt | ✅ Strong prompt |
|---|---|
| "Make me a website" | "Write HTML + CSS for a portfolio homepage with a navbar, hero, projects grid, and contact form. Use semantic HTML and Flexbox. Keep it beginner-readable." |

</v-click>

---
layout: center
---

# Your Turn — Use This Prompt

Copy this into ChatGPT, Copilot, or any AI tool:

---

```
You are an expert frontend developer and teacher.

I am a beginner learning HTML and CSS for the first time.
I am building a personal portfolio website with two files: index.html and style.css.

Please generate both files for me with the following sections:
- A sticky navbar with my name/logo on the left and nav links (About, Projects, Contact) on the right
- A full-screen hero section with a greeting, a short tagline, and a "See My Work" button
- An About Me section with a short paragraph placeholder
- A Projects section with 3 project cards in a responsive flex grid
- A Contact section with a form (name, email, message, submit button) — all inputs must have labels
- A footer with copyright text

Technical requirements:
- Use semantic HTML5 elements (header, nav, main, section, article, footer)
- Use CSS Flexbox for layout
- Add a CSS reset with box-sizing: border-box
- Use a Google Font (Inter or Poppins)
- Make it responsive — cards should stack on mobile (max-width: 600px)
- Add comments in the code explaining what each section does

Keep the code clean, well-indented, and beginner-friendly.
```

---
layout: center
---

# After You Get the Code

<v-clicks>

1. **Read it** — don't just paste and run. Go line by line.
2. **Identify** what you recognize from today's lesson
3. **Tweak it** — change colors, fonts, your name, the layout
4. **Break something on purpose** — then fix it. That's how you learn.
5. **Ask a follow-up** — *"Can you explain what `flex: 1 1 280px` does?"*

</v-clicks>

<v-click>

> 🧠 You are not "cheating" by using AI — you are learning to work **with** the tools of modern development. Every professional does this.

</v-click>

---

# Prompt Engineering Tips

<v-clicks>

- **Be specific** — "3 project cards" is better than "some cards"
- **Include constraints** — "beginner-friendly", "no JavaScript", "two files only"
- **Ask for comments** — `"add comments explaining each section"`
- **Iterate** — if the result isn't right, refine your prompt and ask again
- **Ask why** — after getting code, ask *"explain this part to me"*

</v-clicks>

<v-click>

**The secret:** the more you understand HTML & CSS (everything from today!), the better your prompts become — because you know what to ask for.

</v-click>

---
layout: center
---

# 🏁 Day 1 Milestone Checklist

<v-clicks>

- ✅ Valid HTML with semantic structure (`header`, `main`, `footer`, `section`)
- ✅ Navbar with anchor links (`#about`, `#projects`, `#contact`)
- ✅ Hero section with your name and a CTA button
- ✅ About section with a short paragraph about yourself
- ✅ Projects section with at least 2 cards
- ✅ Contact form with labels, inputs, and a submit button
- ✅ CSS: colors, fonts, box model, flexbox applied
- ✅ Responsive on mobile and desktop

</v-clicks>

---

# Student Challenges 🔍

Try these on your own — break things, fix them, learn why:

<v-clicks>

1. **Box Model:** Add a `5px red border` to `.card`. What happens to its width? Add `box-sizing: border-box` and compare.
2. **Flexbox:** Change `justify-content` on `.project-grid` to `center`, `flex-start`, `space-around` — observe each result.
3. **Semantic HTML:** Replace `<nav>` with `<div>`. Does anything *visually* change? Why does it still matter?
4. **Forms:** Add a `<select>` dropdown: "How did you find us?" with 3 options.
5. **Media queries:** Make the navbar background yellow at screens under 480px.
6. **Google Fonts:** Pick any font from [fonts.google.com](https://fonts.google.com) and apply it to headings only.
7. **Responsive test:** Resize your browser to 320px wide. What breaks? Fix it.

</v-clicks>

---

# Useful Resources

| Topic | Resource |
|-------|---------|
| HTML elements | [MDN HTML Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element) |
| CSS properties | [MDN CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference) |
| Flexbox guide | [CSS Tricks — Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) |
| Learn Flexbox game | [Flexbox Froggy](https://flexboxfroggy.com/) |
| Responsive design | [web.dev — Responsive Design](https://web.dev/learn/design/) |
| HTML validator | [W3C Validator](https://validator.w3.org/) |
| Color palettes | [coolors.co](https://coolors.co) |
| Google Fonts | [fonts.google.com](https://fonts.google.com) |

---
layout: center
---

# What's Next?

<div class="grid grid-cols-2 gap-8 mt-4">

<div class="text-center">

### ✅ Done Today
How the web works  
HTML structure & semantic tags  
CSS: selectors, box model, fonts  
Responsive design with Flexbox  
Portfolio homepage — built! 🎉

</div>

<div class="text-center">

### 🔜 Session 2
JavaScript  
Variables, functions, conditions  
DOM manipulation  
Events & interactivity  
Portfolio gets interactive!

</div>

</div>

<br>

> **Homework:** Personalize your portfolio — your real name, a photo, your actual project ideas!

---
layout: center
class: text-center
---

# Great Work Today! 🎉

You built a real webpage from scratch.  
That's not nothing — that's the foundation of **everything**.

<br>

**Questions?**

<br>

*See you in Session 2 — JavaScript!*
