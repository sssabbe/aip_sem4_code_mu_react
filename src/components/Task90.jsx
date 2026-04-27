import { useState } from 'react'

function Task90() {
  const [items, setItems] = useState([])
  const [input1, setInput1] = useState('')
  const [input2, setInput2] = useState('')
  const [input3, setInput3] = useState('')
  const [nextId, setNextId] = useState(1)
  
  const addItem = () => {
    if (input1.trim() && input2.trim() && input3.trim()) {
      setItems([...items, { 
        id: nextId, 
        text: `${input1} ${input2} ${input3}` 
      }])
      setNextId(nextId + 1)
      setInput1('')
      setInput2('')
      setInput3('')
    }
  }
  
  return <div>
    <ul>
      {items.map(item => <li key={item.id}>{item.text}</li>)}
    </ul>
    <input value={input1} onChange={(e) => setInput1(e.target.value)} placeholder="Поле 1" />
    <input value={input2} onChange={(e) => setInput2(e.target.value)} placeholder="Поле 2" />
    <input value={input3} onChange={(e) => setInput3(e.target.value)} placeholder="Поле 3" />
    <button onClick={addItem}>Добавить</button>
  </div>
}
export default Task90