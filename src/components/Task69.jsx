import { useState } from 'react'

function Task69() {
  const [group, setGroup] = useState('')
  const groups = [
    { value: '0-12', label: 'от 0 до 12 лет' },
    { value: '13-17', label: 'от 13 до 17 лет' },
    { value: '18-25', label: 'от 18 до 25 лет' },
    { value: '25+', label: 'старше 25 лет' }
  ]
  
  return <div>
    <select value={group} onChange={(e) => setGroup(e.target.value)}>
      <option value="">Выберите возрастную группу</option>
      {groups.map(g => (
        <option key={g.value} value={g.value}>{g.label}</option>
      ))}
    </select>
    <p>Вы выбрали: {group && groups.find(g => g.value === group)?.label}</p>
  </div>
}
export default Task69