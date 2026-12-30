import { useRef, useState, type FormEvent } from 'react'
import type { Acronyme } from '../data/acronymes'
import { corriger, type Verdict } from '../lib/correction'
import Sigle from './Sigle'
import type { Suite } from './Suite'

/** Récitation écrite : les lettres ratées reviennent en fin de pile jusqu'à être sues. */
export default function Reciter({ a, suite }: { a: Acronyme; suite?: Suite }) {
  const depart = () => a.lettres.map((_, i) => i)
  const [pile, setPile] = useState(depart)
  const [saisie, setSaisie] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [acquis, setAcquis] = useState<ReadonlySet<number>>(new Set())
  const [rates, setRates] = useState<ReadonlySet<number>>(new Set())
  // Pas de focus au premier affichage : le clavier du téléphone masquerait la page.
  const commence = useRef(false)

  const i = pile[0]
  const lettre = i === undefined ? undefined : a.lettres[i]
  const ecrit = saisie.trim()

  function verifier(e: FormEvent) {
    e.preventDefault()
    if (i === undefined || !ecrit) return
    commence.current = true
    setVerdict(corriger(ecrit, a, i))
  }
  function passer() {
    commence.current = true
    setSaisie('')
    setVerdict('faux')
  }
  function suivante(su: boolean) {
    if (i === undefined) return
    setVerdict(null)
    setSaisie('')
    if (su) {
      setAcquis(new Set([...acquis, i]))
      setPile(pile.slice(1))
    } else {
      setRates(new Set([...rates, i]))
      setPile([...pile.slice(1), i])
    }
  }
  function recommencer() {
    setPile(depart()); setAcquis(new Set()); setRates(new Set()); setVerdict(null); setSaisie('')
  }

  if (!lettre)
    return (
      <div className="exercice">
        <Sigle acronyme={a} acquis={acquis} />
        <div className="question" role="status">
          <h2>{rates.size === 0 ? 'Récité sans faute' : 'Toutes les lettres sont sues'}</h2>
          {rates.size > 0 && <p>{rates.size === 1 ? 'Une lettre a dû être revue.' : `${rates.size} lettres ont dû être revues.`}</p>}
          <div className="boutons">
            {suite ? (
              <button type="button" className="principal" autoFocus onClick={() => suite.continuer(a.lettres.length - rates.size)}>{suite.libelle}</button>
            ) : (
              <button type="button" className="principal" onClick={recommencer}>Recommencer</button>
            )}
          </div>
        </div>
      </div>
    )

  return (
    <div className="exercice">
      <Sigle acronyme={a} actif={i} acquis={acquis} />
      {verdict === null ? (
        <form className="saisie" onSubmit={verifier}>
          <label htmlFor="reponse">Que signifie le {lettre.lettre}, en position {i! + 1}&nbsp;?</label>
          <input
            key={pile.join()}
            id="reponse"
            type="text"
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            autoFocus={commence.current}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
          />
          <div className="boutons">
            <button type="submit" className="principal" disabled={!ecrit}>Vérifier</button>
            <button type="button" onClick={passer}>Je ne sais pas</button>
          </div>
        </form>
      ) : (
        <div>
          <div className="question" role="status">
            <p className={verdict === 'juste' ? 'verdict juste' : 'verdict faux'}>
              {verdict === 'juste' ? 'Exact' : ecrit ? `Vous avez écrit « ${ecrit} »` : 'La réponse était'}
              {verdict === 'autre-place' && ', qui est à une autre place dans le sigle'}
            </p>
            <h2>{lettre.sens}</h2>
            <p>{lettre.detail}</p>
          </div>
          <div className="boutons">
            <button type="button" className="principal" autoFocus onClick={() => suivante(verdict === 'juste')}>Continuer</button>
            {verdict === 'faux' && ecrit && <button type="button" onClick={() => suivante(true)}>Ma réponse voulait dire la même chose</button>}
          </div>
        </div>
      )}
    </div>
  )
}
