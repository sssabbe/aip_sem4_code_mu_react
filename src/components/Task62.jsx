import { useState } from 'react'

function Task62() {
  const [text, setText] = useState('')
  const [sum, setSum] = useState(0)
  
  const handleChange = (e) => {
    const value = e.target.value
    setText(value)
    const lines = value.split(/\n/)
    let total = 0
    for (const line of lines) {
      const num = Number(line.trim())
      if (!isNaN(num)) total += num
    }
    setSum(total)
  }
  
  return <div>
    <textarea value={text} onChange={handleChange} rows={5} cols={30} placeholder="Введите числа по одному на строке" />
    <p>Сумма: {sum}</p>
  </div>
}
export default Task62