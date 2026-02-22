import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/global.css'

const Profil = () => {
  const navigate = useNavigate()
  const [profil] = useState({
    nom: 'DEKU Joël',
    email: 'deku.joel@univ.tn',
    telephone: '+216 92 888 666',
    role: 'Gestionnaire',
    dateEmbauche: '01/09/2023',
    statut: 'Actif',
    avatar: '/user.png'
  })

  const [editMode, setEditMode] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto', borderRight: '1px solid #e67e22' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="EduMeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" onClick={() => navigate('/gestionnaire/dashboard')} style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/home.png" alt="dashboard" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Dashboard</a>
          <a href="#" onClick={() => navigate('/gestionnaire/plats')} style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/food.png" alt="plats" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Gestion Plats</a>
          <a href="#" onClick={() => navigate('/gestionnaire/statistiques')} style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/stats.png" alt="stats" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Statistiques</a>
          <a href="#" onClick={() => navigate('/gestionnaire/transactions')} style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/card.png" alt="transactions" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Transactions</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/user.png" alt="profil" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Mon Profil</a>
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/user.png" alt="mon profil" style={{ width: '20px', marginRight: '8px', verticalAlign: 'middle' }} />Mon Profil</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '30px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #ecf0f1' }}>
                <div style={{ fontSize: '60px', marginRight: '20px' }}><img src="/user.png" alt="avatar" style={{ width: '60px', borderRadius: '50%' }} /></div>
                <div style={{ flex: 1 }}>
                  <h2 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{profil.nom}</h2>
                  <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.95em' }}>{profil.role}</p>
                  <span style={{ backgroundColor: '#d4edda', color: '#155724', padding: '4px 10px', borderRadius: '12px', fontSize: '0.85em', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="actif" style={{ width: '14px' }} />{profil.statut}</span>
                </div>
                <button 
                  onClick={() => setEditMode(!editMode)} 
                  style={{ 
                    backgroundColor: editMode ? '#e67e22' : '#f5f5f5',
                    color: editMode ? '#fff' : '#333',
                    border: 'none', 
                    padding: '8px 16px', 
                    borderRadius: '4px', 
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  {editMode ? 'Annuler' : '✏️ Modifier'}
                </button>
              </div>

              {saved && (
                <div style={{ padding: '12px', background: '#d4edda', borderRadius: '4px', marginBottom: '15px', color: '#155724', border: '1px solid #c3e6cb', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <img src="/check-box.png" alt="ok" style={{ width: '14px' }} />
                  Profil mis à jour avec succès!
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '5px', color: '#2c3e50' }}>Nom</label>
                  <input 
                    value={profil.nom} 
                    disabled={!editMode}
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95em', backgroundColor: editMode ? '#fff' : '#f5f5f5' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '5px', color: '#2c3e50' }}>Rôle</label>
                  <input 
                    value={profil.role} 
                    disabled
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95em', backgroundColor: '#f5f5f5' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '5px', color: '#2c3e50' }}>Email</label>
                  <input 
                    value={profil.email}
                    disabled={!editMode}
                    type="email"
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95em', backgroundColor: editMode ? '#fff' : '#f5f5f5' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '5px', color: '#2c3e50' }}>Téléphone</label>
                  <input 
                    value={profil.telephone}
                    disabled={!editMode}
                    type="tel"
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95em', backgroundColor: editMode ? '#fff' : '#f5f5f5' }}
                  />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '5px', color: '#2c3e50' }}>Date d\'embauche</label>
                  <input 
                    value={profil.dateEmbauche}
                    disabled
                    style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '0.95em', backgroundColor: '#f5f5f5' }}
                  />
                </div>
              </div>

              {editMode && (
                <button 
                  onClick={handleSave}
                  style={{ 
                    marginTop: '20px',
                    width: '100%',
                    backgroundColor: '#e67e22', 
                    color: '#fff', 
                    border: 'none', 
                    padding: '12px', 
                    borderRadius: '4px', 
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '1em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <img src="/check-box.png" alt="economiser" style={{ width: '18px' }} />Économiser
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
