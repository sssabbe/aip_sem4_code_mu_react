// Добавление в конец: [...arr, newItem]
// Добавление в начало: [newItem, ...arr]
// Добавление в середину: [...arr.slice(0, index), newItem, ...arr.slice(index)]

function Task76() {
  const [arr, setArr] = useState([1, 2, 3])
  
  const addToEnd = () => setArr([...arr, 4])
  const addToStart = () => setArr([5, ...arr])
  const addToMiddle = () => setArr([...arr.slice(0, 2), 99, ...arr.slice(2)])
  
  return <div>{arr.join(', ')}<br />
    <button onClick={addToEnd}>Добавить в конец</button>
    <button onClick={addToStart}>Добавить в начало</button>
    <button onClick={addToMiddle}>Добавить в середину</button>
  </div>
}
export default Task76

// Task77.jsx - изменение элементов
// arr.map((item, i) => i === index ? newValue : item)