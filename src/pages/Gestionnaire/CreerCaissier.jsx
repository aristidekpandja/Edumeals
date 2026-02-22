import React, { useState } from 'react'
import '../../styles/global.css'

// ===== PAGE 12: CreerCaissier =====

const CreerCaissier = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    code: '',
    cin: '',
    adresse: '',
    dateEmbauche: '',
    motDePasse: '',
    confirmMotDePasse: ''
  })

  const [successMessage, setSuccessMessage] = useState('')
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formData.nom) newErrors.nom = 'Nom obligatoire'
    if (!formData.prenom) newErrors.prenom = 'Prénom obligatoire'
    if (!formData.email) newErrors.email = 'Email obligatoire'
    if (!formData.code) newErrors.code = 'Code caissier obligatoire'
    if (!formData.motDePasse) newErrors.motDePasse = 'Mot de passe obligatoire'
    if (formData.motDePasse !== formData.confirmMotDePasse) {
      newErrors.confirmMotDePasse = 'Les mots de passe ne correspondent pas'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      setSuccessMessage(`Caissier ${formData.prenom} ${formData.nom} créé avec succès!`)
      setFormData({
        nom: '', prenom: '', email: '', telephone: '', code: '', 
        cin: '', adresse: '', dateEmbauche: '', 
        motDePasse: '', confirmMotDePasse: ''
      })
      setErrors({})
      setTimeout(() => setSuccessMessage(''), 3000)
    }
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span>Créer Caissier</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Créer un Caissier</h1>
          </div>
        </header>

        <div className="page-content">
          {successMessage && <div className="alert alert-success">{successMessage}</div>}

          <form onSubmit={handleSubmit} className="form-container">
            <div className="form-row">
              <div className="form-group">
                <label>Nom*</label>
                <input 
                  type="text" 
                  name="nom"
                  value={formData.nom} 
                  onChange={(e) => setFormData({...formData, nom: e.target.value})}
                />
                {errors.nom && <span className="error">{errors.nom}</span>}
              </div>
              <div className="form-group">
                <label>Prénom*</label>
                <input 
                  type="text" 
                  name="prenom"
                  value={formData.prenom} 
                  onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                />
                {errors.prenom && <span className="error">{errors.prenom}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email*</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Téléphone</label>
                <input 
                  type="tel" 
                  name="telephone"
                  value={formData.telephone} 
                  onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Code Caissier*</label>
                <input 
                  type="text" 
                  name="code"
                  value={formData.code} 
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                />
                {errors.code && <span className="error">{errors.code}</span>}
              </div>
              <div className="form-group">
                <label>CIN</label>
                <input 
                  type="text" 
                  name="cin"
                  value={formData.cin} 
                  onChange={(e) => setFormData({...formData, cin: e.target.value})}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Adresse</label>
              <input 
                type="text" 
                name="adresse"
                value={formData.adresse} 
                onChange={(e) => setFormData({...formData, adresse: e.target.value})}
              />
            </div>

            <div className="form-group">
              <label>Date d'Embauche</label>
              <input 
                type="date" 
                name="dateEmbauche"
                value={formData.dateEmbauche} 
                onChange={(e) => setFormData({...formData, dateEmbauche: e.target.value})}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Mot de Passe*</label>
                <input 
                  type="password" 
                  name="motDePasse"
                  value={formData.motDePasse} 
                  onChange={(e) => setFormData({...formData, motDePasse: e.target.value})}
                />
                {errors.motDePasse && <span className="error">{errors.motDePasse}</span>}
              </div>
              <div className="form-group">
                <label>Confirmer MDP*</label>
                <input 
                  type="password" 
                  name="confirmMotDePasse"
                  value={formData.confirmMotDePasse} 
                  onChange={(e) => setFormData({...formData, confirmMotDePasse: e.target.value})}
                />
                {errors.confirmMotDePasse && <span className="error">{errors.confirmMotDePasse}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Créer</button>
              <button type="reset" className="btn btn-secondary">Réinit</button>
            </div>
          </form>
        </div>
      </main>

      <style jsx>{`        
        .app-container { display: flex; min-height: 100vh; }
        .sidebar {
          width: 250px;
          background: #ffffff;
          padding: 20px;
          position: fixed;
          height: 100vh;
              }
        .sidebar-header h2 { color: #e67e22; }
        .nav-item { display: flex; gap: 12px; padding: 12px; color: #ffffff; }
        .nav-item.active { background-color: #e67e22; border-radius: 8px; }
        .main-content { margin-left: 250px; flex: 1; }
        .header { background-color: #ffffff; padding: 20px 30px; }
        .header-left h1 { margin: 0; color: #1a1a1a; }
        .page-content { padding: 30px; background-color: #f5f5f5; }
        .alert {
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .alert-success {
          background-color: #d4edda;
          color: #155724;
        }
        .form-container {
          background-color: #ffffff;
          padding: 30px;
          border-radius: 8px;
          max-width: 700px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; }
        .form-group input {
          width: 100%;
          padding: 10px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
        }
        .error {
          color: #e74c3c;
          font-size: 12px;
          display: block;
          margin-top: 5px;
        }
        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 20px;
        }
        .btn {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }
        .btn-primary {
          background-color: #e67e22;
          color: #ffffff;
        }
        .btn-secondary {
          background-color: #95a5a6;
          color: #ffffff;
        }
        @media (max-width: 768px) {
          .sidebar { width: 200px; }
          .main-content { margin-left: 200px; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

export default CreerCaissier
