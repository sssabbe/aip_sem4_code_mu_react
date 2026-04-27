function Task25() {
  const isAuth = false
  
  return <div>
    {!isAuth && <p>пожалуйста, авторизуйтесь</p>}
  </div>
}
export default Task25