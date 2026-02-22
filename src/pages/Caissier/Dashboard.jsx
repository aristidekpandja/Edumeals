import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import '../../styles/global.css'

const Dashboard = () => {
  const navigate = useNavigate()
  const [time, setTime] = useState(new Date())
  const [showNotifications, setShowNotifications] = useState(false)
  const [stats] = useState({
    commandesEnAttente: 8,
    totalRevenus: 1250.50,
    totalCommandes: 45,
    noshows: 2
  })

  const [notifications] = useState([
    { id: 1, message: 'Commande #CMD001 prête à servir', time: 'Il y a 5 min' },
    { id: 2, message: 'Nouvelle commande reçue', time: 'Il y a 12 min' },
    { id: 3, message: 'Alerte: 2 no-shows aujourd\'hui', time: 'Il y a 30 min' },
  ])

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const quickActions = [
    { id: 1, name: 'Scanner QR', icon: '/scanner.png', link: '/caissier/scanner' },
    { id: 2, name: 'Commandes', icon: '/shopping.png', link: '/caissier/commandes' },
    { id: 3, name: 'Encaissement', icon: '/money.png', link: '/caissier/encaissement' },
    { id: 4, name: 'No-Shows', icon: '/warning.png', link: '/caissier/noshows' }
  ]

  return (
    <div className="app-container">
      <Sidebar role="caissier" />

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" />
            <div>
              <h1 className="header-title">EduMeals</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Systeme Caissier</p>
            </div>
          </div>

          <div style={{ textAlign: 'right', flex: 1, marginLeft: '20px' }}>
            <p style={{ fontSize: '12px', color: '#666' }}>{formatDate(time)}</p>
            <p style={{ fontSize: '24px', fontWeight: '700', color: '#e67e22' }}>{formatTime(time)}</p>
          </div>

          <div className="header-actions">
            <button className="btn btn-outline btn-sm" onClick={() => setShowNotifications(!showNotifications)} style={{ cursor: 'pointer', position: 'relative' }}>
              <img src="/notifications.png" alt="Notifs" style={{ width: '16px', filter: 'brightness(0) saturate(100%) invert(76%) sepia(93%) saturate(1291%) hue-rotate(11deg) brightness(104%) contrast(106%)' }} />
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/caissier/profil')} style={{ cursor: 'pointer' }}>
              <img src="/user.png" alt="Profil" style={{ width: '16px', filter: 'brightness(0) saturate(100%) invert(76%) sepia(93%) saturate(1291%) hue-rotate(11deg) brightness(104%) contrast(106%)' }} />
            </button>
          </div>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div style={{
              position: 'absolute',
              right: '20px',
              top: '60px',
              backgroundColor: '#ffffff',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              zIndex: 1000,
              width: '300px',
              maxHeight: '400px',
              overflowY: 'auto'
            }}>
              <div style={{ padding: '15px', borderBottom: '1px solid #eee', fontWeight: 'bold', color: '#2c3e50' }}>
                Notifications
              </div>
              {notifications.map(notif => (
                <div key={notif.id} style={{
                  padding: '12px 15px',
                  borderBottom: '1px solid #f0f0f0',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  ':hover': { backgroundColor: '#f5f5f5' }
                }} onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'} onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}>
                  <div style={{ fontSize: '13px', color: '#333' }}>{notif.message}</div>
                  <div style={{ fontSize: '11px', color: '#999', marginTop: '5px' }}>{notif.time}</div>
                </div>
              ))}
            </div>
          )}
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Statistics Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-info">
                <h3>Commandes en Attente</h3>
                <div className="stat-value">{stats.commandesEnAttente}</div>
                <div className="stat-change positive">↑ À servir</div>
              </div>
              <div className="stat-icon">
                <img src="/shopping.png" alt="Commandes" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Total Revenus (Jour)</h3>
                <div className="stat-value">{stats.totalRevenus.toFixed(0)}</div>
                <div className="stat-change positive">↑ 12% vs hier</div>
              </div>
              <div className="stat-icon">
                <img src="/money.png" alt="Revenus" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Total Commandes</h3>
                <div className="stat-value">{stats.totalCommandes}</div>
                <div className="stat-change positive">↑ +5 depuis 12h</div>
              </div>
              <div className="stat-icon">
                <img src="/stats.png" alt="Commandes" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>No-Shows Détectés</h3>
                <div className="stat-value">{stats.noshows}</div>
                <div className="stat-change negative" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img src="/warning.png" alt="alerte" style={{ width: '16px' }} />
                  À vérifier
                </div>
              </div>
              <div className="stat-icon">
                <img src="/warning.png" alt="No-Shows" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title"><img src="/fast.png" alt="actions rapides" style={{ width: '20px', verticalAlign: 'middle', marginRight: '8px' }} />Actions Rapides</h2>
            </div>
            <div className="quick-actions">
              {quickActions.map(action => (
                <button key={action.id} onClick={() => navigate(action.link)} className="action-btn" style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <img src={action.icon} alt={action.name} />
                  <span>{action.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Commandes en Attente */}
          <div className="card" style={{ marginTop: '30px' }}>
            <div className="card-header">
              <div>
                <h2 className="card-title">Commandes en Attente</h2>
                <p className="card-subtitle">Les 8 prochaines commandes à servir</p>
              </div>
              <a href="/caissier/commandes-en-attente" className="btn btn-primary btn-sm">
                Voir Plus →
              </a>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Reference</th>
                    <th>Etudiant</th>
                    <th>Plats</th>
                    <th>Créneau</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#CMD001</td>
                    <td>KPANDJA Gbati Aristide</td>
                    <td>Poulet + Riz</td>
                    <td>12h30</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">Prêt</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#CMD002</td>
                    <td>FASSAHI Abasse</td>
                    <td>Steak + Frites</td>
                    <td>12h35</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">Prêt</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#CMD003</td>
                    <td>OUBOH Jean-paiul</td>
                    <td>Salade</td>
                    <td>12h40</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">Prêt</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#CMD004</td>
                    <td>DEKU Joël</td>
                    <td>Pizza</td>
                    <td>12h45</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">Prêt</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard