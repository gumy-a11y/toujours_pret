/** En session de révision : ce qui remplace « Recommencer » à la fin d'un exercice. */
export interface Suite {
  libelle: string
  /** Reçoit le nombre de lettres réussies du premier coup. */
  continuer: (justes: number) => void
}
