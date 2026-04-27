import { useState } from 'react'

function Task48() {
  const [name, setName] = useState('John')
  const [surname, setSurname] = useState('Smith')
  
  return <div>
    <p>Имя: {name}</p>
    <p>Фамилия: {surname}</p>
    <button onClick={() => setName('Jane')}>Изменить имя</button>
    <button onClick={() => setSurname('Doe')}>Изменить фамилию</button>
  </div>
}
export default Task48