import { useState } from 'react'
import { transliterate as tr } from 'transliteration'

function Task61() {
  const [text, setText] = useState('')
  const [translit, setTranslit] = useState('')
  
  const handleChange = (e) => {
    const value = e.target.value
    setText(value)
    setTranslit(tr(value))
  }
  
  return <div>
    <textarea value={text} onChange={handleChange} rows={5} cols={40} />
    <p>{translit}</p>
  </div>
}
export default Task61