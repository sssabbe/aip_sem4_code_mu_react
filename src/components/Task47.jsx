import { useState } from 'react'

function Task47() {
  const [name, setName] = useState('John')
  const [surname, setSurname] = useState('Smith')
  const [age, setAge] = useState(30)
  
  return <div>
    <p>Имя: {name}</p>
    <p>Фамилия: {surname}</p>
    <p>Возраст: {age}</p>
  </div>
}
export default Task47