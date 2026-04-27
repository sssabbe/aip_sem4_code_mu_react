function Task33() {
  function showMessage(msg, event) {
    console.log(msg, event)
  }
  
  return <button onClick={(e) => showMessage('Привет', e)}>Кнопка</button>
}
export default Task33