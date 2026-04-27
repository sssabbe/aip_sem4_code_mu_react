function Task23() {
  const age = 19
  
  return <div>
    {age > 18 ? <p>Доступ разрешен</p> : <p>Доступ запрещен</p>}
  </div>
}
export default Task23