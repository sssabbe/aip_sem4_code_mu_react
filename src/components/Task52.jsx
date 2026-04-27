import { useState } from 'react'

function Task52() {
  const [text, setText] = useState('')
  
  return <div>
    <input value={text} onChange={(e) => setText(e.target.value)} />
    <p>Длина: {text.length}</p>
  </div>
}
export default Task52