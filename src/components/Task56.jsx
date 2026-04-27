import { useState } from 'react'

function Task56() {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [result, setResult] = useState(null)
  
  return <div>
    <input type="number" value={num1} onChange={(e) => setNum1(Number(e.target.value))} />
    <input type="number" value={num2} onChange={(e) => setNum2(Number(e.target.value))} />
    <button onClick={() => setResult(num1 + num2)}>Сумма</button>
    <button onClick={() => setResult(num1 * num2)}>Произведение</button>
    <p>{result}</p>
  </div>
}
export default Task56