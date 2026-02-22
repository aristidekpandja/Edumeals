import React, { useState } from 'react';
import '../../styles/global.css';

const NotifierCommande = () => {
  const [commande] = useState({ ref: 'CMD001', client: 'KPANDJA Gbati Aristide', plats: 'Poulet + Riz' });
  const [message, setMessage] = useState('Commande prête - Veuillez vous présenter au comptoir');
  const [notificationEnvoyee, setNotificationEnvoyee] = useState(false);
  const [historique, setHistorique] = useState([
    { id: 1, date: '14/02/2026 12:30', texte: 'Commande prête - Veuillez vous présenter au comptoir', statut: 'Envoyée' },
    { id: 2, date: '14/02/2026 12:25', texte: 'Commande en cours de préparation', statut: 'Envoyée' },
  ]);

  const handleEnvoyer = () => {
    setHistorique([{ id: historique.length + 1, date: new Date().toLocaleString(), texte: message, statut: 'Envoyée' }, ...historique]);
    setNotificationEnvoyee(true);
    setTimeout(() => setNotificationEnvoyee(false), 3000);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ width: '250px', backgroundColor: '#ffffff', color: '#1a1a1a', padding: '20px', overflowY: 'auto' }}>
        <h2 style={{ marginBottom: '30px', color: '#e67e22' }}><img src="/EduMeals.png" alt="EduMeals" style={{ height: '28px', marginRight: '8px', verticalAlign: 'middle' }} />EduMeals</h2>
        <nav>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/shopping.png" alt="commandes" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Commandes</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/scanner.png" alt="scanner" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Scanner QR</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px', backgroundColor: '#f0f0f0' }}><img src="/notifications.png" alt="notifications" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Notifications</a>
          <a href="#" style={{ display: 'block', color: '#1a1a1a', padding: '10px', marginBottom: '10px', textDecoration: 'none', borderRadius: '4px' }}><img src="/money.png" alt="encaissement" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Encaissement</a>
        </nav>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '2px solid #e67e22' }}>
          <h1 style={{ margin: 0, color: '#2c3e50' }}><img src="/notifications.png" alt="notifier" style={{ width: '18px', marginRight: '8px', verticalAlign: 'middle' }} />Notifier Commande</h1>
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0 }}>Détails Commande #{commande.ref}</h2>

              <div style={{ padding: '15px', background: '#f0f8ff', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #3498db' }}>
                <p style={{ margin: '5px 0', color: '#2c3e50' }}><strong>Client:</strong> {commande.client}</p>
                <p style={{ margin: '5px 0', color: '#2c3e50' }}><strong>Plats:</strong> {commande.plats}</p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#2c3e50' }}>Message de notification:</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{ width: '100%', padding: '10px', border: '1px solid #e67e22', borderRadius: '4px', fontSize: '0.95em', minHeight: '100px', fontFamily: 'Arial' }}
                />
              </div>

              {notificationEnvoyee && (
                <div style={{ padding: '12px', background: '#d4edda', borderRadius: '4px', marginBottom: '15px', color: '#155724', border: '1px solid #c3e6cb' }}>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}><img src="/check-box.png" alt="ok" style={{ width: '14px' }} />Notification envoyée avec succès!</strong>
                </div>
              )}

              <button onClick={handleEnvoyer} style={{ width: '100%', backgroundColor: '#e67e22', color: '#ffffff', border: 'none', padding: '12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1em' }}><img src="/notifications.png" alt="envoyer" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Envoyer Notification</button>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '20px' }}>
              <h2 style={{ color: '#2c3e50', marginTop: 0, marginBottom: '15px' }}><img src="/history.png" alt="historique" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Historique</h2>
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {historique.length > 0 ? (
                  historique.map(item => (
                    <div key={item.id} style={{ padding: '12px', background: '#f9f9f9', borderRadius: '4px', marginBottom: '10px', borderLeft: '3px solid #27ae60' }}>
                      <div style={{ fontSize: '0.85em', color: '#7f8c8d', marginBottom: '5px' }}>{item.date}</div>
                      <div style={{ color: '#2c3e50', marginBottom: '5px' }}>{item.texte}</div>
                      <span style={{ fontSize: '0.8em', color: '#ffffff', backgroundColor: '#27ae60', padding: '3px 8px', borderRadius: '3px' }}>{item.statut}</span>
                    </div>
                  ))
                ) : (
                  <p style={{ color: '#7f8c8d', textAlign: 'center' }}>Aucune notification</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotifierCommande;