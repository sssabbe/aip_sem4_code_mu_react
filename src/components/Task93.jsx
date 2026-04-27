import { useState } from 'react'

function Task93() {
  const [items, setItems] = useState([
    { id: 1, field1: 'A1', field2: 'B1', field3: 'C1' },
    { id: 2, field1: 'A2', field2: 'B2', field3: 'C2' },
    { id: 3, field1: 'A3', field2: 'B3', field3: 'C3' }
  ])
  const [input1, setInput1] = useState('')
  const [input2, setInput2] = useState('')
  const [input3, setInput3] = useState('')
  const [editId, setEditId] = useState(null)
  
  const editItem = (item) => {
    setInput1(item.field1)
    setInput2(item.field2)
    setInput3(item.field3)
    setEditId(item.id)
  }
  
  const saveItem = () => {
    if (editId !== null) {
      setItems(items.map(item =>
        item.id === editId
          ? { ...item, field1: input1, field2: input2, field3: input3 }
          : item
      ))
      setEditId(null)
      setInput1('')
      setInput2('')
      setInput3('')
    }
  }
  
  return <div>
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.field1} - {item.field2} - {item.field3}
          <button onClick={() => editItem(item)}>Редактировать</button>
        </li>
      ))}
    </ul>
    <input value={input1} onChange={(e) => setInput1(e.target.value)} placeholder="Поле 1" />
    <input value={input2} onChange={(e) => setInput2(e.target.value)} placeholder="Поле 2" />
    <input value={input3} onChange={(e) => setInput3(e.target.value)} placeholder="Поле 3" />
    <button onClick={saveItem}>Сохранить</button>
  </div>
}
export default Task93