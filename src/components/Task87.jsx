import { useState } from 'react'

function Task87() {
  const [items, setItems] = useState(['item1', 'item2', 'item3'])
  const [inputValue, setInputValue] = useState('')
  const [editIndex, setEditIndex] = useState(null)
  
  const editItem = (index) => {
    setInputValue(items[index])
    setEditIndex(index)
  }
  
  const saveItem = () => {
    if (editIndex !== null && inputValue.trim()) {
      const newItems = [...items]
      newItems[editIndex] = inputValue
      setItems(newItems)
      setInputValue('')
      setEditIndex(null)
    }
  }
  
  return <div>
    <ul>
      {items.map((item, i) => (
        <li key={i} onClick={() => editItem(i)}>{item}</li>
      ))}
    </ul>
    <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} onBlur={saveItem} />
  </div>
}
export default Task87