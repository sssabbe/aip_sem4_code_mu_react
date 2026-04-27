import { useState } from 'react'

function Task84() {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5])
  
  const squareItem = (index) => {
    const newNumbers = [...numbers]
    newNumbers[index] = newNumbers[index] * newNumbers[index]
    setNumbers(newNumbers)
  }
  
  return <ul>
    {numbers.map((num, i) => (
      <li key={i} onClick={() => squareItem(i)}>{num}</li>
    ))}
  </ul>
}
export default Task84