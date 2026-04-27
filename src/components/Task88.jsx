import { useState } from 'react'

function Task88() {
  const [items, setItems] = useState(['item1', 'item2', 'item3'])
  
  const reverseItems = () => {
    setItems([...items].reverse())
  }
  
  return <div>
    <ul>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
    <button onClick={reverseItems}>Перевернуть список</button>
  </div>
}
export default Task88