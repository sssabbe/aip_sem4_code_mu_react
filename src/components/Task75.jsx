import { useState } from 'react'

function Task75() {
  const [date, setDate] = useState({ year: 2025, month: 12, day: 31 })
  
  const handleChange = (field, value) => {
    setDate({ ...date, [field]: Number(value) })
  }
  
  const getDayOfWeek = () => {
    const d = new Date(date.year, date.month - 1, date.day)
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
    return days[d.getDay()]
  }
  
  return <div>
    <input type="number" value={date.year} onChange={(e) => handleChange('year', e.target.value)} placeholder="Год" />
    <input type="number" value={date.month} onChange={(e) => handleChange('month', e.target.value)} placeholder="Месяц" min={1} max={12} />
    <input type="number" value={date.day} onChange={(e) => handleChange('day', e.target.value)} placeholder="День" min={1} max={31} />
    <p>Год: {date.year}, Месяц: {date.month}, День: {date.day}</p>
    <p>День недели: {getDayOfWeek()}</p>
  </div>
}
export default Task75