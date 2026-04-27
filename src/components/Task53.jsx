import { useState } from 'react'

function Task53() {
  const [age, setAge] = useState('')
  const birthYear = age ? new Date().getFullYear() - Number(age) : ''
  
  return <div>
    <input value={age} onChange={(e) => setAge(e.target.value)} placeholder="Возраст" />
    <p>Год рождения: {birthYear}</p>
  </div>
}
export default Task53