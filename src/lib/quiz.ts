import type { Acronyme, Lettre } from '../data/acronymes'
import type { Categorie, Materiel } from '../data/materiels'

export type Hasard = () => number

/** Mélange de Fisher-Yates, sans modifier le tableau d'origine. */
export function melanger<T>(liste: readonly T[], hasard: Hasard = Math.random): T[] {
  const r = [...liste]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1))
    ;[r[i], r[j]] = [r[j]!, r[i]!]
  }
  return r
}

export interface QuestionMateriel {
  reponse: Materiel
  /** Rang de la photo à montrer parmi celles du matériel. */
  photo: number
  choix: Materiel[]
}

/**
 * Prépare une série de questions. Les mauvaises réponses viennent d'abord de la
 * confusion la plus fréquente, puis de la même catégorie, puis du reste.
 */
export function preparerSerie(
  tous: readonly Materiel[],
  nbPhotos: (id: string) => number,
  options: { categorie?: Categorie; nombre: number },
  hasard: Hasard = Math.random,
): QuestionMateriel[] {
  const jouables = tous.filter((m) => nbPhotos(m.id) > 0)
  const candidats = jouables.filter((m) => !options.categorie || m.categorie === options.categorie)
  return melanger(candidats, hasard)
    .slice(0, options.nombre)
    .map((reponse) => {
      const autres = melanger(tous.filter((m) => m.id !== reponse.id), hasard)
      const rang = (m: Materiel) =>
        m.id === reponse.confusion.avec ? 0 : m.categorie === reponse.categorie ? 1 : 2
      const leurres = autres.sort((a, b) => rang(a) - rang(b)).slice(0, 3)
      return {
        reponse,
        photo: Math.floor(hasard() * nbPhotos(reponse.id)),
        choix: melanger([reponse, ...leurres], hasard),
      }
    })
}

export interface QuestionCas {
  index: number
  lettre: Lettre
  choix: string[]
}

/** Une question par lettre : on lit une phrase, on retrouve l'élément. */
export function preparerCas(a: Acronyme, hasard: Hasard = Math.random): QuestionCas[] {
  return melanger(a.lettres.map((lettre, index) => ({ lettre, index })), hasard).map(({ lettre, index }) => {
    const leurres = melanger(a.lettres.filter((l) => l.sens !== lettre.sens), hasard).slice(0, 3)
    return { index, lettre, choix: melanger([lettre, ...leurres], hasard).map((l) => l.sens) }
  })
}

export type Exercice = 'reciter' | 'ordre'

/** Tous les acronymes dans le désordre, avec les deux exercices répartis au hasard à parts égales. */
export function preparerSession(tous: readonly Acronyme[], hasard: Hasard = Math.random): { acronyme: Acronyme; exercice: Exercice }[] {
  const decalage = hasard() < 0.5 ? 0 : 1
  const exercices = melanger(tous.map((_, i): Exercice => ((i + decalage) % 2 ? 'ordre' : 'reciter')), hasard)
  return melanger(tous, hasard).map((acronyme, i) => ({ acronyme, exercice: exercices[i]! }))
}
