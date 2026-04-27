import { nanoid } from 'nanoid'

function Task46() {
  const id = () => nanoid()
  
  const users = [
    { id: id(), name: 'user1', age: 30 },
    { id: id(), name: 'user2', age: 31 },
    { id: id(), name: 'user3', age: 32 }
  ]
  
  return <ul>
    {users.map(user => (
      <li key={user.id}>
        {user.name} - {user.age}
      </li>
    ))}
  </ul>
}
export default Task46