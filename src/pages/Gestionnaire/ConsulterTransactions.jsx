import React, { useState } from 'react'
import '../../styles/global.css'
import { useApi } from '../../hooks/useApi'

// ===== PAGE 15: ConsulterTransactions =====

const ConsulterTransactions = () => {
  // Données par défaut en cas d'erreur API
  const defaultTransactions = []
  const { data: transactions } = useApi('/transactions', defaultTransactions)

  const [filterDate, setFilterDate] = useState('2026-02-14')
  const [filterCaissier, setFilterCaissier] = useState('')

  const filteredTransactions = transactions.filter(t => {
    const dateMatch = !filterDate || t.date === filterDate
    const caissierMatch = !filterCaissier || t.caissier.toLowerCase().includes(filterCaissier.toLowerCase())
    return dateMatch && caissierMatch
  })

  const totalRevenue = filteredTransactions.reduce((sum, t) => sum + t.montant, 0)

  const downloadFiltered = async (format = 'csv') => {
    const rows = [ ['Référence','Date','Montant','Caissier','Plat'], ...filteredTransactions.map(t => [t.ref, t.date, t.montant.toFixed(2), t.caissier, t.plat])]
    if (format === 'csv') {
      const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n')
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `transactions_${filterDate || 'all'}.csv`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } else {
      // create a real PDF using jsPDF (dynamic import)
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF()
      let y = 15
      doc.setFontSize(14)
      doc.text('Transactions', 14, y)
      y += 8
      doc.setFontSize(10)
      rows.forEach(r => {
        const line = r.join(' | ')
        const lines = doc.splitTextToSize(line, 180)
        doc.text(lines, 14, y)
        y += (lines.length * 6) + 2
        if (y > 280) { doc.addPage(); y = 15 }
      })
      const pdfBlob = doc.output('blob')
      const url = URL.createObjectURL(pdfBlob)
      const a = document.createElement('a')
      a.href = url
      a.download = `transactions_${filterDate || 'all'}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 style={{ color: '#e67e22', marginBottom: '30px' }}>EduMeals</h2>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-item active">
            <span>Transactions</span>
          </div>
        </nav>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1>Consulter les Transactions</h1>
          </div>
        </header>

        <div className="page-content">
          <div className="filter-section">
            <div className="filter-group">
              <label>Date:</label>
              <input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
            </div>
            <div className="filter-group">
              <label>Caissier:</label>
              <input type="text" value={filterCaissier} onChange={(e) => setFilterCaissier(e.target.value)} placeholder="Rechercher..." />
            </div>
          </div>

          <div className="summary-card">
            <h3>Résumé</h3>
            <div className="summary-grid">
              <div>
                <span className="label">Transactions</span>
                <span className="value">{filteredTransactions.length}</span>
              </div>
              <div>
                <span className="label">Revenus Totaux</span>
                <span className="value">{totalRevenue.toFixed(0)}</span>
              </div>
              <div>
                <span className="label">Moyenne</span>
                <span className="value">{(totalRevenue / (filteredTransactions.length || 1)).toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Référence</th>
                  <th>Date</th>
                  <th>Montant</th>
                  <th>Caissier</th>
                  <th>Plat</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map(t => (
                  <tr key={t.id}>
                    <td>{t.ref}</td>
                    <td>{t.date}</td>
                    <td style={{ fontWeight: 600, color: '#e67e22' }}>{t.montant.toFixed(0)}</td>
                    <td>{t.caissier}</td>
                    <td>{t.plat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="export-actions">
            <button className="btn btn-primary" onClick={() => downloadFiltered('csv')}>📥 Exporter CSV</button>
            <button className="btn btn-secondary" onClick={() => downloadFiltered('pdf')}>📥 Exporter PDF</button>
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
        .page-content { flex: 1; padding: 30px; background-color: #f5f5f5; overflow-y: auto; }
        .filter-section {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
          background-color: #ffffff;
          padding: 15px;
          border-radius: 8px;
        }
        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .filter-group label {
          font-weight: 600;
          font-size: 13px;
        }
        .filter-group input {
          padding: 8px;
          border: 1px solid #ecf0f1;
          border-radius: 6px;
        }
        .summary-card {
          background-color: #ffffff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        h3 { margin: 0 0 15px 0; color: #1a1a1a; border-bottom: 2px solid #e67e22; padding-bottom: 10px; }
        .summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }
        .summary-grid > div {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .label {
          font-size: 13px;
          color: #757575;
          font-weight: 600;
        }
        .value {
          font-size: 24px;
          color: #e67e22;
          font-weight: 700;
        }
        .table-container {
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          margin-bottom: 20px;
        }
        .data-table {
          width: 100%;
          border-collapse: collapse;
        }
        .data-table thead {
          background-color: #f5f5f5;
          border-bottom: 2px solid #ecf0f1;
        }
        .data-table th {
          padding: 12px;
          text-align: left;
          font-weight: 600;
        }
        .data-table td {
          padding: 12px;
          border-bottom: 1px solid #ecf0f1;
        }
        .export-actions {
          display: flex;
          gap: 10px;
        }
        .btn {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }
        .btn-primary { background-color: #e67e22; color: #ffffff; }
        .btn-secondary { background-color: #95a5a6; color: #ffffff; }
      `}</style>
    </div>
  )
}

export default ConsulterTransactions
