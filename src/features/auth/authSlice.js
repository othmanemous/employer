import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

// Helper pour normaliser les messages d'erreur
const extractErrorMessage = (err) => {
  return (
    err?.response?.data?.message ||
    (typeof err?.response?.data === 'string' && err.response.data) ||
    (err?.response?.data && typeof err.response.data === 'object' && JSON.stringify(err.response.data)) ||
    err?.message ||
    'Erreur inconnue'
  )
}

// ✅ Helper pour normaliser les URLs (image, CV)
const normalizeUserUrls = (user) => {
  if (!user) return user
  const base = process.env.REACT_APP_API_URL || 'http://localhost:5000'
  const safeUser = { ...user }

  if (safeUser.imageUrl && typeof safeUser.imageUrl === 'string' && safeUser.imageUrl.startsWith('/')) {
    safeUser.imageUrl = `${base}${safeUser.imageUrl}`
  }
  if (safeUser.cvUrl && typeof safeUser.cvUrl === 'string' && safeUser.cvUrl.startsWith('/')) {
    safeUser.cvUrl = `${base}${safeUser.cvUrl}`
  }

  return safeUser
}

// login thunk — utilise /auth/login
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/login', credentials)
      const { user, token } = res.data
      if (token) localStorage.setItem('token', token)
      const safeUser = normalizeUserUrls(user)
      if (safeUser) localStorage.setItem('user', JSON.stringify(safeUser))
      return safeUser
    } catch (err) {
      const message = extractErrorMessage(err)
      return rejectWithValue(message)
    }
  }
)

// register thunk — multipart ou Cloudinary
export const register = createAsyncThunk(
  'auth/register',
  async (payload, { rejectWithValue }) => {
    try {
      const useCloud = process.env.REACT_APP_USE_CLOUDINARY === 'true'

      if (useCloud) {
        // Upload vers Cloudinary
        const uploadToCloud = async (file) => {
          if (!file) return null
          const form = new FormData()
          form.append('file', file)
          form.append('upload_preset', process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET)
          const cloudUrl = `https://api.cloudinary.com/v1_1/${process.env.REACT_APP_CLOUDINARY_CLOUD_NAME}/upload`
          const r = await fetch(cloudUrl, { method: 'POST', body: form })
          const j = await r.json()
          return j.secure_url || null
        }

        const imageUrl = await uploadToCloud(payload.imageFile)
        const cvUrl = await uploadToCloud(payload.cvFile)

        const body = {
          username: payload.username,
          email: payload.email,
          password: payload.password,
          nom: payload.nom,
          prenom: payload.prenom,
          phone: payload.phone,
          diplome: payload.diplome,
          ville: payload.ville,
          imageUrl,
          cvUrl,
        }

        const res = await api.post('/auth/register', body)
        const { user, token } = res.data
        if (token) localStorage.setItem('token', token)
        const safeUser = normalizeUserUrls(user)
        if (safeUser) localStorage.setItem('user', JSON.stringify(safeUser))
        return safeUser
      } else {
        // Upload local via multipart/form-data
        const form = new FormData()
        const fields = ['username','email','password','nom','prenom','phone','diplome','ville']
        fields.forEach(f => { if (payload[f] !== undefined && payload[f] !== null) form.append(f, payload[f]) })
        if (payload.imageFile) form.append('image', payload.imageFile)
        if (payload.cvFile) form.append('cv', payload.cvFile)

        const res = await api.post('/auth/register', form, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        const { user, token } = res.data
        if (token) localStorage.setItem('token', token)
        const safeUser = normalizeUserUrls(user)
        if (safeUser) localStorage.setItem('user', JSON.stringify(safeUser))
        return safeUser
      }
    } catch (err) {
      const message = extractErrorMessage(err)
      return rejectWithValue(message)
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: { 
    user: JSON.parse(localStorage.getItem('user')) || null,
    status: 'idle', 
    error: null 
  },
  reducers: {
    logout: (state) => {
      state.user = null
      state.status = 'idle'
      state.error = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
    setUser: (state, action) => { 
      state.user = normalizeUserUrls(action.payload) 
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (s) => { s.status = 'loading'; s.error = null })
      .addCase(login.fulfilled, (s, a) => { s.status = 'succeeded'; s.user = a.payload })
      .addCase(login.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error?.message })
      .addCase(register.pending, (s) => { s.status = 'loading'; s.error = null })
      .addCase(register.fulfilled, (s, a) => { s.status = 'succeeded'; s.user = a.payload })
      .addCase(register.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error?.message })
  }
})

export const { logout, setUser } = authSlice.actions
export default authSlice.reducer
