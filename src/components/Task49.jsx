import { useState } from 'react'

function Task49() {
  const [isBanned, setIsBanned] = useState(false)
  
  return <div>
    <p>{isBanned ? 'Пользователь забанен' : 'Пользователь активен'}</p>
    {isBanned && <button onClick={() => setIsBanned(false)}>Разбанить</button>}
    {!isBanned && <button onClick={() => setIsBanned(true)}>Забанить</button>}
  </div>
}
export default Task49