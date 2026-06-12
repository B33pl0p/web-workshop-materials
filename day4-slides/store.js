// store.js - simple file-backed store for workshop labs
const fs = require('fs')
const path = './store.json'

function read(){
  try {
    const raw = fs.readFileSync(path, 'utf8')
    return JSON.parse(raw || '[]')
  } catch (e) {
    return []
  }
}

function write(data){
  fs.writeFileSync(path, JSON.stringify(data, null, 2), 'utf8')
}

module.exports = { read, write }
