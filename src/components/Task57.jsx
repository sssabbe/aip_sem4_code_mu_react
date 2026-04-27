import { useState } from 'react'

function Task57() {
  const [date1, setDate1] = useState('')
  const [date2, setDate2] = useState('')
  const [diff, setDiff] = useState(null)
  
  const getDiffDays = () => {
    const d1 = new Date(date1)
    const d2 = new Date(date2)
    const days = Math.abs((d2 - d1) / (1000 * 60 * 60 * 24))
    setDiff(days)
  }
  
  return <div>
    <input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} />
    <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} />
    <button onClick={getDiffDays}>Разница в днях</button>
    <p>{diff}</p>
  </div>
}
export default Task57