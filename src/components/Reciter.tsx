import { useState } from 'react'
import type { Acronyme } from '../data/acronymes'
import Sigle from './Sigle'

/** Récitation : les lettres ratées reviennent en fin de pile jusqu'à être sues. */
export default function Reciter({ a }: { a: Acronyme }) {
  const depart = () => a.lettres.map((_, i) => i)
  const [pile, setPile] = useState(depart)
  const [visible, setVisible] = useState(false)
  const [acquis, setAcquis] = useState<ReadonlySet<number>>(new Set())
  const [reprises, setReprises] = useState(0)

  const i = pile[0]
  const lettre = i === undefined ? undefined : a.lettres[i]

  function noter(su: boolean) {
    if (i === undefined) return
    setVisible(false)
    if (su) {
      setAcquis(new Set([...acquis, i]))
      setPile(pile.slice(1))
    } else {
      setReprises(reprises + 1)
      setPile([...pile.slice(1), i])
    }
  }

  function recommencer() {
    setPile(depart()); setAcquis(new Set()); setReprises(0); setVisible(false)
  }

  return (
    <div className="exercice">
      <Sigle acronyme={a} actif={i ?? null} acquis={acquis} />
      {lettre ? (
        <>
          <div className="question" aria-live="polite">
            {visible ? (
              <><h2>{lettre.sens}</h2><p>{lettre.detail}</p></>
            ) : (
              <h2>Que signifie le {lettre.lettre}, en position {i! + 1} ?</h2>
            )}
          </div>
          <div className="boutons">
            {visible ? (
              <>
                <button type="button" className="principal" onClick={() => noter(true)}>Je le savais</button>
                <button type="button" onClick={() => noter(false)}>À revoir</button>
              </>
            ) : (
              <button type="button" className="principal" onClick={() => setVisible(true)}>Voir la réponse</button>
            )}
          </div>
        </>
      ) : (
        <div className="question" role="status">
          <h2>{reprises === 0 ? 'Récité sans faute' : 'Toutes les lettres sont sues'}</h2>
          {reprises > 0 && <p>{reprises === 1 ? 'Une lettre a dû être revue.' : `Il a fallu ${reprises} reprises.`}</p>}
          <div className="boutons"><button type="button" className="principal" onClick={recommencer}>Recommencer</button></div>
        </div>
      )}
    </div>
  )
}
