// src/components/CreateAccount.jsx
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { register } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

/* --- injectStyles : CSS modifié avec le robot --- */
const injectStyles = () => {
  if (document.querySelector('[data-maranatha-login]')) return

  const css = `
  :root{
    --bg: #0f1720;
    --accent: #2b6f96;
    --muted: #9aa6af;
    --input-bg: rgba(0,0,0,0.35);
    --white-trans: rgba(255,255,255,0.92);
  }

  *,*::before,*::after{ box-sizing: border-box; }
  html,body,#root{ height:100%; margin:0; }

  body{
    margin:0;
    font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial;
    background:
      radial-gradient(circle at 10% 20%, rgba(43,111,150,0.18), transparent 8%),
      radial-gradient(circle at 80% 80%, rgba(43,111,150,0.12), transparent 12%),
      var(--bg);
    color:var(--white-trans);
    -webkit-font-smoothing:antialiased;
    -moz-osx-font-smoothing:grayscale;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:24px;
  }

  .maranatha-container{ width:100%; max-width:1200px; margin:0 auto; display:flex; align-items:center; justify-content:center; }

  .maranatha-card{
    display:flex;
    border-radius:28px;
    overflow:hidden;
    box-shadow:0 20px 50px rgba(2,6,23,0.6);
    background:linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
    min-height:420px;
    height: min(90vh, 820px);
    max-height: 90vh;
    width:100%;
  }

  .maranatha-visual{
    flex:1.05;
    display:flex;
    align-items:center;
    justify-content:center;
    padding:28px;
    background: linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.00));
  }

  .maranatha-blob {
    width: 90%;
    max-width: 560px;
    height: 100%;
    max-height: 92%;
    
    /* Forme blob moderne */
    border-radius: 63% 37% 54% 46% / 48% 52% 48% 52%;
    
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    
    /* Dégradé professionnel pour la recherche d'emploi */
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    box-shadow: 
        0 20px 40px rgba(0, 0, 0, 0.1),
        0 15px 15px rgba(0, 0, 0, 0.05),
        inset 0 2px 8px rgba(255, 255, 255, 0.3);
    
    /* Animation fluide */
    animation: blobFloat 8s ease-in-out infinite;
    
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    border: 2px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    position: relative;
}

.maranatha-blob:hover {
    transform: scale(1.02) rotate(1deg);
    box-shadow: 
        0 25px 50px rgba(0, 0, 0, 0.15),
        0 20px 20px rgba(0, 0, 0, 0.1),
        inset 0 2px 12px rgba(255, 255, 255, 0.4);
}

/* Robot SVG intégré */
.robot-illustration {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
}

.robot-svg {
    width: 100%;
    height: 100%;
    max-width: 300px;
    filter: drop-shadow(0 10px 20px rgba(0,0,0,0.3));
}

.robot-body {
    fill: #4A90E2;
    stroke: #357ABD;
    stroke-width: 2;
}

.robot-head {
    fill: #5C9CE6;
    stroke: #357ABD;
    stroke-width: 2;
}

.robot-screen {
    fill: #2C3E50;
    stroke: #34495E;
    stroke-width: 1;
}

.robot-eye {
    fill: #00D4AA;
    animation: blink 3s infinite;
}

.robot-detail {
    fill: #34495E;
}

.search-icon {
    fill: none;
    stroke: #00D4AA;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.job-search-text {
    fill: #FFFFFF;
    font-family: Arial, sans-serif;
    font-size: 14px;
    font-weight: bold;
    text-anchor: middle;
}

@keyframes blink {
    0%, 90%, 100% { opacity: 1; }
    95% { opacity: 0.3; }
}

@keyframes searchPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.search-icon {
    animation: searchPulse 2s ease-in-out infinite;
}

/* Animation de flottement */
@keyframes blobFloat {
    0%, 100% {
        border-radius: 63% 37% 54% 46% / 48% 52% 48% 52%;
        transform: translateY(0px) rotate(0deg);
    }
    33% {
        border-radius: 58% 42% 49% 51% / 52% 48% 52% 48%;
        transform: translateY(-8px) rotate(1deg);
    }
    66% {
        border-radius: 67% 33% 59% 41% / 45% 55% 45% 55%;
        transform: translateY(-4px) rotate(-1deg);
    }
}

/* Version responsive améliorée */
@media (max-width: 768px) {
    .maranatha-blob {
        width: 90%;
        max-width: 400px;
        padding: 0;
        border-radius: 60% 40% 50% 50% / 50% 50% 50% 50%;
    }
    
    .robot-svg {
        max-width: 250px;
    }
}

  .maranatha-form-area{
    width:420px;
    max-width:42%;
    min-width:300px;
    padding:28px 32px;
    display:flex;
    flex-direction:column;
    justify-content:center;
    gap:12px;
    overflow:auto;
    background: linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.00));
  }

  .maranatha-title{
    font-size:30px;
    margin:0 0 12px 0;
    font-weight:600;
    color:var(--white-trans);
  }

  .maranatha-label{
    display:block;
    font-size:13px;
    color:var(--muted);
    margin-bottom:6px;
  }

  .maranatha-input{
    width:100%;
    padding:12px 14px;
    border-radius:999px;
    border:none;
    background:var(--input-bg);
    color:var(--white-trans);
    font-size:14px;
    margin-bottom:12px;
    outline:none;
  }

  .maranatha-input::placeholder{ color: rgba(255,255,255,0.45); }

  .maranatha-btn{
    padding:12px 18px;
    border-radius:999px;
    border:none;
    background:var(--accent);
    color:white;
    font-weight:600;
    width:100%;
    cursor:pointer;
  }

  .maranatha-btn:disabled{ opacity:0.7; cursor:not-allowed; }

  .maranatha-link{ color:var(--accent); text-decoration:underline; font-weight:600; }

  .maranatha-footer{
    margin-top:18px;
    color:var(--muted);
    font-size:13px;
    display:flex;
    flex-direction:column;
    gap:8px;
  }

  .maranatha-actions{
    display:flex;
    gap:12px;
    align-items:center;
  }

  .maranatha-btn.secondary{
    background: transparent;
    border: 1px solid rgba(255,255,255,0.06);
    color: var(--muted);
    width: auto;
    padding:10px 14px;
    border-radius:12px;
  }

  .maranatha-small{
    font-size:13px;
    color:var(--muted);
  }

  @media (max-width: 920px) {
    .maranatha-card{ flex-direction:column; height:auto; max-height: none; border-radius:18px; }
    .maranatha-visual{ order:1; padding:20px; }
    .maranatha-form-area{ order:2; width:100%; max-width:100%; padding:20px; min-height:280px; }
    .maranatha-blob{ max-width:480px; }
    .maranatha-title{ font-size:26px; }
  }

  @media (max-width:420px){
    .maranatha-blob{ width:100%; padding:10px; }
    .maranatha-form-area{ padding:16px; }
    .maranatha-input{ padding:10px 12px; }
    .maranatha-btn{ padding:10px 12px; }
  }
  `
  const style = document.createElement('style')
  style.setAttribute('data-maranatha-login', '')
  style.innerHTML = css
  document.head.appendChild(style)
}

