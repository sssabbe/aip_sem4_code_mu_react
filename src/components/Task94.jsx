import { useState } from 'react'

function Task94() {
  const [products, setProducts] = useState([
    { id: 1, name: 'Товар 1', shortDesc: 'Краткое описание 1', fullDesc: 'Полное описание товара 1' },
    { id: 2, name: 'Товар 2', shortDesc: 'Краткое описание 2', fullDesc: 'Полное описание товара 2' },
    { id: 3, name: 'Товар 3', shortDesc: 'Краткое описание 3', fullDesc: 'Полное описание товара 3' }
  ])
  const [visibleFull, setVisibleFull] = useState({})
  
  const toggleFull = (id) => {
    setVisibleFull({ ...visibleFull, [id]: !visibleFull[id] })
  }
  
  return <div>
    {products.map(product => (
      <div key={product.id}>
        <p>{product.name}: {product.shortDesc}</p>
        {visibleFull[product.id] && <p style={{ color: 'gray' }}>{product.fullDesc}</p>}
        <button onClick={() => toggleFull(product.id)}>
          {visibleFull[product.id] ? 'Скрыть' : 'Показать'} полное описание
        </button>
      </div>
    ))}
  </div>
}
export default Task94