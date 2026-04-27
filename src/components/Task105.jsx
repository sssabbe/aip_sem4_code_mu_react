import { useState } from 'react'

function Task105() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState('all')
  const [nextId, setNextId] = useState(1)

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: nextId, text: newTask.trim(), completed: false }])
      setNewTask('')
      setNextId(nextId + 1)
    }
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const activeCount = tasks.filter(t => !t.completed).length

  return <div>
    <h2>Чеклист</h2>
    <div>
      <input value={newTask} onChange={(e) => setNewTask(e.target.value)} onKeyUp={(e) => e.key === 'Enter' && addTask()} />
      <button onClick={addTask}>Добавить</button>
    </div>
    <ul>
      {filteredTasks.map(task => (
        <li key={task.id}>
          <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</span>
          <button onClick={() => deleteTask(task.id)}>Удалить</button>
        </li>
      ))}
    </ul>
    <div>
      <button onClick={() => setFilter('all')}>Все</button>
      <button onClick={() => setFilter('active')}>Активные</button>
      <button onClick={() => setFilter('completed')}>Выполненные</button>
    </div>
    <p>Осталось: {activeCount}</p>
  </div>
}

export default Task105