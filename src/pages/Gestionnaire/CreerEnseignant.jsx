import React, { useState } from 'react'
import '../../styles/global.css'

// ===== PAGE 11: CreerEnseignant =====

const CreerEnseignant = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    departement: '',
    specialite: '',
  })

  const [successMessage, setSuccessMessage] = useState('')
  const [generatedPassword, setGeneratedPassword] = useState('')

  const generatePassword = () => {
    const password = Math.random().toString(36).slice(2, 10)
    setGeneratedPassword(password)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.nom && formData.email && formData.departement) {
      setSuccessMessage(`Enseignant créé! Mdp: ${generatedPassword}`)
      setFormData({ nom: '', email: '', departement: '', specialite: '' })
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
            <span>Utilisateurs</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Créer un Enseignant</h1>
          </div>
        </header>

        <div className="page-content">
          {successMessage && <div className="alert alert-success">{successMessage}</div>}

          <form onSubmit={handleSubmit} className="form-container">
            <div className="form-group">
              <label>Nom Complet*</label>
              <input type="text" value={formData.nom} onChange={(e) => setFormData({...formData, nom: e.target.value})} required />
            </div>

            <div className="form-group">
              <label>Email*</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </div>

            <div className="form-group">
              <label>Département*</label>
              <select value={formData.departement} onChange={(e) => setFormData({...formData, departement: e.target.value})} required>
                <option value="">Sélectionner</option>
                <option value="sciences">Sciences</option>
                <option value="lettres">Lettres</option>
                <option value="commerce">Commerce</option>
              </select>
            </div>

            <div className="form-group">
              <label>Spécialité</label>
              <input type="text" value={formData.specialite} onChange={(e) => setFormData({...formData, specialite: e.target.value})} />
            </div>

            <div className="form-group">
              <label>Mot de Passe Temporaire</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input type="text" value={generatedPassword} readOnly />
                <button type="button" className="btn btn-secondary" onClick={generatePassword}>Générer</button>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">Créer</button>
              <button type="reset"ClassName="btn btn-secondary">Réinit</button>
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
          background-color: #d4edda;
          color: #155724;
        }
        .form-container {
          background-color: #ffffff;
          padding: 30px;
          border-radius: 8px;
          max-width: 500px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; }
        .form-group input, .form-group select {
          width: 100%;
          padding: 10px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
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
      `}</style>
    </div>
  )
}

export default CreerEnseignant
