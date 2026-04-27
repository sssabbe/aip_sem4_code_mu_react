// Удаление по индексу: arr.filter((_, i) => i !== index)

function Task78() {
  const [arr, setArr] = useState([1, 2, 3, 4, 5])
  
  const removeThird = () => setArr(arr.filter((_, i) => i !== 2))
  
  return <div>{arr.join(', ')}<br />
    <button onClick={removeThird}>Удалить третий элемент</button>
  </div>
}
export default Task78