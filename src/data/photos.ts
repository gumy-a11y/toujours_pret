import brut from './photos.json'

export interface Photo {
  fichier: string
  auteur: string
  licence: string
  licenceUrl?: string
  page: string
}

export const photos = brut as Record<string, Photo[]>
export const photosDe = (id: string): Photo[] => photos[id] ?? []
export const urlPhoto = (p: Photo) => `${import.meta.env.BASE_URL}photos/${p.fichier}`
