import { describe, expect, it } from 'vitest'
import { acronymes } from '../data/acronymes'
import { corriger, distance, normaliser } from './correction'

const de = (id: string) => acronymes.find((a) => a.id === id)!

describe('correction des réponses écrites', () => {
  it('ignore casse, accents, ponctuation et petits mots', () => {
    expect(normaliser('  Mettre en ŒUVRE son armement ! ')).toBe('mettre oeuvre armement')
    expect(corriger('repere', de('ddro'), 2)).toBe('juste')
    expect(corriger("s'orienter", de('pp-gard-cocome'), 9)).toBe('juste')
    expect(corriger('SE CAMOUFLER', de('pp-gard-cocome'), 6)).toBe('juste')
  })

  it('mesure les fautes de frappe', () => {
    expect(distance('direction', 'direcion')).toBe(1)
    expect(corriger('itineraires', de('dpif'), 2)).toBe('juste')
    expect(corriger('rasemblment', de('patracdr'), 7)).toBe('juste')
  })

  it('refuse une réponse fausse, vide ou trop éloignée', () => {
    expect(corriger('', de('ddro'), 0)).toBe('faux')
    expect(corriger('le la les', de('ddro'), 0)).toBe('faux')
    expect(corriger('dir', de('ddro'), 0)).toBe('faux')
    expect(corriger('munitions', de('patracdr'), 1)).toBe('faux')
  })

  it('distingue les éléments voisins d’un même sigle', () => {
    expect(corriger('distance', de('ddro'), 0)).toBe('autre-place')
    expect(corriger('évaluation', de('safe-marche-ryan'), 9)).toBe('autre-place')
    expect(corriger('évaluation', de('safe-marche-ryan'), 10)).toBe('autre-place')
    expect(corriger('évacuation', de('safe-marche-ryan'), 9)).toBe('juste')
  })

  it('accepte chaque formulation prévue à sa place, et seulement là', () => {
    for (const a of acronymes)
      a.lettres.forEach((l, i) => {
        for (const f of [l.sens, ...(l.accepte ?? [])])
          a.lettres.forEach((_, j) => expect(corriger(f, a, j), `${a.sigle} ${j} ${f}`).toBe(i === j ? 'juste' : 'autre-place'))
      })
  })
})
