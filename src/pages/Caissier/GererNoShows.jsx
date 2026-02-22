import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import '../../styles/global.css';

const GererNoShows = () => {
  const [noshows] = useState([
    { id: 1, nom: 'GBENIN Klaus', type: 'Étudiant', montant: 12500, avertissements: 2, bloque: false },
    { id: 2, nom: 'DETEH Nicolas', type: 'Étudiant', montant: 8000, avertissements: 1, bloque: false },
    { id: 3, nom: 'AZANLEDJI Honoré', type: 'Enseignant', montant: 15000, avertissements: 3, bloque: true },
    { id: 4, nom: 'PINEWAI Aaron', type: 'Étudiant', montant: 10000, avertissements: 2, bloque: true },
  ]);

  const bloques = noshows.filter(ns => ns.bloque);
  const montantPerdu = noshows.reduce((sum, ns) => sum + ns.montant, 0);

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar role="caissier" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '250px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/warning.png" alt="no-shows" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Gestion No-Shows</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid #e74c3c' }}>
              <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.9em' }}><img src="/warning.png" alt="no-shows" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />No-Shows Totaux</p>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.8em', color: '#e74c3c' }}>{noshows.length}</p>
            </div>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid #EE5A24' }}>
              <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.9em' }}><img src="/lock.png" alt="comptes" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Comptes Bloqués</p>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.8em', color: '#EE5A24' }}>{bloques.length}</p>
            </div>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid #e67e22' }}>
              <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.9em' }}><img src="/money.png" alt="montant" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Montant Perdu</p>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.8em', color: '#e67e22' }}>{montantPerdu.toFixed(0)}</p>
            </div>
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
            <h2 style={{ color: '#2c3e50', marginTop: 0 }}>Liste Complète</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#e67e22', color: '#ffffff' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Nom</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Montant Perdu</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Avertissements</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {noshows.map((ns) => (
                    <tr key={ns.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                      <td style={{ padding: '12px' }}>{ns.nom}</td>
                      <td style={{ padding: '12px' }}>{ns.type === 'Étudiant' ? <><img src="/students.png" alt="etudiant" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />{ns.type}</> : <><img src="/teacher.png" alt="enseignant" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />{ns.type}</>}</td>
                      <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold', color: '#e74c3c' }}>{ns.montant.toFixed(0)}</td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{ backgroundColor: ns.avertissements >= 3 ? '#e74c3c' : '#f39c12', color: '#ffffff', padding: '4px 8px', borderRadius: '12px', fontSize: '0.85em' }}>
                          <img src="/warning.png" alt="avert" style={{ width: '14px', marginRight: '6px', verticalAlign: 'middle' }} />{ns.avertissements}
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{ backgroundColor: ns.bloque ? '#e74c3c' : '#27ae60', color: '#ffffff', padding: '6px 12px', borderRadius: '4px', fontSize: '0.85em', fontWeight: 'bold' }}>
                          {ns.bloque ? <><img src="/lock.png" alt="bloque" style={{ width: '14px', marginRight: '6px', verticalAlign: 'middle' }} />Bloqué</> : <><img src="/check-box.png" alt="actif" style={{ width: '14px', marginRight: '6px', verticalAlign: 'middle' }} />Actif</>}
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
  );
};

export default GererNoShows;
