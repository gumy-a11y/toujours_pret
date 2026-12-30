import { DATE_UTILISATEURS, utilisateurs } from '../data/utilisateurs'

/** Au-delà, la liste se déplie à la demande pour ne pas repousser le bouton suivant. */
const LONGUE = 12

export default function PaysEmploi({ id }: { id: string }) {
  const { pays, aConfirmer, note, sources } = utilisateurs[id]!
  return (
    <section className="pays">
      <h3>Pays d’emploi, {DATE_UTILISATEURS}</h3>
      {pays.length > LONGUE
        ? <details><summary>{pays.length} pays</summary><p>{pays.join(', ')}.</p></details>
        : <p>{pays.join(', ')}.</p>}
      {aConfirmer && (aConfirmer.length > LONGUE
        ? <details><summary>{aConfirmer.length} pays à confirmer</summary><p>{aConfirmer.join(', ')}.</p></details>
        : <p>À confirmer : {aConfirmer.join(', ')}.</p>)}
      {note && <p>{note}</p>}
      <p className="note">Sources : {sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></span>)}</p>
    </section>
  )
}
