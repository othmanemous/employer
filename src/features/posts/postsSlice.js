import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/posts')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message)
  }
})

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (s) => { s.status = 'loading' })
      .addCase(fetchPosts.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload })
      .addCase(fetchPosts.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error.message })
  }
})

export default postsSlice.reducer
