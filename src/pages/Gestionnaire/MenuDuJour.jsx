import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import '../../styles/global.css'

// ===== PAGE 4: MenuDuJour =====

const MenuDuJour = () => {
  const [dateSelectionnee, setDateSelectionnee] = useState('2026-02-14')
  const [platsSelectionnes, setPlatsSelectionnes] = useState(['Riz Poulet', 'Spaghetti'])
  const [platsDisponibles] = useState([
    { nom: 'Riz Poulet', image: '/IMG/riz-poulet.jpeg' },
    { nom: 'Frites', image: '/IMG/frite.jpg' },
    { nom: 'Spaghetti', image: '/IMG/spaghetti.jpeg' },
    { nom: 'Crêpes', image: '/IMG/crêpes.jpeg' },
    { nom: 'Attiéké Poisson', image: '/IMG/Attiéké Poisson.jpeg' },
    { nom: 'Ayimolou', image: '/IMG/ayimolou.jpeg' }
  ])

  const togglePlat = (platNom) => {
    if (platsSelectionnes.includes(platNom)) {
      setPlatsSelectionnes(platsSelectionnes.filter(p => p !== platNom))
    } else if (platsSelectionnes.length < 5) {
      setPlatsSelectionnes([...platsSelectionnes, platNom])
    }
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header" style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <img src="/IMG/EduMeals-remove.png" alt="EduMeals" style={{ height: '40px', marginBottom: '10px' }} />
          <h2 style={{ color: '#e67e22', fontSize: '16px', fontWeight: '700' }}>GESTIONNAIRE</h2>
        </div>
        <nav>
          <a href="/gestionnaire/dashboard" className="nav-item"><img src="/home.png" alt="Dashboard" style={{ width: '20px' }} /><span>Dashboard</span></a>
          <a href="/gestionnaire/menu" className="nav-item active"><img src="/menu-book.png" alt="Menu" style={{ width: '20px' }} /><span>Menu du Jour</span></a>
        </nav>
      </aside>

      <div className="main-content">
        <header className="header">
          <div className="header-logo">
            <img src="/IMG/EduMeals-remove.png" alt="EduMeals" />
            <div><h1 className="header-title">Définir Menu du Jour</h1></div>
          </div>
        </header>

        <div className="dashboard-content">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Sélection Date et Plats</h2>
              </div>

              <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                <div>
                  <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: '700', color: '#333' }}>Sélectionner une Date</h3>
                  <input type="date" value={dateSelectionnee} onChange={(e) => setDateSelectionnee(e.target.value)} style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '6px' }} />
                  <p style={{ marginTop: '10px', color: '#999', fontSize: '13px' }}>📅 {new Date(dateSelectionnee).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: '700', color: '#333' }}>Plats Sélectionnés</h3>
                  <p style={{ color: '#999', fontSize: '13px', margin: '0 0 10px 0' }}>{platsSelectionnes.length} / 5 plats</p>
                  <div style={{ background: '#f9f9f9', padding: '10px', borderRadius: '6px', minHeight: '60px' }}>
                    {platsSelectionnes.map(p => (
                      <span key={p} style={{ display: 'inline-block', background: '#e67e22', color: 'white', padding: '5px 10px', borderRadius: '6px', marginRight: '5px', marginBottom: '5px', fontSize: '13px', cursor: 'pointer', fontWeight: '700' }} onClick={() => togglePlat(p)}>
                        {p} ✕
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px', marginTop: '20px' }}>
                <h3 style={{ margin: '0 0 15px 0', fontSize: '16px', fontWeight: '700', color: '#333' }}>Plats Disponibles</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '15px' }}>
                  {platsDisponibles.map(plat => (
                    <div
                      key={plat.nom}
                      onClick={() => togglePlat(plat.nom)}
                      style={{
                        padding: '0',
                        border: platsSelectionnes.includes(plat.nom) ? '3px solid #e67e22' : '1px solid #ddd',
                        borderRadius: '8px',
                        background: '#fff',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        transform: platsSelectionnes.includes(plat.nom) ? 'scale(1.05)' : 'scale(1)',
                        boxShadow: platsSelectionnes.includes(plat.nom) ? '0 4px 8px rgba(230,126,34,0.3)' : 'none'
                      }}>
                      <img src={plat.image} alt={plat.nom} style={{ width: '100%', height: '100px', objectFit: 'cover' }} />
                      <div style={{ padding: '8px', textAlign: 'center', fontWeight: '700', fontSize: '13px', color: platsSelectionnes.includes(plat.nom) ? '#e67e22' : '#333' }}>
                        {plat.nom}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  alert(`Menu défini pour le ${dateSelectionnee} avec ${platsSelectionnes.length} plat(s)`);
                }}
                style={{
                  marginTop: '20px',
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#e67e22',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                Définir le Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MenuDuJour
