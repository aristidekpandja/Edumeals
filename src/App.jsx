import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './styles/global.css'

// Caissier Pages
import DashboardCaissier from './pages/Caissier/Dashboard'
import CommandesEnAttente from './pages/Caissier/CommandesEnAttente'
import ConsulterMenu from './pages/Caissier/ConsulterMenu'
import Encaissement from './pages/Caissier/Encaissement'
import GererNoShows from './pages/Caissier/GererNoShows'
import HistoriqueJour from './pages/Caissier/HistoriqueJour'
import ModifierMotDePasse from './pages/Caissier/ModifierMotDePasse'
import NotifierCommande from './pages/Caissier/NotifierCommande'
import Profil from './pages/Caissier/Profil'
import ScannerQRCode from './pages/Caissier/ScannerQRCode'

// Gestionnaire Pages
import DashboardGestionnaire from './pages/Gestionnaire/Dashboard'
import ConsulterNoShows from './pages/Gestionnaire/ConsulterNoShows'
import ConsulterTransactions from './pages/Gestionnaire/ConsulterTransactions'
import CreerCaissier from './pages/Gestionnaire/CreerCaissier'
import CreerEnseignant from './pages/Gestionnaire/CreerEnseignant'
import CreerEtudiant from './pages/Gestionnaire/CreerEtudiant'
import CreerPlat from './pages/Gestionnaire/CreerPlat'
import DebloquerCompte from './pages/Gestionnaire/DebloquerCompte'
import ExporterDonnees from './pages/Gestionnaire/ExporterDonnees'
import FixerPrix from './pages/Gestionnaire/FixerPrix'
import GenererRapports from './pages/Gestionnaire/GenererRapports'
import GererCreneaux from './pages/Gestionnaire/GererCreneaux'
import ListePlats from './pages/Gestionnaire/ListePlats'
import ListeUtilisateurs from './pages/Gestionnaire/ListeUtilisateurs'
import MenuDuJour from './pages/Gestionnaire/MenuDuJour'
import ModifierPlat from './pages/Gestionnaire/ModifierPlat'
import ProfilGestionnaire from './pages/Gestionnaire/Profil'
import Statistiques from './pages/Gestionnaire/Statistiques'

function App() {
  return (
    <Router>
      <Routes>
        {/* Caissier Routes */}
        <Route path="/caissier/dashboard" element={<DashboardCaissier />} />
        <Route path="/caissier/commandes" element={<CommandesEnAttente />} />
        <Route path="/caissier/menu" element={<ConsulterMenu />} />
        <Route path="/caissier/encaissement" element={<Encaissement />} />
        <Route path="/caissier/noshows" element={<GererNoShows />} />
        <Route path="/caissier/historique" element={<HistoriqueJour />} />
        <Route path="/caissier/mot-de-passe" element={<ModifierMotDePasse />} />
        <Route path="/caissier/notifier" element={<NotifierCommande />} />
        <Route path="/caissier/profil" element={<Profil />} />
        <Route path="/caissier/scanner" element={<ScannerQRCode />} />

        {/* Gestionnaire Routes */}
        <Route path="/gestionnaire/dashboard" element={<DashboardGestionnaire />} />
        <Route path="/gestionnaire/noshows" element={<ConsulterNoShows />} />
        <Route path="/gestionnaire/transactions" element={<ConsulterTransactions />} />
        <Route path="/gestionnaire/creer-caissier" element={<CreerCaissier />} />
        <Route path="/gestionnaire/creer-enseignant" element={<CreerEnseignant />} />
        <Route path="/gestionnaire/creer-etudiant" element={<CreerEtudiant />} />
        <Route path="/gestionnaire/creer-plat" element={<CreerPlat />} />
        <Route path="/gestionnaire/debloquer-compte" element={<DebloquerCompte />} />
        <Route path="/gestionnaire/exporter" element={<ExporterDonnees />} />
        <Route path="/gestionnaire/fixer-prix" element={<FixerPrix />} />
        <Route path="/gestionnaire/rapports" element={<GenererRapports />} />
        <Route path="/gestionnaire/creneaux" element={<GererCreneaux />} />
        <Route path="/gestionnaire/plats" element={<ListePlats />} />
        <Route path="/gestionnaire/utilisateurs" element={<ListeUtilisateurs />} />
        <Route path="/gestionnaire/menu" element={<MenuDuJour />} />
        <Route path="/gestionnaire/modifier-plat/:id" element={<ModifierPlat />} />
        <Route path="/gestionnaire/profil" element={<ProfilGestionnaire />} />
        <Route path="/gestionnaire/statistiques" element={<Statistiques />} />

        {/* Default Route */}
        <Route path="/" element={
          <div style={{ padding: '50px', textAlign: 'center', fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>
            <h1 style={{ color: '#e67e22', fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}><img src="/IMG/EduMeals-remove.png" alt="edumeals" style={{ width: '120px', verticalAlign: 'middle', marginRight: '15px' }} />Bienvenue sur EduMeals</h1>
            <p>Système de Gestion de Restauration Universitaire</p>
            <div style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
              <a href="/caissier/dashboard" style={{
                padding: '15px 30px',
                background: '#e67e22',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600'
              }}>
                Accès Caissier
              </a>
              <a href="/gestionnaire/dashboard" style={{
                padding: '15px 30px',
                background: '#EE5A24',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: '600'
              }}>
                Accès Gestionnaire
              </a>
            </div>
          </div>
        } />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
