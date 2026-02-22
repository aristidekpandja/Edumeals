import React, { useState } from 'react';
import '../../styles/global.css';

const ListePlats = () => {
  const [plats, setPlats] = useState([
    { id: 1, nom: 'Poulet Rôti', prix: 12000, disponible: true, photo: '/food.png' },
    { id: 2, nom: 'Steak Frites', prix: 14000, disponible: true, photo: '/food.png' },
    { id: 3, nom: 'Pâtes Carbonara', prix: 11500, disponible: true, photo: '/food.png' },
    { id: 4, nom: 'Salade Verte', prix: 8000, disponible: true, photo: '/food.png' },
    { id: 5, nom: 'Pizza Margherita', prix: 10000, disponible: false, photo: '/food.png' },
  ]);

  const supprimerPlat = (id) => {
    setPlats(plats.filter(p => p.id !== id));
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto', borderRight: '1px solid #e67e22' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="edumeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/food.png" alt="plats" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Plats</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/calendar.png" alt="menu" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Menu du Jour</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/money.png" alt="prix" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Prix</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/user-group.png" alt="utilisateurs" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Utilisateurs</a>
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/food.png" alt="plats" style={{ width: '20px', marginRight: '8px', verticalAlign: 'middle' }} />Liste des Plats</h1>
          <button style={{ backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/add.png" alt="creer" style={{ width: '16px' }} />Créer Plat</button>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
            <h2 style={{ color: '#2c3e50', marginTop: 0 }}>Tous les Plats ({plats.length})</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#e67e22', color: '#ffffff' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Photo</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Nom</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Prix</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Disponibilité</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {plats.map((plat) => (
                    <tr key={plat.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                      <td style={{ padding: '12px', fontSize: '1.5em' }}><img src={plat.photo} alt={plat.nom} style={{ width: '40px' }} /></td>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>{plat.nom}</td>
                      <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold', color: '#e67e22' }}>{plat.prix.toFixed(0)}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{ backgroundColor: plat.disponible ? '#27ae60' : '#e74c3c', color: '#ffffff', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85em' }}>
                          <img src={plat.disponible ? '/check-box.png' : '/delete.png'} alt={plat.disponible ? 'oui' : 'non'} style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />{plat.disponible ? 'Oui' : 'Non'}
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <button style={{ backgroundColor: '#3498db', color: '#ffffff', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px', fontSize: '0.9em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/edit.png" alt="modifier" style={{ width: '14px' }} />Modifier</button>
                        <button onClick={() => supprimerPlat(plat.id)} style={{ backgroundColor: '#e74c3c', color: '#ffffff', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/delete.png" alt="supprimer" style={{ width: '14px' }} />Supprimer</button>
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
  );
};

export default ListePlats;
