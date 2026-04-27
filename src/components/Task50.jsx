import { useState } from 'react'

function Task50() {
  const [age, setAge] = useState(30)
  
  return <div>
    <p>Возраст: {age}</p>
    <button onClick={() => setAge(age + 1)}>+1</button>
    <button onClick={() => setAge(age - 1)}>-1</button>
  </div>
}
export default Task50