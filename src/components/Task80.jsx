// Изменение объекта в массиве: arr.map(item => item.id === id ? {...item, ...changes} : item)

function Task80() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John', age: 30 },
    { id: 2, name: 'Jane', age: 25 }
  ])
  
  const updateAge = () => setUsers(users.map(u => 
    u.id === 1 ? { ...u, age: 31 } : u
  ))
  
  return <div>
    {users.map(u => <p key={u.id}>{u.name} - {u.age}</p>)}
    <button onClick={updateAge}>Увеличить возраст John</button>
  </div>
}
export default Task80