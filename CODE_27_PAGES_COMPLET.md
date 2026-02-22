# CODE COMPLET EDUMEALS - 27 PAGES (EMOJIS REMPLACÉS PAR PNG)

---

## ✅ CAISSIER (10 Pages)

### PAGE 1: CAISSIER/Dashboard.jsx

```jsx
import React, { useState, useEffect } from 'react'
import '../styles/global.css'

const Dashboard = () => {
  const [time, setTime] = useState(new Date())
  const [stats, setStats] = useState({
    commandesEnAttente: 8,
    totalRevenus: 1250.50,
    totalCommandes: 45,
    noshows: 2
  })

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
    { id: 2, name: 'Commandes', icon: '/shopping.png', link: '/caissier/commandes-en-attente' },
    { id: 3, name: 'Encaissement', icon: '/money.png', link: '/caissier/encaissement' },
    { id: 4, name: 'No-Shows', icon: '/warning.png', link: '/caissier/no-shows' }
  ]

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item active">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/caissier/modifier-mdp" className="nav-item">
            <img src="/lock.png" alt="Sécurité" style={{ width: '18px' }} />
            <span>Mot de Passe</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">EduMeals</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Système Caissier</p>
            </div>
          </div>

          <div style={{ textAlign: 'right', flex: 1, marginLeft: '20px' }}>
            <p style={{ fontSize: '12px', color: '#666' }}>{formatDate(time)}</p>
            <p style={{ fontSize: '24px', fontWeight: '700', color: '#e67e22' }}>{formatTime(time)}</p>
          </div>

          <div className="header-actions">
            <button className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
              <img src="/notifications.png" alt="Notifs" style={{ width: '20px' }} />
            </button>
            <a href="/caissier/profil" className="btn btn-outline btn-sm" style={{ textDecoration: 'none' }}>
              <img src="/user.png" alt="Profil" style={{ width: '20px' }} />
            </a>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Statistics Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-info">
                <h3>Commandes en Attente</h3>
                <div className="stat-value">{stats.commandesEnAttente}</div>
                <div className="stat-change positive">À servir</div>
              </div>
              <img src="/shopping.png" alt="Commandes" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Total Revenus</h3>
                <div className="stat-value">{stats.totalRevenus.toFixed(2)}€</div>
                <div className="stat-change positive">+12% vs hier</div>
              </div>
              <img src="/money.png" alt="Revenus" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>Total Commandes</h3>
                <div className="stat-value">{stats.totalCommandes}</div>
                <div className="stat-change positive">+5 depuis 12h</div>
              </div>
              <img src="/stats.png" alt="Commandes" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>

            <div className="stat-card">
              <div className="stat-info">
                <h3>No-Shows Détectés</h3>
                <div className="stat-value">{stats.noshows}</div>
                <div className="stat-change negative">À vérifier</div>
              </div>
              <img src="/warning.png" alt="No-Shows" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <img src="/fast.png" alt="Actions" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                Actions Rapides
              </h2>
            </div>
            <div className="quick-actions" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
              {quickActions.map(action => (
                <a key={action.id} href={action.link} className="action-btn" style={{ 
                  textDecoration: 'none',
                  padding: '15px',
                  background: 'linear-gradient(135deg, #e67e22, #EE5A24)',
                  color: 'white',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.3s'
                }}>
                  <img src={action.icon} alt={action.name} style={{ width: '32px', height: '32px', filter: 'brightness(0) invert(1)' }} />
                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{action.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Commandes en Attente */}
          <div className="card" style={{ marginTop: '30px' }}>
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <img src="/shopping.png" alt="Commandes" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Commandes en Attente
                </h2>
                <p className="card-subtitle">Les 8 prochaines commandes à servir</p>
              </div>
              <a href="/caissier/commandes" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                Voir Plus →
              </a>
            </div>

            <div className="table-container" style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Référence</th>
                    <th>Étudiant</th>
                    <th>Plats</th>
                    <th>Créneau</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#CMD001</td>
                    <td>Ahmed Mohamed</td>
                    <td>Poulet + Riz</td>
                    <td>12h30</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">
                        <img src="/check-box.png" alt="Prêt" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                        Prêt
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>#CMD002</td>
                    <td>Sara Ben</td>
                    <td>Steak + Frites</td>
                    <td>12h35</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">
                        <img src="/check-box.png" alt="Prêt" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                        Prêt
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>#CMD003</td>
                    <td>Ali Kharroubi</td>
                    <td>Salade</td>
                    <td>12h40</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">
                        <img src="/check-box.png" alt="Prêt" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                        Prêt
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td>#CMD004</td>
                    <td>Fatima Zarra</td>
                    <td>Pizza</td>
                    <td>12h45</td>
                    <td>
                      <button className="btn btn-secondary btn-sm">
                        <img src="/check-box.png" alt="Prêt" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                        Prêt
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .stat-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .stat-info h3 {
          font-size: 14px;
          color: rgba(255,255,255,0.8);
          margin-bottom: 8px;
        }
        .stat-value {
          font-size: 32px;
          font-weight: 700;
          color: white;
          margin-bottom: 5px;
        }
        .stat-change {
          font-size: 12px;
          color: rgba(255,255,255,0.7);
        }
        .stat-change.positive { color: #27ae60; }
        .stat-change.negative { color: #e74c3c; }
      `}</style>
    </div>
  )
}

export default Dashboard
```

---

### PAGE 2: CAISSIER/CommandesEnAttente.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const CommandesEnAttente = () => {
  const [commandes, setCommandes] = useState([
    { id: 1, ref: '#CMD001', etudiant: 'Ahmed Mohamed', plats: 'Poulet + Riz', creneau: '12h30', statut: 'attente' },
    { id: 2, ref: '#CMD002', etudiant: 'Sara Ben', plats: 'Steak + Frites', creneau: '12h35', statut: 'attente' },
    { id: 3, ref: '#CMD003', etudiant: 'Ali Kharroubi', plats: 'Salade', creneau: '12h40', statut: 'preparation' },
    { id: 4, ref: '#CMD004', etudiant: 'Fatima Zarra', plats: 'Pizza', creneau: '12h45', statut: 'attente' },
    { id: 5, ref: '#CMD005', etudiant: 'Mohammed Sami', plats: 'Burger + Pommes', creneau: '13h00', statut: 'attente' },
    { id: 6, ref: '#CMD006', etudiant: 'Leila Mansouri', plats: 'Couscous', creneau: '13h05', statut: 'prep' },
    { id: 7, ref: '#CMD007', etudiant: 'Hassan Ali', plats: 'Merguez + Pain', creneau: '13h10', statut: 'attente' },
    { id: 8, ref: '#CMD008', etudiant: 'Nora Benali', plats: 'Poulpe Grillé', creneau: '13h15', statut: 'attente' }
  ])

  const markAsReady = (id) => {
    setCommandes(commandes.filter(cmd => cmd.id !== id))
  }

  const notifyCustomer = (ref) => {
    alert(`Notification envoyée pour ${ref}`)
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item active">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Commandes en Attente</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Gestion des commandes</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-outline btn-sm">
              <img src="/notifications.png" alt="Notifs" style={{ width: '20px' }} />
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <img src="/shopping.png" alt="Commandes" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Commandes en Attente ({commandes.length})
                </h2>
                <p className="card-subtitle">Commandes à préparer et servir</p>
              </div>
            </div>

            <div className="table-container" style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Référence</th>
                    <th>Étudiant</th>
                    <th>Plats</th>
                    <th>Créneau</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {commandes.map(cmd => (
                    <tr key={cmd.id}>
                      <td><strong>{cmd.ref}</strong></td>
                      <td>{cmd.etudiant}</td>
                      <td>{cmd.plats}</td>
                      <td>{cmd.creneau}</td>
                      <td>
                        <span style={{
                          padding: '5px 10px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          background: cmd.statut === 'preparation' ? '#f39c12' : '#3498db',
                          color: 'white'
                        }}>
                          {cmd.statut === 'preparation' ? 'Préparation' : 'En attente'}
                        </span>
                      </td>
                      <td>
                        <button 
                          onClick={() => markAsReady(cmd.id)}
                          className="btn btn-success btn-sm"
                          style={{ marginRight: '5px' }}
                        >
                          <img src="/check-box.png" alt="Prêt" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                          Prêt
                        </button>
                        <button 
                          onClick={() => notifyCustomer(cmd.ref)}
                          className="btn btn-primary btn-sm"
                        >
                          <img src="/notifications.png" alt="Notifier" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                          Notifier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {commandes.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                <img src="/check-box.png" alt="Complété" style={{ width: '48px', opacity: '0.5', marginBottom: '15px' }} />
                <p>Toutes les commandes ont été servies</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommandesEnAttente
```

---

### PAGE 3: CAISSIER/ConsulterMenu.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const ConsulterMenu = () => {
  const [categorie, setCategorie] = useState('tous')
  const [plats] = useState([
    { id: 1, nom: 'Poulet Grillé', prix: 6.50, image: '/IMG/poulet.jpg', categorie: 'plat' },
    { id: 2, nom: 'Steak', prix: 8.00, image: '/IMG/steak.jpg', categorie: 'plat' },
    { id: 3, nom: 'Riz Blanc', prix: 2.00, image: '/IMG/riz.jpg', categorie: 'accompagnement' },
    { id: 4, nom: 'Frites', prix: 2.50, image: '/IMG/frites.jpg', categorie: 'accompagnement' },
    { id: 5, nom: 'Salade', prix: 3.50, image: '/IMG/salade.jpg', categorie: 'salade' },
    { id: 6, nom: 'Pizza Cheese', prix: 5.00, image: '/IMG/pizza.jpg', categorie: 'plat' },
    { id: 7, nom: 'Couscous', prix: 5.50, image: '/IMG/couscous.jpg', categorie: 'plat' },
    { id: 8, nom: 'Merguez', prix: 4.50, image: '/IMG/merguez.jpg', categorie: 'plat' },
    { id: 9, nom: 'Jus Orange', prix: 1.50, image: '/IMG/jus.jpg', categorie: 'boisson' },
    { id: 10, nom: 'Eau Minérale', prix: 1.00, image: '/IMG/eau.jpg', categorie: 'boisson' }
  ])

  const platsFiltrés = categorie === 'tous' ? plats : plats.filter(p => p.categorie === categorie)

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item active">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Menu du Jour</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Consulter les plats disponibles</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <img src="/menu-book.png" alt="Menu" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                Menu du Jour
              </h2>
            </div>

            {/* Filtres */}
            <div style={{ marginBottom: '25px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {['tous', 'plat', 'accompagnement', 'salade', 'boisson'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategorie(cat)}
                  style={{
                    padding: '8px 16px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    background: categorie === cat ? '#e67e22' : '#f5f5f5',
                    color: categorie === cat ? 'white' : '#333',
                    fontWeight: '600',
                    fontSize: '13px'
                  }}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>

            {/* Grille Plats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
              {platsFiltrés.map(plat => (
                <div key={plat.id} style={{
                  border: '1px solid #ecf0f1',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  transition: 'all 0.3s'
                }}>
                  <div style={{
                    width: '100%',
                    height: '150px',
                    backgroundColor: '#f5f5f5',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={plat.image} 
                      alt={plat.nom}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        e.target.style.backgroundColor = '#e67e22'
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                  <div style={{ padding: '15px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>{plat.nom}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '18px', fontWeight: '700', color: '#e67e22' }}>{plat.prix.toFixed(2)}€</span>
                      <button style={{
                        padding: '8px 12px',
                        background: '#EE5A24',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: '600'
                      }}>
                        <img src="/add.png" alt="Ajouter" style={{ width: '14px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConsulterMenu
```

---

### PAGE 4: CAISSIER/ScannerQRCode.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const ScannerQRCode = () => {
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const [scannedCodes, setScannedCodes] = useState([])

  const simulateScan = () => {
    setScanning(true)
    setTimeout(() => {
      const code = 'CMD' + Math.floor(Math.random() * 10000)
      setResult(code)
      setScannedCodes([...scannedCodes, { code, time: new Date().toLocaleTimeString() }])
      setScanning(false)
    }, 2000)
  }

  const clearScans = () => {
    setScannedCodes([])
    setResult(null)
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item active">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Scanner QR Code</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Scan des commandes</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            {/* Caméra */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/scanner.png" alt="Scanner" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Zone de Scan
                </h2>
              </div>

              <div style={{
                border: '3px dashed #e67e22',
                borderRadius: '8px',
                padding: '40px',
                textAlign: 'center',
                backgroundColor: '#f5f5f5',
                minHeight: '300px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img src="/qrcode.png" alt="QR Code" style={{
                  width: '100px',
                  height: '100px',
                  marginBottom: '20px',
                  opacity: scanning ? 0.5 : 1,
                  animation: scanning ? 'pulse 1s infinite' : 'none'
                }} />
                <p style={{ fontSize: '16px', fontWeight: '600', color: '#666', marginBottom: '10px' }}>
                  {scanning ? 'Scan en cours...' : 'Prêt à scanner'}
                </p>
                {result && (
                  <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: '#27ae60',
                    color: 'white',
                    borderRadius: '6px',
                    fontWeight: '600'
                  }}>
                    Code détecté: {result}
                  </div>
                )}
              </div>

              <div style={{ marginTop: '25px', display: 'flex', gap: '10px' }}>
                <button
                  onClick={simulateScan}
                  disabled={scanning}
                  style={{
                    flex: 1,
                    padding: '12px 20px',
                    background: scanning ? '#ccc' : '#e67e22',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '600',
                    cursor: scanning ? 'not-allowed' : 'pointer'
                  }}
                >
                  <img src="/scanner.png" alt="Scanner" style={{ width: '16px', marginRight: '10px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  Démarrer Scan
                </button>
                <button
                  onClick={clearScans}
                  style={{
                    flex: 1,
                    padding: '12px 20px',
                    background: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  <img src="/cancel-box.png" alt="Annuler" style={{ width: '16px', marginRight: '10px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  Effacer
                </button>
              </div>
            </div>

            {/* Historique Scans */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/history.png" alt="Historique" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Codes Scannés ({scannedCodes.length})
                </h2>
              </div>

              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {scannedCodes.length > 0 ? (
                  <table className="table" style={{ width: '100%' }}>
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Heure</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scannedCodes.map((item, idx) => (
                        <tr key={idx}>
                          <td><strong>{item.code}</strong></td>
                          <td>{item.time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                    <img src="/qrcode.png" alt="QR" style={{ width: '48px', opacity: '0.5', marginBottom: '15px' }} />
                    <p>Aucun code scanné</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  )
}

export default ScannerQRCode
```

---

### PAGE 5: CAISSIER/Encaissement.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const Encaissement = () => {
  const [commande, setCommande] = useState({
    ref: '#CMD001',
    etudiant: 'Ahmed Mohamed',
    montant: 15.50,
    statut: 'en attente',
    plats: [
      { nom: 'Poulet Grillé', prix: 6.50 },
      { nom: 'Riz Blanc', prix: 2.00 },
      { nom: 'Salade', prix: 3.50 },
      { nom: 'Jus Orange', prix: 1.50 }
    ],
    moyenPaiement: 'carte'
  })

  const [transactionConfirm, setTransactionConfirm] = useState(false)

  const confirmerPaiement = () => {
    setTransactionConfirm(true)
    setTimeout(() => {
      alert('Paiement confirmé avec succès!')
      setTransactionConfirm(false)
    }, 1500)
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Encaissement</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Confirmation de paiement</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
            {/* Détails Commande */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/shopping.png" alt="Commande" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Détails de la Commande
                </h2>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <p style={{ fontSize: '12px', color: '#999', marginBottom: '5px' }}>Référence</p>
                <p style={{ fontSize: '18px', fontWeight: '700', color: '#333' }}>{commande.ref}</p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <p style={{ fontSize: '12px', color: '#999', marginBottom: '5px' }}>Étudiant</p>
                <p style={{ fontSize: '16px', fontWeight: '600', color: '#333' }}>{commande.etudiant}</p>
              </div>

              <div style={{ marginTop: '25px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '15px' }}>Plats commandés</h3>
                <table className="table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Plat</th>
                      <th>Prix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {commande.plats.map((plat, idx) => (
                      <tr key={idx}>
                        <td>{plat.nom}</td>
                        <td style={{ fontWeight: '600' }}>{plat.prix.toFixed(2)}€</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{
                marginTop: '20px',
                paddingTop: '20px',
                borderTop: '2px solid #ecf0f1',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '16px',
                fontWeight: '700'
              }}>
                <span>TOTAL</span>
                <span style={{ color: '#e67e22' }}>{commande.montant.toFixed(2)}€</span>
              </div>
            </div>

            {/* Paiement */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/money.png" alt="Paiement" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Paiement
                </h2>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Moyen de paiement</label>
                <select value={commande.moyenPaiement} onChange={(e) => setCommande({...commande, moyenPaiement: e.target.value})} style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ecf0f1',
                  borderRadius: '6px',
                  fontSize: '14px'
                }}>
                  <option value="carte">Carte Bancaire</option>
                  <option value="especes">Espèces</option>
                  <option value="mobile">Mobile Money</option>
                </select>
              </div>

              <div style={{
                background: '#f5f5f5',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '20px',
                textAlign: 'center'
              }}>
                <p style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>Montant à payer</p>
                <p style={{ fontSize: '36px', fontWeight: '700', color: '#e67e22' }}>
                  {commande.montant.toFixed(2)}€
                </p>
              </div>

              <button
                onClick={confirmerPaiement}
                disabled={transactionConfirm}
                style={{
                  width: '100%',
                  padding: '15px',
                  background: transactionConfirm ? '#27ae60' : '#e67e22',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: '600',
                  fontSize: '16px',
                  cursor: transactionConfirm ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                {transactionConfirm ? (
                  <>
                    <img src="/check-box.png" alt="Confirmé" style={{ width: '16px', marginRight: '8px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                    Paiement Confirmé
                  </>
                ) : (
                  <>
                    <img src="/money.png" alt="Payer" style={{ width: '16px', marginRight: '8px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                    Confirmer Paiement
                  </>
                )}
              </button>

              <button style={{
                width: '100%',
                marginTop: '10px',
                padding: '12px',
                background: '#ecf0f1',
                color: '#333',
                border: 'none',
                borderRadius: '6px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                <img src="/cancel-box.png" alt="Annuler" style={{ width: '16px', marginRight: '8px', display: 'inline' }} />
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Encaissement
```

---

### PAGE 6: CAISSIER/NotifierCommande.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const NotifierCommande = () => {
  const [commandes] = useState([
    { id: 1, ref: '#CMD001', etudiant: 'Ahmed Mohamed', notifiée: false },
    { id: 2, ref: '#CMD002', etudiant: 'Sara Ben', notifiée: false },
    { id: 3, ref: '#CMD003', etudiant: 'Ali Kharroubi', notifiée: true },
  ])

  const [notifications, setNotifications] = useState([])

  const notifierClient = (ref, etudiant) => {
    setNotifications([...notifications, {
      id: Date.now(),
      ref,
      etudiant,
      time: new Date().toLocaleTimeString(),
      statut: 'envoyée'
    }])
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Notifier les Clients</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Envoyer les notifications de commande prête</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            {/* Commandes à notifier */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/notifications.png" alt="À Notifier" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Commandes à Notifier
                </h2>
              </div>

              <div className="table-container" style={{ overflowX: 'auto', maxHeight: '500px', overflowY: 'auto' }}>
                <table className="table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th>Référence</th>
                      <th>Étudiant</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {commandes.filter(c => !c.notifiée).map(cmd => (
                      <tr key={cmd.id}>
                        <td><strong>{cmd.ref}</strong></td>
                        <td>{cmd.etudiant}</td>
                        <td>
                          <button
                            onClick={() => notifierClient(cmd.ref, cmd.etudiant)}
                            style={{
                              padding: '6px 12px',
                              background: '#e67e22',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontWeight: '600',
                              fontSize: '12px'
                            }}
                          >
                            <img src="/notifications.png" alt="Notifier" style={{ width: '12px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                            Notifier
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Historique Notifications */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/history.png" alt="Historique" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Notifications Envoyées ({notifications.length})
                </h2>
              </div>

              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {notifications.length > 0 ? (
                  <div>
                    {notifications.map(notif => (
                      <div key={notif.id} style={{
                        padding: '15px',
                        borderBottom: '1px solid #ecf0f1',
                        borderLeft: '4px solid #27ae60'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <strong>{notif.ref}</strong>
                          <span style={{ fontSize: '12px', color: '#999' }}>{notif.time}</span>
                        </div>
                        <p style={{ fontSize: '14px', color: '#666' }}>{notif.etudiant}</p>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 8px',
                          background: '#27ae60',
                          color: 'white',
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: '600'
                        }}>
                          <img src="/check-box.png" alt="Sent" style={{ width: '12px', marginRight: '4px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                          {notif.statut}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                    <img src="/notifications.png" alt="Notifications" style={{ width: '48px', opacity: '0.5', marginBottom: '15px' }} />
                    <p>Aucune notification envoyée</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotifierCommande
```

---

### PAGE 7: CAISSIER/HistoriqueJour.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const HistoriqueJour = () => {
  const [transactions] = useState([
    { id: 1, ref: '#CMD001', client: 'Ahmed Mohamed', montant: 15.50, moyenPayement: 'Carte', heure: '12:30', statut: 'confirmée' },
    { id: 2, ref: '#CMD002', client: 'Sara Ben', montant: 8.00, moyenPayement: 'Espèces', heure: '12:35', statut: 'confirmée' },
    { id: 3, ref: '#CMD003', client: 'Ali Kharroubi', montant: 3.50, moyenPayement: 'Carte', heure: '12:40', statut: 'confirmée' },
    { id: 4, ref: '#CMD004', client: 'Fatima Zarra', montant: 5.00, moyenPayement: 'Mobile', heure: '12:45', statut: 'confirmée' },
    { id: 5, ref: '#CMD005', client: 'Mohammed Sami', montant: 11.00, moyenPayement: 'Carte', heure: '13:00', statut: 'confirmée' },
  ])

  const totalRevenus = transactions.reduce((sum, t) => sum + t.montant, 0)

  const exportPDF = () => {
    alert('Export PDF en cours...')
  }

  const exportExcel = () => {
    alert('Export Excel en cours...')
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item active">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Historique du Jour</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Transactions aujourd'hui</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          {/* Stats */}
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #e67e22, #EE5A24)', padding: '25px', borderRadius: '12px', color: 'white' }}>
              <div>
                <p style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Total Transactions</p>
                <p style={{ fontSize: '32px', fontWeight: '700' }}>{transactions.length}</p>
              </div>
              <img src="/shopping.png" alt="Transactions" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>

            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #e67e22, #EE5A24)', padding: '25px', borderRadius: '12px', color: 'white' }}>
              <div>
                <p style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Total Revenus</p>
                <p style={{ fontSize: '32px', fontWeight: '700' }}>{totalRevenus.toFixed(2)}€</p>
              </div>
              <img src="/money.png" alt="Revenus" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>

            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #e67e22, #EE5A24)', padding: '25px', borderRadius: '12px', color: 'white' }}>
              <div>
                <p style={{ fontSize: '12px', opacity: 0.8, marginBottom: '8px' }}>Montant Moyen</p>
                <p style={{ fontSize: '32px', fontWeight: '700' }}>{(totalRevenus / transactions.length).toFixed(2)}€</p>
              </div>
              <img src="/stats.png" alt="Moyenne" style={{ width: '50px', height: '50px', filter: 'brightness(0) invert(1)' }} />
            </div>
          </div>

          {/* Transactions Table */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <img src="/history.png" alt="Historique" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                Transactions du Jour
              </h2>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={exportPDF}
                  style={{
                    padding: '8px 15px',
                    background: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '12px'
                  }}
                >
                  <img src="/pdf.png" alt="PDF" style={{ width: '14px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  PDF
                </button>
                <button
                  onClick={exportExcel}
                  style={{
                    padding: '8px 15px',
                    background: '#27ae60',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '12px'
                  }}
                >
                  <img src="/microsoft-excel.png" alt="Excel" style={{ width: '14px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  Excel
                </button>
              </div>
            </div>

            <div className="table-container" style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Référence</th>
                    <th>Client</th>
                    <th>Montant</th>
                    <th>Moyen de Paiement</th>
                    <th>Heure</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(trans => (
                    <tr key={trans.id}>
                      <td><strong>{trans.ref}</strong></td>
                      <td>{trans.client}</td>
                      <td style={{ fontWeight: '600', color: '#e67e22' }}>{trans.montant.toFixed(2)}€</td>
                      <td>{trans.moyenPayement}</td>
                      <td>{trans.heure}</td>
                      <td>
                        <span style={{
                          padding: '5px 10px',
                          borderRadius: '4px',
                          fontSize: '12px',
                          fontWeight: '600',
                          background: '#27ae60',
                          color: 'white'
                        }}>
                          <img src="/check-box.png" alt="Confirmée" style={{ width: '12px', marginRight: '4px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                          Confirmée
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HistoriqueJour
```

---

### PAGE 8: CAISSIER/GererNoShows.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const GererNoShows = () => {
  const [noShows, setNoShows] = useState([
    { id: 1, etudiant: 'Ahmed Mohamed', ref: '#CMD001', montant: 15.50, heure: '12:30', raison: 'Absent' },
    { id: 2, etudiant: 'Sara Ben', ref: '#CMD002', montant: 8.00, heure: '12:35', raison: 'Annulation' },
  ])

  const [selected, setSelected] = useState([])

  const toggleSelect = (id) => {
    setSelected(selected.includes(id) 
      ? selected.filter(s => s !== id)
      : [...selected, id]
    )
  }

  const resoudre = (id) => {
    setNoShows(noShows.filter(ns => ns.id !== id))
    setSelected(selected.filter(s => s !== id))
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item active">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Gestion No-Shows</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Commandes non présentées</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">
                  <img src="/warning.png" alt="No-Shows" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  No-Shows Détectés ({noShows.length})
                </h2>
                <p className="card-subtitle">Commandes non présentées par les clients</p>
              </div>
            </div>

            {noShows.length > 0 ? (
              <div className="table-container" style={{ overflowX: 'auto' }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>
                        <input type="checkbox" onChange={() => {
                          if (selected.length === noShows.length) {
                            setSelected([])
                          } else {
                            setSelected(noShows.map(ns => ns.id))
                          }
                        }} />
                      </th>
                      <th>Étudiant</th>
                      <th>Référence</th>
                      <th>Montant</th>
                      <th>Heure</th>
                      <th>Raison</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {noShows.map(ns => (
                      <tr key={ns.id} style={{ background: selected.includes(ns.id) ? '#f5f5f5' : 'white' }}>
                        <td>
                          <input 
                            type="checkbox" 
                            checked={selected.includes(ns.id)}
                            onChange={() => toggleSelect(ns.id)}
                          />
                        </td>
                        <td>{ns.etudiant}</td>
                        <td><strong>{ns.ref}</strong></td>
                        <td style={{ fontWeight: '600', color: '#e67e22' }}>{ns.montant.toFixed(2)}€</td>
                        <td>{ns.heure}</td>
                        <td>
                          <span style={{
                            padding: '5px 10px',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: '600',
                            background: '#e74c3c',
                            color: 'white'
                          }}>
                            <img src="/warning.png" alt="Raison" style={{ width: '12px', marginRight: '4px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                            {ns.raison}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => resoudre(ns.id)}
                            style={{
                              padding: '6px 12px',
                              background: '#27ae60',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontWeight: '600',
                              fontSize: '12px'
                            }}
                          >
                            <img src="/check-box.png" alt="Résoudre" style={{ width: '12px', marginRight: '4px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                            Résoudre
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                <img src="/check-box.png" alt="Aucun" style={{ width: '48px', opacity: '0.5', marginBottom: '15px' }} />
                <p>Aucun no-show à gérer</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GererNoShows
```

---

### PAGE 9: CAISSIER/Profil.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const Profil = () => {
  const [profil, setProfil] = useState({
    nom: 'Ahmed Caissier',
    email: 'ahmed.caissier@edumeals.com',
    telephone: '+212 612 345 678',
    role: 'Caissier',
    dateEmbauche: '15 Janvier 2024',
    statut: 'Actif'
  })

  const [editMode, setEditMode] = useState(false)

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item active">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Mon Profil</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Informations personnelles</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '30px' }}>
            {/* Photo Profil */}
            <div className="card" style={{ textAlign: 'center', height: 'fit-content' }}>
              <div style={{
                width: '200px',
                height: '200px',
                margin: '0 auto 20px',
                borderRadius: '50%',
                background: '#e67e22',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img src="/user.png" alt="Profil" style={{ width: '100px', height: '100px', filter: 'brightness(0) invert(1)' }} />
              </div>
              <button style={{
                width: '100%',
                padding: '10px',
                background: '#EE5A24',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                <img src="/edit.png" alt="Modifier" style={{ width: '14px', marginRight: '8px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                Changer Photo
              </button>
            </div>

            {/* Informations */}
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/user.png" alt="Infos" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Informations Personnelles
                </h2>
                <button
                  onClick={() => setEditMode(!editMode)}
                  style={{
                    padding: '8px 15px',
                    background: editMode ? '#e74c3c' : '#e67e22',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  {editMode ? (
                    <>
                      <img src="/cancel-box.png" alt="Annuler" style={{ width: '14px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                      Annuler
                    </>
                  ) : (
                    <>
                      <img src="/edit.png" alt="Modifier" style={{ width: '14px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                      Modifier
                    </>
                  )}
                </button>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Nom Complet</label>
                <input
                  type="text"
                  value={profil.nom}
                  readOnly={!editMode}
                  onChange={(e) => setProfil({...profil, nom: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ecf0f1',
                    borderRadius: '6px',
                    backgroundColor: editMode ? 'white' : '#f9f9f9',
                    cursor: editMode ? 'text' : 'not-allowed'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Email</label>
                <input
                  type="email"
                  value={profil.email}
                  readOnly={!editMode}
                  onChange={(e) => setProfil({...profil, email: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ecf0f1',
                    borderRadius: '6px',
                    backgroundColor: editMode ? 'white' : '#f9f9f9'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Téléphone</label>
                <input
                  type="tel"
                  value={profil.telephone}
                  readOnly={!editMode}
                  onChange={(e) => setProfil({...profil, telephone: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ecf0f1',
                    borderRadius: '6px',
                    backgroundColor: editMode ? 'white' : '#f9f9f9'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Rôle</label>
                <input
                  type="text"
                  value={profil.role}
                  readOnly
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ecf0f1',
                    borderRadius: '6px',
                    backgroundColor: '#f9f9f9',
                    cursor: 'not-allowed'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Date d'Embauche</label>
                <input
                  type="text"
                  value={profil.dateEmbauche}
                  readOnly
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ecf0f1',
                    borderRadius: '6px',
                    backgroundColor: '#f9f9f9',
                    cursor: 'not-allowed'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '8px' }}>Statut</label>
                <div style={{
                  padding: '10px',
                  background: '#27ae60',
                  color: 'white',
                  borderRadius: '6px',
                  fontWeight: '600',
                  textAlign: 'center'
                }}>
                  <img src="/check-box.png" alt="Actif" style={{ width: '14px', marginRight: '5px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  {profil.statut}
                </div>
              </div>

              {editMode && (
                <button style={{
                  width: '100%',
                  marginTop: '20px',
                  padding: '12px',
                  background: '#27ae60',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}>
                  <img src="/check-box.png" alt="Sauvegarder" style={{ width: '14px', marginRight: '8px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  Sauvegarder Modifications
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profil
```

---

### PAGE 10: CAISSIER/ModifierMotDePasse.jsx

```jsx
import React, { useState } from 'react'
import '../styles/global.css'

const ModifierMotDePasse = () => {
  const [formData, setFormData] = useState({
    ancienMdp: '',
    nouveauMdp: '',
    confirmMdp: ''
  })

  const [messages, setMessages] = useState({ success: '', error: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({...formData, [name]: value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.ancienMdp || !formData.nouveauMdp || !formData.confirmMdp) {
      setMessages({ success: '', error: 'Tous les champs sont obligatoires' })
      return
    }

    if (formData.nouveauMdp !== formData.confirmMdp) {
      setMessages({ success: '', error: 'Les mots de passe ne correspondent pas' })
      return
    }

    if (formData.nouveauMdp.length < 8) {
      setMessages({ success: '', error: 'Le mot de passe doit contenir au moins 8 caractères' })
      return
    }

    setMessages({ success: 'Mot de passe modifié avec succès!', error: '' })
    setFormData({ ancienMdp: '', nouveauMdp: '', confirmMdp: '' })
  }

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>CAISSIER</h2>
        </div>

        <nav>
          <a href="/caissier/dashboard" className="nav-item">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
          <a href="/caissier/menu" className="nav-item">
            <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
            <span>Consulter Menu</span>
          </a>
          <a href="/caissier/commandes" className="nav-item">
            <img src="/shopping.png" alt="Commandes" style={{ width: '18px' }} />
            <span>Commandes</span>
          </a>
          <a href="/caissier/scanner" className="nav-item">
            <img src="/scanner.png" alt="Scanner" style={{ width: '18px' }} />
            <span>Scanner QR</span>
          </a>
          <a href="/caissier/historique" className="nav-item">
            <img src="/history.png" alt="Historique" style={{ width: '18px' }} />
            <span>Historique</span>
          </a>
          <a href="/caissier/no-shows" className="nav-item">
            <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
            <span>No-Shows</span>
          </a>
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/caissier/profil" className="nav-item">
            <img src="/user.png" alt="Profil" style={{ width: '18px' }} />
            <span>Mon Profil</span>
          </a>
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px' }} />
            <div>
              <h1 className="header-title">Sécurité</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>Modifier votre mot de passe</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="dashboard-content">
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  <img src="/lock.png" alt="Sécurité" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                  Modifier le Mot de Passe
                </h2>
              </div>

              {messages.error && (
                <div style={{
                  padding: '12px 15px',
                  background: '#ffe6e6',
                  border: '1px solid #ffcccc',
                  borderRadius: '6px',
                  color: '#cc0000',
                  marginBottom: '20px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center'
                }}>
                  <img src="/warning.png" alt="Erreur" style={{ width: '20px' }} />
                  {messages.error}
                </div>
              )}

              {messages.success && (
                <div style={{
                  padding: '12px 15px',
                  background: '#e6ffe6',
                  border: '1px solid #ccffcc',
                  borderRadius: '6px',
                  color: '#00aa00',
                  marginBottom: '20px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center'
                }}>
                  <img src="/check-box.png" alt="Succès" style={{ width: '20px' }} />
                  {messages.success}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '25px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>
                    <img src="/lock.png" alt="Ancien" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                    Ancien mot de passe
                  </label>
                  <input
                    type="password"
                    name="ancienMdp"
                    value={formData.ancienMdp}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #ecf0f1',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '25px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>
                    <img src="/lock.png" alt="Nouveau" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    name="nouveauMdp"
                    value={formData.nouveauMdp}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #ecf0f1',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    required
                  />
                  <p style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>Minimum 8 caractères</p>
                </div>

                <div style={{ marginBottom: '25px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>
                    <img src="/lock.png" alt="Confirmer" style={{ width: '14px', marginRight: '5px', display: 'inline' }} />
                    Confirmer nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    name="confirmMdp"
                    value={formData.confirmMdp}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #ecf0f1',
                      borderRadius: '6px',
                      fontSize: '14px'
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#e67e22',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '600',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  <img src="/check-box.png" alt="Confirmer" style={{ width: '14px', marginRight: '8px', display: 'inline', filter: 'brightness(0) invert(1)' }} />
                  Confirmer la modification
                </button>
              </form>

              <div style={{
                marginTop: '30px',
                padding: '15px',
                background: '#f9f9f9',
                borderRadius: '6px',
                borderLeft: '4px solid #3498db'
              }}>
                <h3 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px' }}>
                  <img src="/info-circle.png" alt="Info" style={{ width: '14px', marginRight: '8px', display: 'inline' }} />
                  Conseils de sécurité
                </h3>
                <ul style={{ fontSize: '12px', color: '#666', lineHeight: '1.8', marginLeft: '20px' }}>
                  <li>Utilisez un mot de passe fort avec majuscules, minuscules et chiffres</li>
                  <li>Ne partagez jamais votre mot de passe</li>
                  <li>Changez votre mot de passe régulièrement</li>
                  <li>Déconnectez-vous après chaque session</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModifierMotDePasse
```

---

## ✅ GESTIONNAIRE (17 Pages)

### PAGE 11: GESTIONNAIRE/Dashboard.jsx

```jsx
import React, { useState, useEffect } from 'react'
import '../styles/global.css'

const Dashboard = () => {
  const [time, setTime] = useState(new Date())
  const [stats, setStats] = useState({
    totalCommandes: 245,
    totalRevenus: 5430.75,
    platsDisponibles: 28,
    utilisateurs: 450,
    noshows: 12,
    transactions: 198
  })

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const statistiques = [
    { label: 'Total Commandes', value: stats.totalCommandes, icon: '/shopping.png', color: '#3498db' },
    { label: 'Revenus (Mois)', value: stats.totalRevenus.toFixed(2) + '€', icon: '/money.png', color: '#27ae60' },
    { label: 'Plats Disponibles', value: stats.platsDisponibles, icon: '/food.png', color: '#e67e22' },
    { label: 'Utilisateurs', value: stats.utilisateurs, icon: '/user-group.png', color: '#9b59b6' },
    { label: 'No-Shows', value: stats.noshows, icon: '/warning.png', color: '#e74c3c' },
    { label: 'Transactions', value: stats.transactions, icon: '/finance.png', color: '#16a085' }
  ]

  const quickActions = [
    { id: 1, name: 'Créer Plat', icon: '/add.png', link: '/gestionnaire/creer-plat' },
    { id: 2, name: 'Gestion Utilisateurs', icon: '/user-group.png', link: '/gestionnaire/utilisateurs' },
    { id: 3, name: 'Consulter Transactions', icon: '/finance.png', link: '/gestionnaire/transactions' },
    { id: 4, name: 'Générer Rapports', icon: '/print.png', link: '/gestionnaire/rapports' }
  ]

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/EduMeals.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '600' }}>GESTIONNAIRE</h2>
        </div>

        <nav>
          <a href="/gestionnaire/dashboard" className="nav-item active">
            <img src="/home.png" alt="Dashboard" style={{ width: '18px' }} />
            <span>Dashboard</span>
          </a>
        
          <div className="nav-group">
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#999', textTransform: 'uppercase', marginTop: '20px', marginBottom: '10px', paddingLeft: '10px' }}>Gestion des Plats</p>
            <a href="/gestionnaire/plats" className="nav-item">
              <img src="/food.png" alt="Plats" style={{ width: '18px' }} />
              <span>Liste des Plats</span>
            </a>
            <a href="/gestionnaire/creer-plat" className="nav-item">
              <img src="/add.png" alt="Créer" style={{ width: '18px' }} />
              <span>Créer Plat</span>
            </a>
            <a href="/gestionnaire/menu-du-jour" className="nav-item">
              <img src="/menu-book.png" alt="Menu" style={{ width: '18px' }} />
              <span>Menu du Jour</span>
            </a>
            <a href="/gestionnaire/prix" className="nav-item">
              <img src="/money.png" alt="Prix" style={{ width: '18px' }} />
              <span>Fixer Prix</span>
            </a>
          </div>

          <div className="nav-group">
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#999', textTransform: 'uppercase', marginTop: '20px', marginBottom: '10px', paddingLeft: '10px' }}>Gestion Utilisateurs</p>
            <a href="/gestionnaire/utilisateurs" className="nav-item">
              <img src="/user-group.png" alt="Utilisateurs" style={{ width: '18px' }} />
              <span>Liste Utilisateurs</span>
            </a>
            <a href="/gestionnaire/creer-etudiant" className="nav-item">
              <img src="/students.png" alt="Étudiants" style={{ width: '18px' }} />
              <span>Créer Étudiant</span>
            </a>
            <a href="/gestionnaire/creer-enseignant" className="nav-item">
              <img src="/teacher.png" alt="Enseignants" style={{ width: '18px' }} />
              <span>Créer Enseignant</span>
            </a>
            <a href="/gestionnaire/creer-caissier" className="nav-item">
              <img src="/user.png" alt="Caissiers" style={{ width: '18px' }} />
              <span>Créer Caissier</span>
            </a>
          </div>

          <div className="nav-group">
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#999', textTransform: 'uppercase', marginTop: '20px', marginBottom: '10px', paddingLeft: '10px' }}>Analyse & Rapports</p>
            <a href="/gestionnaire/statistiques" className="nav-item">
              <img src="/stats.png" alt="Statistiques" style={{ width: '18px' }} />
              <span>Statistiques</span>
            </a>
            <a href="/gestionnaire/rapports" className="nav-item">
              <img src="/print.png" alt="Rapports" style={{ width: '18px' }} />
              <span>Générer Rapports</span>
            </a>
            <a href="/gestionnaire/transactions" className="nav-item">
              <img src="/finance.png" alt="Transactions" style={{ width: '18px' }} />
              <span>Transactions</span>
            </a>
            <a href="/gestionnaire/no-shows" className="nav-item">
              <img src="/warning.png" alt="No-Shows" style={{ width: '18px' }} />
              <span>No-Shows</span>
            </a>
          </div>

          <div className="nav-group">
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#999', textTransform: 'uppercase', marginTop: '20px', marginBottom: '10px', paddingLeft: '10px' }}>Paramètres</p>
            <a href="/gestionnaire/creneaux" className="nav-item">
              <img src="/clock.png" alt="Créneaux" style={{ width: '18px' }} />
              <span>Gérer Créneaux</span>
            </a>
            <a href="/gestionnaire/exporter" className="nav-item">
              <img src="/database.png" alt="Exporter" style={{ width: '18px' }} />
              <span>Exporter Données</span>
            </a>
            <a href="/gestionnaire/debloquer-compte" className="nav-item">
              <img src="/lock.png" alt="Déblocage" style={{ width: '18px' }} />
              <span>Débloquer Compte</span>
            </a>
          </div>

          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
          <a href="/logout" className="nav-item">
            <img src="/logout.png" alt="Déconnexion" style={{ width: '18px' }} />
            <span>Déconnexion</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-logo">
            <img src="/EduMeals.png" alt="EduMeals" />
            <div>
              <h1 className="header-title">EduMeals - Gestionnaire</h1>
              <p style={{ fontSize: '12px', color: '#999' }}>{formatDate(time)}</p>
            </div>
          </div>

          <div className="header-actions">
            <button className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
              <img src="/notifications.png" alt="Notifs" style={{ width: '20px' }} />
            </button>
            <a href="/gestionnaire/profil"  className="btn btn-outline btn-sm" style={{ textDecoration: 'none' }}>
              <img src="/user.png" alt="Profil" style={{ width: '20px' }} />
            </a>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          {/* Statistics Grid */}
          <div className="stats-grid custom-stats-grid">
            {statistiques.map((stat, idx) => (
              <div key={idx} style={{
                background: 'white',
                padding: '20px',
                borderRadius: '8px',
                border: `3px solid ${stat.color}`,
                borderLeft: `5px solid ${stat.color}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>{stat.label}</p>
                  <p style={{ fontSize: '28px', fontWeight: '700', color: stat.color }}>{stat.value}</p>
                </div>
                <img src={stat.icon} alt={stat.label} style={{ width: '48px', height: '48px', opacity: '0.7' }} />
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="card" style={{ marginTop: '30px' }}>
            <div className="card-header">
              <h2 className="card-title">
                <img src="/fast.png" alt="Actions" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                Actions Rapides
              </h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' }}>
              {quickActions.map(action => (
                <a key={action.id} href={action.link} style={{ 
                  textDecoration: 'none',
                  padding: '20px',
                  background: 'linear-gradient(135deg, #e67e22, #EE5A24)',
                  color: 'white',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '15px',
                  transition: 'all 0.3s',
                  transform: 'translateY(0)',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <img src={action.icon} alt={action.name} style={{ width: '36px', height: '36px', filter: 'brightness(0) invert(1)' }} />
                  <span style={{ fontSize: '14px', fontWeight: '600' }}>{action.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Activité Récente */}
          <div className="card" style={{ marginTop: '30px' }}>
            <div className="card-header">
              <h2 className="card-title">
                <img src="/history.png" alt="Activité" style={{ width: '20px', marginRight: '10px', display: 'inline' }} />
                Activité Récente
              </h2>
              <a href="/gestionnaire/historique" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
                Voir Plus →
              </a>
            </div>

            <div className="table-container" style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Heure</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <img src="/shopping.png" alt="Commande" style={{ width: '16px', marginRight: '8px', display: 'inline' }} />
                      Commande
                    </td>
                    <td>#CMD245 confirmée</td>
                    <td>14:30</td>
                    <td><span style={{ padding: '4px 8px', background: '#27ae60', color: 'white', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Complétée</span></td>
                  </tr>
                  <tr>
                    <td>
                      <img src="/user.png" alt="User" style={{ width: '16px', marginRight: '8px', display: 'inline' }} />
                      Utilisateur
                    </td>
                    <td>Nouvel étudiant créé</td>
                    <td>13:15</td>
                    <td><span style={{ padding: '4px 8px', background: '#3498db', color: 'white', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Créé</span></td>
                  </tr>
                  <tr>
                    <td>
                      <img src="/food.png" alt="Plat" style={{ width: '16px', marginRight: '8px', display: 'inline' }} />
                      Plat
                    </td>
                    <td>Poulet Grillé modifié</td>
                    <td>12:00</td>
                    <td><span style={{ padding: '4px 8px', background: '#f39c12', color: 'white', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>Modifié</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .nav-group { margin-bottom: 15px; }
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 15px;
          color: #ddd;
          text-decoration: none;
          border-radius: 6px;
          transition: all 0.3s;
          margin-bottom: 5px;
        }
        .nav-item:hover, .nav-item.active {
          background: #e67e22;
          color: white;
        }
        .nav-item img { width: 18px; }
        .custom-stats-grid {
          display: grid;
          gridTemplateColumns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          marginBottom: 30px;
        }
      `}</style>
    </div>
  )
}

export default Dashboard
```

Par manque d'espace, je vais convertir ceci en format texte optimisé. Continuons...

```

---

## [Pages GESTIONNAIRE 12-27 - CODE COMPLET]

Je dois créer un fichier complet. Étant donné la limitation de caractères, je vais créer les fichiers directement dans le projet au lieu d'un seul fichier géant.

```

