# 🧠 Redux & Redux Toolkit — Beginner's Guide

> You already know **React Context**. This guide teaches you **Redux** by comparing it to what you already know.
> No confusing jargon — just simple words, real examples, and clear steps.

---

## 📚 Table of Contents

- [What is Redux?](#-what-is-redux)
- [Redux vs React Context](#-redux-vs-react-context)
- [Key Concepts (Plain English)](#-key-concepts-plain-english)
- [Project Structure](#-project-structure)
- [How to Run](#-how-to-run)
- [Example 1 — Counter (Basics)](#-example-1--counter-basics)
- [Example 2 — Todos (Array State + Payload)](#-example-2--todos-array-state--payload)
- [Example 3 — Async API Call](#-example-3--async-api-call)
- [The Full Data Flow (How Redux Works)](#-the-full-data-flow-how-redux-works)
- [Cheat Sheet](#-cheat-sheet)

---

## 🤔 What is Redux?

Imagine your app has **many components** that all need to share the same data — like a logged-in user's name, a shopping cart, or a counter.

- With **useState** → each component has its own private data
- With **React Context** → you can share data, but it gets messy with complex updates
- With **Redux** → you have **one big safe** (called the Store) that holds ALL your data, and every component can read from it or update it in a controlled way

**Redux Toolkit (RTK)** is the modern, easier way to write Redux — less code, less boilerplate, same power.

---

## ⚖️ Redux vs React Context

| | React Context | Redux Toolkit |
|---|---|---|
| Best for | Simple sharing (theme, language) | Complex state (carts, users, lists) |
| Updates | Can cause unnecessary re-renders | Optimized, only re-renders what changed |
| DevTools | ❌ | ✅ Time-travel debugging |
| Async (API calls) | Manual with useEffect | Built-in with `createAsyncThunk` |
| Learning curve | Easy | Medium (but RTK makes it much simpler) |

**Rule of thumb:**
- Small app or simple shared state → use Context
- Medium/large app or complex updates → use Redux Toolkit

---

## 🧩 Key Concepts

These are the 6 words you MUST understand. Everything else is just details.

### 1. 🏦 Store
- Think of it as a **bank vault** — one place that holds ALL your app's state
- There is only **one store** in your entire app
- Every component can read from it

```
Store = {
  counter: { value: 0 },
  todos:   [ ],
  user:    { data: null, loading: false }
}
```

### 2. 🍕 Slice
- A **slice** is just one piece of the store (like one slice of a pizza)
- It contains: the **initial state** + all the **functions** that can change it
- You create one slice per "feature" (counter slice, todos slice, user slice)

### 3. ⚡ Action
- An **action** is just a message you send to say *"hey, something happened!"*
- Example: `increment()`, `addTodo("Buy milk")`, `fetchUser(1)`
- It has a **type** (what happened) and optionally a **payload** (extra data)

### 4. 🔧 Reducer
- A **reducer** is the function that receives the action and **decides how to update the state**
- In RTK, you write reducers inside `createSlice` — they look like normal functions
- You never call a reducer directly — Redux calls it for you

### 5. 📤 Dispatch
- **Dispatch** means *"send this action to the store"*
- You use the `useDispatch()` hook to get the dispatch function
- Think of it like calling a function that says *"please update the state!"*

### 6. 👁️ Selector (useSelector)
- **useSelector** lets a component **read data from the store**
- It's like a subscritpion — whenever that data changes, your component re-renders
- You pick exactly what piece of state you need

---

## 📁 Project Structure

```
src/
├── store/
│   ├── store.js          ← Creates the Redux store (combines all slices)
│   ├── counterSlice.js   ← Slice for the counter feature
│   ├── todosSlice.js     ← Slice for the todos feature
│   └── userSlice.js      ← Slice for async API call feature
│
├── examples/
│   ├── CounterExample.jsx  ← Example 1: Basics
│   ├── TodosExample.jsx    ← Example 2: Array state + payload
│   └── UserExample.jsx     ← Example 3: Async / API call
│
├── App.jsx    ← Tab navigation between examples
└── main.jsx   ← Wraps the app with <Provider> (gives store to all components)
```

---

## 🚀 How to Run

**Step 1** — Install dependencies
```bash
npm install
```

**Step 2** — Start the app
```bash
npm run dev
```

**Step 3** — Open your browser at `http://localhost:5173`

You will see **3 tabs**, one for each example. Click through them to learn!

> 💡 **Tip:** Install the [Redux DevTools Extension](https://chromewebstore.google.com/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd) for Chrome.
> It lets you see your store's state live and even "time-travel" back to previous states!

---

## 📦 Example 1 — Counter (Basics)

> **Goal:** Understand the core building blocks — Store, Slice, Action, Dispatch, useSelector

### Files involved:
- `src/store/counterSlice.js` — defines the state and actions
- `src/store/store.js` — registers the slice
- `src/examples/CounterExample.jsx` — the UI component

---

### Step 1 — Create a Slice (`counterSlice.js`)

```js
import { createSlice } from '@reduxjs/toolkit'

const counterSlice = createSlice({
  name: 'counter',            // 1. Give it a name
  initialState: { value: 0 }, // 2. Set the starting state
  reducers: {
    // 3. Write functions that change the state
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
    incrementByAmount: (state, action) => { state.value += action.payload },
    //                         ^^^^^^
    //                 action.payload = the extra data you send
  },
})

export const { increment, decrement, incrementByAmount } = counterSlice.actions
export default counterSlice.reducer
```

**What's happening here?**
- `createSlice` creates the slice with a name, starting state, and reducers
- Each function inside `reducers` becomes an **action** you can dispatch
- `action.payload` is the extra data you pass — like `incrementByAmount(10)` → payload is `10`
- You export the **actions** (for components to dispatch) and the **reducer** (for the store)

> ⚠️ Notice we wrote `state.value += 1` directly — normally in plain Redux you can't mutate state like this.
> But RTK uses a library called **Immer** under the hood that makes this safe. It looks like mutation but it's not!

---

### Step 2 — Add to the Store (`store.js`)

```js
import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'

const store = configureStore({
  reducer: {
    counter: counterReducer, // now accessible as state.counter
  },
})

export default store
```

- `configureStore` creates the one big Redux store
- You register each slice's reducer under a key name
- That key name is how you access it: `state.counter.value`

---

### Step 3 — Wrap the app with `<Provider>` (`main.jsx`)

```jsx
import { Provider } from 'react-redux'
import store from './store/store'

<Provider store={store}>
  <App />
</Provider>
```

- `Provider` is like a "wrapper" that makes the store available to every component inside it
- You only do this **once** at the top level — just like Context's Provider
- Without this, `useSelector` and `useDispatch` won't work

---

### Step 4 — Use it in a Component (`CounterExample.jsx`)

```jsx
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, incrementByAmount } from '../store/counterSlice'

function CounterExample() {
  // READ from store
  const count = useSelector((state) => state.counter.value)

  // GET the dispatch function
  const dispatch = useDispatch()

  return (
    <>
      <button onClick={() => dispatch(decrement())}>−</button>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(incrementByAmount(10))}>+10</button>
    </>
  )
}
```

**Breaking it down:**
- `useSelector((state) => state.counter.value)` → reads `value` from the counter slice
- `useDispatch()` → gives you the `dispatch` function
- `dispatch(increment())` → sends the `increment` action to the store
- `dispatch(incrementByAmount(10))` → sends the action with `10` as the payload

**The flow:**
```
Button clicked
  → dispatch(increment())
    → Redux finds the increment reducer in counterSlice
      → state.value goes from 0 to 1
        → useSelector detects the change
          → Component re-renders with new value
```

---

## 📝 Example 2 — Todos (Array State + Payload)

> **Goal:** Learn how to manage a list (array) in Redux and how payload works

### Files involved:
- `src/store/todosSlice.js`
- `src/examples/TodosExample.jsx`

---

### The Slice (`todosSlice.js`)

```js
import { createSlice } from '@reduxjs/toolkit'

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],  // ← starting state is an empty array
  reducers: {

    // ADD: payload = the todo text the user typed
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, done: false })
    },

    // TOGGLE: payload = the id of the todo to flip
    toggleTodo: (state, action) => {
      const todo = state.find(t => t.id === action.payload)
      if (todo) todo.done = !todo.done
    },

    // REMOVE: payload = the id of the todo to delete
    removeTodo: (state, action) => {
      return state.filter(t => t.id !== action.payload)
    },
  },
})

export const { addTodo, toggleTodo, removeTodo } = todosSlice.actions
export default todosSlice.reducer
```

**Key things to notice:**
- `initialState` is just an empty array `[]` — state can be anything (object, array, string, number)
- Every reducer receives `(state, action)` — state is the current list, action carries the payload
- `addTodo` uses `state.push()` — direct mutation, safe because of Immer ✅
- `removeTodo` uses `return state.filter()` — returns a new array, also works ✅
- Both styles (mutate OR return new) are valid in RTK

---

### The Component (`TodosExample.jsx`)

```jsx
// Dispatching with a payload:
dispatch(addTodo("Buy milk"))
//               ^^^^^^^^^^
//               This becomes action.payload inside addTodo reducer

dispatch(toggleTodo(todo.id))
//                  ^^^^^^^
//                  This becomes action.payload inside toggleTodo reducer
```

**What is payload?**
- Payload = the extra information you send along with an action
- Think of an action like a letter: the action type says *what happened*, the payload says *the details*
- Example: `addTodo("Buy milk")` → type is `"todos/addTodo"`, payload is `"Buy milk"`

---

## 🌐 Example 3 — Async API Call

> **Goal:** Learn how to fetch data from an API and handle loading/error states

### Files involved:
- `src/store/userSlice.js`
- `src/examples/UserExample.jsx`

---

### The Problem with Async in Redux

Redux reducers must be **pure functions** — no side effects, no API calls allowed inside them.

So where do you put your `fetch()` call? The answer is a **Thunk** — a special function that runs async code and then dispatches actions when done.

RTK gives you `createAsyncThunk` to make this easy.

---

### The Slice (`userSlice.js`)

```js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Step 1: Create the async thunk (this is where the API call lives)
export const fetchUser = createAsyncThunk(
  'user/fetchUser',     // action name (just a string label)
  async (userId) => {   // the async function — userId is the argument you pass
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    return res.json()   // whatever you return here becomes action.payload in fulfilled
  }
)

// Step 2: Create the slice
const userSlice = createSlice({
  name: 'user',
  initialState: { data: null, loading: false, error: null },
  reducers: {
    clearUser: (state) => { state.data = null },
  },
  // Step 3: Handle the 3 automatic states of the async thunk
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true   // ⏳ API call started
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload  // ✅ API call succeeded — payload = the user data
      })
      .addCase(fetchUser.rejected, (state) => {
        state.loading = false
        state.error = 'Failed to fetch'  // ❌ API call failed
      })
  },
})

export const { clearUser } = userSlice.actions
export default userSlice.reducer
```

**The 3 automatic states — explained:**

When you dispatch `fetchUser(1)`, Redux Toolkit automatically dispatches 3 actions in sequence:

```
dispatch(fetchUser(1))
  │
  ├─ 1. fetchUser.pending    → loading = true  (request is on its way)
  │
  ├─ 2. fetchUser.fulfilled  → loading = false, data = result  (success!)
  │   OR
  └─ 3. fetchUser.rejected   → loading = false, error = message  (something went wrong)
```

**Why `extraReducers` instead of `reducers`?**
- `reducers` is for actions you create yourself inside the slice
- `extraReducers` is for actions that come from **outside** the slice — like `createAsyncThunk`

---

### The Component (`UserExample.jsx`)

```jsx
const { data, loading, error } = useSelector((state) => state.user)
const dispatch = useDispatch()

// Dispatching the async thunk — works exactly like a normal action!
dispatch(fetchUser(1))  // 1 is passed as userId to the thunk
```

**The UI logic:**
```jsx
{loading && <p>⏳ Loading...</p>}   // show spinner while waiting
{error   && <p>❌ {error}</p>}      // show error if something went wrong
{data    && <p>👤 {data.name}</p>}  // show data when it arrives
```

This pattern (loading / error / data) is the standard way to handle API calls in Redux.

---

## 🔄 The Full Data Flow (How Redux Works)

Here is the complete picture of how data flows in Redux — memorize this!

```
┌─────────────────────────────────────────────────────────────┐
│                         REDUX STORE                         │
│                                                             │
│   state = { counter: {value:0}, todos: [], user: {...} }   │
└──────────────────────────┬──────────────────────────────────┘
                           │  useSelector reads state
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                       COMPONENT (UI)                        │
│                                                             │
│   const count = useSelector(state => state.counter.value)  │
│   const dispatch = useDispatch()                           │
│                                                             │
│   <button onClick={() => dispatch(increment())}>+</button> │
└──────────────────────────┬──────────────────────────────────┘
                           │  dispatch(action)
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                          ACTION                             │
│                                                             │
│   { type: 'counter/increment', payload: undefined }        │
└──────────────────────────┬──────────────────────────────────┘
                           │  sent to
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                         REDUCER                             │
│                                                             │
│   increment: (state) => { state.value += 1 }               │
└──────────────────────────┬──────────────────────────────────┘
                           │  updates
                           ▼
                    STORE gets new state
                    → useSelector detects change
                    → Component re-renders ✅
```

---

## 📋 Cheat Sheet

### Setting Up Redux (do this once)

```bash
npm install @reduxjs/toolkit react-redux
```

| What | Code |
|------|------|
| Create a slice | `createSlice({ name, initialState, reducers })` |
| Create the store | `configureStore({ reducer: { sliceName: sliceReducer } })` |
| Provide store to app | Wrap `<App>` with `<Provider store={store}>` |

### Using Redux in Components

| What | Hook | Example |
|------|------|---------|
| Read from store | `useSelector` | `useSelector(state => state.counter.value)` |
| Send an action | `useDispatch` | `dispatch(increment())` |
| Send data with action | payload | `dispatch(addTodo("Buy milk"))` |
| Async API call | `createAsyncThunk` | `dispatch(fetchUser(1))` |

### Redux Toolkit Functions

| Function | What it does |
|----------|-------------|
| `createSlice` | Creates a slice with state + reducers + actions in one go |
| `configureStore` | Creates the Redux store |
| `createAsyncThunk` | Handles async actions (API calls) |
| `useSelector` | React hook to read from the store |
| `useDispatch` | React hook to dispatch actions |

### Coming from React Context?

| React Context | Redux Toolkit |
|---------------|---------------|
| `createContext` | `createSlice` |
| `useContext` | `useSelector` |
| `value` on Provider | `store` on Provider |
| `setState` | `dispatch(action)` |
| Multiple contexts | Multiple slices, one store |

---

## 🎓 What to Learn Next

Once you are comfortable with this project, explore these topics in order:

1. **Redux DevTools** — inspect your state live in the browser
2. **RTK Query** — Redux Toolkit's built-in way to fetch and cache API data (replaces `createAsyncThunk` for most cases)
3. **Selectors with `createSelector`** — compute derived data from the store efficiently
4. **Middleware** — intercept actions before they reach the reducer (logging, analytics, etc.)

---

> 💬 **Remember:** Redux is just a pattern. State goes in → actions come out → reducers update state → UI re-renders.
> Once that click, everything else is just details.
