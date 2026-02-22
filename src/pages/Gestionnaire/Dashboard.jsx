import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import '../../styles/global.css'

const Dashboard = () => {
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [stats] = useState({
    totalMenus: 124,
    totalRevenus: 10000,
    totalCommandes: 57,
    totalClients: 199,
    noshows: 5,
    comptesBloque: 3
  })

  const [platsPopulaires] = useState([
    { id: 1, nom: 'Riz Poulet', image: '/IMG/riz-poulet.jpeg', ventes: 156 },
    { id: 2, nom: 'Frites', image: '/IMG/frite.jpg', ventes: 142 },
    { id: 3, nom: 'Spaghetti', image: '/IMG/spaghetti.jpeg', ventes: 128 },
    { id: 4, nom: 'Crêpes', image: '/IMG/crêpes.jpeg', ventes: 115 },
    { id: 5, nom: 'Attiéké Poisson', image: '/IMG/Attiéké Poisson.jpeg', ventes: 98 }
  ])

  const [revenusParJour] = useState([
    { jour: 'Dim', revenu: 2500 },
    { jour: 'Lun', revenu: 3200 },
    { jour: 'Mar', revenu: 2800 },
    { jour: 'Mer', revenu: 3500 },
    { jour: 'Jeu', revenu: 4000 },
    { jour: 'Ven', revenu: 4500 },
    { jour: 'Sam', revenu: 3800 }
  ])

  // Auto-carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % platsPopulaires.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [platsPopulaires.length])

  const [notifications] = useState([
    { id: 1, message: 'Menu du jour à configurer', time: 'Il y a 1h' },
    { id: 2, message: '5 no-shows détectés', time: 'Il y a 2h' },
    { id: 3, message: '3 comptes bloqués en attente', time: 'Il y a 3h' },
    { id: 4, message: 'Rapport mensuel généré', time: 'Il y a 5h' },
  ])

  const quickActions = [
    { id: 1, name: 'Menu du Jour', icon: '/menu-book.png', link: '/gestionnaire/menu' },
    { id: 2, name: 'Créer Plat', icon: '/add.png', link: '/gestionnaire/creer-plat' },
    { id: 3, name: 'Fixer Prix', icon: '/money.png', link: '/gestionnaire/fixer-prix' },
    { id: 4, name: 'Créneaux', icon: '/clock.png', link: '/gestionnaire/creneaux' },
    { id: 5, name: 'Statistiques', icon: '/stats.png', link: '/gestionnaire/statistiques' },
    { id: 6, name: 'Rapports', icon: '/pdf.png', link: '/gestionnaire/rapports' }
  ]

  const alertes = [
    { id: 1, type: 'warning', message: '3 comptes bloqués en attente de déblocage' },
    { id: 2, type: 'info', message: 'Menu du jour doit être défini' },
    { id: 3, type: 'danger', message: '5 no-shows détectés aujourd\'hui' }
  ]

  return (
    <div className="app-container">
      <Sidebar role="gestionnaire" />

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" />
            <div>
              <h1 className="header-title">EduMeals</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Système Gestionnaire</p>
            </div>
          </div>

          <div style={{ flex: 1 }}></div>

          <div className="header-actions">
            <input 
              type="text" 
              placeholder="Rechercher..." 
              style={{
                padding: '8px 15px',
                border: '1px solid #e67e22',
                borderRadius: '8px',
                fontSize: '13px',
                width: '200px'
              }}
            />
            <button className="btn btn-outline btn-sm" onClick={() => setShowNotifications(!showNotifications)} style={{ cursor: 'pointer', position: 'relative' }}>
              <img src="/notifications.png" alt="Notifs" style={{ width: '16px', filter: 'brightness(0) saturate(100%) invert(76%) sepia(93%) saturate(1291%) hue-rotate(11deg) brightness(104%) contrast(106%)' }} />
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/gestionnaire/profil')} style={{ cursor: 'pointer' }}>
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
                Notifications ({notifications.length})
              </div>
              {notifications.map(notif => (
                <div key={notif.id} style={{
                  padding: '12px 15px',
                  borderBottom: '1px solid #f0f0f0',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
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
          {/* Alertes */}
          {alertes.length > 0 && (
            <div style={{ marginBottom: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px' }}>
              {alertes.map(alerte => (
                <div key={alerte.id} style={{
                  padding: '15px',
                  borderRadius: '8px',
                  borderLeft: '4px solid ' + (alerte.type === 'danger' ? '#e74c3c' : alerte.type === 'warning' ? '#f39c12' : '#3498db'),
                  background: alerte.type === 'danger' ? '#fef5f5' : alerte.type === 'warning' ? '#fffdf4' : '#f0f8ff'
                }}>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#333', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img src={alerte.type === 'danger' ? '/warning.png' : alerte.type === 'warning' ? '/fast.png' : '/notifications.png'} alt="alerte" style={{ width: '18px', height: '18px' }} />
                    {alerte.message}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Statistics Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-info">
                <h3>Total Menus</h3>
                <div className="stat-value">{stats.totalMenus}</div>
                <div className="stat-change positive">↑ 12.5%</div>
              </div>
              <div className="stat-icon">
                <img src="/menu-book.png" alt="Menus" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Revenus Globaux</h3>
                <div className="stat-value">{stats.totalRevenus.toLocaleString()}</div>
                <div className="stat-change positive">↑ 4% vs semaine</div>
              </div>
              <div className="stat-icon">
                <img src="/finance.png" alt="Revenus" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Commandes</h3>
                <div className="stat-value">{stats.totalCommandes}</div>
                <div className="stat-change positive">↑ 2.18%</div>
              </div>
              <div className="stat-icon">
                <img src="/stats.png" alt="Commandes" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Clients Actifs</h3>
                <div className="stat-value">{stats.totalClients}</div>
                <div className="stat-change positive">↑ 3.2%</div>
              </div>
              <div className="stat-icon">
                <img src="/user-group.png" alt="Clients" style={{ width: '40px', height: '40px', filter: 'brightness(0) invert(1)' }} />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card" style={{ marginTop: '30px' }}>
            <div className="card-header">
              <h2 className="card-title"><img src="/fast.png" alt="accès rapides" style={{ width: '20px', marginRight: '8px', verticalAlign: 'middle' }} />Accès Rapides</h2>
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

          {/* Graphiques Dummy */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginTop: '30px' }}>
            {/* Revenus par Jour - Graphique */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Revenus par Jour</h2>
              </div>
              <div style={{ height: '250px', padding: '20px', display: 'flex', alignItems: 'flex-end', gap: '8px', background: '#f9f9f9', borderRadius: '8px' }}>
                {revenusParJour.map((item, idx) => {
                  const maxRevenu = Math.max(...revenusParJour.map(r => r.revenu))
                  const hauteur = (item.revenu / maxRevenu) * 180
                  return (
                    <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '100%',
                        height: `${hauteur}px`,
                        backgroundColor: '#e67e22',
                        borderRadius: '4px 4px 0 0',
                        transition: 'background-color 0.2s'
                      }} onMouseEnter={(e) => e.target.style.backgroundColor = '#d97519'} onMouseLeave={(e) => e.target.style.backgroundColor = '#e67e22'} />
                      <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#666' }}>{item.jour}</span>
                      <span style={{ fontSize: '9px', color: '#999' }}>{item.revenu} FCFA</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Plats Populaires - Carrousel */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Plats Populaires</h2>
              </div>
              <div style={{ height: '250px', position: 'relative', background: '#f9f9f9', borderRadius: '8px', overflow: 'hidden' }}>
                {/* Carousel */}
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <img
                    src={platsPopulaires[carouselIndex].image}
                    alt={platsPopulaires[carouselIndex].nom}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  
                  {/* Info overlay */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                    color: 'white',
                    padding: '15px',
                    textAlign: 'center'
                  }}>
                    <p style={{ margin: '0 0 5px 0', fontSize: '14px', fontWeight: 'bold' }}>{platsPopulaires[carouselIndex].nom}</p>
                    <p style={{ margin: 0, fontSize: '12px' }}>{platsPopulaires[carouselIndex].ventes} ventes</p>
                  </div>

                  {/* Navigation arrows */}
                  <button
                    onClick={() => setCarouselIndex((prev) => (prev - 1 + platsPopulaires.length) % platsPopulaires.length)}
                    style={{
                      position: 'absolute',
                      left: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(230, 126, 34, 0.8)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '35px',
                      height: '35px',
                      fontSize: '18px',
                      cursor: 'pointer'
                    }}
                  >
                    ❮
                  </button>
                  <button
                    onClick={() => setCarouselIndex((prev) => (prev + 1) % platsPopulaires.length)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'rgba(230, 126, 34, 0.8)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '35px',
                      height: '35px',
                      fontSize: '18px',
                      cursor: 'pointer'
                    }}
                  >
                    ❯
                  </button>

                  {/* Indicators */}
                  <div style={{ position: 'absolute', bottom: '5px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' }}>
                    {platsPopulaires.map((_, idx) => (
                      <div
                        key={idx}
                        onClick={() => setCarouselIndex(idx)}
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: idx === carouselIndex ? '#e67e22' : 'rgba(255,255,255,0.5)',
                          cursor: 'pointer',
                          transition: 'background-color 0.2s'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card" style={{ marginTop: '30px' }}>
            <div className="card-header">
              <h2 className="card-title">Activité Récente</h2>
            </div>

            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Utilisateur</th>
                    <th>Date/Heure</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><img src="/edit.png" alt="mod" style={{ width: '18px' }} /> Modification</td>
                    <td>Modification prix Poulet</td>
                    <td>Admin</td>
                    <td>14/02/2026 14:30</td>
                    <td><span style={{ color: '#27ae60', fontWeight: '600' }}>Validé</span></td>
                  </tr>
                  <tr>
                    <td><img src="/add.png" alt="ajout" style={{ width: '18px' }} /> Création</td>
                    <td>Création compte Caissier</td>
                    <td>Gestionnaire</td>
                    <td>14/02/2026 13:45</td>
                    <td><span style={{ color: '#27ae60', fontWeight: '600' }}>Validé</span></td>
                  </tr>
                  <tr>
                    <td><img src="/menu-book.png" alt="menu" style={{ width: '18px' }} /> Menu</td>
                    <td>Définition menu du jour</td>
                    <td>Admin</td>
                    <td>14/02/2026 08:00</td>
                    <td><span style={{ color: '#27ae60', fontWeight: '600' }}>Validé</span></td>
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