import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function ListsPage() {
  const [lists, setLists] = useState([])
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    const { data, error } = await supabase
      .from('lists').select('id, name, items(done)').order('created_at')
    if (error) setError(error.message)
    else setLists(data)
    setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function create(e) {
    e.preventDefault()
    if (!name.trim()) return setError('Give the list a name.')
    setError('')
    const { error } = await supabase.from('lists').insert({ name: name.trim() })
    if (error) return setError(error.message)
    setName(''); load()
  }
  async function rename(l) {
    const n = prompt('New name', l.name)
    if (!n || !n.trim() || n.trim() === l.name) return
    const { error } = await supabase.from('lists').update({ name: n.trim() }).eq('id', l.id)
    if (error) setError(error.message); else load()
  }
  async function remove(l) {
    if (!confirm(`Delete "${l.name}" and all its items? This cannot be undone.`)) return
    const { error } = await supabase.from('lists').delete().eq('id', l.id)
    if (error) setError(error.message); else load()
  }

  return (
    <main>
      <header>
        <h1>My lists</h1>
        <button onClick={() => supabase.auth.signOut()}>Log out</button>
      </header>
      <form onSubmit={create}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="New list name" aria-label="New list name" />
        <button>Add list</button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      {loading ? <p>Loading…</p> : lists.length === 0 ? <p>No lists yet. Create your first one above.</p> : (
        <ul className="lists">
          {lists.map(l => (
            <li key={l.id}>
              <Link to={`/lists/${l.id}`}>{l.name}</Link>
              <span className="badge">{l.items.filter(i => !i.done).length} open</span>
              <button onClick={() => rename(l)}>Rename</button>
              <button onClick={() => remove(l)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}