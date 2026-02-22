import React, { useState } from 'react'
import '../../styles/global.css'

// ===== PAGE 8: GenererRapports =====

const GenererRapports = () => {
  const [formRapport, setFormRapport] = useState({
    type: 'revenus',
    debut: '2026-02-01',
    fin: '2026-02-14',
    format: 'pdf'
  })

  const [rapports] = useState([
    { id: 1, nom: 'Rapport Revenus', type: 'Revenus', date: '2026-02-10', taille: '2.5 MB' },
    { id: 2, nom: 'Rapport Commandes', type: 'Commandes', date: '2026-02-09', taille: '1.8 MB' },
  ])

  const handleGenerate = () => {
    alert(`Rapport ${formRapport.type} généré en ${formRapport.format}`)
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <img src="/menu-book.png" alt="Rapports" width="20" />
            <span>Générer Rapports</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Générer des Rapports</h1>
          </div>
        </header>

        <div className="page-content">
          <div className="rapport-form">
            <h3>Créer un Rapport</h3>
            
            <div className="form-group">
              <label>Type:</label>
              <select value={formRapport.type} onChange={(e) => setFormRapport({...formRapport, type: e.target.value})}>
                <option value="revenus">Revenus</option>
                <option value="commandes">Commandes</option>
                <option value="noshows">No-Shows</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Début:</label>
                <input type="date" value={formRapport.debut} onChange={(e) => setFormRapport({...formRapport, debut: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Fin:</label>
                <input type="date" value={formRapport.fin} onChange={(e) => setFormRapport({...formRapport, fin: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Format:</label>
                <select value={formRapport.format} onChange={(e) => setFormRapport({...formRapport, format: e.target.value})}>
                  <option value="pdf">PDF</option>
                  <option value="xlsx">Excel</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleGenerate}>Générer</button>
          </div>

          <div className="rapports-list">
            <h3>Rapports Récents</h3>
            {rapports.map(rapport => (
              <div key={rapport.id} className="rapport-item">
                <div>
                  <h4>{rapport.nom}</h4>
                  <p>{rapport.date} • {rapport.taille}</p>
                </div>
                <button className="btn btn-sm btn-primary">Télécharger</button>
              </div>
            ))}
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
        .sidebar-nav { display: flex; flex-direction: column; gap: 10px; }
        .nav-item { display: flex; gap: 12px; padding: 12px; color: #ffffff; cursor: pointer; }
        .nav-item.active { background-color: #e67e22; border-radius: 8px; }
        .main-content { margin-left: 250px; flex: 1; display: flex; flex-direction: column; }
        .header { background-color: #ffffff; padding: 20px 30px; }
        .header-left h1 { color: #1a1a1a; margin: 0; }
        .page-content { flex: 1; padding: 30px; background-color: #f5f5f5; }
        .rapport-form, .rapports-list {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        h3 { color: #1a1a1a; margin: 0 0 15px 0; border-bottom: 2px solid #e67e22; padding-bottom: 10px; }
        .form-group { margin-bottom: 15px; }
        .form-group label { display: block; font-weight: 600; margin-bottom: 5px; }
        .form-group select, .form-group input {
          width: 100%;
          padding: 8px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
        }
        .form-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
        .rapport-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background-color: #f9f9f9;
          border-radius: 6px;
          margin-bottom: 10px;
        }
        .rapport-item h4 { margin: 0 0 5px 0; color: #1a1a1a; }
        .rapport-item p { margin: 0; color: #757575; font-size: 13px; }
        .btn {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }
        .btn-primary {
          background-color: #e67e22;
          color: #ffffff;
          width: 100%;
        }
        .btn-primary:hover { background-color: #d35400; }
        .btn-sm {
          padding: 6px 12px;
          font-size: 12px;
          width: auto;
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

export default GenererRapports
