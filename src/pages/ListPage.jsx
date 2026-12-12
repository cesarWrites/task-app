import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ListPage() {
  const { id } = useParams()
  const [list, setList] = useState(null)
  const [items, setItems] = useState([])
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [notFound, setNotFound] = useState(false)

  async function load() {
    const { data: l } = await supabase.from('lists').select('id, name').eq('id', id).maybeSingle()
    if (!l) return setNotFound(true) // RLS hides other users' lists, so this also covers URL tampering
    setList(l)
    const { data } = await supabase.from('items').select('*').eq('list_id', id).order('created_at')
    setItems(data || [])
  }
  useEffect(() => { load() }, [id])

  async function add(e) {
    e.preventDefault()
    if (!text.trim()) return setError('Item text cannot be empty.')
    setError('')
    const { error } = await supabase.from('items').insert({ list_id: id, text: text.trim() })
    if (error) return setError(error.message)
    setText(''); load()
  }
  async function toggle(i) {
    await supabase.from('items').update({ done: !i.done }).eq('id', i.id); load()
  }
  async function edit(i) {
    const t = prompt('Edit item', i.text)
    if (!t || !t.trim()) return
    await supabase.from('items').update({ text: t.trim() }).eq('id', i.id); load()
  }
  async function remove(i) {
    await supabase.from('items').delete().eq('id', i.id); load()
  }

  if (notFound) return <main><p>List not found.</p><Link to="/">Back to lists</Link></main>
  if (!list) return <main><p>Loading…</p></main>

  const sorted = [...items].sort((a, b) => a.done - b.done) // done items sink to the bottom
  const open = items.filter(i => !i.done).length

  return (
    <main>
      <Link to="/">← All lists</Link>
      <h1>{list.name} <span className="badge">{open} open</span></h1>
      <form onSubmit={add}>
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Add an item" aria-label="New item" />
        <button>Add</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      <ul className="items">
        {sorted.map(i => (
          <li key={i.id} className={i.done ? 'done' : ''}>
            <input type="checkbox" checked={i.done} onChange={() => toggle(i)} aria-label={`Mark "${i.text}" as ${i.done ? 'not done' : 'done'}`} />
            <span>{i.text}</span>
            <button onClick={() => edit(i)}>Edit</button>
            <button onClick={() => remove(i)} aria-label={`Delete ${i.text}`}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  )
}