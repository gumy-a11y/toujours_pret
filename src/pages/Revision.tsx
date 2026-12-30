import { useState } from 'react'
import { Link } from 'react-router-dom'
import CasConcret from '../components/CasConcret'
import Fiche from '../components/Fiche'
import Ordre from '../components/Ordre'
import Reciter from '../components/Reciter'
import { acronymes, sigleLisible } from '../data/acronymes'
import { preparerSession } from '../lib/quiz'

type Vue = 'exercice' | 'fiche' | 'cas'

/** Tous les acronymes à la suite, au hasard. Le score reste en mémoire le temps de la page. */
export default function Revision() {
  const [session, setSession] = useState(() => preparerSession(acronymes))
  const [scores, setScores] = useState<number[]>([])
  const [vue, setVue] = useState<Vue>('exercice')
  const n = scores.length
  const etape = session[n]

  function continuer(justes: number) {
    setScores([...scores, justes])
    setVue('exercice')
    window.scrollTo(0, 0)
  }
  function recommencer() {
    setSession(preparerSession(acronymes)); setScores([]); setVue('exercice'); window.scrollTo(0, 0)
  }

  if (!etape) {
    const total = session.reduce((s, e) => s + e.acronyme.lettres.length, 0)
    return (
      <div className="page">
        <h1>{scores.reduce((s, x) => s + x, 0)} sur {total}</h1>
        <p className="chapeau">C’est le nombre de lettres trouvées du premier coup. Ce score n’est pas enregistré.</p>
        <ul className="liste-sigles">
          {session.map(({ acronyme: a, exercice }, i) => (
            <li key={a.id}>
              <Link to={`/acronymes/${a.id}`}>
                <span className="ls-sigle">{sigleLisible(a)}</span>
                <span className="ls-titre">{exercice === 'reciter' ? 'Récité' : 'Remis en ordre'}</span>
                <span className="ls-score">{scores[i]} sur {a.lettres.length}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="boutons fin"><button type="button" className="principal" onClick={recommencer}>Nouvelle révision</button></div>
      </div>
    )
  }

  const { acronyme: a, exercice } = etape
  const suite = { libelle: n + 1 === session.length ? 'Voir le score' : 'Acronyme suivant', continuer }
  const Exercice = exercice === 'reciter' ? Reciter : Ordre
  return (
    <div className="page">
      <p className="compteur">Acronyme {n + 1} sur {session.length}</p>
      <h1>{sigleLisible(a)}</h1>
      <p className="chapeau">{a.titre}</p>
      <div className="modes" role="group" aria-label="Affichage">
        <button type="button" aria-pressed={vue === 'exercice'} onClick={() => setVue('exercice')}>{exercice === 'reciter' ? 'Réciter' : 'Remettre en ordre'}</button>
        <button type="button" aria-pressed={vue === 'fiche'} onClick={() => setVue('fiche')}>Fiche</button>
        <button type="button" aria-pressed={vue === 'cas'} onClick={() => setVue('cas')}>Cas concret</button>
      </div>
      {/* L'exercice reste monté : consulter la fiche ne fait pas perdre sa progression. */}
      <div hidden={vue !== 'exercice'}><Exercice key={a.id} a={a} suite={suite} /></div>
      {vue === 'fiche' && <Fiche a={a} />}
      {vue === 'cas' && <CasConcret key={a.id} a={a} />}
      {vue !== 'exercice' && a.avertissement && <p className="encart">{a.avertissement}</p>}
    </div>
  )
}
