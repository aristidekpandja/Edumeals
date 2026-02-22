import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import '../../styles/global.css';

const ConsulterMenu = () => {
  const [menuItems] = useState([
    { id: 1, nom: 'Riz Poulet', prix: 12500, description: 'Riz savoureux avec poulet fermier', disponible: true, calories: 450, image: '/IMG/riz-poulet.jpeg' },
    { id: 2, nom: 'Frites', prix: 6000, description: 'Frites croustillantes maison', disponible: true, calories: 380, image: '/IMG/frite.jpg' },
    { id: 3, nom: 'Spaghetti', prix: 11500, description: 'Spaghetti fraîches avec sauce', disponible: true, calories: 550, image: '/IMG/spaghetti.jpeg' },
    { id: 4, nom: 'Crêpes', prix: 8000, description: 'Crêpes fraîches de saison', disponible: true, calories: 280, image: '/IMG/crêpes.jpeg' },
    { id: 5, nom: 'Jus Bissap', prix: 3500, description: 'Jus frais revigorant', disponible: false, calories: 120, image: '/IMG/jus-bissap.jpeg' },
    { id: 6, nom: 'Attiéké Poisson', prix: 11000, description: 'Attiéké avec poisson frais', disponible: true, calories: 420, image: '/IMG/Attiéké Poisson.jpeg' },
    { id: 7, nom: 'Ayimolou', prix: 10000, description: 'Ayimolou traditionnel', disponible: true, calories: 350, image: '/IMG/ayimolou.jpeg' },
  ]);

  const [filtreDisponibilite, setFiltreDisponibilite] = useState('Tous');

  const menuFiltres = filtreDisponibilite === 'Tous' ? menuItems : menuItems.filter(item => filtreDisponibilite === 'Disponible' ? item.disponible : !item.disponible);

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar role="caissier" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '250px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/menu-book.png" alt="menu" style={{ width: '22px', marginRight: '8px', verticalAlign: 'middle' }} />Menu du Jour</h1>
          <div style={{ fontSize: '0.9em', color: '#7f8c8d' }}>14 février 2026</div>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <h2 style={{ margin: '0 0 10px 0', color: '#2c3e50', fontSize: '1.3em' }}>Plats Disponibles</h2>
              <p style={{ margin: 0, color: '#7f8c8d' }}>{menuFiltres.length} plat(s) disponible(s)</p>
            </div>
            <select value={filtreDisponibilite} onChange={(e) => setFiltreDisponibilite(e.target.value)} style={{ padding: '10px 15px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '0.95em', backgroundColor: '#ffffff', color: '#2c3e50' }}>
              <option>Tous</option>
              <option>Disponible</option>
              <option>Indisponible</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {menuFiltres.map(item => (
              <div key={item.id} style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden', border: item.disponible ? '2px solid #e67e22' : '2px solid #ecf0f1', opacity: item.disponible ? 1 : 0.6 }}>
                <div style={{ height: '200px', backgroundColor: '#ecf0f1', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                  <img src={item.image} alt={item.nom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {!item.disponible && (
                    <div style={{ position: 'absolute', top: 0, right: 0, backgroundColor: '#e74c3c', color: '#ffffff', padding: '5px 10px', fontSize: '0.8em', fontWeight: 'bold' }}>INDISPONIBLE</div>
                  )}
                </div>
                <div style={{ padding: '15px' }}>
                  <h3 style={{ margin: '0 0 8px 0', color: '#2c3e50', fontSize: '1.1em', fontWeight: 'bold' }}>{item.nom}</h3>
                  <p style={{ margin: '0 0 10px 0', color: '#7f8c8d', fontSize: '0.9em' }}>{item.description}</p>
                  <p style={{ margin: '8px 0', fontSize: '0.85em', color: '#95a5a6' }}>{item.calories} cal</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #ecf0f1', paddingTop: '10px' }}>
                    <span style={{ fontSize: '1.4em', fontWeight: 'bold', color: '#e67e22' }}>{item.prix.toFixed(0)}</span>
                    <span style={{ padding: '6px 12px', borderRadius: '4px', fontSize: '0.85em', fontWeight: 'bold', backgroundColor: item.disponible ? '#27ae60' : '#95a5a6', color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <img src={item.disponible ? '/check-box.png' : '/delete.png'} alt={item.disponible ? 'dispo' : 'indispo'} style={{ width: '14px' }} />
                      {item.disponible ? 'Disponible' : 'Indisponible'}
                    </span>
                  </div>
                  {item.disponible && (
                    <button style={{ width: '100%', marginTop: '10px', backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.95em' }}><img src="/shopping.png" alt="ajouter" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Ajouter</button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {menuFiltres.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#7f8c8d' }}>
              <p style={{ fontSize: '1.1em' }}>Aucun plat trouvé</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsulterMenu;