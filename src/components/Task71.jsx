import { useState } from 'react'

function Task71() {
  const [lang, setLang] = useState('')
  
  return <div>
    <label><input type="radio" value="Python" checked={lang === 'Python'} onChange={(e) => setLang(e.target.value)} /> Python</label>
    <label><input type="radio" value="JavaScript" checked={lang === 'JavaScript'} onChange={(e) => setLang(e.target.value)} /> JavaScript</label>
    <label><input type="radio" value="Java" checked={lang === 'Java'} onChange={(e) => setLang(e.target.value)} /> Java</label>
    <label><input type="radio" value="C++" checked={lang === 'C++'} onChange={(e) => setLang(e.target.value)} /> C++</label>
    <p>{lang === 'JavaScript' ? 'Отличный выбор! JavaScript - прекрасный язык!' : lang ? `Вы выбрали ${lang}` : 'Выберите язык'}</p>
  </div>
}
export default Task71