import { useState } from 'react'

function Task91() {
  const [items, setItems] = useState([
    { id: 1, text: 'Элемент 1' },
    { id: 2, text: 'Элемент 2' },
    { id: 3, text: 'Элемент 3' }
  ])
  
  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }
  
  return <ul>
    {items.map(item => (
      <li key={item.id}>
        {item.text}
        <button onClick={() => deleteItem(item.id)}>Удалить</button>
      </li>
    ))}
  </ul>
}
export default Task91