---
theme: default
title: "Day 3 — Git & GitHub"
info: |
  Web Development Workshop — Session 3 (Full Day, 4 hrs)
  Learn version control, Git basics, and GitHub collaboration
highlighter: shiki
lineNumbers: false
drawings:
  persist: false
transition: slide-left
mdc: true
---

# Web Development Workshop
## Day 3 — Git & GitHub

**Session 3 **

*Goal: Learn version control and publish your portfolio online*

---
layout: center
---

# What We'll Cover Today

<v-clicks>

- 📚 **Version Control Basics** — track changes like a pro
- 🛠️ **Git Setup & First Repo** — hands-on from minute one
- 🔄 **Git Workflow** — add, commit, push like a professional
- 🌿 **Branches & Merging** — work on features safely
- 🤝 **Collaboration** — pull requests and code review
- 🚀 **Deploy Portfolio** — live site at username.github.io

</v-clicks>

<br>

<v-click>

🏁 **Milestone:** Master Git fundamentals and publish your portfolio online.

</v-click>

---
layout: section
---

# Part 1
## Why Version Control?

---

# The Problem Without Git

<v-clicks>

- 😰 Files like `portfolio_final_FINAL_v3.html`
- 🤷 No idea what changed or when
- 💔 Teammates overwrite each other's work
- 🔥 Can't undo mistakes

</v-clicks>

<v-click>

**Git solves all of this.**

</v-click>

---

# What Git Does

<v-clicks>

- 📸 Takes snapshots of your project (commits)
- ⏮️ Go back to any previous version
- 🌿 Try new ideas on branches without breaking things
- 🤝 Multiple people work together smoothly
- ☁️ Backup everything to GitHub

</v-clicks>

<v-click>

> Every professional developer uses Git. It's the #1 skill for collaboration.

</v-click>

---

# Git vs GitHub

| Git | GitHub |
|-----|--------|
| Tool on your computer | Website in the cloud |
| Tracks changes locally | Stores code online |
| Works offline | Needs internet |
| Command-line tool | Web interface |

<v-click>

**Simple:** Git = the tool. GitHub = the cloud storage + collaboration features.

</v-click>

---
layout: section
---

# Part 2
## Install & Configure Git

---

# Install Git

**Check if already installed:**

```bash
git --version
```

<v-click>

