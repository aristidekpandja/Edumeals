import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import '../../styles/global.css'

// ===== PAGE 5: FixerPrix =====

const FixerPrix = () => {
  const navigate = useNavigate()
  const [plats, setPlats] = useState([
    { id: 1, nom: 'Couscous Royal', prixActuel: 8000, prixNouveau: 8000 },
    { id: 2, nom: 'Pâtes Carbonara', prixActuel: 7500, prixNouveau: 7500 },
    { id: 3, nom: 'Salade César', prixActuel: 6990, prixNouveau: 6990 },
    { id: 4, nom: 'Burger Deluxe', prixActuel: 9990, prixNouveau: 9990 },
  ])

  const [augmentationGlobale, setAugmentationGlobale] = useState(0)
  const [selectedPlats, _setSelectedPlats] = useState({})

  const handlePriceChange = (id, newPrice) => {
    setPlats(plats.map(p =>
      p.id === id ? { ...p, prixNouveau: newPrice } : p
    ))
  }

  const handleApply = () => {
    const updated = plats.map(p => {
      if (selectedPlats[p.id]) {
        const newPrice = p.prixActuel * (1 + augmentationGlobale / 100)
        return { ...p, prixNouveau: parseFloat(newPrice.toFixed(2)) }
      }
      return p
    })
    setPlats(updated)
    alert('Prix appliqués avec succès!')
  }

  const handleSave = () => {
    const updated = plats.map(p => ({
      ...p,
      prixActuel: p.prixNouveau
    }))
    setPlats(updated)
    alert('Changements sauvegardés!')
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item" onClick={() => navigate('/gestionnaire/plats')} style={{ cursor: 'pointer' }}>
            <img src="/food.png" alt="Plats" width="20" />
            <span>Gestion Plats</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/menu')} style={{ cursor: 'pointer' }}>
            <img src="/menu-book.png" alt="Menu" width="20" />
            <span>Menu du Jour</span>
          </div>
          <div className="nav-item active" onClick={() => navigate('/gestionnaire/fixer-prix')} style={{ cursor: 'pointer' }}>
            <img src="/money.png" alt="Prix" width="20" />
            <span>Fixer Prix</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/creneaux')} style={{ cursor: 'pointer' }}>
            <img src="/clock.png" alt="Créneaux" width="20" />
            <span>Gérer Créneaux</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Fixer les Prix</h1>
          </div>
          <div className="header-right">
            <div className="user-profile">
              <span>Gestionnaire</span>
            </div>
          </div>
        </header>

        <div className="page-content">
          <div className="bulk-actions">
            <input
              type="number"
              value={augmentationGlobale}
              onChange={(e) => setAugmentationGlobale(parseFloat(e.target.value) || 0)}
              placeholder="Augmentation %"
              step="0.1"
            />
            <button className="btn btn-warning" onClick={handleApply}>Appliquer</button>
            <button className="btn btn-primary" onClick={handleSave}>Sauvegarder</button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Prix Actuel</th>
                  <th>Nouveau Prix</th>
                  <th>Variation</th>
                </tr>
              </thead>
              <tbody>
                {plats.map(plat => {
                  const variation = ((plat.prixNouveau - plat.prixActuel) / plat.prixActuel * 100).toFixed(1)
                  return (
                    <tr key={plat.id}>
                      <td>{plat.nom}</td>
                      <td>{plat.prixActuel.toFixed(0)}</td>
                      <td>
                        <input
                          type="number"
                          value={plat.prixNouveau}
                          onChange={(e) => handlePriceChange(plat.id, parseFloat(e.target.value))}
                          step="0.01"
                          style={{ width: '100px' }}
                        />
                      </td>
                      <td style={{ color: variation >= 0 ? '#27ae60' : '#e74c3c' }}>
                        {variation > 0 ? '+' : ''}{variation}%
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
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
          left: 0;
          top: 0;
          z-index: 1000;
              }
        .sidebar-header h2 { color: #e67e22; margin-bottom: 30px; }
        .sidebar-nav { display: flex; flex-direction: column; gap: 10px; }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 15px;
          color: #1a1a1a;
          cursor: pointer;
          border-radius: 8px;
          transition: 0.3s;
        }
        .nav-item.active { background-color: #e67e22; }
        .main-content {
          margin-left: 250px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: #ffffff;
          padding: 20px 30px;
          border-bottom: 2px solid #ecf0f1;
        }
        .header-left h1 { color: #1a1a1a; font-size: 28px; }
        .page-content { flex: 1; padding: 30px; background-color: #f5f5f5; }
        .bulk-actions {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        .bulk-actions input {
          padding: 10px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
        }
        .table-container {
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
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
          color: #1a1a1a;
        }
        .data-table td {
          padding: 15px;
          border-bottom: 1px solid #ecf0f1;
        }
        .btn {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }
        .btn-primary {
          background-color: #e67e22;
          color: #ffffff;
        }
        .btn-primary:hover { background-color: #d35400; }
        .btn-warning {
          background-color: #f39c12;
          color: #ffffff;
        }
        .user-profile {
          padding: 8px 15px;
          background-color: #f5f5f5;
          border-radius: 8px;
          font-size: 14px;
          color: #757575;
        }
        @media (max-width: 768px) {
          .sidebar { width: 200px; }
          .main-content { margin-left: 200px; }
        }
      `}</style>
    </div>
  )
}

export default FixerPrix
