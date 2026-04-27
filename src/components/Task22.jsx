function Task22() {
  const isAdmin = true
  
  return <div>
    {isAdmin && (
      <div>
        <p>Абзац 1</p>
        <p>Абзац 2</p>
      </div>
    )}
  </div>
}
export default Task22