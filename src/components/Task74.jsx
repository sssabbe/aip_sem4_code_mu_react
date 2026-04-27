import { useState } from 'react'

function Task74() {
  const [date, setDate] = useState({ year: 2025, month: 12, day: 31 })
  
  const getDayOfWeek = () => {
    const d = new Date(date.year, date.month - 1, date.day)
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
    return days[d.getDay()]
  }
  
  return <div>
    <p>Год: {date.year}, Месяц: {date.month}, День: {date.day}</p>
    <p>День недели: {getDayOfWeek()}</p>
  </div>
}
export default Task74