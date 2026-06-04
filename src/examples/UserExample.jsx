import { useSelector, useDispatch } from 'react-redux'
import { fetchUser, clearUser } from '../store/userSlice'

export default function UserExample() {
  const { data, loading, error } = useSelector((state) => state.user)
  const dispatch = useDispatch()

  return (
    <div className="example-card">
      <h2>🌐 Example 3 — Async (API Call)</h2>
      <p className="concept">
        <strong>Concepts:</strong> <code>createAsyncThunk</code>, <code>extraReducers</code>, loading states
      </p>
      <ul className="doc">
        <li>⏳ <strong>createAsyncThunk</strong> — handles async work (fetch, axios, etc.)</li>
        <li>🔄 It auto-creates 3 actions: <code>pending</code> → <code>fulfilled</code> → <code>rejected</code></li>
        <li>🏗 <strong>extraReducers</strong> — where you handle those 3 states in your slice</li>
        <li>🎯 This is the RTK way to replace Redux middleware like redux-thunk / redux-saga</li>
      </ul>

      <div className="user-buttons">
        {[1, 2, 3].map((id) => (
          <button key={id} onClick={() => dispatch(fetchUser(id))}>
            Fetch User {id}
          </button>
        ))}
        <button className="btn-secondary" onClick={() => dispatch(clearUser())}>Clear</button>
      </div>

      {loading && <p className="status loading">⏳ Loading...</p>}
      {error   && <p className="status error">❌ {error}</p>}
      {data && !loading && (
        <div className="user-card">
          <p>👤 <strong>{data.name}</strong></p>
          <p>📧 {data.email}</p>
          <p>🌍 {data.address?.city}</p>
        </div>
      )}
    </div>
  )
}
