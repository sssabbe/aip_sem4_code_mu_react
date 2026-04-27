function Employee({ firstName, lastName, middleName, salary }) {
  return <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
    <p>Фамилия: {lastName}</p>
    <p>Имя: {firstName}</p>
    <p>Отчество: {middleName}</p>
    <p>Зарплата: {salary}$</p>
  </div>
}
export default Employee