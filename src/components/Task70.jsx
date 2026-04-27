import { useState } from 'react'

function Task70() {
  const [selected, setSelected] = useState('')
  
  return <div>
    <label><input type="radio" value="option1" checked={selected === 'option1'} onChange={(e) => setSelected(e.target.value)} /> Вариант 1</label>
    <label><input type="radio" value="option2" checked={selected === 'option2'} onChange={(e) => setSelected(e.target.value)} /> Вариант 2</label>
    <label><input type="radio" value="option3" checked={selected === 'option3'} onChange={(e) => setSelected(e.target.value)} /> Вариант 3</label>
    <p>Выбрано: {selected}</p>
  </div>
}
export default Task70