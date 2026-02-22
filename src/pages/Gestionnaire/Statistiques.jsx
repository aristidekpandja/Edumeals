import React, { useState } from 'react'
import '../../styles/global.css'

const Statistiques = () => {
  const [filterPeriode, setFilterPeriode] = useState('mois')

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/IMG/EduMeals-remove.png" alt="EduMeals" style={{ height: '100px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>GESTIONNAIRE</h2>
        </div>
      </aside>

      <div className="main-content">
        <header className="header">
          <div className="header-logo"><img src="/EduMeals.png" alt="EduMeals" />
            <div><h1 className="header-title">Statistiques</h1></div>
          </div>
        </header>

        <div className="dashboard-content">
          <div style={{ marginBottom: '20px' }}>
            <select value={filterPeriode} onChange={(e) => setFilterPeriode(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #e67e22', borderRadius: '6px' }}>
              <option value="jour">Jour</option>
              <option value="semaine">Semaine</option>
              <option value="mois">Mois</option>
              <option value="annee">Année</option>
            </select>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-info">
                <h3>Revenus</h3>
                <div className="stat-value">10,250 FCFA</div>
                <div className="stat-change positive">↑ Excellent</div>
              </div>
              <div className="stat-icon"><img src="/money.png" alt="Revenus" style={{ width: '40px', filter: 'brightness(0) invert(1)' }} /></div>
            </div>
            <div className="stat-card">
              <div className="stat-info">
                <h3>Commandes</h3>
                <div className="stat-value">234</div>
                <div className="stat-change positive">↑ +12%</div>
              </div>
              <div className="stat-icon"><img src="/shopping.png" alt="Commandes" style={{ width: '40px', filter: 'brightness(0) invert(1)' }} /></div>
            </div>
            <div className="stat-card">
              <div className="stat-info">
                <h3>No-Shows</h3>
                <div className="stat-value">8</div>
                <div className="stat-change negative">↓ 2.3%</div>
              </div>
              <div className="stat-icon"><img src="/warning.png" alt="No-Shows" style={{ width: '40px', filter: 'brightness(0) invert(1)' }} /></div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginTop: '30px' }}>
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Revenus par Jour</h2>
              </div>
              <div style={{ height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f9f9f9', borderRadius: '8px' }}>
                <p style={{ color: '#999' }}>📈 Graphique (Chart.js)</p>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Plats Populaires</h2>
              </div>
              <div style={{ height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f9f9f9', borderRadius: '8px' }}>
                <p style={{ color: '#999' }}>🍽️ Top 5 plats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statistiques