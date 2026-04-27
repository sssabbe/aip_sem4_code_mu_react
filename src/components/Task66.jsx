import { useState } from 'react'

function Task66() {
  const [isVisible, setIsVisible] = useState(false)
  
  return <div>
    <label>
      <input type="checkbox" checked={isVisible} onChange={(e) => setIsVisible(e.target.checked)} />
      Показать абзац
    </label>
    {isVisible && <p>Текст абзаца</p>}
  </div>
}
export default Task66