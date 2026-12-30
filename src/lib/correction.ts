import type { Acronyme, Lettre } from '../data/acronymes'

const MOTS_VIDES = new Set('a au aux d de des du en et l la le les s sa se ses son sur un une'.split(' '))

/** Minuscules, sans accents, ponctuation ni petits mots. */
export function normaliser(texte: string): string {
  const mots = texte
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
  return mots.filter((m) => !MOTS_VIDES.has(m)).join(' ')
}

/** Distance de Levenshtein : nombre de lettres à ajouter, retirer ou changer. */
export function distance(a: string, b: string): number {
  let ligne = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i]
    for (let j = 1; j <= b.length; j++)
      suivante[j] = Math.min(ligne[j]! + 1, suivante[j - 1]! + 1, ligne[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1))
    ligne = suivante
  }
  return ligne[b.length]!
}

/** Écart avec la formulation la plus proche, ou Infinity au-delà de la tolérance. */
function ecart(reponse: string, lettre: Lettre): number {
  return Math.min(
    ...[lettre.sens, ...(lettre.accepte ?? [])].map((f) => {
      const attendu = normaliser(f)
      const d = distance(reponse, attendu)
      return d <= Math.min(2, Math.floor(attendu.length / 5)) ? d : Infinity
    }),
  )
}

export type Verdict = 'juste' | 'autre-place' | 'faux'

/**
 * Corrige une réponse écrite. Une réponse plus proche d'une autre lettre du même
 * sigle est refusée : « évaluation » n'est pas une faute de frappe pour « évacuation ».
 */
export function corriger(reponse: string, a: Acronyme, index: number): Verdict {
  const r = normaliser(reponse)
  if (!r) return 'faux'
  const ici = ecart(r, a.lettres[index]!)
  const ailleurs = Math.min(...a.lettres.filter((_, i) => i !== index).map((l) => ecart(r, l)))
  if (ici !== Infinity && ici <= ailleurs) return 'juste'
  return ailleurs !== Infinity ? 'autre-place' : 'faux'
}
