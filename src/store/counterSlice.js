import { createSlice } from '@reduxjs/toolkit'

// A "slice" = a piece of your global state + its actions together
const counterSlice = createSlice({
  name: 'counter',          // name of this slice
  initialState: { value: 0 }, // starting state
  reducers: {
    // Each key here becomes an ACTION you can dispatch
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
    incrementByAmount: (state, action) => { state.value += action.payload },
  },
})

// Export actions so components can dispatch them
export const { increment, decrement, incrementByAmount } = counterSlice.actions

// Export reducer so the store can use it
export default counterSlice.reducer
