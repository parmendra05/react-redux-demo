import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, toggleTodo, removeTodo } from '../store/todosSlice'

export default function TodosExample() {
  const todos = useSelector((state) => state.todos)
  const dispatch = useDispatch()
  const [input, setInput] = useState('')

  const handleAdd = () => {
    if (!input.trim()) return
    dispatch(addTodo(input))   // payload = input text
    setInput('')
  }

  return (
    <div className="example-card">
      <h2>📝 Example 2 — Todos (Array State)</h2>
      <p className="concept">
        <strong>Concepts:</strong> <code>action.payload</code>, managing arrays in state
      </p>
      <ul className="doc">
        <li>📤 <strong>payload</strong> — the data you attach to an action (like a parameter)</li>
        <li>✅ RTK lets you <strong>mutate state directly</strong> in reducers (uses Immer under the hood)</li>
        <li>🔁 You can <strong>return a new array</strong> OR mutate — both work in RTK</li>
      </ul>

      <div className="todo-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Add a todo..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <span onClick={() => dispatch(toggleTodo(todo.id))}>{todo.text}</span>
            <button onClick={() => dispatch(removeTodo(todo.id))}>🗑</button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p className="empty">No todos yet. Add one above!</p>}
    </div>
  )
}
