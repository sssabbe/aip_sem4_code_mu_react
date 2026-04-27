import { useState } from 'react'

function Task106() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [nextId, setNextId] = useState(1)

  const addNote = () => {
    if (title.trim() && content.trim()) {
      setNotes([{ id: nextId, title: title.trim(), content: content.trim() }, ...notes])
      setTitle('')
      setContent('')
      setNextId(nextId + 1)
    }
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  )

  return <div>
    <h2>Блокнот</h2>
    <div>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Заголовок" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Содержание" rows={3} />
      <button onClick={addNote}>Добавить</button>
    </div>
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск..." />
    </div>
    {filteredNotes.map(note => (
      <div key={note.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
        <h3>{note.title}</h3>
        <p>{note.content}</p>
        <button onClick={() => deleteNote(note.id)}>Удалить</button>
      </div>
    ))}
  </div>
}

export default Task106