/* --- Composant CreateAccount avec robot SVG --- */
export default function CreateAccount(){
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    username:'', email:'', password:'', nom:'', prenom:'', phone:'', diplome:'', ville:''
  })
  const [imageFile, setImageFile] = useState(null)
  const [cvFile, setCvFile] = useState(null)
  const [localError, setLocalError] = useState(null)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const status = useSelector(s => s.auth.status)
  const remoteError = useSelector(s => s.auth.error)

  useEffect(() => {
    injectStyles()
  }, [])

  const renderError = (err) => {
    if (!err) return null
    if (typeof err === 'string') return err
    if (err.message) return err.message
    try { return JSON.stringify(err) } catch (e) { return String(err) }
  }

  const validateBasic = () => {
    if (!form.username) return 'Username requis'
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) return 'Email invalide'
    if (!form.password || form.password.length < 6) return 'Mot de passe (min 6 caractères)'
    return null
  }

  const handleBasic = (e) => {
    e.preventDefault()
    const v = validateBasic()
    if (v) { setLocalError(v); return }
    setLocalError(null)
    setStep(2)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError(null)
    try {
      const payload = { ...form, imageFile, cvFile }
      const res = await dispatch(register(payload))
      if (res.meta.requestStatus === 'fulfilled') {
        navigate('/')
      }
    } catch (err) {
      console.error(err)
      setLocalError('Erreur lors de l\'inscription')
    }
  }

  // SVG du robot recherche d'emploi
  const RobotIllustration = () => (
    <svg className="robot-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      {/* Corps du robot */}
      <rect className="robot-body" x="100" y="180" width="200" height="140" rx="20" />
      
      {/* Tête du robot */}
      <rect className="robot-head" x="120" y="100" width="160" height="80" rx="15" />
      
      {/* Écran du robot */}
      <rect className="robot-screen" x="140" y="120" width="120" height="40" rx="5" />
      
      {/* Yeux animés */}
      <circle className="robot-eye" cx="170" cy="140" r="8" />
      <circle className="robot-eye" cx="230" cy="140" r="8" />
      
      {/* Détails du corps */}
      <rect className="robot-detail" x="150" y="200" width="100" height="10" rx="5" />
      <rect className="robot-detail" x="150" y="220" width="100" height="10" rx="5" />
      <rect className="robot-detail" x="150" y="240" width="100" height="10" rx="5" />
      
      {/* Icône de recherche d'emploi */}
      <g className="search-icon" transform="translate(200, 280)">
        <circle cx="0" cy="0" r="30" />
        <line x1="20" y1="20" x2="40" y2="40" />
      </g>
      
      {/* Texte "Job Search" */}
      <text className="job-search-text" x="200" y="360">Recherche Active</text>
      
      {/* Éléments graphiques supplémentaires */}
      <circle fill="#00D4AA" opacity="0.3" cx="80" cy="120" r="15">
        <animate attributeName="r" values="15;20;15" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle fill="#667eea" opacity="0.3" cx="320" cy="150" r="12">
        <animate attributeName="r" values="12;18;12" dur="2.5s" repeatCount="indefinite" />
      </circle>
    </svg>
  )

  return (
    <div className="maranatha-container">
      <div className="maranatha-card">
        {/* Zone visuelle avec le robot */}
        <div className="maranatha-visual" aria-hidden>
          <div className="maranatha-blob">
            <div className="robot-illustration">
              <RobotIllustration />
            </div>
          </div>
        </div>

        <div className="maranatha-form-area" role="region" aria-label="Formulaire création de compte">
          <h4 className="maranatha-title">Trouvez Votre Emploi Idéal</h4>
          <p className="maranatha-small" style={{marginBottom: '20px'}}>
            Créez votre profil et laissez notre intelligence artificielle vous aider à trouver les meilleures opportunités.
          </p>

          {step === 1 ? (
            <form onSubmit={handleBasic} noValidate>
              <label className="maranatha-label">Nom d'utilisateur</label>
              <input
                className="maranatha-input"
                placeholder="Votre identifiant unique"
                value={form.username}
                onChange={e=>setForm({...form, username:e.target.value})}
                required
              />

              <label className="maranatha-label">Email professionnel</label>
              <input
                type="email"
                className="maranatha-input"
                placeholder="exemple@email.com"
                value={form.email}
                onChange={e=>setForm({...form, email:e.target.value})}
                required
              />

              <label className="maranatha-label">Mot de passe sécurisé</label>
              <input
                type="password"
                className="maranatha-input"
                placeholder="Minimum 6 caractères"
                value={form.password}
                onChange={e=>setForm({...form, password:e.target.value})}
                required
                minLength={6}
              />

              <div style={{display:'flex', gap:12, marginTop:6}}>
                <button
                  type="button"
                  className="maranatha-btn secondary"
                  onClick={() => window.history.back()}
                >
                  Retour
                </button>

                <button
                  className="maranatha-btn"
                  type="submit"
                >
                  Continuer
                </button>
              </div>

              {localError && <div className="maranatha-small" style={{color:'#ff6b6b', marginTop:10}}>{renderError(localError)}</div>}
            </form>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div style={{display:'flex', gap:12}}>
                <div style={{flex:1}}>
                  <label className="maranatha-label">Nom</label>
                  <input className="maranatha-input" value={form.nom} onChange={e=>setForm({...form, nom:e.target.value})} />
                </div>
                <div style={{flex:1}}>
                  <label className="maranatha-label">Prénom</label>
                  <input className="maranatha-input" value={form.prenom} onChange={e=>setForm({...form, prenom:e.target.value})} />
                </div>
              </div>

              <label className="maranatha-label">Téléphone</label>
              <input className="maranatha-input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />

              <label className="maranatha-label">Diplôme/Niveau d'étude</label>
              <input className="maranatha-input" value={form.diplome} onChange={e=>setForm({...form, diplome:e.target.value})} />

              <label className="maranatha-label">Ville de recherche</label>
              <input className="maranatha-input" value={form.ville} onChange={e=>setForm({...form, ville:e.target.value})} />

              <label className="maranatha-label">Photo de profil (optionnel)</label>
              <input
                type="file"
                accept="image/*"
                className="maranatha-input"
                onChange={e => setImageFile(e.target.files[0])}
              />

              <label className="maranatha-label">CV (PDF recommandé)</label>
              <input
                type="file"
                accept="application/pdf"
                className="maranatha-input"
                onChange={e => setCvFile(e.target.files[0])}
              />

              <div className="maranatha-actions" style={{marginTop:12}}>
                <button className="maranatha-btn secondary" type="button" onClick={() => setStep(1)}>Précédent</button>
                <div style={{flex:1}} />
                <button className="maranatha-btn" type="submit" disabled={status === 'loading'}>
                  {status === 'loading' ? 'Finalisation...' : 'Commencer la recherche'}
                </button>
              </div>

              {localError && <div className="maranatha-small" style={{color:'#ff6b6b', marginTop:10}}>{renderError(localError)}</div>}
              {remoteError && <div className="maranatha-small" style={{color:'#ff6b6b', marginTop:8}}>{renderError(remoteError)}</div>}
            </form>
          )}

          <div className="maranatha-footer">
            <div className="maranatha-small">Notre IA analysera votre profil pour vous proposer les offres les plus pertinentes.</div>
          </div>
        </div>
      </div>
    </div>
  )
}