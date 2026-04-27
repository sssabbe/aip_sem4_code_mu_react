function Task39() {
  const arr = ['a', 'b', 'c', 'd', 'e']
  
  return <ul>
    {arr.map((item) => <li key={item}>{item}</li>)}
  </ul>
}
export default Task39