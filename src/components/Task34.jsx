function Task34() {
  function showMessage(event, msg) {
    console.log(event, msg)
  }
  
  return <button onClick={(e) => showMessage(e, 'Привет')}>Кнопка</button>
}
export default Task34