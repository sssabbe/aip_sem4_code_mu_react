// Добавление объекта в массив: [...arr, newObj]

function Task79() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }
  ])
  
  const addUser = () => setUsers([...users, { id: 3, name: 'Bob' }])
  
  return <div>
    {users.map(u => <p key={u.id}>{u.name}</p>)}
    <button onClick={addUser}>Добавить пользователя</button>
  </div>
}
export default Task79