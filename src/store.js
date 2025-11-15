import { configureStore } from '@reduxjs/toolkit'
import authReducer from './features/auth/authSlice'
import postsReducer from './features/posts/postsSlice'
import offersReducer from './features/offers/offersSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postsReducer,
    offers: offersReducer,
  },
})

export default store