**If not installed:**
- Windows: Download from [git-scm.com](https://git-scm.com)
- Mac: `brew install git`
- Linux: `sudo apt install git`

</v-click>

---

# Configure Git

Tell Git who you are (do this once):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

<v-click>

**Verify:**

```bash
git config --list
```

</v-click>

<v-click>

✅ Everyone should see their name and email.

</v-click>

---

# Hands-On: Create Your First Repo

Navigate to your portfolio folder:

```bash
cd my-portfolio
git init
```

<v-click>

Check status:

```bash
git status
```

</v-click>

<v-click>

You should see "On branch main" or "On branch master" and "Untracked files".

</v-click>

<v-click>

🎉 You've created a Git repository!

</v-click>

---

# Create README.md

Every good project needs a README:



<v-click>

**README** is the first thing people see on GitHub. Always include:
- Project name
- What it does
- How to use it

</v-click>

---

# Create .gitignore

Tell Git which files to ignore:

```bash
cat > .gitignore << EOF
node_modules/
.env
.DS_Store
*.log
EOF
```

<v-click>

**Why:** Never commit passwords, API keys, or dependency folders like `node_modules/`.

</v-click>

---

# Your First Commit

Now let's save this snapshot:

```bash
# Stage all files
git add .

# Check what's staged (should be green)
git status

# Commit with a message
git commit -m "Initial commit: Add README and gitignore"

# View your commit
git log --oneline
```

<v-click>

✅ You've made your first commit! This is a saved snapshot of your project.

</v-click>

---

# Hands-On: Make Another Change

Let's add more content to see Git in action:

```bash
# Add content to README


# Check what changed
git status

# View the actual changes
git diff
```

<v-click>

`git diff` shows **exactly what changed** line by line.

</v-click>

---

# Commit the Second Change

```bash
# Stage and commit
git add README.md
git commit -m "Add project description to README"

# View history
git log --oneline
```

<v-click>

You should see **two commits** now!

</v-click>

---

# The Power of Git: Undo Changes

What if you made a mistake? **Git lets you go back in time!**

<v-click>

Let's undo that last commit:

```bash
# See your commits
git log --oneline

# Undo the last commit (but keep the changes)
git reset --soft HEAD~1

# Check status
git status
```

</v-click>

<v-click>

✨ The commit is gone, but your changes are still there (staged)!

</v-click>

---

# Different Ways to Undo

Git gives you options:

| Command | What it does |
|---------|-------------|
| `git reset --soft HEAD~1` | Undo commit, keep changes staged |
| `git reset HEAD~1` | Undo commit, keep changes unstaged |
| `git reset --hard HEAD~1` | ⚠️ Undo commit, **delete changes** |
| `git revert <commit-hash>` | Create new commit that undoes changes |

<v-click>

> ⚠️ Be careful with `--hard` — it permanently deletes your work!

</v-click>

---

# Going Back Multiple Commits

You can go back 2, 3, or any number of commits:

```bash
# Go back 1 commit
git reset --soft HEAD~1

# Go back 2 commits
git reset --soft HEAD~2

# Go back 3 commits
git reset --soft HEAD~3

# Or use a specific commit hash
git log --oneline  # Find the hash you want
git reset --soft abc1234
```

<v-clicks>

- `HEAD~1` means "one commit before HEAD"
- `HEAD~2` means "two commits before HEAD"
- `HEAD` is always your current position

</v-clicks>

---

# Understanding HEAD

**HEAD** is like a bookmark showing where you are in history.

```
Initial commit (abc1234) ← HEAD~3
    ↓
Add README (def5678) ← HEAD~2
    ↓
Add CSS (ghi9012) ← HEAD~1
    ↓
Add JS (jkl3456) ← HEAD (current position)
```

<v-click>

> Think of HEAD as a pointer you can move forward and backward through time!

</v-click>



---

# Reset vs Revert

Two ways to undo, with different purposes:

| `git reset` | `git revert` |
|-------------|--------------|
| **Rewrites history** | **Preserves history** |
| Commits disappear | Creates new "undo" commit |
| Use before pushing | Safe after pushing |
| Solo work | Team work |

<v-click>

**Rule of thumb:**
- ✅ Use `reset` for local mistakes (before push)
- ✅ Use `revert` for published commits (after push)

</v-click>

---

# Hands-On: Using Revert

A safer way to undo public commits:

```bash
# View your commits
git log --oneline

# Revert the last commit (safe for shared repos)
git revert HEAD

# Git opens an editor for commit message
# Save and close

# View history
git log --oneline
```

<v-click>

Notice: A **new commit** appears that undoes the previous one!

</v-click>

---

# Hands-On: Recommit Your Changes

Let's commit it again:

```bash
# Changes should still be staged
git status

# Commit with a better message
git commit -m "Update README with project description and goals"

# View history
git log --oneline
```

<v-click>

🎉 You've learned to undo and redo! This is why Git is so powerful.

</v-click>

---

# When Things Go Wrong

Common scenarios and solutions:

<v-clicks>

- **"I committed to the wrong branch!"** → `git reset --soft HEAD~1`, switch branch, recommit
- **"I want to undo the last 3 commits!"** → `git reset --soft HEAD~3`
- **"I already pushed a bad commit!"** → `git revert HEAD`
- **"I want to see an old version!"** → `git checkout <commit-hash>`
- **"I deleted everything by accident!"** → `git reflog` (the time machine of time machines!)

</v-clicks>

---

# Why This Matters

<v-clicks>

- 💡 **Mistakes are safe** — you can always undo
- 🕰️ **Time travel** — go back to any previous version
- 🔍 **Track changes** — see what changed and when
- 🤝 **Experiment freely** — try things without fear

</v-clicks>

<v-click>

> Git is your safety net. Commit often, experiment fearlessly!

</v-click>

---
layout: section
---

# Part 3
## Basic Git Workflow

---

# The Git Workflow (Recap)

You've already learned the basics! Let's reinforce it:

<v-clicks>

1. **Make changes** to your files
2. **Stage** changes with `git add`
3. **Commit** changes with `git commit`
4. **Repeat** — each commit is a checkpoint

</v-clicks>

<v-click>

```bash
# Edit your files
# ...

git add .
git commit -m "Add hero section"
```

</v-click>

<v-click>

> We'll learn `git push` after connecting to GitHub in the next section.

</v-click>

---

# Git Workflow Best Practices

<v-clicks>

- **Commit often** — small, focused commits are better than huge ones
- **Write clear messages** — your future self will thank you
- **Check status frequently** — `git status` before and after everything
- **Review changes** — use `git diff` before committing
- **One logical change per commit** — easier to understand and undo

</v-clicks>

---

# Stage Changes: `git add`

**Staging** means marking files to include in the next commit.

```bash
git add index.html          # Stage one file
git add index.html style.css  # Stage multiple files
git add .                   # Stage all changes
```

<v-clicks>

- Staged changes turn **green** in `git status`
- Unstaged changes stay **red**
- You can pick exactly what to commit

</v-clicks>

<v-click>

> Think of staging as putting items in a shopping cart before checkout.

</v-click>

---

# Commit Changes: `git commit`

**Committing** creates a permanent snapshot with a message.

```bash
git commit -m "Add hero section to homepage"
```

<v-clicks>

- `-m` lets you write the message inline
- Good messages explain **what** changed and **why**
- Commits should be small and focused

</v-clicks>

<v-click>

**Good commit messages:**
- ✅ "Fix navigation menu on mobile"
- ✅ "Add dark theme toggle button"
- ❌ "Fixed stuff"
- ❌ "WIP"

</v-click>

---

# View Commit History

```bash
git log
```

<v-clicks>

- Shows all commits in reverse chronological order
- Each commit has a unique hash (ID)
- Press `q` to quit

</v-clicks>

<v-click>

**Better format:**

```bash
git log --oneline
git log --oneline --graph --all
```

</v-click>

---

# Check Status Frequently

```bash
git status
```

<v-clicks>

- Shows which files are modified
- Shows which files are staged
- Shows which branch you're on
- Most used Git command!

</v-clicks>

<v-click>

> Make `git status` a habit. Use it before and after every change.

</v-click>

---


---

# View Differences Between Commits

See what changed between any two points in time:

```bash
# See changes in working directory (not staged)
git diff

# See changes that are staged
git diff --staged

# Compare two commits
git log --oneline  # Get commit hashes
git diff <old-hash> <new-hash>

# See what changed in a specific commit
git show <commit-hash>
```

<v-click>

> This is like having a detailed changelog for every change you've ever made!

</v-click>

---
layout: section
---

# Part 4
## Connect to GitHub

---

# What Is GitHub?

**GitHub** is a cloud platform for hosting Git repositories.

<v-clicks>

- Backup your code in the cloud
- Collaborate with others
- Share your work publicly
- Track issues and project management
- Free for public repositories

</v-clicks>

<v-click>

> Think of GitHub as Google Drive for code, but with superpowers.

</v-click>

---

# Create GitHub Account

1. Go to [github.com](https://github.com)
2. Click **Sign up**
3. Choose a username
4. Verify your email

<v-click>

**Pick a professional username:**
- ✅ `jane-smith`
- ✅ `janesmith-dev`
- ❌ `xXcodergirlXx`

</v-click>

<v-click>

> Your username will be visible on all your projects and contributions.

</v-click>

---

# Create a New Repository on GitHub

1. Click the **+** in the top right
2. Select **New repository**
3. Name it `my-first-repo`
4. Add a description (optional)
5. Choose **Public**
6. **Don't** initialize with README (you already have one)
7. Click **Create repository**

<v-click>

GitHub will show you commands to connect your local repo.

</v-click>

---

# Connect Local Repo to GitHub

Copy the commands GitHub shows you:

```bash
git remote add origin https://github.com/yourusername/my-first-repo.git
git branch -M main
git push -u origin main
```

<v-clicks>

- `remote add origin` connects your local repo to GitHub
- `branch -M main` renames your branch to `main`
- `push -u origin main` uploads your commits to GitHub

</v-clicks>

<v-click>

> **First time?** Git will ask you to authenticate. Follow the prompts.

</v-click>



---

# Hands-On: Push to GitHub

1. Create a repo on GitHub named `my-first-repo`
2. Copy the connection commands
3. Run them in your terminal
4. Refresh GitHub to see your files

<v-click>

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-first-repo.git
git branch -M main
git push -u origin main
```

</v-click>

---
layout: section
---

# Part 5
## Understanding Remotes

---

# What Is a Remote?

A **remote** is a copy of your repository hosted somewhere else (like GitHub).

<v-clicks>

- `origin` is the default name for your main remote
- You can have multiple remotes
- Remotes let you sync code between computers
- Essential for collaboration

</v-clicks>

---

# Common Remote Commands

```bash
# View remotes
git remote -v

# Add a remote
git remote add origin <url>

# Change remote URL
git remote set-url origin <new-url>

# Remove a remote
git remote remove origin
```

---

# Hands-On: Check Your Remote

```bash
# See your remote
git remote -v

# You should see:
# origin  https://github.com/username/my-first-repo.git (fetch)
# origin  https://github.com/username/my-first-repo.git (push)
```

---
layout: section
---

# Part 6
## Branching

---

# What Is a Branch?

A **branch** is a separate line of development.

<v-clicks>

- The default branch is called `main` (or `master`)
- You can create a new branch to work on a feature
- Changes on a branch don't affect `main` until you merge
- Branches let you experiment safely

</v-clicks>

<v-click>

> Think of branches like parallel universes where you can try things without breaking the original.

</v-click>

---

# Why Use Branches?

<v-clicks>

- **Isolate features:** Work on a new feature without breaking the live site
- **Collaborate:** Multiple people work on different branches
- **Review:** Test changes before merging into `main`
- **Experiment:** Try ideas without fear

</v-clicks>

<v-click>

**Common branch workflow:**
- `main` branch = stable, production-ready code
- `feature/dark-mode` branch = work in progress
- Merge when ready

</v-click>

---

# Create a Branch

```bash
git branch feature/add-projects
```

<v-click>

**Switch to the new branch:**

```bash
git checkout feature/add-projects
```

</v-click>

<v-click>

**Shortcut (create and switch in one command):**

```bash
git checkout -b feature/add-projects
```

</v-click>

---

# View All Branches

```bash
git branch
```

<v-clicks>

- Shows all local branches
- Current branch has an asterisk `*`
- `git branch -a` shows remote branches too

</v-clicks>

---

# Make Changes on a Branch

```bash
# On feature/add-projects branch
# Edit your files...

git add .
git commit -m "Add projects section to portfolio"
```

<v-clicks>

- Commits go to the **current branch** only
- `main` branch is unchanged
- You can switch back to `main` anytime

</v-clicks>

---

# Switch Between Branches

```bash
git checkout main                # Switch to main
git checkout feature/add-projects  # Switch back to feature
```

<v-clicks>

- Your files **physically change** when you switch branches
- Uncommitted changes move with you (or Git blocks the switch)
- Always commit or stash changes before switching

</v-clicks>

<v-click>

**New Git syntax (modern):**

```bash
git switch main
git switch feature/add-projects
```

</v-click>

---

# Hands-On: Create a Feature Branch

```bash
# Create and switch to a new branch
git checkout -b feature/add-contact-form

# Make some changes (edit index.html)

git add .
git commit -m "Add contact form"

# View branches
git branch

# Switch back to main
git checkout main
```

---
layout: section
---

# Part 7
## Pull, Merge, and Rebase

---

# Pull Changes from GitHub

If you (or someone else) made changes on GitHub, **pull** them down:

```bash
git pull
```

<v-clicks>

- Downloads commits from GitHub
- Merges them into your current branch
- Always pull before starting new work

</v-clicks>

<v-click>

> `git pull` = `git fetch` + `git merge`. It downloads and integrates changes.

</v-click>

---

# Merge a Branch

**Merging** combines changes from one branch into another.

```bash
# Switch to main
git checkout main

# Merge feature branch into main
git merge feature/add-projects
```

<v-clicks>

- Takes commits from `feature/add-projects` and adds them to `main`
- Creates a **merge commit** (by default)
- Feature branch still exists after merge

</v-clicks>

---

# Delete a Branch After Merging

```bash
git branch -d feature/add-projects
```

<v-clicks>

- `-d` deletes the branch locally
- Safe: Git prevents deletion if branch isn't merged
- `-D` forces deletion (use with caution)

</v-clicks>

<v-click>

**Delete remote branch:**

```bash
git push origin --delete feature/add-projects
```

</v-click>

---

# What Is a Merge Conflict?

A **merge conflict** happens when Git can't automatically combine changes.

<v-clicks>

- You and someone else edited the **same lines**
- Git doesn't know which version to keep
- You must **manually resolve** the conflict

</v-clicks>

<v-click>

**Conflict markers in your file:**

```html
<<<<<<< HEAD
<h1>My Portfolio</h1>
=======
<h1>Jane's Portfolio</h1>
>>>>>>> feature/update-title
```

</v-click>

---

# Resolving Merge Conflicts

<v-clicks>

1. Open the conflicted file
2. Look for `<<<<<<<`, `=======`, `>>>>>>>` markers
3. Decide which code to keep (or combine both)
4. Remove the conflict markers
5. Stage the file: `git add filename`
6. Commit: `git commit`

</v-clicks>

<v-click>

> Most conflicts are simple. Read carefully and keep the correct code.

</v-click>

---

# What Is Rebase?

**Rebase** moves your commits to the tip of another branch.

```bash
git checkout feature/add-projects
git rebase main
```

<v-clicks>

- Takes your feature commits and replays them on top of `main`
- Creates a **linear history** (no merge commits)
- Cleaner but rewrites commit history

</v-clicks>

---

# Merge vs Rebase

| Aspect | Merge | Rebase |
|--------|-------|--------|
| **History** | Preserves all commits + merge commit | Linear, no merge commits |
| **Safety** | Safer, doesn't rewrite history | Rewrites history |
| **Best for** | Public branches, collaboration | Local cleanup, personal branches |

<v-click>

**Rule of thumb:**
- ✅ Merge for public branches and team collaboration
- ✅ Rebase for cleaning up your own branch before merging
- ❌ Never rebase commits that others are using

</v-click>

---

# When to Use Rebase

<v-clicks>

**Good uses:**
- Cleaning up your feature branch before merging
- Keeping your branch up-to-date with `main`
- Creating a clean, linear commit history

**Bad uses:**
- Rebasing `main` or any shared branch
- After pushing to GitHub (if others pulled your branch)

</v-clicks>

<v-click>

> **Golden rule:** Don't rebase commits that exist outside your repository.

</v-click>

---

# Hands-On: Merge Practice

```bash
# Create a feature branch
git checkout -b feature/update-footer

# Make changes and commit
# Edit footer in index.html
git add .
git commit -m "Update footer with social links"

# Switch back to main
git checkout main

# Merge the feature
git merge feature/update-footer

# Push to GitHub
git push
```

---
layout: section
---

# Part 8
## Collaboration and Pull Requests

---

# Cloning a Repository

**Clone** creates a local copy of a GitHub repo.

```bash
git clone https://github.com/username/repo-name.git
```

<v-clicks>

- Downloads the entire repository and history
- Automatically sets up the `origin` remote
- Use this to start working on someone else's project

</v-clicks>

---

# Forking a Repository

**Fork** creates your own copy of someone else's repo on GitHub.

<v-clicks>

1. Click **Fork** button on any GitHub repo
2. Creates a copy under your GitHub account
3. Clone **your fork** to your computer
4. Make changes and push to **your fork**
5. Submit a **Pull Request** to the original repo

</v-clicks>

<v-click>

> Forking is how you contribute to open source projects.

</v-click>

---

# What Is a Pull Request?

A **Pull Request (PR)** asks the project owner to merge your changes.

<v-clicks>

- Shows a **diff** of what you changed
- Allows **code review** and discussion
- Can be merged or rejected
- Standard way to contribute to projects

</v-clicks>

<v-click>

> Think of a PR as saying: "Hey, I made some improvements. Want to include them?"

</v-click>

---

# Creating a Pull Request

<v-clicks>

1. Push your feature branch to GitHub
2. Go to the repo on GitHub
3. Click **Pull requests** tab
4. Click **New pull request**
5. Select your branch
6. Write a description of your changes
7. Click **Create pull request**

</v-clicks>

---

# Pull Request Best Practices

<v-clicks>

**Good PR:**
- ✅ Focused on one feature or fix
- ✅ Clear title and description
- ✅ Small (easier to review)
- ✅ Includes context or screenshots

**Bad PR:**
- ❌ Changes 50 files with no explanation
- ❌ Mix of unrelated changes
- ❌ No description

</v-clicks>

---

# Reviewing a Pull Request

As a reviewer:

<v-clicks>

1. Read the description
2. Check the **Files changed** tab
3. Leave comments on specific lines
4. Approve or request changes
5. Merge when ready

</v-clicks>

<v-click>

**As the PR author:**
- Respond to feedback
- Push new commits to the same branch (PR updates automatically)

</v-click>

---

# Hands-On: Your First Pull Request

<v-clicks>

1. Fork a practice repository (instructor will provide one)
2. Clone your fork
3. Create a branch: `git checkout -b add-my-name`
4. Edit `students.md` and add your name
5. Commit and push
6. Create a Pull Request on GitHub

</v-clicks>

---

# Collaborator Workflow

When working with a team:

```bash
# Always start by pulling latest changes
git pull

# Create a feature branch
git checkout -b feature/new-thing

# Make changes, commit, push
git add .
git commit -m "Add new feature"
git push -u origin feature/new-thing

# Create Pull Request on GitHub
# Wait for review, then merge
```

---
layout: section
---

# Part 9
## GitHub Pages (Deploy Your Portfolio)

---

# What Is GitHub Pages?

**GitHub Pages** hosts static websites for free.

<v-clicks>

- Free hosting for HTML/CSS/JS sites
- Perfect for portfolios, documentation, project pages
- Two types of sites:
  - **User site:** `https://username.github.io` (main portfolio)
  - **Project site:** `https://username.github.io/repo-name` (specific projects)

</v-clicks>

---

# IMPORTANT: Repository Naming

For your **main portfolio** to be at `https://username.github.io`:

<v-clicks>

- Repository name MUST be exactly: **`username.github.io`**
- Replace `username` with YOUR GitHub username
- Example: If your username is `johnsmith`, name it `johnsmith.github.io`
- This is a special repository that GitHub automatically serves at the root URL

</v-clicks>

<v-click>

> ⚠️ The repository name must match your username EXACTLY or it won't work!

</v-click>

---

# Hands-On: Create Your Portfolio Repository

<v-clicks>

1. Go to GitHub and click the **+** button → **New repository**
2. Name it **`yourusername.github.io`** (use YOUR actual username)
3. Choose **Public**
4. **Don't** check "Add a README file" (you already have portfolio files)
5. Click **Create repository**

</v-clicks>

<v-click>

✅ Your special portfolio repository is created!

</v-click>

---

# Deploy Your Portfolio

Now push your existing portfolio files from Days 1 & 2:

```bash
# Navigate to your portfolio folder
cd ~/my-portfolio

# Connect to GitHub
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Push your files
git branch -M main
git push -u origin main
```

<v-clicks>

- Wait 1-2 minutes for GitHub Pages to build
- Visit `https://yourusername.github.io`
- 🎉 Your portfolio is live on the internet!

</v-clicks>

---

# Custom Domain (Optional)

You can use your own domain:

<v-clicks>

1. Buy a domain (e.g., `yourname.com`)
2. In GitHub Pages settings, add your custom domain
3. In your domain registrar, add a CNAME record pointing to `yourusername.github.io`
4. Wait for DNS to propagate (can take hours)

</v-clicks>

---

# Updating Your Live Portfolio

After deployment, any changes you push will update your live site:

```bash
# Make changes to your portfolio files
# (edit index.html, style.css, etc.)

# Commit and push
git add .
git commit -m "Update about section"
git push

# Wait 1-2 minutes
# Changes are live at yourusername.github.io
```

<v-click>

> Every push to `main` branch automatically rebuilds your site!

</v-click>

---
layout: center
---

# 🎉 You Did It!

You've learned:
- Version control fundamentals
- Git basics (init, add, commit, push)
- Branching and merging
- GitHub collaboration
- Pull requests and code review
- Deployed a live portfolio

**You're now a Git & GitHub user!**

---

# Git Cheat Sheet

```bash
# Setup
git config --global user.name "Name"
git config --global user.email "email"

# Start a repo
git init
git clone <url>

# Basic workflow
git status
git add .
git commit -m "message"
git push

# Branching
git branch
git checkout -b feature/name
git merge feature/name

# Syncing
git pull
git fetch
```

---

# Common Git Commands Reference

| Command | What it does |
|---------|--------------|
| `git status` | Show what's changed |
| `git add .` | Stage all changes |
| `git commit -m "msg"` | Save a snapshot |
| `git push` | Upload to GitHub |
| `git pull` | Download from GitHub |
| `git log` | Show commit history |
| `git branch` | List branches |
| `git checkout` | Switch branches |
| `git merge` | Combine branches |

---

# Next Steps

<v-clicks>

- Practice committing every time you make progress
- Use branches for every new feature
- Write clear commit messages
- Contribute to open source projects
- Explore GitHub Actions for automation
- Learn Git workflows like Gitflow

</v-clicks>

---

# Resources

<v-clicks>

- 📖 [Git Documentation](https://git-scm.com/doc)
- 📖 [GitHub Guides](https://guides.github.com)
- 🎮 [Learn Git Branching](https://learngitbranching.js.org) (interactive)
- 📝 [Oh Shit, Git!?!](https://ohshitgit.com) (fixing mistakes)
- 📺 [Git & GitHub Crash Course](https://www.youtube.com/watch?v=RGOj5yH7evk)

</v-clicks>

---
layout: center
class: text-center
---

# Great Work Today!

Your portfolio is now version controlled and live on the internet.

You can collaborate with anyone, anywhere.

<br>

**Questions?**

<br>

*See you next session!*
