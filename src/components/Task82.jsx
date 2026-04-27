import { useState } from 'react'

function Task82() {
  const [items, setItems] = useState([1, 2, 3, 4, 5])
  const [nextId, setNextId] = useState(6)
  
  const addItem = () => {
    setItems([...items, nextId])
    setNextId(nextId + 1)
  }
  
  return <div>
    <ul>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
    <button onClick={addItem}>Добавить элемент</button>
  </div>
}
export default Task82