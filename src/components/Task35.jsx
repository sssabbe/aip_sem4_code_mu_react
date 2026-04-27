function Task35() {
  function showMessage(msg, event, num) {
    console.log(msg, event, num)
  }
  
  return <button onClick={(e) => showMessage('Привет', e, 10)}>Кнопка</button>
}
export default Task35