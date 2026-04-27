import { useState } from 'react'

function Task54() {
  const [fahrenheit, setFahrenheit] = useState('')
  const celsius = fahrenheit ? ((Number(fahrenheit) - 32) * 5 / 9).toFixed(1) : ''
  
  return <div>
    <input value={fahrenheit} onChange={(e) => setFahrenheit(e.target.value)} placeholder="°F" />
    <p>°C: {celsius}</p>
  </div>
}
export default Task54