import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import api from '../utils/api'
import { setUser } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

export default function Profile(){
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(s => s.auth.user) || {}
  // local state for form
  const [form, setForm] = useState({
    username: '', email: '', nom: '', prenom: '', phone: '', diplome: '', ville: ''
  })
  const [imageFile, setImageFile] = useState(null)
  const [cvFile, setCvFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState(null)
  const [err, setErr] = useState(null)

  useEffect(() => {
    if (user) {
      setForm({
        username: user.username || '',
        email: user.email || '',
        nom: user.nom || '',
        prenom: user.prenom || '',
        phone: user.phone || '',
        diplome: user.diplome || '',
        ville: user.ville || ''
      })
    }
  }, [user])

  const getImageSrc = () => {
    if (!user) return 'https://via.placeholder.com/100'
    if (user.imageUrl && typeof user.imageUrl === 'string') return user.imageUrl.startsWith('http') ? user.imageUrl : `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${user.imageUrl}`
    return 'https://via.placeholder.com/100'
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    setLoading(true)
    try {
      // Build form data to support file upload
      const formData = new FormData()
      const fields = ['username','email','nom','prenom','phone','diplome','ville']
      fields.forEach(f => { if (form[f] !== undefined && form[f] !== null) formData.append(f, form[f]) })
      if (imageFile) formData.append('image', imageFile)
      if (cvFile) formData.append('cv', cvFile)

      // Endpoint: /auth/me (expects multipart/form-data) - adapt if needed
      const res = await api.put('/auth/me', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      const updatedUser = res.data.user || res.data

      // If backend returns user, normalize and save to store/localStorage
      dispatch(setUser(updatedUser))
      localStorage.setItem('user', JSON.stringify(updatedUser))
      setMsg('Profil mis à jour avec succès.')
      setTimeout(()=> setMsg(null), 3500)
    } catch (error) {
      console.error('Profile update error', error)
      // try to extract backend message
      const message = error?.response?.data?.message || (typeof error?.response?.data === 'string' && error.response.data) || error.message || 'Erreur'
      setErr(message)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">Utilisateur non connecté. <button className="btn btn-link" onClick={() => navigate('/login')}>Se connecter</button></div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm text-center">
            <img src={getImageSrc()} alt="avatar" className="rounded-circle mb-3" style={{width:120,height:120,objectFit:'cover'}} />
            <h5 className="fw-bold">{user.username || user.nom}</h5>
            <p className="text-muted small">{user.email}</p>
            <div className="d-grid mt-3">
              <button className="btn btn-outline-primary" onClick={() => navigate('/')}>Retour</button>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card p-3 shadow-sm">
            <h5 className="fw-bold mb-3">Mon profil</h5>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Username</label>
                  <input className="form-control" value={form.username} onChange={e => setForm({...form, username: e.target.value})} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Nom</label>
                  <input className="form-control" value={form.nom} onChange={e => setForm({...form, nom: e.target.value})} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Prénom</label>
                  <input className="form-control" value={form.prenom} onChange={e => setForm({...form, prenom: e.target.value})} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Téléphone</label>
                  <input className="form-control" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Diplôme</label>
                  <input className="form-control" value={form.diplome} onChange={e => setForm({...form, diplome: e.target.value})} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Ville</label>
                  <input className="form-control" value={form.ville} onChange={e => setForm({...form, ville: e.target.value})} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Image de profil</label>
                  <input type="file" accept="image/*" className="form-control" onChange={e => setImageFile(e.target.files[0])} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">CV (PDF)</label>
                  <input type="file" accept="application/pdf" className="form-control" onChange={e => setCvFile(e.target.files[0])} />
                </div>
              </div>

              <div className="mt-4 d-flex gap-2">
                <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Enregistrement...' : 'Enregistrer les modifications'}</button>
                <button className="btn btn-outline-secondary" type="button" onClick={() => {
                  // reset to original
                  setForm({
                    username: user.username || '',
                    email: user.email || '',
                    nom: user.nom || '',
                    prenom: user.prenom || '',
                    phone: user.phone || '',
                    diplome: user.diplome || '',
                    ville: user.ville || ''
                  })
                  setImageFile(null)
                  setCvFile(null)
                  setMsg(null)
                  setErr(null)
                }}>Annuler</button>
              </div>

              {msg && <div className="alert alert-success mt-3">{msg}</div>}
              {err && <div className="alert alert-danger mt-3">{err}</div>}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
