import { useState } from 'react'

function Task67() {
  const [city, setCity] = useState('')
  
  return <div>
    <select value={city} onChange={(e) => setCity(e.target.value)}>
      <option value="">Выберите город</option>
      <option value="Москва">Москва</option>
      <option value="СПб">Санкт-Петербург</option>
      <option value="Казань">Казань</option>
      <option value="Новосибирск">Новосибирск</option>
    </select>
    <p>Вы выбрали: {city}</p>
  </div>
}
export default Task67