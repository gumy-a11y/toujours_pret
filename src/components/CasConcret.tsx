import { useState } from 'react'
import type { Acronyme } from '../data/acronymes'
import { preparerCas } from '../lib/quiz'

/** Rattacher une phrase de terrain au bon élément de l'acronyme. */
export default function CasConcret({ a }: { a: Acronyme }) {
  const [questions, setQuestions] = useState(() => preparerCas(a))
  const [n, setN] = useState(0)
  const [choix, setChoix] = useState<string | null>(null)
  const [justes, setJustes] = useState(0)
  const q = questions[n]

  function repondre(c: string) {
    if (choix || !q) return
    setChoix(c)
    if (c === q.lettre.sens) setJustes(justes + 1)
  }
  function recommencer() {
    setQuestions(preparerCas(a)); setN(0); setChoix(null); setJustes(0)
  }

  if (!q)
    return (
      <div className="exercice question" role="status">
        <h2>{justes} sur {questions.length}</h2>
        <p>{justes === questions.length ? 'Tout est bien rattaché.' : 'Relisez la fiche, puis refaites le cas.'}</p>
        <div className="boutons"><button type="button" className="principal" onClick={recommencer}>Recommencer</button></div>
      </div>
    )

  const juste = choix === q.lettre.sens
  return (
    <div className="exercice">
      <p>{a.situation}</p>
      <p className="compteur">{n + 1} sur {questions.length}</p>
      <p className="phrase">{q.lettre.exemple}</p>
      <div className="propositions">
        {q.choix.map((c) => (
          <button key={c} type="button" disabled={choix !== null} className={choix === null ? undefined : c === q.lettre.sens ? 'juste' : c === choix ? 'faux' : undefined} onClick={() => repondre(c)}>{c}</button>
        ))}
      </div>
      <div role="status">
        {choix && <p className="retour-reponse"><strong>{juste ? 'Exact.' : `C’était « ${q.lettre.sens} ».`}</strong> {q.lettre.detail}</p>}
      </div>
      {choix && <div className="boutons"><button type="button" className="principal" autoFocus onClick={() => { setN(n + 1); setChoix(null) }}>{n + 1 === questions.length ? 'Voir le résultat' : 'Suivant'}</button></div>}
    </div>
  )
}
