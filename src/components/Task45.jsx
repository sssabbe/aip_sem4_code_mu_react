import uuid from 'react-uuid'

function Task45() {
  const id = () => uuid()
  
  return <div>ID: {id()}</div>
}
export default Task45