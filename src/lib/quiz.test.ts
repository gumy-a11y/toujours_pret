import { describe, expect, it } from 'vitest'
import { acronymes, sigleLisible } from '../data/acronymes'
import { materiels } from '../data/materiels'
import { utilisateurs } from '../data/utilisateurs'
import photos from '../data/photos.json'
import { existsSync } from 'node:fs'
import { melanger, preparerCas, preparerSerie, preparerSession } from './quiz'

describe('acronymes', () => {
  it.each(acronymes)('$sigle : une signification par lettre, dans l’ordre', (a) => {
    expect(a.lettres.map((l) => l.lettre).join('')).toBe(a.sigle)
    expect(a.mots.reduce((s, n) => s + n, 0)).toBe(a.sigle.length)
    expect(new Set(a.lettres.map((l) => l.sens)).size).toBe(a.lettres.length)
    expect(a.sources.length).toBeGreaterThan(0)
  })

  it('explique toute signification à valider', () => {
    for (const a of acronymes) expect(a.lettres.some((l) => l.aValider)).toBe(Boolean(a.aValider))
  })

  it('l’exemple ne contient jamais la réponse', () => {
    for (const a of acronymes)
      for (const l of a.lettres) expect(l.exemple.toLowerCase()).not.toContain(l.sens.toLowerCase())
  })

  it('sépare les mots du sigle', () => {
    expect(sigleLisible(acronymes.find((a) => a.id === 'pp-gard-cocome')!)).toBe('PP GARD COCOME')
  })
})

describe('matériels', () => {
  const ids = new Set(materiels.map((m) => m.id))

  it('ont un identifiant unique et une confusion existante', () => {
    expect(ids.size).toBe(materiels.length)
    for (const m of materiels) {
      expect(ids.has(m.confusion.avec)).toBe(true)
      expect(m.confusion.avec).not.toBe(m.id)
      expect(m.sources.length, m.nom).toBeGreaterThan(0)
    }
  })

  it('ont des pays d’emploi sourcés, sans doublon ni pays à la fois confirmé et à confirmer', () => {
    expect(new Set(Object.keys(utilisateurs))).toEqual(ids)
    for (const [id, u] of Object.entries(utilisateurs)) {
      const tous = [...u.pays, ...(u.aConfirmer ?? [])]
      expect(u.pays.length, id).toBeGreaterThan(0)
      expect(new Set(tous).size, id).toBe(tous.length)
      expect(u.sources.length, id).toBeGreaterThan(0)
    }
  })

  it('chaque photo existe et cite son auteur et sa licence', () => {
    for (const [id, liste] of Object.entries(photos as Record<string, Record<string, string>[]>)) {
      expect(ids.has(id)).toBe(true)
      for (const p of liste) {
        expect(existsSync(`public/photos/${p.fichier}`), p.fichier).toBe(true)
        for (const champ of ['auteur', 'licence', 'page']) expect(p[champ], `${p.fichier} ${champ}`).toBeTruthy()
      }
    }
  })
})

describe('séries', () => {
  it('melanger garde tous les éléments et ne touche pas à l’original', () => {
    const l = [1, 2, 3, 4, 5]
    expect(melanger(l).sort()).toEqual([1, 2, 3, 4, 5])
    expect(l).toEqual([1, 2, 3, 4, 5])
  })

  it('propose quatre choix distincts, dont la réponse et la confusion fréquente', () => {
    for (const q of preparerSerie(materiels, () => 2, { nombre: 20 })) {
      expect(new Set(q.choix.map((c) => c.id)).size).toBe(4)
      expect(q.choix).toContain(q.reponse)
      expect(q.choix.map((c) => c.id)).toContain(q.reponse.confusion.avec)
    }
  })

  it('n’interroge que sur les matériels qui ont une photo', () => {
    const serie = preparerSerie(materiels, (id) => (id === 'leclerc' ? 1 : 0), { nombre: 10 })
    expect(serie.map((q) => q.reponse.id)).toEqual(['leclerc'])
  })

  it('une session passe chaque acronyme une fois et mêle les deux exercices', () => {
    for (let n = 0; n < 50; n++) {
      const s = preparerSession(acronymes)
      expect(new Set(s.map((e) => e.acronyme.id)).size).toBe(acronymes.length)
      const recites = s.filter((e) => e.exercice === 'reciter').length
      expect(Math.abs(recites - (s.length - recites))).toBeLessThanOrEqual(1)
    }
  })

  it('un cas concret couvre toutes les lettres', () => {
    for (const a of acronymes) {
      const cas = preparerCas(a)
      expect(cas.map((c) => c.index).sort((x, y) => x - y)).toEqual(a.lettres.map((_, i) => i))
      for (const c of cas) expect(new Set(c.choix).size).toBe(4)
    }
  })
})
