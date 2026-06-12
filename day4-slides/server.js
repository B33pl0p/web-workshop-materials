// server.js - tiny Express API used in the Day 4 workshop
const express = require('express')
const { read, write } = require('./store')
const app = express()
app.use(express.json())

function nextId(items){ return items.length ? Math.max(...items.map(i=>i.id)) + 1 : 1 }

app.get('/api/items', (req, res) => {
  const items = read()
  res.json(items)
})

app.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id)
  const items = read()
  const item = items.find(i => i.id === id)
  if (!item) return res.status(404).json({ error: 'not found' })
  res.json(item)
})

app.post('/api/items', (req, res) => {
  const items = read()
  const item = { id: nextId(items), ...req.body }
  items.push(item)
  write(items)
  res.status(201).json(item)
})

app.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id)
  const items = read()
  const idx = items.findIndex(i => i.id === id)
  if (idx === -1) return res.status(404).json({ error: 'not found' })
  items[idx] = { ...items[idx], ...req.body }
  write(items)
  res.json(items[idx])
})

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id)
  let items = read()
  const before = items.length
  items = items.filter(i => i.id !== id)
  if (items.length === before) return res.status(404).json({ error: 'not found' })
  write(items)
  res.status(204).end()
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`API listening on http://localhost:${port}`))
