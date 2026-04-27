function Task37() {
  const items = []
  for (let i = 1; i <= 5; i++) {
    items.push(<li key={i}>{i}</li>)
  }
  
  return <ul>{items}</ul>
}
export default Task37