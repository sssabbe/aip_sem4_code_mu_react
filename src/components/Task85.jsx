import { useState } from 'react'

function Task85() {
  const [items, setItems] = useState(['item1', 'item2', 'item3'])
  
  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index))
  }
  
  return <ul>
    {items.map((item, i) => (
      <li key={i}>
        {item}
        <button onClick={() => deleteItem(i)}>Удалить</button>
      </li>
    ))}
  </ul>
}
export default Task85