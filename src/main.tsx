import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/500.css'
import '@fontsource/barlow-condensed/600.css'
import './styles.css'
import Accueil from './pages/Accueil'
import Acronymes from './pages/Acronymes'
import FicheAcronyme from './pages/FicheAcronyme'
import Revision from './pages/Revision'
import Materiel from './pages/Materiel'
import Credits from './pages/Credits'
import { MISSION_BRIEF } from './config'

function HautDePage() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <HashRouter>
      <HautDePage />
      <header className="entete">
        <Link to="/" className="marque">Toujours prêt</Link>
        <nav aria-label="Outils">
          <NavLink to="/acronymes">Acronymes</NavLink>
          <NavLink to="/materiel">Matériel</NavLink>
          <a href={MISSION_BRIEF} target="_blank" rel="noreferrer">Mission Brief<span aria-hidden="true"> ↗</span></a>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/acronymes" element={<Acronymes />} />
          <Route path="/acronymes/reviser" element={<Revision />} />
          <Route path="/acronymes/:id" element={<FicheAcronyme />} />
          <Route path="/materiel" element={<Materiel />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<div className="page"><h1>Page introuvable</h1><p><Link to="/">Revenir à l’accueil</Link></p></div>} />
        </Routes>
      </main>
      <footer className="pied">
        <p>Démonstrateur personnel, sans lien officiel avec le ministère des Armées. Contenu issu de sources ouvertes.</p>
        <Link to="/credits">Sources et crédits photo</Link>
      </footer>
    </HashRouter>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
