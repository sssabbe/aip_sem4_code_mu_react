import { useState } from 'react'

function Task73() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9])
  
  const handleChange = (index, value) => {
    const newNumbers = [...numbers]
    newNumbers[index] = Number(value) || 0
    setNumbers(newNumbers)
  }
  
  const average = numbers.reduce((a, b) => a + b, 0) / numbers.length
  
  return <div>
    {numbers.map((num, i) => (
      <input key={i} type="number" value={num} onChange={(e) => handleChange(i, e.target.value)} />
    ))}
    <p>Среднее арифметическое: {average}</p>
  </div>
}
export default Task73