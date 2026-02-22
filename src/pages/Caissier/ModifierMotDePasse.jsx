import React, { useState } from 'react';
import '../../styles/global.css';

const ModifierMotDePasse = () => {
  const [formData, setFormData] = useState({ ancienMdp: '', nouveauMdp: '', confirmationMdp: '' });
  const [validation, setValidation] = useState({ error: '', success: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidation({ error: '', success: false });
    
    if (formData.nouveauMdp !== formData.confirmationMdp) {
      setValidation({ error: 'Les mots de passe ne correspondent pas!', success: false });
      return;
    }
    if (formData.nouveauMdp.length < 8) {
      setValidation({ error: 'Le mot de passe doit contenir au moins 8 caractères', success: false });
      return;
    }
    
    setValidation({ error: '', success: true });
    setTimeout(() => setValidation({ error: '', success: false }), 3000);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="EduMeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/user.png" alt="profil" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Profil</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/lock.png" alt="mdp" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Mot de Passe</a>
          <a href="#" style={{ display: 'block', color: '#ffffff', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/menu-book.png" alt="commandes" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Commandes</a>
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/lock.png" alt="modifier mdp" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Modifier Mot de Passe</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
          <div style={{ maxWidth: '500px', width: '100%' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '30px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0, marginBottom: '10px' }}>Changement de Mot de Passe</h2>
              <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>Mettez à jour votre mot de passe pour plus de sécurité</p>

              {validation.success && (
                <div style={{ padding: '12px', background: '#d4edda', borderRadius: '4px', marginBottom: '15px', color: '#155724', border: '1px solid #c3e6cb', fontWeight: 'bold' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="ok" style={{ width: '14px' }} />Mot de passe modifié avec succès!</span>
                </div>
              )}

              {validation.error && (
                <div style={{ padding: '12px', background: '#f8d7da', borderRadius: '4px', marginBottom: '15px', color: '#721c24', border: '1px solid #f5c6cb', fontWeight: 'bold' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/delete.png" alt="erreur" style={{ width: '14px' }} />{validation.error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Ancien Mot de Passe</label>
                  <input 
                    type="password" 
                    name="ancienMdp"
                    value={formData.ancienMdp}
                    onChange={handleChange}
                    placeholder="Entrez votre ancien mot de passe"
                    style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', boxSizing: 'border-box' }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Nouveau Mot de Passe</label>
                  <input 
                    type="password" 
                    name="nouveauMdp"
                    value={formData.nouveauMdp}
                    onChange={handleChange}
                    placeholder="Entrez un nouveau mot de passe"
                    style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', boxSizing: 'border-box', marginBottom: '8px' }}
                    required
                  />
                  <p style={{ fontSize: '0.85em', color: '#7f8c8d', margin: '0' }}><img src="/settings.png" alt="conseil" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Minimum 8 caractères, 1 majuscule, 1 chiffre</p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Confirmer le Mot de Passe</label>
                  <input 
                    type="password" 
                    name="confirmationMdp"
                    value={formData.confirmationMdp}
                    onChange={handleChange}
                    placeholder="Confirmez le nouveau mot de passe"
                    style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', boxSizing: 'border-box' }}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="submit" style={{ flex: 1, backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/save.png" alt="changer" style={{ width: '16px' }} />Changer Mot de Passe</button>
                  <button type="button" style={{ flex: 1, backgroundColor: '#95a5a6', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/delete.png" alt="annuler" style={{ width: '16px' }} />Annuler</button>
                </div>
              </form>

              <div style={{ padding: '15px', background: '#f0f8ff', borderRadius: '4px', marginTop: '20px', borderLeft: '4px solid #3498db', color: '#0c5460' }}>
                <p style={{ margin: 0, fontSize: '0.9em' }}>
                  <img src="/settings.png" alt="conseil" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} /><strong>Conseil sécurité:</strong> Utilisez un mot de passe fort unique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModifierMotDePasse;
