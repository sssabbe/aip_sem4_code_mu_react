// Удаление объекта из массива: arr.filter(item => item.id !== id)

function Task81() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' },
    { id: 3, name: 'Bob' }
  ])
  
  const removeUser = (id) => setUsers(users.filter(u => u.id !== id))
  
  return <div>
    {users.map(u => (
      <div key={u.id}>
        {u.name} <button onClick={() => removeUser(u.id)}>Удалить</button>
      </div>
    ))}
  </div>
}
export default Task81