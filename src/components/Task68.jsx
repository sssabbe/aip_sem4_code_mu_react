import { useState } from 'react'

function Task68() {
  const [city, setCity] = useState('')
  const cities = ['Москва', 'Санкт-Петербург', 'Казань', 'Новосибирск', 'Екатеринбург']
  
  return <div>
    <select value={city} onChange={(e) => setCity(e.target.value)}>
      <option value="">Выберите город</option>
      {cities.map(c => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
    <p>Вы выбрали: {city}</p>
  </div>
}
export default Task68