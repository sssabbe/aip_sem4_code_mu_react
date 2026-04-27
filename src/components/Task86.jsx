import { useState } from 'react'

function Task86() {
  const [items, setItems] = useState(['item1', 'item2', 'item3'])
  const [inputValue, setInputValue] = useState('')
  const [editIndex, setEditIndex] = useState(null)
  
  const editItem = (index) => {
    setInputValue(items[index])
    setEditIndex(index)
  }
  
  return <div>
    <ul>
      {items.map((item, i) => (
        <li key={i} onClick={() => editItem(i)}>{item}</li>
      ))}
    </ul>
    <input value={inputValue} readOnly placeholder="Текст выбранной li" />
  </div>
}
export default Task86