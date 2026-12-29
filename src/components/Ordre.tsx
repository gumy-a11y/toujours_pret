import { useState } from 'react'
import type { Acronyme } from '../data/acronymes'
import { melanger } from '../lib/quiz'

/** Retrouver l'ordre des éléments sans l'aide des lettres. */
export default function Ordre({ a }: { a: Acronyme }) {
  const nouveau = () => melanger(a.lettres.map((_, i) => i))
  const [propositions, setPropositions] = useState(nouveau)
  const [place, setPlace] = useState(0)
  const [erreur, setErreur] = useState<number | null>(null)
  const [erreurs, setErreurs] = useState(0)
  const fini = place === a.lettres.length

  function choisir(i: number) {
    if (i === place) { setPlace(place + 1); setErreur(null) }
    else { setErreur(i); setErreurs(erreurs + 1) }
  }
  function recommencer() {
    setPropositions(nouveau()); setPlace(0); setErreur(null); setErreurs(0)
  }

  return (
    <div className="exercice">
      <p>Touchez les éléments dans l’ordre du sigle.</p>
      <ol className="reconstitution">
        {a.lettres.slice(0, place).map((l, i) => <li key={i}><b>{l.lettre}</b> {l.sens}</li>)}
      </ol>
      {fini ? (
        <div className="question" role="status">
          <h2>{erreurs === 0 ? 'Ordre parfait' : `Ordre retrouvé, avec ${erreurs} erreur${erreurs > 1 ? 's' : ''}`}</h2>
          <div className="boutons"><button type="button" className="principal" onClick={recommencer}>Recommencer</button></div>
        </div>
      ) : (
        <>
          <div className="propositions">
            {propositions.filter((i) => i >= place).map((i) => (
              <button key={i} type="button" className={erreur === i ? 'faux' : undefined} onClick={() => choisir(i)}>{a.lettres[i]!.sens}</button>
            ))}
          </div>
          <p className="retour-reponse" role="status">{erreur !== null && `Pas encore : « ${a.lettres[erreur]!.sens} » vient plus tard.`}</p>
        </>
      )}
    </div>
  )
}
