import { nanoid } from 'nanoid'

function Task44() {
  const id = () => nanoid()
  
  return <div>ID: {id()}</div>
}
export default Task44