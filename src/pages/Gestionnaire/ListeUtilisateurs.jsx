import React, { useState } from 'react'
import '../../styles/global.css'
import { useApi } from '../../hooks/useApi'

// ===== PAGE 9: ListeUtilisateurs =====

const ListeUtilisateurs = () => {
  const [activeTab, setActiveTab] = useState('etudiants')

  const defaultUsers = []
  const { data: etudiants } = useApi('/utilisateurs/etudiants', defaultUsers)
  const { data: enseignants } = useApi('/utilisateurs/enseignants', defaultUsers)
  const { data: caissiers } = useApi('/utilisateurs/caissiers', defaultUsers)

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <img src="/stats.png" alt="Util" width="20" />
            <span>Utilisateurs</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Utilisateurs</h1>
          </div>
        </header>

        <div className="page-content">
          <div className="tabs">
            <button className={activeTab === 'etudiants' ? 'active' : ''} onClick={() => setActiveTab('etudiants')}>
              Étudiants ({etudiants.length})
            </button>
            <button className={activeTab === 'enseignants' ? 'active' : ''} onClick={() => setActiveTab('enseignants')}>
              Enseignants ({enseignants.length})
            </button>
            <button className={activeTab === 'caissiers' ? 'active' : ''} onClick={() => setActiveTab('caissiers')}>
              Caissiers ({caissiers.length})
            </button>
          </div>

          {activeTab === 'etudiants' && (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Programme</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {etudiants.map(e => (
                    <tr key={e.id}>
                      <td>{e.nom}</td>
                      <td>{e.email}</td>
                      <td>{e.programme}</td>
                      <td><span className={`badge ${e.statut === 'Actif' ? 'success' : 'danger'}`}>{e.statut}</span></td>
                      <td><button className="btn btn-sm">Modifier</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'enseignants' && (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Département</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {enseignants.map(e => (
                    <tr key={e.id}>
                      <td>{e.nom}</td>
                      <td>{e.email}</td>
                      <td>{e.dept}</td>
                      <td><span className="badge success">{e.statut}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'caissiers' && (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Shift</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {caissiers.map(c => (
                    <tr key={c.id}>
                      <td>{c.nom}</td>
                      <td>{c.email}</td>
                      <td>{c.shift}</td>
                      <td><span className="badge success">{c.statut}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
        .tabs {
          display: flex;
          gap: 0;
          margin-bottom: 20px;
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .tabs button {
          flex: 1;
          padding: 15px;
          background-color: #f5f5f5;
          border: none;
          cursor: pointer;
          font-weight: 600;
          color: #757575;
          border-bottom: 3px solid transparent;
        }
        .tabs button.active {
          background-color: #ffffff;
          color: #e67e22;
          border-bottom-color: #e67e22;
        }
        .table-container {
          background-color: #ffffff;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .data-table {
          width: 100%;
          border-collapse: collapse;
        }
        .data-table thead {
          background-color: #f5f5f5;
          border-bottom: 2px solid #ecf0f1;
        }
        .data-table th {
          padding: 15px;
          text-align: left;
          font-weight: 600;
        }
        .data-table td {
          padding: 15px;
          border-bottom: 1px solid #ecf0f1;
        }
        .badge {
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
        }
        .badge.success {
          background-color: #d4edda;
          color: #155724;
        }
        .badge.danger {
          background-color: #f8d7da;
          color: #721c24;
        }
        .btn {
          padding: 6px 12px;
          background-color: #e67e22;
          color: #ffffff;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        }
        .btn-sm { padding: 6px 12px; }
        @media (max-width: 768px) {
          .sidebar { width: 200px; }
          .main-content { margin-left: 200px; }
          .tabs { flex-direction: column; }
          .tabs button { border-bottom: none; border-left: 3px solid transparent; }
          .tabs button.active { border-left-color: #e67e22; }
        }
      `}</style>
    </div>
  )
}

export default ListeUtilisateurs
