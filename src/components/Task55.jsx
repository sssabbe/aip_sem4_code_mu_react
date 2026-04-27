import { useState } from 'react'

function Task55() {
  const [nums, setNums] = useState([0, 0, 0, 0, 0])
  
  const handleChange = (index, value) => {
    const newNums = [...nums]
    newNums[index] = Number(value) || 0
    setNums(newNums)
  }
  
  const average = nums.reduce((a, b) => a + b, 0) / nums.length
  
  return <div>
    {nums.map((num, i) => (
      <input key={i} type="number" value={num} onChange={(e) => handleChange(i, e.target.value)} />
    ))}
    <p>Среднее: {average}</p>
  </div>
}
export default Task55