import React, { useState } from 'react';
import '../../styles/global.css';

const CreerPlat = () => {
  const [formData, setFormData] = useState({ nom: '', description: '', prix: '', photo: '' });
  const [created, setCreated] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCreated(true);
    setTimeout(() => setCreated(false), 2000);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto', borderRight: '1px solid #e67e22' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="edumeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/add.png" alt="creer" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Créer Plat</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/food.png" alt="liste" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Liste Plats</a>
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/add.png" alt="creer" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Créer un Nouveau Plat</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '30px', maxWidth: '600px', width: '100%', marginTop: '20px' }}>
            {created && (
              <div style={{ padding: '12px', background: '#d4edda', borderRadius: '4px', marginBottom: '15px', color: '#155724', border: '1px solid #c3e6cb', fontWeight: 'bold' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="ok" style={{ width: '14px' }} />Plat créé avec succès!</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Nom du Plat</label>
                <input name="nom" value={formData.nom} onChange={handleChange} placeholder="Ex: Poulet Rôti" style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', boxSizing: 'border-box' }} required />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Description</label>
                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Décrivez le plat..." style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', minHeight: '80px', boxSizing: 'border-box' }} />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Prix (FCFA)</label>
                <input type="number" step="1" name="prix" value={formData.prix} onChange={handleChange} placeholder="12000" style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', boxSizing: 'border-box' }} required />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '0.9em', fontWeight: 'bold', marginBottom: '8px', color: '#2c3e50' }}>Télécharger une Photo</label>
                <input type="file" name="photo" accept="image/*" onChange={handleChange} style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', boxSizing: 'border-box' }} />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" style={{ flex: 1, backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="creer" style={{ width: '16px' }} />Créer Plat</button>
                <button type="reset" style={{ flex: 1, backgroundColor: '#95a5a6', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/fast.png" alt="reset" style={{ width: '16px' }} />Réinitialiser</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreerPlat;