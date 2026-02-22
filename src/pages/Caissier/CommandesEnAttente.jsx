import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import '../../styles/global.css';

const CommandesEnAttente = () => {
  const [commandes, setCommandes] = useState([
    { id: 'CMD001', client: 'DZIKO Maurice', plats: ['Pizza Margherita', 'Salade César'], creneau: '12h30', statut: 'En cours', montant: 18500 },
    { id: 'CMD002', client: 'KOUTONIN pierrette', plats: ['Burger Classique'], creneau: '12h30', statut: 'En cours', montant: 12000 },
    { id: 'CMD003', client: 'AWOUDJA Aquilas', plats: ['Pâtes Carbonara', 'Dessert Chocolat'], creneau: '13h00', statut: 'En attente', montant: 22500 },
    { id: 'CMD004', client: 'PINEWAI Aaron', plats: ['Sandwich Jambon'], creneau: '13h00', statut: 'Prêt', montant: 8500 },
  ]);

  const marquerPret = (id) => {
    setCommandes(commandes.map(cmd => cmd.id === id ? { ...cmd, statut: 'Prêt' } : cmd));
  };

  const getStatutColor = (statut) => {
    switch(statut) {
      case 'Prêt': return '#27ae60';
      case 'En cours': return '#f39c12';
      case 'En attente': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar role="caissier" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '250px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/menu-book.png" alt="commandes" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Commandes en Attente</h1>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: '0', color: '#7f8c8d' }}>Caissier: Admin</p>
          </div>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
            <h2 style={{ color: '#2c3e50', marginTop: 0 }}>Commandes à Retirer</h2>
            {commandes.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#e67e22', color: '#ffffff' }}>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Référence</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Client</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Plats</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Créneau</th>
                      <th style={{ padding: '12px', textAlign: 'center' }}>Statut</th>
                      <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {commandes.map((commande) => (
                      <tr key={commande.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                        <td style={{ padding: '12px', fontWeight: 'bold', color: '#e67e22' }}>{commande.id}</td>
                        <td style={{ padding: '12px' }}>{commande.client}</td>
                        <td style={{ padding: '12px' }}>{commande.plats.join(', ')}</td>
                        <td style={{ padding: '12px' }}>{commande.creneau}</td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          <span style={{ backgroundColor: getStatutColor(commande.statut), color: '#ffffff', padding: '6px 12px', borderRadius: '20px', fontSize: '0.85em', fontWeight: 'bold' }}>{commande.statut}</span>
                        </td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          {commande.statut !== 'Prêt' && (
                            <button onClick={() => marquerPret(commande.id)} style={{ backgroundColor: '#27ae60', color: '#ffffff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px', fontSize: '0.9em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="pret" style={{ width: '14px' }} />Prêt</button>
                          )}
                          <button style={{ backgroundColor: '#3498db', color: '#ffffff', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9em', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/scanner.png" alt="scanner" style={{ width: '14px' }} />Scanner</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: '#7f8c8d', textAlign: 'center' }}>Aucune commande en attente</p>
            )}
            <div style={{ backgroundColor: '#ecf0f1', padding: '15px', borderRadius: '4px', marginTop: '15px' }}>
              <p style={{ margin: '5px 0' }}><strong>Total commandes:</strong> {commandes.length}</p>
              <p style={{ margin: '5px 0' }}><strong>Prêtes:</strong> {commandes.filter(c => c.statut === 'Prêt').length}</p>
              <p style={{ margin: '5px 0', color: '#e74c3c' }}><strong>En attente:</strong> {commandes.filter(c => c.statut === 'En attente').length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandesEnAttente;