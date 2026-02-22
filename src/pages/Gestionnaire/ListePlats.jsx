import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import '../../styles/global.css'

const ListePlats = () => {
  const navigate = useNavigate()

  const [plats, setPlats] = useState([
    { id: 1, nom: 'Couscous Royal', prix: 8000, dispo: true, image: '/IMG/Attiéké Poisson.jpeg' },
    { id: 2, nom: 'Pâtes Carbonara', prix: 7500, dispo: true, image: '/IMG/spaghetti.jpeg' },
    { id: 3, nom: 'Salade César', prix: 6990, dispo: false, image: '/IMG/crêpes.jpeg' },
    { id: 4, nom: 'Burger Deluxe', prix: 9990, dispo: true, image: '/IMG/frite.jpg' },
    { id: 5, nom: 'Pizza Margherita', prix: 8500, dispo: true, image: '/IMG/riz-poulet.jpeg' },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterDispo, setFilterDispo] = useState('tous')

  const handleModifier = (id) => {
    alert(`Modification du plat ${id}`)
  }

  const handleSupprimer = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce plat ?')) {
      setPlats(plats.filter(p => p.id !== id))
    }
  }

  const filteredPlats = plats.filter(plat => {
    const matchSearch = plat.nom.toLowerCase().includes(searchTerm.toLowerCase())
    const matchDispo = filterDispo === 'tous' || 
                      (filterDispo === 'disponible' && plat.dispo) ||
                      (filterDispo === 'indisponible' && !plat.dispo)
    return matchSearch && matchDispo
  })

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active" onClick={() => navigate('/gestionnaire/plats')} style={{ cursor: 'pointer' }}>
            <img src="/food.png" alt="Plats" width="20" />
            <span>Gestion Plats</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/menu')} style={{ cursor: 'pointer' }}>
            <img src="/menu-book.png" alt="Menu" width="20" />
            <span>Menu du Jour</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/fixer-prix')} style={{ cursor: 'pointer' }}>
            <img src="/money.png" alt="Prix" width="20" />
            <span>Fixer Prix</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/creneaux')} style={{ cursor: 'pointer' }}>
            <img src="/clock.png" alt="Créneaux" width="20" />
            <span>Gérer Créneaux</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/statistiques')} style={{ cursor: 'pointer' }}>
            <img src="/stats.png" alt="Stats" width="20" />
            <span>Statistiques</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/rapports')} style={{ cursor: 'pointer' }}>
            <img src="/pdf.png" alt="Rapports" width="20" />
            <span>Générer Rapports</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/utilisateurs')} style={{ cursor: 'pointer' }}>
            <img src="/user-group.png" alt="Utilisateurs" width="20" />
            <span>Utilisateurs</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/noshows')} style={{ cursor: 'pointer' }}>
            <img src="/warning.png" alt="No-Shows" width="20" />
            <span>No-Shows</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/transactions')} style={{ cursor: 'pointer' }}>
            <img src="/card.png" alt="Transactions" width="20" />
            <span>Transactions</span>
          </div>
          <div className="nav-item" onClick={() => navigate('/gestionnaire/exporter')} style={{ cursor: 'pointer' }}>
            <img src="/microsoft-excel.png" alt="Exporter" width="20" />
            <span>Exporter Données</span>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <h1>Liste des Plats</h1>
          </div>
          <div className="header-right">
            <div className="user-profile">
              <span>Gestionnaire</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="page-content">
          <div className="content-header">
            <button className="btn btn-primary" onClick={() => navigate('/gestionnaire/creer-plat')}>+ Créer un Plat</button>
          </div>

          {/* Filtres */}
          <div className="filters-section">
            <input
              type="text"
              placeholder="Rechercher un plat..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select
              value={filterDispo}
              onChange={(e) => setFilterDispo(e.target.value)}
              className="filter-select"
            >
              <option value="tous">Tous</option>
              <option value="disponible">Disponible</option>
              <option value="indisponible">Indisponible</option>
            </select>
          </div>

          {/* Tableau des Plats */}
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Nom</th>
                  <th>Prix</th>
                  <th>Disponibilité</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlats.map(plat => (
                  <tr key={plat.id}>
                    <td>
                      <div className="img-cell">
                          <img src={plat.image ? plat.image : '/food.png'} alt={plat.nom} width="50" />
                      </div>
                    </td>
                    <td>{plat.nom}</td>
                    <td>{plat.prix.toFixed(0)}</td>
                    <td>
                      <span className={`badge ${plat.dispo ? 'badge-success' : 'badge-danger'}`}>
                        {plat.dispo ? 'Disponible' : 'Indisponible'}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => handleModifier(plat.id)}
                      >
                        Modifier
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleSupprimer(plat.id)}
                      >
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="total-items">
            Total: {filteredPlats.length} plat(s)
          </div>
        </div>
      </main>

      <style jsx>{`
        .app-container {
          display: flex;
          min-height: 100vh;
          width: 100%;
        }

        .sidebar {
          width: 250px;
          background: #ffffff;
          padding: 20px;
          overflow-y: auto;
          position: fixed;
          height: 100vh;
          left: 0;
          top: 0;
          z-index: 1000;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
        }

        .sidebar-header h2 {
          color: #e67e22;
          margin-bottom: 30px;
          font-size: 24px;
        }

        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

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

        .nav-item:hover,
        .nav-item.active {
          background-color: #e67e22;
          color: #ffffff;
        }

        .nav-item img {
          width: 20px;
          height: 20px;
          opacity: 0.8;
        }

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
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .header-left h1 {
          color: #1a1a1a;
          font-size: 28px;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .user-profile {
          padding: 8px 15px;
          background-color: #f5f5f5;
          border-radius: 8px;
          font-size: 14px;
          color: #757575;
        }

        .page-content {
          flex: 1;
          padding: 30px;
          background-color: #f5f5f5;
        }

        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .btn {
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: 0.3s;
        }

        .btn-primary {
          background-color: #e67e22;
          color: #ffffff;
        }

        .btn-primary:hover {
          background-color: #d35400;
        }

        .btn-warning {
          background-color: #f39c12;
          color: #ffffff;
          margin-right: 5px;
        }

        .btn-danger {
          background-color: #e74c3c;
          color: #ffffff;
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 12px;
        }

        .filters-section {
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
        }

        .search-input,
        .filter-select {
          padding: 10px 15px;
          border: 1px solid #ecf0f1;
          border-radius: 8px;
          font-size: 14px;
          background-color: #ffffff;
        }

        .search-input {
          flex: 1;
          max-width: 300px;
        }

        .table-container {
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          margin-bottom: 20px;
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

        .data-table tbody tr:hover {
          background-color: #f9f9f9;
        }

        .img-cell {
          display: flex;
          align-items: center;
        }

        .img-cell img {
          border-radius: 6px;
        }

        .badge {
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .badge-success {
          background-color: #27ae60;
          color: #ffffff;
        }

        .badge-danger {
          background-color: #e74c3c;
          color: #ffffff;
        }

        .total-items {
          text-align: right;
          padding: 15px;
          color: #757575;
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .sidebar {
            width: 200px;
          }

          .main-content {
            margin-left: 200px;
          }

          .header {
            flex-direction: column;
            gap: 15px;
          }

          .filters-section {
            flex-direction: column;
          }

          .search-input {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  )
}

export default ListePlats
