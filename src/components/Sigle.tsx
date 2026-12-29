import type { Acronyme } from '../data/acronymes'

interface Props {
  acronyme: Acronyme
  actif?: number | null
  onChoix?: (i: number) => void
  /** Lettres déjà trouvées : les autres restent en contour. */
  acquis?: ReadonlySet<number>
}

/** Le sigle en grandes lettres, chaque lettre pouvant être sélectionnée. */
export default function Sigle({ acronyme, actif = null, onChoix, acquis }: Props) {
  let debut = 0
  const mots = acronyme.mots.map((n) => {
    const m = acronyme.lettres.slice(debut, debut + n).map((l, i) => ({ l, i: debut + i }))
    debut += n
    return m
  })
  return (
    <div className="sigle" data-long={acronyme.sigle.length > 9 || undefined}>
      {mots.map((mot, k) => (
        <span className="sigle-mot" key={k}>
          {mot.map(({ l, i }) => {
            const classe = `sigle-lettre${i === actif ? ' actif' : ''}${acquis && !acquis.has(i) ? ' vide' : ''}`
            return onChoix ? (
              <button key={i} type="button" className={classe} aria-pressed={i === actif} aria-label={`${l.lettre}, lettre ${i + 1}`} onClick={() => onChoix(i)}>{l.lettre}</button>
            ) : (
              <span key={i} className={classe} aria-hidden="true">{l.lettre}</span>
            )
          })}
        </span>
      ))}
    </div>
  )
}
