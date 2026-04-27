function Task32() {
  // Код вызывает функцию greet сразу при рендере, а не по клику
  // Правильно: onClick={() => greet('Привет')}
  return <button onClick={greet('Привет')}>Кнопка</button>
}
export default Task32