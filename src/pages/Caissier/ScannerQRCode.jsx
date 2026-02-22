import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import '../../styles/global.css';

const ScannerQRCode = () => {
  const [scanned, setScanned] = useState(null);
  const [qrInput, setQrInput] = useState('');
  const [historique, setHistorique] = useState([
    { ref: 'CMD001', client: 'DZIKO Maurice', heure: '12:30', statut: 'Complétée' },
    { ref: 'CMD002', client: 'KOUTONIN pierrette', heure: '12:35', statut: 'Complétée' },
  ]);

  const handleScan = () => {
    if (qrInput.trim()) {
      setScanned({ ref: qrInput, client: 'Client Associé', status: 'Validé' });
      setHistorique([{ ref: qrInput, client: 'Client Associé', heure: new Date().toLocaleTimeString(), statut: 'Scannée' }, ...historique]);
      setQrInput('');
      setTimeout(() => setScanned(null), 3000);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <Sidebar role="caissier" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', marginLeft: '250px' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/scanner.png" alt="scanner" style={{ width: '20px', marginRight: '8px', verticalAlign: 'middle' }} />Scanner QR Code</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0 }}><img src="/qrcode.png" alt="camera" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Activation Caméra</h2>
              <div style={{ width: '100%', height: '300px', border: '3px dashed #e67e22', borderRadius: '12px', margin: '20px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f9f9f9', flexDirection: 'column' }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}><img src="/qrcode.png" alt="qrcode" style={{ width: '48px' }} /></div>
                <p style={{ color: '#999', margin: '0', textAlign: 'center' }}>Caméra en attente...</p>
              </div>
              <p style={{ color: '#7f8c8d', textAlign: 'center', marginBottom: '15px' }}>Ou entrez manuellement:</p>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                <input
                  type="text"
                  placeholder="Ex: CMD001"
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleScan()}
                  style={{ flex: 1, padding: '12px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '1em' }}
                />
                <button
                  onClick={handleScan}
                  style={{ backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '12px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <img src="/qrcode.png" alt="scanner" style={{ width: '18px' }} />Scanner
                </button>
              </div>

              {scanned && (
                <div style={{ backgroundColor: '#d4edda', border: '2px solid #28a745', borderRadius: '8px', padding: '15px', marginTop: '15px' }}>
                  <h3 style={{ margin: '0 0 10px 0', color: '#155724', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="ok" style={{ width: '18px' }} />Commande Validée ✓</h3>
                  <p style={{ margin: '8px 0', color: '#155724', fontWeight: 'bold' }}>Référence: <span style={{ backgroundColor: '#ffffff', padding: '4px 10px', borderRadius: '3px' }}>{scanned.ref}</span></p>
                  <p style={{ margin: '8px 0', color: '#155724' }}>Client: {scanned.client}</p>
                  <button style={{ width: '100%', backgroundColor: '#28a745', color: '#ffffff', border: 'none', padding: '12px 20px', borderRadius: '4px', cursor: 'pointer', marginTop: '10px', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '1em' }}><img src="/money.png" alt="encaisser" style={{ width: '18px' }} />Procéder à l'Encaissement</button>
                </div>
              )}
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0 }}><img src="/history.png" alt="historique" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Historique Scans ({historique.length})</h2>
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {historique.length > 0 ? (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {historique.map((item, idx) => (
                      <li key={idx} style={{ padding: '12px', borderBottom: '1px solid #ecf0f1', backgroundColor: idx % 2 === 0 ? '#f9f9f9' : '#ffffff', borderLeft: '4px solid #e67e22' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontWeight: 'bold', color: '#e67e22', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/qrcode.png" alt="ref" style={{ width: '14px' }} />{item.ref}</div>
                            <div style={{ fontSize: '0.9em', color: '#7f8c8d', marginTop: '4px' }}>{item.client}</div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '0.85em', color: '#95a5a6', marginBottom: '4px' }}>{item.heure}</div>
                            <span style={{ backgroundColor: item.statut === 'Complétée' ? '#d4edda' : '#fff3cd', color: item.statut === 'Complétée' ? '#155724' : '#856404', padding: '4px 8px', borderRadius: '3px', fontSize: '0.85em', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              {item.statut === 'Complétée' ? <><img src="/check-box.png" alt="ok" style={{ width: '12px' }} />{item.statut}</> : <><img src="/scanner.png" alt="scan" style={{ width: '12px' }} />{item.statut}</>}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '40px 20px' }}>Aucun scan</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerQRCode;