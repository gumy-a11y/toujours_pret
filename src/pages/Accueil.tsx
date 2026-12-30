import { useState } from 'react'
import { Link } from 'react-router-dom'
import CarteManoeuvre from '../components/CarteManoeuvre'
import Sigle from '../components/Sigle'
import { acronymes } from '../data/acronymes'
import { photosDe, urlPhoto } from '../data/photos'
import { materiels } from '../data/materiels'
import { MISSION_BRIEF } from '../config'

const vedette = acronymes.find((a) => a.id === 'patracdr')!

export default function Accueil() {
  const [actif, setActif] = useState(0)
  const lettre = vedette.lettres[actif]!
  const nbPhotos = materiels.filter((m) => photosDe(m.id).length > 0).length
  const photo = photosDe('griffon')[0] ?? photosDe('leclerc')[0]

  return (
    <>
      <section className="ouverture">
        <div><h1>Trois outils pour l’instruction militaire</h1>
        <p className="chapeau">Apprendre ses acronymes, reconnaître un matériel, préparer une mission. Chaque outil se prend en main en quelques minutes, sans installation.</p></div>
        <div className="demo">
          <p className="demo-titre">{vedette.titre}</p>
          <Sigle acronyme={vedette} actif={actif} onChoix={setActif} />
          <p className="demo-sens" aria-live="polite"><strong>{lettre.sens}</strong> {lettre.detail}</p>
        </div>
      </section>

      <section className="outils" aria-label="Les outils">
        <Link className="outil" to="/acronymes/reviser">
          <div className="outil-visuel visuel-sigles" aria-hidden="true">
            {acronymes.slice(0, 4).map((a) => <span key={a.id}>{a.sigle}</span>)}
          </div>
          <div className="outil-texte">
            <h2>Acronymes</h2>
            <p>{acronymes.length} moyens mnémotechniques qui défilent au hasard, à réciter ou à remettre en ordre. Fiche et cas concret à portée de main, score à la fin.</p>
            <span className="action">Réviser les acronymes</span>
          </div>
        </Link>
        <Link className="outil" to="/materiel">
          <div className="outil-visuel visuel-photo">
            {photo && <img src={urlPhoto(photo)} alt="" />}
          </div>
          <div className="outil-texte">
            <h2>Reconnaissance de matériel</h2>
            <p>{nbPhotos || materiels.length} véhicules et hélicoptères à identifier sur photo. Après chaque réponse, les détails qui font la différence.</p>
            <span className="action">Lancer le quiz</span>
          </div>
        </Link>
        <a className="outil" href={MISSION_BRIEF} target="_blank" rel="noreferrer">
          <div className="outil-visuel"><CarteManoeuvre /></div>
          <div className="outil-texte">
            <h2>Mission Brief</h2>
            <p>Rédiger ses ordres et visualiser la manœuvre en symboles APP-6, dans une session partagée par l’unité.</p>
            <span className="action">Ouvrir Mission Brief ↗</span>
            <span className="note">Application séparée, connexion par identifiant et mot de passe</span>
          </div>
        </a>
      </section>
    </>
  )
}
