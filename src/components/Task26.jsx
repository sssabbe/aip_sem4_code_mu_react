function Task26() {
  function getDigitsSum(num) {
    return String(num).split('').reduce((sum, digit) => sum + Number(digit), 0)
  }
  
  return <div>{getDigitsSum(123)}</div>
}
export default Task26