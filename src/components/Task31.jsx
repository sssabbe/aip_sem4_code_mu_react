function Task31() {
  const handleClick = (event) => {
    console.log(event.target)
  }
  
  return <button onClick={handleClick}>Кнопка</button>
}
export default Task31