import { Link } from 'react-router-dom'
import { acronymes, sigleLisible } from '../data/acronymes'

export default function Acronymes() {
  return (
    <div className="page">
      <h1>Acronymes</h1>
      <p className="chapeau">Choisissez un sigle pour lire sa fiche et vous entraîner.</p>
      <ul className="liste-sigles">
        {acronymes.map((a) => (
          <li key={a.id}>
            <Link to={`/acronymes/${a.id}`}>
              <span className="ls-sigle">{sigleLisible(a)}</span>
              <span className="ls-titre">{a.titre}</span>
              {a.aValider && <span className="etiquette">À valider</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
