import { useState } from 'react'

function Task51() {
  const [text1, setText1] = useState('')
  const [text2, setText2] = useState('')
  
  return <div>
    <input value={text1} onChange={(e) => setText1(e.target.value)} />
    <p>{text1}</p>
    <input value={text2} onChange={(e) => setText2(e.target.value)} />
    <p>{text2}</p>
  </div>
}
export default Task51