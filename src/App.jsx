import { useState } from 'react'
import CounterExample from './examples/CounterExample'
import TodosExample from './examples/TodosExample'
import UserExample from './examples/UserExample'
import './App.css'

const tabs = [
  { label: '📦 Counter',  component: <CounterExample /> },
  { label: '📝 Todos',    component: <TodosExample /> },
  { label: '🌐 Async',   component: <UserExample /> },
]

export default function App() {
  const [active, setActive] = useState(0)

  return (
    <div className="app">
      <header>
        <h1>Redux Toolkit — Learning Examples</h1>
        <p>From React Context → Redux in 3 simple steps</p>
      </header>

      <nav className="tabs">
        {tabs.map((tab, i) => (
          <button
            key={i}
            className={active === i ? 'tab active' : 'tab'}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main>{tabs[active].component}</main>
    </div>
  )
}
