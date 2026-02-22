import React from 'react'
import '../../styles/global.css'
import { useApi } from '../../hooks/useApi'

// ===== PAGE 13: ConsulterNoShows =====

const ConsulterNoShows = () => {
  const defaultStats = { total: 0, bloques: 0, tauxRecidive: 0 }
  const { data: noshows } = useApi('/noshows/statistiques', defaultStats)

  const defaultComptes = []
  const { data: comptesBloques } = useApi('/noshows/comptes-bloques', defaultComptes)

  const defaultRecidivistes = []
  const { data: topRecidivistes } = useApi('/noshows/top-recidivistes', defaultRecidivistes)

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span>No-Shows</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Gestion No-Shows</h1>
          </div>
        </header>

        <div className="page-content">
          <div className="stats-grid">
            <div className="stat-card">
              <h4>Total No-Shows</h4>
              <div className="stat-value">{noshows.total}</div>
            </div>
            <div className="stat-card">
              <h4>Comptes Bloqués</h4>
              <div className="stat-value">{noshows.bloques}</div>
            </div>
            <div className="stat-card">
              <h4>Taux Récidive</h4>
              <div className="stat-value">{noshows.tauxRecidive}%</div>
            </div>
          </div>

          <div className="section">
            <h3>Comptes Bloqués</h3>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>No-Shows</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {comptesBloques.map(compte => (
                    <tr key={compte.id}>
                      <td>{compte.nom}</td>
                      <td>{compte.email}</td>
                      <td>{compte.noshows}</td>
                      <td><button className="btn btn-warning btn-sm">Débloquer</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="section">
            <h3>Top 5 Récidivistes</h3>
            <div className="list-container">
              {topRecidivistes.map((rec, idx) => (
                <div key={idx} className="list-item">
                  <span>{idx + 1}. {rec.nom}</span>
                  <span className="count">{rec.count} no-shows</span>
                </div>
              ))}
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
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 20px;
        }
        .stat-card {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          border-left: 4px solid #e67e22;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .stat-card h4 { color: #757575; margin: 0 0 10px 0; font-size: 14px; }
        .stat-value { color: #e67e22; font-size: 28px; font-weight: 700; }
        .section {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        h3 { margin: 0 0 15px 0; color: #1a1a1a; border-bottom: 2px solid #e67e22; padding-bottom: 10px; }
        .table-container {
          overflow-x: auto;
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
          padding: 12px;
          text-align: left;
          font-weight: 600;
        }
        .data-table td {
          padding: 12px;
          border-bottom: 1px solid #ecf0f1;
        }
        .list-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .list-item {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          background-color: #f9f9f9;
          border-radius: 6px;
        }
        .count {
          background-color: #e67e22;
          color: #ffffff;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
        }
        .btn {
          padding: 6px 12px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
        }
        .btn-warning {
          background-color: #f39c12;
          color: #ffffff;
        }
        .btn-sm { padding: 6px 10px; }
        @media (max-width: 768px) {
          .sidebar { width: 200px; }
          .main-content { margin-left: 200px; }
          .stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

export default ConsulterNoShows
