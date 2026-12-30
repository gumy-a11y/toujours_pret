import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CasConcret from '../components/CasConcret'
import Fiche from '../components/Fiche'
import Ordre from '../components/Ordre'
import Reciter from '../components/Reciter'
import { acronymes, sigleLisible, type Acronyme } from '../data/acronymes'

const modes = [
  { id: 'fiche', nom: 'Fiche' },
  { id: 'reciter', nom: 'Réciter' },
  { id: 'ordre', nom: 'Remettre en ordre' },
  { id: 'cas', nom: 'Cas concret' },
] as const
type Mode = (typeof modes)[number]['id']

export default function FicheAcronyme() {
  const { id } = useParams()
  const a = acronymes.find((x) => x.id === id)
  if (!a) return <div className="page"><h1>Acronyme introuvable</h1><p><Link to="/acronymes">Voir tous les acronymes</Link></p></div>
  return <Contenu key={a.id} a={a} />
}

function Contenu({ a }: { a: Acronyme }) {
  const [mode, setMode] = useState<Mode>('fiche')
  return (
    <div className="page">
      <p className="retour"><Link to="/acronymes">← Tous les acronymes</Link></p>
      <h1>{sigleLisible(a)}</h1>
      <p className="chapeau"><strong>{a.titre}.</strong> {a.usage}</p>
      {a.avertissement && <p className="encart">{a.avertissement}</p>}
      {a.aValider && <p className="encart"><strong>À valider.</strong> {a.aValider}</p>}
      <div className="modes" role="group" aria-label="Mode de travail">
        {modes.map((m) => (
          <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.nom}</button>
        ))}
      </div>
      {mode === 'fiche' && <Fiche a={a} />}
      {mode === 'reciter' && <Reciter a={a} />}
      {mode === 'ordre' && <Ordre a={a} />}
      {mode === 'cas' && <CasConcret a={a} />}
    </div>
  )
}
