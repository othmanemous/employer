import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchOffers } from '../features/offers/offersSlice'

export default function Offers(){
  const dispatch = useDispatch()
  const offers = useSelector(s => s.offers.items)
  const user = useSelector(s => s.auth.user)
  const [index, setIndex] = useState(0)

  useEffect(()=>{ dispatch(fetchOffers()) }, [dispatch])

  const nearby = [...offers].sort((a,b) => (a.distanceKm || 9999) - (b.distanceKm || 9999))
  const current = nearby.length ? nearby[index % nearby.length] : null

  const handleLike = () => {
    alert('Like / Postulé pour: ' + current?.title)
    setIndex(i => i + 1)
  }
  
  const handleDislike = () => setIndex(i => i + 1)

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">
              Offres près de vous 
              {user && (user.ville || user.city) && (
                <span className="badge-custom ms-2">{user.ville || user.city}</span>
              )}
            </h3>
            <small className="text-muted">
              {nearby.length} offre(s) disponible(s)
            </small>
          </div>
        </div>
      </div>
      
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          {current ? (
            <div className="offer-card p-4 text-center fade-in">
              <div className="mb-3">
                <span className="badge bg-primary mb-2">À {current.distanceKm || '—'} km</span>
                <h4 className="fw-bold text-dark">{current.title}</h4>
                <p className="text-muted mb-2">{current.company}</p>
                <p className="text-secondary">
                  <i className="bi bi-geo-alt-fill me-1"></i>
                  {current.city}
                </p>
              </div>
              
              <div className="my-4">
                <p className="text-muted">
                  {current.description || "Découvrez cette opportunité passionnante !"}
                </p>
              </div>
              
              <div className="swipe-buttons">
                <button className="swipe-btn dislike" onClick={handleDislike}>
                  <i className="bi bi-x-lg"></i>
                </button>
                <button className="swipe-btn like" onClick={handleLike}>
                  <i className="bi bi-heart-fill"></i>
                </button>
              </div>
              
              <small className="text-muted mt-3 d-block">
                Utilisez les boutons Like/Dislike pour naviguer
              </small>
            </div>
          ) : (
            <div className="card enhanced-card p-5 text-center">
              <i className="bi bi-inbox display-1 text-muted mb-3"></i>
              <h5 className="text-muted">Aucune offre disponible</h5>
              <p className="text-muted">Revenez plus tard pour découvrir de nouvelles offres</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}