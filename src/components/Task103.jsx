function User({ user, onDelete }) {
  return <div>
    <p>ID: {user.id}</p>
    <p>Имя: {user.name}</p>
    <p>Фамилия: {user.surname}</p>
    <p>Возраст: {user.age}</p>
    <button onClick={() => onDelete(user.id)}>Удалить</button>
  </div>
}
export default User