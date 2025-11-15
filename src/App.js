import React, { useEffect } from 'react'
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import Login from './components/Login'
import CreateAccount from './components/CreateAccount'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import Offers from './components/Offers'
import { fetchOffers } from './features/offers/offersSlice'
import { setUser } from './features/auth/authSlice'
import Profile from './components/Profiles'

export default function App() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user)

  // Charger offres + utilisateur au démarrage
  useEffect(() => {
    dispatch(fetchOffers())

    // Si un token existe → restaurer utilisateur
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    if (token && savedUser) {
      try {
        dispatch(setUser(JSON.parse(savedUser)))
      } catch (e) {
        console.error('Erreur chargement user localStorage', e)
      }
    }
  }, [dispatch])

  // Si pas d'utilisateur connecté → rediriger vers login
  // (protège les pages internes)
  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/create-account" element={<CreateAccount />} />
        {/* Toute autre route redirige vers /login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  // Si utilisateur connecté → afficher app principale
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/offres" element={<Offers />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/create-account" element={<Navigate to="/" replace />} />
        {/* Si route inconnue → page d'accueil */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
