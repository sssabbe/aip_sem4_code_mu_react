// Замена элемента по индексу: arr.map((item, i) => i === index ? newValue : item)

function Task77() {
  const [arr, setArr] = useState([10, 20, 30])
  
  const changeSecond = () => setArr(arr.map((item, i) => i === 1 ? 99 : item))
  
  return <div>{arr.join(', ')}<br />
    <button onClick={changeSecond}>Изменить второй элемент на 99</button>
  </div>
}
export default Task77