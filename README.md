# Toujours prêt

Portail de démonstration d'outils de pédagogie militaire, en français.

| Outil | Contenu |
| --- | --- |
| **Acronymes** | DDRO, DPIF, PATRACDR, FOMECBLOT, PP GARD COCOME, SAFE MARCHE RYAN, CEVITAL. Session de révision au hasard avec score final non enregistré, ou travail sigle par sigle : fiche, récitation, remise en ordre et cas concret. |
| **Reconnaissance de matériel** | Quiz sur photos libres, chronométré ou non, avec un corrigé qui explique les détails à regarder et la confusion la plus fréquente. |
| **[Mission Brief](https://mission-brief-tau.vercel.app/)** | Application séparée, ouverte depuis le portail. |

Démonstrateur personnel, sans lien officiel avec le ministère des Armées. Le contenu vient de sources ouvertes.
Une signification encore incertaine peut porter l’étiquette « À valider ».

## Lancer le projet

```sh
npm install
npm run dev      # développement
npm test         # tests
npm run build    # version de production dans dist/
```

React, TypeScript et Vite. Le site est entièrement statique : ni compte, ni base de données, ni suivi.
Pour le mettre en ligne avec Vercel, il suffit d'importer le dépôt, Vite est détecté automatiquement.

## Modifier le contenu

- `src/data/acronymes.ts` : sigles, significations, exemples et sources. `accepte` liste les autres formulations admises à l’écrit. `aValider` affiche l'étiquette « À valider ».
- `src/data/materiels.ts` : matériels, indices de reconnaissance, confusions et sources.
- `src/data/utilisateurs.ts` : pays d'emploi actuels de chaque matériel, avec la date de vérification à changer à chaque mise à jour.
- `src/data/photos.json` et `public/photos/` : photos, avec auteur, licence et page d'origine. Un matériel sans photo n'est pas proposé dans le quiz.

Les tests vérifient la cohérence de ces fichiers : une signification par lettre, pas de réponse dans l'exemple, un crédit pour chaque photo.
