import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'
import todosReducer from './todosSlice'
import userReducer from './userSlice'

// The STORE = one big object that holds ALL your app's state
const store = configureStore({
  reducer: {
    counter: counterReducer, // state.counter
    todos: todosReducer,     // state.todos
    user: userReducer,       // state.user
  },
})

export default store
