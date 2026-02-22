import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import '../../styles/global.css'

const GererCreneaux = () => {
  const [creneaux] = useState([
    { id: 1, nom: 'Petit-Déjeuner', heureDebut: '10:00', heureFin: '11:00', actif: true },
    { id: 2, nom: 'Déjeuner', heureDebut: '12:00', heureFin: '14:00', actif: true },
    { id: 3, nom: 'Goûter', heureDebut: '16:00', heureFin: '17:00', actif: false },
  ])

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
            <div><h1 className="header-title">Gérer les Créneaux</h1></div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Configuration Créneaux de Service</h2>
            </div>

            <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {creneaux.map(creneau => (
                <div key={creneau.id} style={{ border: '1px solid #e67e22', borderRadius: '8px', padding: '15px', background: creneau.actif ? '#fff' : '#f5f5f5' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h3 style={{ margin: '0', fontSize: '16px', fontWeight: '600', color: '#333' }}>{creneau.nom}</h3>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked={creneau.actif} style={{ marginRight: '8px' }} />
                      <span style={{ fontSize: '13px', color: '#666' }}>Actif</span>
                    </label>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '5px', fontWeight: '600' }}>Heure début</label>
                      <input type="time" defaultValue={creneau.heureDebut} style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '5px', fontWeight: '600' }}>Heure fin</label>
                      <input type="time" defaultValue={creneau.heureFin} style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    </div>
                  </div>

                  <button className="btn btn-primary" style={{ width: '100%' }}>Enregistrer</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GererCreneaux
