import { useState } from 'react'

function Task83() {
  const [items, setItems] = useState(['item1', 'item2', 'item3'])
  const [inputValue, setInputValue] = useState('')
  const [nextId, setNextId] = useState(4)
  
  const addItem = () => {
    if (inputValue.trim()) {
      setItems([...items, inputValue])
      setInputValue('')
      setNextId(nextId + 1)
    }
  }
  
  return <div>
    <ul>
      {items.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
    <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
    <button onClick={addItem}>Добавить</button>
  </div>
}
export default Task83