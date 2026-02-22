import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import '../../styles/global.css';

const Encaissement = () => {
  const [commande] = useState({
    ref: 'CMD001',
    client: 'FASSAHI Abasse',
    plats: ['Steak Frites (2x)', 'Salade'],
    montantTotal: 28000,
    type: 'Étudiant Régulier'
  });
  const [modePaiement, setModePaiement] = useState('especes');
  const [confirmPaiement, setConfirmPaiement] = useState(false);

  const handleValider = () => {
    setConfirmPaiement(true);
    setTimeout(() => setConfirmPaiement(false), 3000);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar role="caissier" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '250px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/money.png" alt="encaissement" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Encaissement</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '30px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0 }}>Commande #{commande.ref}</h2>

              <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ecf0f1' }}>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '5px' }}>Client</label>
                  <p style={{ fontSize: '1.3em', fontWeight: 'bold', margin: 0, color: '#2c3e50' }}>{commande.client}</p>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '5px' }}>Type Client</label>
                  <p style={{ fontSize: '1em', margin: 0, color: '#2c3e50' }}>{commande.type}</p>
                </div>
                <div style={{ borderTop: '1px solid #ecf0f1', paddingTop: '15px' }}>
                  <label style={{ display: 'block', fontSize: '0.9em', color: '#7f8c8d', marginBottom: '8px', fontWeight: 'bold' }}>Plats commandés:</label>
                  <ul style={{ margin: 0, paddingLeft: '20px', color: '#2c3e50' }}>
                    {commande.plats.map((plat, i) => (
                      <li key={i}>{plat}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ padding: '20px', background: '#fff3cd', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #e67e22', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ margin: '0 0 5px 0', color: '#856404', fontSize: '0.9em' }}>Montant à payer</p>
                  <p style={{ margin: 0, color: '#856404', fontWeight: 'bold', fontSize: '1.8em' }}>{commande.montantTotal.toFixed(0)}</p>
                </div>
                <div style={{ fontSize: '48px' }}><img src="/card.png" alt="carte" style={{ width: '48px' }} /></div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#2c3e50' }}>Mode de Paiement</label>
                <select value={modePaiement} onChange={(e) => setModePaiement(e.target.value)} style={{ width: '100%', padding: '12px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em', color: '#2c3e50' }}>
                  <option value="especes">Espèces</option>
                  <option value="carte">Carte Bancaire</option>
                  <option value="cheque">Chèque</option>
                </select>
              </div>

              {confirmPaiement && (
                <div style={{ padding: '15px', background: '#d4edda', borderRadius: '4px', marginBottom: '20px', border: '1px solid #c3e6cb', color: '#155724' }}>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="ok" style={{ width: '14px' }} />Paiement validé avec succès!</strong>
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleValider} style={{ flex: 1, backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '14px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em' }}><img src="/check-box.png" alt="valider" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Valider Paiement</button>
                <button style={{ flex: 1, backgroundColor: '#e74c3c', color: '#ffffff', border: 'none', padding: '14px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em' }}><img src="/delete.png" alt="annuler" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Annuler</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Encaissement;