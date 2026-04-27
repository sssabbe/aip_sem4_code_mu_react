import { useState } from 'react'

function User({ id, name, surname, age }) {
  const [isBanned, setIsBanned] = useState(false)
  
  return <div style={{ opacity: isBanned ? 0.5 : 1 }}>
    <p>ID: {id}</p>
    <p>Имя: {name}</p>
    <p>Фамилия: {surname}</p>
    <p>Возраст: {age}</p>
    <button onClick={() => setIsBanned(!isBanned)}>
      {isBanned ? 'Разбанить' : 'Забанить'}
    </button>
  </div>
}
export default User