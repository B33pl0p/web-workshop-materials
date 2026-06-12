---
title: Backend, Cloud, and Deployment — Day 4
theme: default
---

<!-- Make slides vertically scrollable when content overflows -->
<style>
/* Ensure slide content can scroll vertically when it's taller than the viewport */
.slidev__slide {
  overflow: auto !important;
  -webkit-overflow-scrolling: touch;
}

/* Make sure the inner content doesn't force an unwanted min-height */
.slidev__content {
  min-height: 0 !important;
}
</style>

# Backend, Cloud & Deployment

- 2 hour workshop with hands-on labs

---

## Goals

- Understand servers, APIs, and request/response
- Compare SQL vs NoSQL and basic queries
- Learn what major cloud platforms provide
- Know when to use static vs dynamic hosting
- Connect frontend → backend → database → cloud


---

## 1) What the backend does

- Runs server processes (Node, Python, Go, etc.)
- Hosts APIs and business logic
- Authenticates/authorises users
- Connects to databases & storage
- Handles scaling, logging, monitoring

Notes: Explain the idea of a server process, ports, and concurrency models.

---

## 1.1 Servers & APIs (demo)

- HTTP server basics: listen, route, send response
- REST vs RPC vs GraphQL (high level)

Demo: Small Node/Express API


---

## Lab 1 — Build a tiny API 

Goal: Create a JSON API and test with curl.

Steps (starter code):

```js
// server.js
const express = require('express')
const app = express()
app.use(express.json())

let items = [{ id: 1, name: 'hello' }]

app.get('/api/items', (req, res) => res.json(items))
app.post('/api/items', (req, res) => {
  const item = { id: Date.now(), ...req.body }
  items.push(item)
  res.status(201).json(item)
})

app.listen(3000, () => console.log('API listening on http://localhost:3000'))
```

Test with:

```bash
curl http://localhost:3000/api/items
curl -X POST -H "Content-Type: application/json" -d '{"name":"x"}' http://localhost:3000/api/items
```

Notes: Use npm init -y; npm i express; node server.js

---

## 2) Databases 

- What they are: systems that persist data for your backend.
- Two high-level families :
  - SQL (relational): structured schema, strong consistency, good for complex relationships and transactions (e.g., Postgres, MySQL).
  - NoSQL (document/key-value): flexible schema, easier horizontal scaling, good for rapid iteration and simple data shapes (e.g., MongoDB, Redis).
- When to pick which :
  - Use SQL when your data has clear relations and you need transactions/strong constraints.
  - Use NoSQL when you need flexible schemas, simple lookup patterns, or extreme scale.

Notes: We'll keep DB details light in this workshop. Hands-on will focus on backend code and simple persistence patterns (in-memory or file-backed). Deep dives into database internals or dialects are out of scope for this session.

---

### SQL — example & use-case

```sql
-- Users and orders with relational joins
SELECT users.name, orders.total FROM users JOIN orders ON users.id = orders.user_id;
```

Use-case: an e-commerce system where orders, users and inventory are related and consistency (transactions) matters.

---

### NoSQL — example & use-case

```js
// Document for a blog post in a document DB
{ _id: 'abc', title: 'Post', content: '...', comments: [{ user: 'Bob', text: 'Nice' }] }
```

Use-case: a content platform where documents vary in shape and you want to store nested JSON without complex joins.

Keep these examples high-level during the session; focus on when each approach is helpful rather than syntax details.

---

## Lab 2 — Add CRUD endpoints & simple persistence 

Goal: Extend the tiny API from Lab 1 with full CRUD and a simple file-based persistence (no DB installation required).

Starter idea (file store using Node `fs`):

```js
// store.js
const fs = require('fs')
const path = './store.json'
function read() {
  try { return JSON.parse(fs.readFileSync(path, 'utf8')) } catch { return [] }
}
function write(data){ fs.writeFileSync(path, JSON.stringify(data, null, 2)) }
module.exports = { read, write }

// In server.js: use read()/write() to persist items instead of only in-memory
```

Test with the same curl commands as Lab 1 and observe that `store.json` persists items between restarts.

---


## 3) What is the cloud? 

- Simple definition: "The cloud" = renting compute, storage and services over the internet from providers instead of running them on your own hardware.
- Why teams use it: quick provisioning, pay-as-you-go, global availability, managed services (databases, queues, storage) and reduced ops burden.

---

### Cloud building blocks 

- Compute: run code — virtual machines, containers, or serverless functions.
- Storage: object stores for files (S3), block storage for disks, and databases.
- Networking & CDN: expose services, route traffic, and cache static assets worldwide.
- Managed services: databases, message queues, identity providers — they remove operational overhead.

---

### Major cloud providers 

- AWS: broad service catalogue — EC2, Lambda, S3, RDS, DynamoDB.
- GCP: strong container/data tooling — Compute Engine, Cloud Run, BigQuery.
- Azure: enterprise & Windows friendly — VMs, Functions, Azure SQL, Blob storage.

We will avoid deep vendor comparisons; focus is on designing backend services that can be deployed to any cloud.

---

## 4) Static vs Dynamic hosting

- Static: HTML/CSS/JS served from CDN (Netlify, Vercel, S3+CloudFront)
  - Pros: cheap, fast, CDN, simple
  - Cons: no server-side logic (except serverless functions)
- Dynamic: app servers or serverless that run code on request
  - Pros: full backend power
  - Cons: more ops, scaling considerations

When to use each: brochure sites → static; user-driven apps → dynamic or static + serverless

---

## 5) Full stack picture

Frontend → API (auth, business logic) → Database → Cloud infra

Talk through fields: networking, environment variables, secrets, CI/CD, logging, monitoring

---

## Lab 3 — Deploy a simple full-stack flow 

Option: Deploy frontend static bundle and simple API to a cloud service or use local Docker.

Suggested lightweight flow:
- API: small Express app (from Lab 1) deployed to a platform with a free tier (Render, Fly, Railway, or Heroku classic).
- Frontend: simple static HTML that calls the API, host on Netlify/Vercel or GitHub Pages (if CORS and proxy adjusted).

Deployment notes:
- Add a Procfile or simple Dockerfile for platforms that require it
- Use environment variables for DB credentials and API keys

---

## Wrap-up & resources

- Links to docs: Express, SQLite, MongoDB, AWS/GCP/Azure quickstarts
- Suggested next steps: auth deep-dive, scaling & caching, infra as code

---

## Exercises & homework

- Extend API with authentication (JWT) and persistent DB
- Deploy to a cloud provider and configure CI for automatic deploys

---

_notes: You can expand code snippets into separate files during the workshop. Keep slides as the instructor guide._
