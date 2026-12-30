import { useState } from 'react'
import type { Acronyme } from '../data/acronymes'
import Sigle from './Sigle'

export default function Fiche({ a }: { a: Acronyme }) {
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
