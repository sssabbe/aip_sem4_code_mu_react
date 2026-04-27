import { useState } from 'react'

function Task59() {
  const [num, setNum] = useState('')
  const [sum, setSum] = useState(null)
  
  const getDigitsSum = () => {
    const sumDigits = String(num).split('').reduce((acc, digit) => acc + Number(digit), 0)
    setSum(sumDigits)
  }
  
  return <div>
    <input value={num} onChange={(e) => setNum(e.target.value)} onBlur={getDigitsSum} />
    <p>{sum}</p>
  </div>
}
export default Task59