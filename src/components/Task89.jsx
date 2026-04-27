import { useState } from 'react'

function Task89() {
  const [items, setItems] = useState([{ id: 1, text: 'Элемент 1' }])
  const [nextId, setNextId] = useState(2)
  
  const addItem = () => {
    setItems([...items, { id: nextId, text: `Элемент ${nextId}` }])
    setNextId(nextId + 1)
  }
  
  return <div>
    <ul>
      {items.map(item => <li key={item.id}>{item.text}</li>)}
    </ul>
    <button onClick={addItem}>Добавить элемент</button>
  </div>
}
export default Task89