import React, { useState } from 'react';
import '../../styles/global.css';

const Profil = () => {
  const [profil] = useState({
    nom: 'GBENIN Klaus',
    email: 'gbenin.klaus@univ.tn',
    telephone: '+216 95 555 777',
    role: 'Caissier',
    dateEmbauche: '15/01/2024',
    statut: 'Actif',
    avatar: '/user.png'
  });

  const [editMode, setEditMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="EduMeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" style={{ display: 'block', color: '#ffffff', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/shopping.png" alt="commandes" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Commandes</a>
          <a href="#" style={{ display: 'block', color: '#ffffff', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/money.png" alt="encaissement" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Encaissement</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/user.png" alt="profil" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Profil</a>
          <a href="#" style={{ display: 'block', color: '#ffffff', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/lock.png" alt="motdepasse" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Mot de Passe</a>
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
                  style={{ backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  {editMode ? <><img src="/delete.png" alt="annuler" style={{ width: '16px' }} />Annuler</> : <><img src="/edit.png" alt="modifier" style={{ width: '16px' }} />Modifier</>}
                </button>
              </div>

              {saved && (
                <div style={{ padding: '12px', background: '#d4edda', borderRadius: '4px', marginBottom: '15px', color: '#155724', border: '1px solid #c3e6cb' }}>
                  <strong><img src="/check-box.png" alt="ok" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Modifications enregistrées avec succès!</strong>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '8px', fontWeight: 'bold' }}>Nom Complet</label>
                  <input disabled={!editMode} defaultValue={profil.nom} style={{ width: '100%', padding: '10px', border: editMode ? '1px solid #e67e22' : '1px solid #ecf0f1', borderRadius: '4px', fontSize: '1em', backgroundColor: editMode ? '#ffffff' : '#f9f9f9', cursor: editMode ? 'text' : 'default' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '8px', fontWeight: 'bold' }}>Rôle</label>
                  <input disabled defaultValue={profil.role} style={{ width: '100%', padding: '10px', border: '1px solid #ecf0f1', borderRadius: '4px', fontSize: '1em', backgroundColor: '#f9f9f9', color: '#7f8c8d' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '8px', fontWeight: 'bold' }}>Email</label>
                  <input disabled={!editMode} defaultValue={profil.email} style={{ width: '100%', padding: '10px', border: editMode ? '1px solid #e67e22' : '1px solid #ecf0f1', borderRadius: '4px', fontSize: '1em', backgroundColor: editMode ? '#ffffff' : '#f9f9f9', cursor: editMode ? 'text' : 'default' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '8px', fontWeight: 'bold' }}>Téléphone</label>
                  <input disabled={!editMode} defaultValue={profil.telephone} style={{ width: '100%', padding: '10px', border: editMode ? '1px solid #e67e22' : '1px solid #ecf0f1', borderRadius: '4px', fontSize: '1em', backgroundColor: editMode ? '#ffffff' : '#f9f9f9', cursor: editMode ? 'text' : 'default' }} />
                </div>
              </div>

              {editMode && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={handleSave} style={{ flex: 1, backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><img src="/check-box.png" alt="economiser" style={{ width: '18px' }} />Économiser</button>
                  <button onClick={() => setEditMode(false)} style={{ flex: 1, backgroundColor: '#95a5a6', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><img src="/delete.png" alt="annuler" style={{ width: '18px' }} />Annuler</button>
                </div>
              )}
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0 }}><img src="/settings.png" alt="infos" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Informations Système</h2>
              <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px' }}>
                <p style={{ margin: '10px 0', color: '#2c3e50' }}><strong>Date d'embauche:</strong> {profil.dateEmbauche}</p>
                <p style={{ margin: '10px 0', color: '#2c3e50' }}><strong>Statut:</strong> <span style={{ background: '#d4edda', padding: '4px 10px', borderRadius: '3px', color: '#155724', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="ok" style={{ width: '14px' }} />{profil.statut}</span></p>
              </div>
              <div style={{ marginTop: '15px' }}>
                <a href="#" style={{ color: '#e67e22', textDecoration: 'none', fontWeight: 'bold' }}><img src="/lock.png" alt="mdp" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Modifier Mot de Passe →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profil;
