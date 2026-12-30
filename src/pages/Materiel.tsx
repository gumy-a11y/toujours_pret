import { useEffect, useState } from 'react'
import { materiels, type Categorie } from '../data/materiels'
import PaysEmploi from '../components/PaysEmploi'
import { photosDe, urlPhoto } from '../data/photos'
import { preparerSerie, type QuestionMateriel } from '../lib/quiz'

const DUREE = 10
const NOMBRE = 10
const nbPhotos = (id: string) => photosDe(id).length
const disponibles = materiels.filter((m) => nbPhotos(m.id) > 0)
const categories = [...new Set(disponibles.map((m) => m.categorie))]

export default function Materiel() {
  const [categorie, setCategorie] = useState<Categorie | undefined>()
  const [chrono, setChrono] = useState(false)
  const [serie, setSerie] = useState<QuestionMateriel[] | null>(null)

  const lancer = () => setSerie(preparerSerie(materiels, nbPhotos, { categorie, nombre: NOMBRE }))

  if (serie) return <div className="page large"><Partie key={serie.map((q) => q.reponse.id).join()} serie={serie} chrono={chrono} onRejouer={lancer} onQuitter={() => setSerie(null)} /></div>

  const total = Math.min(NOMBRE, disponibles.filter((m) => !categorie || m.categorie === categorie).length)
  return (
    <div className="page large">
      <h1>Reconnaissance de matériel</h1>
      <p className="chapeau">Une photo, quatre réponses. Le corrigé montre ce qu’il fallait regarder et avec quoi on confond le plus souvent.</p>
      {disponibles.length === 0 ? (
        <p className="encart">Les photos ne sont pas encore installées.</p>
      ) : (
        <>
          <fieldset className="reglage">
            <legend>Matériels</legend>
            <label><input type="radio" name="cat" checked={!categorie} onChange={() => setCategorie(undefined)} />Tous</label>
            {categories.map((c) => <label key={c}><input type="radio" name="cat" checked={categorie === c} onChange={() => setCategorie(c)} />{c}</label>)}
          </fieldset>
          <fieldset className="reglage">
            <legend>Temps de réponse</legend>
            <label><input type="radio" name="tps" checked={!chrono} onChange={() => setChrono(false)} />Libre</label>
            <label><input type="radio" name="tps" checked={chrono} onChange={() => setChrono(true)} />{DUREE} secondes par photo</label>
          </fieldset>
          <button type="button" className="principal" onClick={lancer}>Commencer, {total} photos</button>
        </>
      )}
    </div>
  )
}

function Partie({ serie, chrono, onRejouer, onQuitter }: { serie: QuestionMateriel[]; chrono: boolean; onRejouer: () => void; onQuitter: () => void }) {
  const [n, setN] = useState(0)
  /** undefined : en attente ; null : temps écoulé ; sinon l'identifiant choisi. */
  const [choix, setChoix] = useState<string | null | undefined>(undefined)
  const [rates, setRates] = useState<QuestionMateriel[]>([])
  const [reste, setReste] = useState(DUREE)
  const [prete, setPrete] = useState(false)
  const q = serie[n]
  const enAttente = choix === undefined && q !== undefined

  function repondre(id: string | null) {
    if (!enAttente) return
    setChoix(id)
    if (id !== q.reponse.id) setRates([...rates, q])
  }

  // Le chrono ne démarre qu'une fois la photo affichée.
  useEffect(() => {
    if (!chrono || !enAttente || !prete) return
    if (reste === 0) { repondre(null); return }
    const t = setTimeout(() => setReste(reste - 1), 1000)
    return () => clearTimeout(t)
  })

  function suivant() { setN(n + 1); setChoix(undefined); setReste(DUREE); setPrete(false) }

  if (!q)
    return (
      <>
        <h1>{serie.length - rates.length} sur {serie.length}</h1>
        {rates.length === 0 ? <p className="chapeau">Tous les matériels sont identifiés.</p> : (
          <>
            <p className="chapeau">À revoir avant la prochaine série :</p>
            <ul className="a-revoir">
              {rates.map((r) => (
                <li key={r.reponse.id}>
                  <img src={urlPhoto(photosDe(r.reponse.id)[r.photo]!)} alt="" />
                  <div><h2>{r.reponse.nom}</h2><p>{r.reponse.indices.join('. ')}.</p></div>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="boutons"><button type="button" className="principal" onClick={onRejouer}>Nouvelle série</button><button type="button" onClick={onQuitter}>Changer les réglages</button></div>
      </>
    )

  const photo = photosDe(q.reponse.id)[q.photo]!
  const confusion = materiels.find((m) => m.id === q.reponse.confusion.avec)!
  return (
    <div className="partie">
      <div className="partie-photo">
        <img key={photo.fichier} src={urlPhoto(photo)} alt="Matériel à identifier" onLoad={() => setPrete(true)} />
        <p className="credit">Photo : {photo.auteur}, {photo.licence}</p>
      </div>
      <div className="partie-reponse">
        <p className="compteur">{n + 1} sur {serie.length}{chrono && enAttente && <span className="chrono" data-court={reste <= 3 || undefined}>{reste} s</span>}</p>
        <h1 className="partie-question">Quel est ce matériel ?</h1>
        <div className="propositions">
          {q.choix.map((m) => (
            <button key={m.id} type="button" disabled={!enAttente} className={enAttente ? undefined : m.id === q.reponse.id ? 'juste' : m.id === choix ? 'faux' : undefined} onClick={() => repondre(m.id)}>{m.nom}</button>
          ))}
        </div>
        <div role="status">
          {!enAttente && (
            <div className="corrige">
              <h2>{choix === q.reponse.id ? 'Exact' : choix === null ? 'Temps écoulé' : 'Raté'} : {q.reponse.nom}</h2>
              <p className="note">{q.reponse.categorie}, {q.reponse.origine}</p>
              <ul>{q.reponse.indices.map((i) => <li key={i}>{i}</li>)}</ul>
              <p><strong>À ne pas confondre avec {confusion.nom}.</strong> {q.reponse.confusion.difference}</p>
              <p className="note">Sources des indices : {q.reponse.sources.map((s, i) => <span key={s.url}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.titre}</a></span>)}</p>
              <PaysEmploi id={q.reponse.id} />
            </div>
          )}
        </div>
        {!enAttente && <div className="boutons"><button type="button" className="principal" autoFocus onClick={suivant}>{n + 1 === serie.length ? 'Voir le résultat' : 'Photo suivante'}</button></div>}
      </div>
    </div>
  )
}
