import React, { useEffect, useMemo, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchOffers } from '../features/offers/offersSlice'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { useNavigate } from 'react-router-dom'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function Dashboard(){
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const offers = useSelector(s => s.offers.items) || []
  const status = useSelector(s => s.offers.status)

  useEffect(()=>{ dispatch(fetchOffers()) }, [dispatch])

  // Search state
  const [query, setQuery] = useState('')

  // Filter offers by title/company/city
  const filteredOffers = useMemo(() => {
    if (!query) return offers
    const q = query.trim().toLowerCase()
    return offers.filter(o => {
      const title = (o.title || '').toString().toLowerCase()
      const company = (o.company || (o.company?.username || '')).toString().toLowerCase()
      const city = (o.city || '').toString().toLowerCase()
      return title.includes(q) || company.includes(q) || city.includes(q)
    })
  }, [offers, query])

  const byCity = offers.reduce((acc, o) => {
    const c = o.city || 'Inconnu'
    acc[c] = (acc[c]||0)+1
    return acc
  }, {})

  const data = {
    labels: Object.keys(byCity),
    datasets: [{
      data: Object.values(byCity),
      backgroundColor: [
        '#3498db', '#27ae60', '#e74c3c', '#f39c12', '#9b59b6',
        '#1abc9c', '#d35400', '#c0392b', '#16a085', '#8e44ad'
      ],
      borderWidth: 2,
      borderColor: '#fff'
    }]
  }

  const options = {
    plugins: {
      legend: { position: 'bottom', labels: { padding: 20, usePointStyle: true } }
    }
  }

  const nearbyOffers = offers.filter(o => (o.distanceKm || o.distance_km || 9999) <= 10).length
  const totalOffers = offers.length

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-12">
          <h3 className="fw-bold">Tableau de bord</h3>
          <p className="text-muted">Vue d'ensemble de votre activité et des opportunités</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="stats-card h-100 p-3 shadow-sm bg-white rounded">
            <h5 className="fw-bold mb-4">
              <i className="bi bi-pie-chart-fill me-2"></i>
              Répartition par ville
            </h5>

            {status === 'loading' ? (
              <div className="text-center py-4">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="text-muted mt-2">Chargement des données...</p>
              </div>
            ) : (
              <div className="chart-container" style={{minHeight: 250}}>
                <Pie data={data} options={options} />
              </div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="stats-card h-100 p-3 shadow-sm bg-white rounded">
            <h5 className="fw-bold mb-4"><i className="bi bi-activity me-2"></i> Activité récente</h5>

            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-semibold">Offres totales</span>
                <span className="badge bg-primary fs-6">{totalOffers}</span>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-semibold">Postes proches</span>
                <span className="badge bg-success fs-6">{nearbyOffers}</span>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <span className="fw-semibold">Taux de proximité</span>
                <span className="badge bg-info fs-6">{totalOffers ? Math.round((nearbyOffers / totalOffers) * 100) : 0}%</span>
              </div>
            </div>

            <div className="mt-4">
              <h6 className="fw-bold mb-3">Rechercher des offres</h6>

              <div className="input-group mb-3">
                <input
                  type="search"
                  className="form-control"
                  placeholder="Rechercher par titre, entreprise, ville..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                />
                <button className="btn btn-outline-secondary" onClick={() => setQuery('')}>Effacer</button>
              </div>

              <div className="d-grid gap-2">
                <button className="btn btn-outline-success" onClick={() => navigate('/profile')}>
                  <i className="bi bi-file-earmark-person me-2"></i>
                  Voir mon profil
                </button>
                <button className="btn btn-outline-warning" onClick={() => navigate('/dashboard')}>
                  <i className="bi bi-graph-up me-2"></i>
                  Statistiques détaillées
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Résultats de la recherche */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="stats-card p-3 shadow-sm bg-white rounded">
            <h5 className="fw-bold mb-3"><i className="bi bi-search me-2"></i> Résultats de recherche</h5>

            {filteredOffers.length === 0 ? (
              <div className="text-muted">Aucune offre trouvée pour « {query} »</div>
            ) : (
              <div className="row">
                {filteredOffers.map(offer => (
                  <div key={offer.id} className="col-md-4 mb-3">
                    <div className="card h-100">
                      <div className="card-body">
                        <h6 className="card-title fw-bold">{offer.title}</h6>
                        <p className="card-text small text-muted">{offer.company || (offer.company?.username) || 'Entreprise'}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="badge bg-light text-dark">
                            <i className="bi bi-geo-alt me-1"></i>
                            {offer.city || '—'}
                          </span>
                          <span className="badge bg-primary">{offer.distanceKm ?? offer.distance_km ?? '—'} km</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dernières opportunités rapides */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="stats-card p-3 shadow-sm bg-white rounded">
            <h5 className="fw-bold mb-3"><i className="bi bi-clock-history me-2"></i> Dernières opportunités</h5>
            <div className="row">
              {offers.slice(0, 3).map((offer) => (
                <div key={offer.id} className="col-md-4 mb-3">
                  <div className="card h-100">
                    <div className="card-body">
                      <h6 className="card-title fw-bold">{offer.title}</h6>
                      <p className="card-text small text-muted">{offer.company || offer.company?.username}</p>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="badge bg-light text-dark"><i className="bi bi-geo-alt me-1"></i>{offer.city}</span>
                        <span className="badge bg-primary">{offer.distanceKm ?? offer.distance_km ?? '?'} km</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
