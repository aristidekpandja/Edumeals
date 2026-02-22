import React, { useState } from 'react'
import '../../styles/global.css'

// ===== PAGE 14: DebloquerCompte =====

const DebloquerCompte = () => {
  const [selectedUser] = useState({
    nom: 'Ahmed Ali',
    email: 'ahmed@ex.com',
    noshows: 3,
    dateBloquage: '2026-02-05'
  })

  const [historiqueNoShows] = useState([
    { date: '2026-02-12', commande: 'Couscous Royal' },
    { date: '2026-02-08', commande: 'Pâtes Carbonara' },
    { date: '2026-02-01', commande: 'Burger Deluxe' },
  ])

  const [raison, setRaison] = useState('')

  const handleDebloque = () => {
    if (raison) {
      alert(`Compte débloqué pour ${selectedUser.nom}`)
      setRaison('')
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
            <span>Débloquer Comptes</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Débloquer un Compte</h1>
          </div>
        </header>

        <div className="page-content">
          <div className="user-info-card">
            <h3>Informations de l'Utilisateur</h3>
            <div className="info-grid">
              <div className="info-item">
                <label>Nom:</label>
                <span>{selectedUser.nom}</span>
              </div>
              <div className="info-item">
                <label>Email:</label>
                <span>{selectedUser.email}</span>
              </div>
              <div className="info-item">
                <label>No-Shows:</label>
                <span style={{ color: '#e74c3c', fontWeight: 600 }}>{selectedUser.noshows}</span>
              </div>
              <div className="info-item">
                <label>Bloqué depuis:</label>
                <span>{selectedUser.dateBloquage}</span>
              </div>
            </div>
          </div>

          <div className="historique-card">
            <h3>Historique No-Shows</h3>
            <div className="list-container">
              {historiqueNoShows.map((item, idx) => (
                <div key={idx} className="list-item-history">
                  <span>{item.date}</span>
                  <span>{item.commande}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="debloque-card">
            <h3>Formulaire de Déblocage</h3>
            <div className="form-group">
              <label>Raison du Déblocage*</label>
              <textarea
                value={raison}
                onChange={(e) => setRaison(e.target.value)}
                placeholder="Ex: Demande de grâce accordée..."
                rows="4"
              ></textarea>
            </div>

            <div className="form-actions">
              <button className="btn btn-primary" onClick={handleDebloque}>
                Débloquer le Compte
              </button>
              <button className="btn btn-secondary">Annuler</button>
            </div>
          </div>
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
        .main-content { margin-left: 250px; flex: 1; display: flex; flex-direction: column; }
        .header { background-color: #ffffff; padding: 20px 30px; }
        .header-left h1 { margin: 0; color: #1a1a1a; }
        .page-content { flex: 1; padding: 30px; background-color: #f5f5f5; }
        .user-info-card, .historique-card, .debloque-card {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        h3 { margin: 0 0 15px 0; color: #1a1a1a; border-bottom: 2px solid #e67e22; padding-bottom: 10px; }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }
        .info-item {
          display: flex;
          flex-direction: column;
        }
        .info-item label {
          font-weight: 600;
          color: #757575;
          font-size: 13px;
          margin-bottom: 5px;
        }
        .info-item span {
          color: #1a1a1a;
          font-size: 14px;
        }
        .list-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .list-item-history {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          background-color: #f9f9f9;
          border-radius: 6px;
          border-left: 3px solid #e67e22;
        }
        .form-group {
          margin-bottom: 15px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
        }
        .form-group textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
          font-family: inherit;
          font-size: 14px;
        }
        .form-actions {
          display: flex;
          gap: 10px;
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

export default DebloquerCompte
