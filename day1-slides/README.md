# Day 1 — Web Basics, HTML & CSS

A comprehensive Slidev presentation for the Web Development Workshop **Session 1** (Full Day, 4 hours).

## What's Covered

- 🌐 **How the Web Works** — browser, server, HTTP, URL, DNS
- ⚔️ **Frontend vs Backend** — the difference and why it matters
- 📄 **HTML** — structure, tags, semantic elements, forms
- 🎨 **CSS** — selectors, box model, colors, fonts, specificity
- 📱 **Responsive Design** — Flexbox, media queries, mobile-first
- 💡 **Prompt Engineering** — how to write effective prompts for AI tools to build your portfolio

## Project

Students build a **responsive portfolio homepage** by end of day using HTML, CSS, and AI-assisted code generation.

## Quick Start

### Prerequisites

- Node.js 16+ and npm installed
- A modern browser

### Installation

```bash
cd day1-slides
npm install
```

### Running the Slides

```bash
npm run dev
```

This opens the slides at **http://localhost:3030** in your browser.

Navigate with arrow keys or click through slides. Press `?` for keyboard shortcuts.

### Exporting to PDF

```bash
npm install -D playwright-chromium
npm run export
```

This generates a PDF in the project root.

## File Structure

```
day1-slides/
├── slides.md          ← All slide content (Markdown + Slidev syntax)
├── package.json       ← Project dependencies and scripts
├── README.md          ← This file
└── node_modules/      ← Dependencies (auto-generated)
```

## Slide Highlights

- **25 slides** covering the full 4-hour session
- Interactive click animations (`v-click`)
- Code examples with syntax highlighting
- Beginner-friendly explanations with real-world analogies (the "letter" analogy, "restaurant" analogy)
- Student exploration challenges
- Ready-to-use AI prompt for generating portfolio code

## Key Learning Outcomes

By the end of Day 1, students can:

✅ Explain how the web works (client, server, HTTP, URL)  
✅ Write semantic HTML with proper structure  
✅ Style with CSS: selectors, box model, Flexbox, responsive design  
✅ Create a contact form with accessible labels and inputs  
✅ Use AI tools effectively with good prompts  
✅ Build a responsive portfolio homepage

## Tips for Instructors

- Encourage students to **open DevTools** (F12) and inspect the slides themselves
- During the "How the Web Works" section, have them watch the Network tab while reloading a website
- When covering Flexbox, pause and have them try [Flexbox Froggy](https://flexboxfroggy.com/)
- For the prompt engineering section, spend 20 minutes in class having everyone **paste the prompt into ChatGPT/Copilot** and see the results
- Emphasize that **reading and tweaking generated code** is just as important as using AI

## Resources

- [MDN HTML Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)
- [CSS Tricks — Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Flexbox Froggy Game](https://flexboxfroggy.com/)
- [Google Fonts](https://fonts.google.com)

## License

Free to use and modify for educational purposes.
