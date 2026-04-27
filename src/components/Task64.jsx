import { useState } from 'react'

function Task64() {
  const [html, setHtml] = useState(false)
  const [css, setCss] = useState(false)
  const [js, setJs] = useState(false)
  
  return <div>
    <label><input type="checkbox" checked={html} onChange={(e) => setHtml(e.target.checked)} /> HTML</label>
    <label><input type="checkbox" checked={css} onChange={(e) => setCss(e.target.checked)} /> CSS</label>
    <label><input type="checkbox" checked={js} onChange={(e) => setJs(e.target.checked)} /> JS</label>
    <p>HTML: {html ? 'знаю' : 'не знаю'}</p>
    <p>CSS: {css ? 'знаю' : 'не знаю'}</p>
    <p>JS: {js ? 'знаю' : 'не знаю'}</p>
  </div>
}
export default Task64