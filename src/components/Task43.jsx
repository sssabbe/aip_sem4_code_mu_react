import { nanoid } from 'nanoid'
import { v4 as uuidv4 } from 'uuid'

function Task43() {
  return <div>
    <p>nanoid: {nanoid()}</p>
    <p>uuid: {uuidv4()}</p>
  </div>
}
export default Task43