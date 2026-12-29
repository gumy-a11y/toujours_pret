import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Sigle from '../components/Sigle'
import CasConcret from '../components/CasConcret'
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

function Fiche({ a }: { a: Acronyme }) {
  const [actif, setActif] = useState<number | null>(null)
  return (
    <>
      <Sigle acronyme={a} actif={actif} onChoix={(i) => setActif(i === actif ? null : i)} />
      <ol className="lettres">
        {a.lettres.map((l, i) => (
          <li key={i} className={i === actif ? 'actif' : undefined}>
            <span className="l-lettre" aria-hidden="true">{l.lettre}</span>
            <div>
              <h2>{l.sens}{l.aValider && <span className="etiquette">À valider</span>}</h2>
              <p>{l.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="note">Sources : {a.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></span>)}</p>
    </>
  )
}
