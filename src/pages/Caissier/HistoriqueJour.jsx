import React, { useState } from 'react';
import '../../styles/global.css';

const HistoriqueJour = () => {
  const [transactions] = useState([
    { id: 'TR001', ref: 'CMD001', client: 'KPANDJA Gbati Aristide', montant: 12500, mode: 'Espèces', heure: '12:30' },
    { id: 'TR002', ref: 'CMD002', client: 'FASSAHI Abasse', montant: 28000, mode: 'Carte', heure: '12:35' },
    { id: 'TR003', ref: 'CMD003', client: 'OUBOH Jean-paiul', montant: 8000, mode: 'Espèces', heure: '12:40' },
    { id: 'TR004', ref: 'CMD004', client: 'DEKU Joël', montant: 10000, mode: 'Espèces', heure: '12:45' },
    { id: 'TR005', ref: 'CMD005', client: 'Karim S.', montant: 15500, mode: 'Carte', heure: '13:00' },
  ]);

  const [filtreMode, setFiltreMode] = useState('Tous');
  const totalRecettes = transactions.reduce((sum, t) => sum + t.montant, 0);
  const transactionsFiltrees = filtreMode === 'Tous' ? transactions : transactions.filter(t => t.mode === filtreMode);

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="EduMeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/shopping.png" alt="commandes" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Commandes</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/scanner.png" alt="scanner" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Scanner QR</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/stats.png" alt="historique" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Historique</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/warning.png" alt="no-shows" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />No-Shows</a>
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/stats.png" alt="historique" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Historique du Jour</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid #e67e22' }}>
              <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.9em' }}><img src="/money.png" alt="recettes" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Total Recettes</p>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.8em', color: '#e67e22' }}>{totalRecettes.toFixed(0)}</p>
            </div>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid #3498db' }}>
              <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.9em' }}><img src="/stats.png" alt="transactions" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Transactions</p>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.8em', color: '#3498db' }}>{transactions.length}</p>
            </div>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', borderTop: '4px solid #27ae60' }}>
              <p style={{ margin: '0 0 5px 0', color: '#7f8c8d', fontSize: '0.9em' }}><img src="/stats.png" alt="moyenne" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Moyenne</p>
              <p style={{ margin: 0, fontWeight: 'bold', fontSize: '1.8em', color: '#27ae60' }}>{(totalRecettes / transactions.length).toFixed(0)}</p>
            </div>
          </div>

          <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ color: '#2c3e50', margin: 0 }}>Toutes les Transactions</h2>
              <div style={{ display: 'flex', gap: '10px' }}>
                <select value={filtreMode} onChange={(e) => setFiltreMode(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #e67e22', borderRadius: '4px' }}>
                  <option>Tous</option>
                  <option>Espèces</option>
                  <option>Carte</option>
                </select>
                <button style={{ backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}><img src="/pdf.png" alt="pdf" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Exporter PDF</button>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#e67e22', color: '#ffffff' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Transaction</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Référence</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Client</th>
                    <th style={{ padding: '12px', textAlign: 'right' }}>Montant</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Mode Paiement</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Heure</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionsFiltrees.map((t, idx) => (
                    <tr key={t.id} style={{ borderBottom: '1px solid #ecf0f1', backgroundColor: idx % 2 === 0 ? '#ffffff' : '#f9f9f9' }}>
                      <td style={{ padding: '12px' }}><strong>{t.id}</strong></td>
                      <td style={{ padding: '12px', color: '#e67e22' }}>{t.ref}</td>
                      <td style={{ padding: '12px' }}>{t.client}</td>
                      <td style={{ padding: '12px', textAlign: 'right', fontWeight: 'bold', color: '#27ae60' }}>{t.montant.toFixed(0)}</td>
                      <td style={{ padding: '12px' }}>{t.mode === 'Espèces' ? <><img src="/money.png" alt="especes" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Espèces</> : <><img src="/card.png" alt="carte" style={{ width: '14px', marginRight: '8px', verticalAlign: 'middle' }} />Carte</>}</td>
                      <td style={{ padding: '12px', color: '#7f8c8d' }}>{t.heure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '15px', padding: '12px', backgroundColor: '#ecf0f1', borderRadius: '4px' }}>
              <p style={{ margin: 0, color: '#2c3e50' }}>
                <strong>Total affichés:</strong> {transactionsFiltrees.reduce((sum, t) => sum + t.montant, 0).toFixed(0)} ({transactionsFiltrees.length} transactions)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoriqueJour;