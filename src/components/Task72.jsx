function Task72() {
  return <div>
    <input type="text" autoFocus placeholder="Автофокус" />
    <input type="text" autoComplete="off" placeholder="Без автозаполнения" />
    <input type="text" disabled placeholder="Отключенный инпут" />
    <input type="text" readOnly value="Только для чтения" />
    <input type="text" required placeholder="Обязательное поле" />
    <input type="text" maxLength={10} placeholder="Максимум 10 символов" />
    <input type="number" min={0} max={100} placeholder="От 0 до 100" />
  </div>
}
export default Task72