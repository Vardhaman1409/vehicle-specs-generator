import React, { useEffect, useState } from 'react'

export default function App() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    fetch('/api/ping').then(r => r.json()).then(console.log).catch(()=>{});
  }, [])

  async function load() {
    const res = await fetch('/api/items')
    const data = await res.json()
    setItems(data)
  }

  async function add() {
    if (!text) return
    await fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: text }) })
    setText('')
    load()
  }

  useEffect(() => { load() }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Vite + React</h1>
      <div>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="New item" />
        <button onClick={add}>Add</button>
      </div>
      <ul>
        {items.map(i => (
          <li key={i._id}>{i.name}</li>
        ))}
      </ul>
    </div>
  )
}
