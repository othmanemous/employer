import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'

export default function Navbar(){
  const user = useSelector(s => s.auth.user)
  const dispatch = useDispatch()

  // ✅ Helper pour obtenir l'image du user (corrige les chemins relatifs)
  const getUserImageSrc = (user) => {
    const base = process.env.REACT_APP_API_URL || 'http://localhost:5000'
    if (!user) return 'https://via.placeholder.com/40'

    const candidate = user.avatar || user.imageUrl
    if (!candidate) return 'https://via.placeholder.com/40'

    if (candidate.startsWith('/')) return `${base}${candidate}`
    if (candidate.startsWith('http')) return candidate
    return `${base}/${candidate}`
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <span style={{background: 'linear-gradient(135deg, #3498db, #2c3e50)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
            JobMatch
          </span>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">Accueil</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/offres">Offres</Link>
            </li>
          </ul>
          
          <div className="d-flex align-items-center">
            {user ? (
              <div className="d-flex align-items-center gap-3">
                <div className="d-flex align-items-center">
                  <img 
                    src={getUserImageSrc(user)} 
                    alt="avatar" 
                    className="rounded-circle me-2" 
                    style={{width: 45, height: 45, objectFit: 'cover'}} 
                  />
                  <span className="fw-semibold text-dark">
                    {user.username || user.nom || user.email}
                  </span>
                </div>
                <button 
                  className="btn btn-outline-danger btn-sm" 
                  onClick={() => dispatch(logout())}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Déconnexion
                </button>
              </div>
            ) : (
              <Link className="btn btn-primary" to="/login">
                <i className="bi bi-person-fill me-1"></i>
                Se connecter
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
