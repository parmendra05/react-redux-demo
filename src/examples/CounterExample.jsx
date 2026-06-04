import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount } from '../store/counterSlice'

// useSelector  → reads data FROM the store
// useDispatch  → sends actions TO the store

export default function CounterExample() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="example-card">
      <h2>📦 Example 1 — Counter (Basics)</h2>
      <p className="concept">
        <strong>Concepts:</strong> <code>createSlice</code>, <code>useSelector</code>, <code>useDispatch</code>
      </p>
      <ul className="doc">
        <li>🔵 <strong>Store</strong> — one central place that holds your state</li>
        <li>🟢 <strong>Slice</strong> — a piece of that store (like a useState but global)</li>
        <li>🟡 <strong>Action</strong> — a message you send to change the state</li>
        <li>🔴 <strong>Reducer</strong> — the function that decides how state changes</li>
        <li>🟣 <code>useSelector</code> — like reading from the store</li>
        <li>⚪ <code>useDispatch</code> — like writing to the store</li>
      </ul>
      <div className="counter-ui">
        <button onClick={() => dispatch(decrement())}>−</button>
        <span className="count">{count}</span>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
      <button className="btn-secondary" onClick={() => dispatch(incrementByAmount(10))}>
        +10 (payload example)
      </button>
    </div>
  )
}
