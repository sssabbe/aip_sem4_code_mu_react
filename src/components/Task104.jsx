function User({ user, onEdit }) {
  return <div>
    <p>ID: {user.id}</p>
    <p>Имя: {user.name}</p>
    <p>Фамилия: {user.surname}</p>
    <p>Возраст: {user.age}</p>
    <button onClick={() => onEdit(user)}>Редактировать</button>
  </div>
}
export default User