import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from '../features/posts/postsSlice'

export default function Home(){
  const dispatch = useDispatch()
  const posts = useSelector(s => s.posts.items)
  const status = useSelector(s => s.posts.status)

  useEffect(()=>{ dispatch(fetchPosts()) }, [dispatch])

  const getCompanyName = (company) => {
    if (!company) return 'Entreprise inconnue'
    if (typeof company === 'object') {
      return company.username || company.name || `Entreprise#${company.id}` 
    }
    return String(company)
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">Fil d'actualité</h3>
            <span className="badge-custom">
              {posts?.length || 0} post(s)
            </span>
          </div>

          {status === 'loading' && (
            <div className="card enhanced-card p-4 text-center">
              <div className="spinner-border text-primary mb-3" role="status"></div>
              <p className="text-muted mb-0">Chargement des posts...</p>
            </div>
          )}

          {(!posts || posts.length === 0) && status !== 'loading' && (
            <div className="card enhanced-card p-5 text-center">
              <i className="bi bi-newspaper display-1 text-muted mb-3"></i>
              <h5 className="text-muted">Aucun post disponible</h5>
              <p className="text-muted">Les entreprises publieront bientôt du contenu</p>
            </div>
          )}

          {posts && posts.map(p => (
            <div key={p.id} className="post-card p-4 mb-4 slide-in">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5 className="fw-bold text-dark mb-1">{p.title}</h5>
                  <p className="text-muted mb-0">
                    {getCompanyName(p.company)} • {p.city}
                  </p>
                </div>
                <span className="badge bg-light text-dark">
                  <i className="bi bi-clock me-1"></i>
                  {p.createdAt || p.date || p.created_at}
                </span>
              </div>
              
              <p className="text-dark mb-3">{p.desc}</p>
              
              <div className="d-flex gap-2">
                <span className="badge bg-primary bg-opacity-10 text-primary">
                  <i className="bi bi-geo-alt me-1"></i>
                  {p.city}
                </span>
                <span className="badge bg-success bg-opacity-10 text-success">
                  <i className="bi bi-building me-1"></i>
                  {getCompanyName(p.company)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-4">
          <div className="sticky-top" style={{top: '100px'}}>
            <div className="card enhanced-card p-4 mb-4">
              <h6 className="fw-bold mb-3">
                <i className="bi bi-lightbulb me-2"></i>
                Suggestions
              </h6>
              <div className="mb-3">
                <p className="small text-muted mb-2">Formations recommandées</p>
                <div className="d-flex flex-wrap gap-2">
                  <span className="badge bg-primary bg-opacity-10 text-primary">Développement Web</span>
                  <span className="badge bg-primary bg-opacity-10 text-primary">Marketing Digital</span>
                  <span className="badge bg-primary bg-opacity-10 text-primary">Data Science</span>
                </div>
              </div>
              <div>
                <p className="small text-muted mb-2">Entreprises à suivre</p>
                <div className="d-flex flex-wrap gap-2">
                  <span className="badge bg-success bg-opacity-10 text-success">TechCorp</span>
                  <span className="badge bg-success bg-opacity-10 text-success">InnovStart</span>
                  <span className="badge bg-success bg-opacity-10 text-success">DataSolutions</span>
                </div>
              </div>
            </div>
            
            <div className="card enhanced-card p-4">
              <h6 className="fw-bold mb-3">
                <i className="bi bi-graph-up me-2"></i>
                Statistiques
              </h6>
              <div className="d-flex justify-content-between mb-2">
                <span className="small">Vues de profil</span>
                <span className="small fw-bold text-primary">24</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="small">Postulations</span>
                <span className="small fw-bold text-success">8</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="small">Entretiens</span>
                <span className="small fw-bold text-warning">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}