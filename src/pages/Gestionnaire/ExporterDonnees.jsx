import React, { useState } from 'react'
import '../../styles/global.css'

// ===== PAGE 16: ExporterDonnees =====

const ExporterDonnees = () => {
  const [exportConfig, setExportConfig] = useState({
    typeData: 'etudiants',
    dateDebut: '2026-02-01',
    dateFin: '2026-02-14',
    format: 'csv'
  })

  const [isExporting, setIsExporting] = useState(false)

  const handleExport = () => {
    setIsExporting(true)
    setTimeout(() => {
      alert(`Données exportées en ${exportConfig.format.toUpperCase()}`)
      setIsExporting(false)
    }, 2000)
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span>Exporter Données</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Exporter les Données</h1>
          </div>
        </header>

        <div className="page-content">
          <div className="export-form">
            <h3>Configuration d'Export</h3>

            <div className="form-group">
              <label>Type de Données*</label>
              <select value={exportConfig.typeData} onChange={(e) => setExportConfig({...exportConfig, typeData: e.target.value})}>
                <option value="etudiants">Étudiants</option>
                <option value="enseignants">Enseignants</option>
                <option value="caissiers">Caissiers</option>
                <option value="commandes">Commandes</option>
                <option value="transactions">Transactions</option>
                <option value="noshows">No-Shows</option>
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date Début</label>
                <input type="date" value={exportConfig.dateDebut} onChange={(e) => setExportConfig({...exportConfig, dateDebut: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Date Fin</label>
                <input type="date" value={exportConfig.dateFin} onChange={(e) => setExportConfig({...exportConfig, dateFin: e.target.value})} />
              </div>
            </div>

            <div className="form-group">
              <label>Format*</label>
              <div className="format-buttons">
                <button
                  type="button"
                  className={`format-btn ${exportConfig.format === 'csv' ? 'active' : ''}`}
                  onClick={() => setExportConfig({...exportConfig, format: 'csv'})}
                >
                  <img src="/stats.png" alt="csv" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />CSV
                </button>
                <button
                  type="button"
                  className={`format-btn ${exportConfig.format === 'xlsx' ? 'active' : ''}`}
                  onClick={() => setExportConfig({...exportConfig, format: 'xlsx'})}
                >
                  <img src="/microsoft-excel.png" alt="excel" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />Excel
                </button>
                <button
                  type="button"
                  className={`format-btn ${exportConfig.format === 'pdf' ? 'active' : ''}`}
                  onClick={() => setExportConfig({...exportConfig, format: 'pdf'})}
                >
                  <img src="/pdf.png" alt="pdf" style={{ width: '16px', marginRight: '8px', verticalAlign: 'middle' }} />PDF
                </button>
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleExport} disabled={isExporting}>
              {isExporting ? 'Export en cours...' : 'Exporter Maintenant'}
            </button>
          </div>

          <div className="info-section">
            <h3>À Propos de l'Export</h3>
            <ul>
              <li>Les données seront exportées selon les filtres sélectionnés</li>
              <li>Format CSV: Tableur (Excel, Google Sheets, etc.)</li>
              <li>Format Excel: Fichier .xlsx natif</li>
              <li>Format PDF: Rapport imprimable</li>
              <li>Les données personnelles sont protégées</li>
            </ul>
          </div>
        </div>
      </main>
      <style jsx>{`        
        .app-container { display: flex; min-height: 100vh; }
        .sidebar {
          width: 250px;
          background: #ffffff;
          padding: 20px;
          position: fixed;
          height: 100vh;
              }
        .sidebar-header h2 { color: #e67e22; }
        .nav-item { display: flex; gap: 12px; padding: 12px; color: #ffffff; }
        .nav-item.active { background-color: #e67e22; border-radius: 8px; }
        .main-content { margin-left: 250px; flex: 1; display: flex; flex-direction: column; }
        .header { background-color: #ffffff; padding: 20px 30px; }
        .header-left h1 { margin: 0; color: #1a1a1a; }
        .page-content { flex: 1; padding: 30px; background-color: #f5f5f5; }
        .export-form, .info-section {
          background-color: #ffffff;
          padding: 30px;
          border-radius: 8px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          max-width: 600px;
        }
        h3 { margin: 0 0 20px 0; color: #1a1a1a; border-bottom: 2px solid #e67e22; padding-bottom: 10px; }
        .form-group {
          margin-bottom: 20px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
        }
        .form-group select, .form-group input {
          width: 100%;
          padding: 10px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .format-buttons {
          display: flex;
          gap: 10px;
        }
        .format-btn {
          flex: 1;
          padding: 12px;
          border: 2px solid #ecf0f1;
          background-color: #ffffff;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }
        .format-btn.active {
          border-color: #e67e22;
          background-color: #fff3e0;
          color: #e67e22;
        }
        .format-btn:hover {
          border-color: #e67e22;
        }
        .btn {
          width: 100%;
          padding: 12px;
          background-color: #e67e22;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 16px;
        }
        .btn:hover { background-color: #d35400; }
        .btn:disabled {
          background-color: #95a5a6;
          cursor: not-allowed;
        }
        .info-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .info-section li {
          padding: 10px 0;
          color: #757575;
          border-bottom: 1px solid #ecf0f1;
        }
        .info-section li:last-child {
          border-bottom: none;
        }
      `}</style>
    </div>
  )
}

export default ExporterDonnees
