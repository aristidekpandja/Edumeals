import React from 'react'
import { useNavigate } from 'react-router-dom'

const Sidebar = ({ role = 'caissier' }) => {
  const navigate = useNavigate()

  const caissierLinks = [
    { id: 1, name: 'Dashboard', icon: '/home.png', link: '/caissier/dashboard' },
    { id: 2, name: 'Commandes', icon: '/menu-book.png', link: '/caissier/commandes' },
    { id: 3, name: 'Scanner QR', icon: '/scanner.png', link: '/caissier/scanner' },
    { id: 4, name: 'Consulter Menu', icon: '/food.png', link: '/caissier/consulter-menu' },
    { id: 5, name: 'Encaissement', icon: '/money.png', link: '/caissier/encaissement' },
    { id: 6, name: 'Notifier Commande', icon: '/notifications.png', link: '/caissier/notifier' },
    { id: 7, name: 'Historique', icon: '/stats.png', link: '/caissier/historique' },
    { id: 8, name: 'No-Shows', icon: '/warning.png', link: '/caissier/noshows' },
    { id: 9, name: 'Profil', icon: '/user.png', link: '/caissier/profil' },
    { id: 10, name: 'Déconnexion', icon: '/logout.png', link: '/logout' },
  ]

  const gestionnairesLinks = [
    { id: 1, name: 'Dashboard', icon: '/home.png', link: '/gestionnaire/dashboard' },
    { id: 2, name: 'Tous les Plats', icon: '/food.png', link: '/gestionnaire/plats' },
    { id: 3, name: 'Créer Plat', icon: '/add.png', link: '/gestionnaire/creer-plat' },
    { id: 4, name: 'Menu du Jour', icon: '/menu-book.png', link: '/gestionnaire/menu' },
    { id: 5, name: 'Fixer Prix', icon: '/money.png', link: '/gestionnaire/fixer-prix' },
    { id: 6, name: 'Créneaux', icon: '/clock.png', link: '/gestionnaire/creneaux' },
    { id: 7, name: 'Statistiques', icon: '/stats.png', link: '/gestionnaire/statistiques' },
    { id: 8, name: 'Générer Rapports', icon: '/pdf.png', link: '/gestionnaire/rapports' },
    { id: 9, name: 'Transactions', icon: '/finance.png', link: '/gestionnaire/transactions' },
    { id: 10, name: 'Tous les Utilisateurs', icon: '/user-group.png', link: '/gestionnaire/utilisateurs' },
    { id: 11, name: 'Consulter No-Shows', icon: '/warning.png', link: '/gestionnaire/noshows' },
    { id: 12, name: 'Exporter Données', icon: '/microsoft-excel.png', link: '/gestionnaire/exporter' },
    { id: 13, name: 'Paramètres', icon: '/settings.png', link: '/gestionnaire/dashboard' },
    { id: 14, name: 'Profil', icon: '/user.png', link: '/gestionnaire/profil' },
    { id: 15, name: 'Déconnexion', icon: '/logout.png', link: '/logout' },
  ]

  const links = role === 'gestionnaire' ? gestionnairesLinks : caissierLinks
  const headerText = role === 'gestionnaire' ? 'GESTIONNAIRE' : 'CAISSIER'

  const handleNavClick = (link, e) => {
    e.preventDefault()
    navigate(link)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header" style={{
        marginBottom: '30px',
        paddingBottom: '20px',
        borderBottom: '2px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <img src="/IMG/EduMeals-remove.png" alt="EduMeals" style={{
          height: '100px',
          width: 'auto'
        }} />
        <div>
          <h2 style={{
            color: '#e67e22',
            fontSize: '20px',
            fontWeight: '900',
            margin: '0'
          }}>EduMeals</h2>
          <p style={{
            color: '#e67e22',
            fontSize: '12px',
            fontWeight: '700',
            margin: '5px 0 0 0'
          }}>{headerText}</p>
        </div>
      </div>

      <nav>
        {links.map(link => (
          <a
            key={link.id}
            href={link.link}
            className="nav-item"
            onClick={(e) => handleNavClick(link.link, e)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 15px',
              color: '#1a1a1a',
              textDecoration: 'none',
              borderRadius: '4px',
              marginBottom: '8px',
              transition: 'all 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#e67e22'
              e.currentTarget.style.color = '#ffffff'
              Array.from(e.currentTarget.querySelectorAll('*')).forEach(el => {
                el.style.color = '#ffffff'
              })
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#1a1a1a'
              Array.from(e.currentTarget.querySelectorAll('*')).forEach(el => {
                el.style.color = ''
              })
            }}
          >
            <img src={link.icon} alt={link.name} style={{
              width: '18px',
              height: '18px'
            }} />
            <span style={{ fontSize: '13px' }}>{link.name}</span>
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
