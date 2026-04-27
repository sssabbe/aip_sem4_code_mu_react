import { useState } from 'react'

function Task63() {
  const [isChecked, setIsChecked] = useState(false)
  const [message, setMessage] = useState('')
  
  const handleClick = () => {
    setMessage(isChecked ? 'Здравствуйте!' : 'До свидания!')
  }
  
  return <div>
    <input type="checkbox" checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} />
    <button onClick={handleClick}>Показать</button>
    <p>{message}</p>
  </div>
}
export default Task63