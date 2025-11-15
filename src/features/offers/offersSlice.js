import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

export const fetchOffers = createAsyncThunk('offers/fetchOffers', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/offers')
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || err.message)
  }
})

const offersSlice = createSlice({
  name: 'offers',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (s) => { s.status = 'loading' })
      .addCase(fetchOffers.fulfilled, (s,a) => { s.status = 'succeeded'; s.items = a.payload })
      .addCase(fetchOffers.rejected, (s,a) => { s.status = 'failed'; s.error = a.payload || a.error.message })
  }
})

export default offersSlice.reducer
