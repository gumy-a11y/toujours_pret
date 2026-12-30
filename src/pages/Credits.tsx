import { acronymes, sigleLisible } from '../data/acronymes'
import { materiels } from '../data/materiels'
import { DATE_UTILISATEURS, utilisateurs } from '../data/utilisateurs'
import { photosDe } from '../data/photos'

export default function Credits() {
  const lignes = materiels.flatMap((m) => photosDe(m.id).map((p) => ({ m, p })))
  return (
    <div className="page">
      <h1>Sources et crédits photo</h1>
      <h2>Acronymes</h2>
      <ul className="credits">
        {acronymes.map((a) => <li key={a.id}><strong>{sigleLisible(a)}</strong> : {a.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></span>)}</li>)}
      </ul>
      <h2>Indices de reconnaissance</h2>
      <ul className="credits">
        {materiels.map((m) => <li key={m.id}><strong>{m.nom}</strong> : {m.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></span>)}</li>)}
      </ul>
      <h2>Pays d’emploi</h2>
      <p>Listes vérifiées en {DATE_UTILISATEURS}. Un pays est « à confirmer » quand une seule source le cite ou que les sources se contredisent.</p>
      <ul className="credits">
        {materiels.map((m) => <li key={m.id}><strong>{m.nom}</strong> : {utilisateurs[m.id]!.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></span>)}</li>)}
      </ul>
      <h2>Photos</h2>
      {lignes.length === 0 ? <p>Aucune photo installée.</p> : (
        <>
          <p>Photos issues de Wikimedia Commons, redimensionnées.</p>
          <ul className="credits">
            {lignes.map(({ m, p }) => <li key={p.fichier}><a href={p.page} target="_blank" rel="noreferrer">{m.nom}</a>, {p.auteur}, {p.licenceUrl ? <a href={p.licenceUrl} target="_blank" rel="noreferrer">{p.licence}</a> : p.licence}</li>)}
          </ul>
        </>
      )}
    </div>
  )
}
