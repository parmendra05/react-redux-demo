import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// createAsyncThunk = handles async actions (API calls, loading, errors)
export const fetchUser = createAsyncThunk('user/fetchUser', async (userId) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
  return res.json()
})

const userSlice = createSlice({
  name: 'user',
  initialState: { data: null, loading: false, error: null },
  reducers: {
    clearUser: (state) => { state.data = null },
  },
  // extraReducers handles the 3 states of an async thunk: pending / fulfilled / rejected
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending,   (state) => { state.loading = true; state.error = null })
      .addCase(fetchUser.fulfilled, (state, action) => { state.loading = false; state.data = action.payload })
      .addCase(fetchUser.rejected,  (state) => { state.loading = false; state.error = 'Failed to fetch' })
  },
})

export const { clearUser } = userSlice.actions
export default userSlice.reducer
