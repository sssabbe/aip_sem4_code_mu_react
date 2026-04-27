import { useState } from 'react'

function Task60() {
  const [num, setNum] = useState('')
  const [product, setProduct] = useState(null)
  
  const getDivisorsProduct = () => {
    const n = Number(num)
    let prod = 1
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) prod *= i
    }
    setProduct(prod)
  }
  
  return <div>
    <input value={num} onChange={(e) => setNum(e.target.value)} onBlur={getDivisorsProduct} />
    <p>{product}</p>
  </div>
}
export default Task60