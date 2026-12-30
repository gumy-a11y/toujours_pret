export interface Lettre {
  lettre: string
  sens: string
  detail: string
  /** Autres formulations acceptées quand l'élève écrit sa réponse. */
  accepte?: string[]
  /** Phrase entendue ou observée sur le terrain, à rattacher à la bonne lettre. */
  exemple: string
  /** Vrai si la signification reste à confirmer par un instructeur. */
  aValider?: boolean
}

export interface Source {
  titre: string
  url: string
}

export interface Acronyme {
  id: string
  sigle: string
  /** Découpage du sigle en mots, en nombre de lettres. */
  mots: number[]
  titre: string
  usage: string
  situation: string
  lettres: Lettre[]
  sources: Source[]
  aValider?: string
  avertissement?: string
}

const TTA150: Source = {
  titre: 'TTA 150, titre IV, Combat PROTERRE (2012)',
  url: 'https://cdn.shopify.com/s/files/1/0024/4963/7442/files/TTA150TIVPROTERRE2012.pdf',
}

export const acronymes: Acronyme[] = [
  {
    id: 'ddro',
    sigle: 'DDRO',
    mots: [4],
    titre: 'Désigner un objectif',
    usage: 'Faire voir à son binôme ou à son groupe ce que l’on a repéré, vite et sans ambiguïté.',
    situation: 'Vous êtes en observation. Vous venez de repérer un véhicule et vous le désignez à votre binôme.',
    sources: [TTA150],
    lettres: [
      { lettre: 'D', sens: 'Direction', detail: 'Où porter le regard : un secteur, un azimut ou un grand repère.', exemple: '« Droit devant, vers le clocher. »' },
      { lettre: 'D', sens: 'Distance', detail: 'L’éloignement estimé, en mètres.', exemple: '« 300 mètres. »' },
      { lettre: 'R', sens: 'Repère', detail: 'Un point fixe et visible, proche de ce que l’on désigne.', exemple: '« Hangar à toit rouge. »' },
      { lettre: 'O', sens: 'Objectif', detail: 'Ce qu’il faut voir, situé par rapport au point fixe.', exemple: '« À droite, un véhicule à l’arrêt. »' },
    ],
  },
  {
    id: 'dpif',
    sigle: 'DPIF',
    mots: [4],
    titre: 'Donner un ordre de déplacement',
    usage: 'Mettre en route un groupe en quatre informations, dans un ordre fixe.',
    situation: 'Votre groupe est à couvert dans un bois. Vous donnez l’ordre de rejoindre la ferme suivante.',
    sources: [TTA150],
    lettres: [
      { lettre: 'D', sens: 'Direction', detail: 'Orientation générale de la marche, matérialisée par un repère éloigné.', exemple: '« Vers le château d’eau, à l’horizon. »' },
      { lettre: 'P', sens: 'Point à atteindre', accepte: ['point'], detail: 'Un lieu précis, visible de tous.', exemple: '« Le mur nord de la ferme. »' },
      { lettre: 'I', sens: 'Itinéraire', detail: 'Le cheminement, montré sur le terrain.', exemple: '« Par le fossé, puis le long de la haie. »' },
      { lettre: 'F', sens: 'Formation', detail: 'La disposition du groupe pendant le mouvement.', exemple: '« En colonne. »' },
    ],
  },
  {
    id: 'patracdr',
    sigle: 'PATRACDR',
    mots: [8],
    titre: 'Préparer son groupe avant une mission',
    usage: 'Donner l’ordre préparatoire du chef de groupe sans rien oublier, avant même de connaître tout le détail de la mission.',
    situation: 'Le départ est prévu dans deux heures. Vous réunissez votre groupe et lancez la préparation.',
    sources: [TTA150],
    lettres: [
      { lettre: 'P', sens: 'Personnel', detail: 'Qui participe à la mission.', exemple: '« Tout le groupe part, sauf le caporal Martin, de garde. »' },
      { lettre: 'A', sens: 'Armement', detail: 'Les armes et munitions emportées.', exemple: '« Chacun prend son fusil et ses chargeurs. »' },
      { lettre: 'T', sens: 'Tenue', detail: 'Ce que l’on porte sur soi et dans le sac.', exemple: '« Gilet et casque, vêtement de pluie dans le sac. »' },
      { lettre: 'R', sens: 'Radio', accepte: ['transmissions'], detail: 'Préparation et répartition des moyens de transmission.', exemple: '« Un poste par équipe, essais dans 30 minutes. »' },
      { lettre: 'A', sens: 'Alimentation', accepte: ['vivres'], detail: 'Vivres et eau pour la durée de la mission.', exemple: '« Une ration et trois litres d’eau par personne. »' },
      { lettre: 'C', sens: 'Camouflage', detail: 'Pour les personnes et les véhicules, adapté au terrain.', exemple: '« Visages et casques adaptés au sous-bois. »' },
      { lettre: 'D', sens: 'Divers', detail: 'Numéros de véhicules, perceptions, consignes particulières.', exemple: '« Paul récupère les piles au magasin à 14 h. »' },
      { lettre: 'R', sens: 'Rassemblement', detail: 'Lieu et heure de réunion avant le départ.', exemple: '« 15 h 45, devant les véhicules. »' },
    ],
  },
  {
    id: 'fomecblot',
    sigle: 'FOMECBLOT',
    mots: [9],
    titre: 'Se camoufler',
    usage: 'Passer en revue tout ce qui peut trahir une présence, à l’œil, à l’oreille ou à l’odeur.',
    situation: 'Vous contrôlez le camouflage de votre groupe avant la nuit. Quel point chaque remarque concerne-t-elle ?',
    sources: [TTA150, { titre: 'Sigles, abréviations et acronymes utiles (Digischool)', url: 'https://www.digischool.fr/cours/sigles-abreviations-et-acronymes-utiles' }],
    lettres: [
      { lettre: 'F', sens: 'Fond et forme', accepte: ['fond', 'forme', 'forme et fond'], detail: 'Se confondre avec le paysage et casser sa silhouette. Certaines versions écrivent FFOMECBLOT, avec un F pour chacun.', exemple: 'Votre silhouette se découpe sur le ciel, en haut de la crête.' },
      { lettre: 'O', sens: 'Ombre', detail: 'Rechercher les zones sombres et surveiller celle que l’on projette.', exemple: 'Vous êtes en plein soleil alors qu’un sous-bois est à deux mètres.' },
      { lettre: 'M', sens: 'Mouvement', accepte: ['mouvements'], detail: 'Éviter les gestes brusques, qui attirent l’œil.', exemple: 'Un camarade se retourne brusquement.' },
      { lettre: 'E', sens: 'Éclat', detail: 'Éviter les reflets, notamment sur les optiques.', exemple: 'Le soleil se reflète sur vos jumelles.' },
      { lettre: 'C', sens: 'Couleur', detail: 'Éviter les contrastes avec l’environnement.', exemple: 'Un sac beige est posé sur l’herbe verte.' },
      { lettre: 'B', sens: 'Bruit', detail: 'Caler tout ce qui peut s’entrechoquer.', exemple: 'Une gamelle tinte dans un sac.' },
      { lettre: 'L', sens: 'Lumière', accepte: ['lueur', 'lumière et lueur'], detail: 'Lampe, même filtrée, feu ou briquet.', exemple: 'Quelqu’un allume sa lampe pour lire la carte.' },
      { lettre: 'O', sens: 'Odeur', detail: 'Nourriture, tabac, après-rasage.', exemple: 'Le café chauffe sous le vent.' },
      { lettre: 'T', sens: 'Traces', detail: 'Empreintes, branches cassées, restes de repas.', exemple: 'Des emballages de ration sont restés au sol.' },
    ],
  },
  {
    id: 'pp-gard-cocome',
    sigle: 'PPGARDCOCOME',
    mots: [2, 4, 6],
    titre: 'Les actes réflexes du combattant',
    usage: 'Retrouver les savoir-faire individuels qui doivent devenir automatiques.',
    situation: 'Vous observez un exercice. À quel acte réflexe chaque action correspond-elle ?',
    sources: [TTA150, { titre: 'Fiches « Actes réflexes » (Brainscape), pour le E final', url: 'https://api.brainscape.com/flashcards/actes-reflexes-12831010/packs/21252404' }],
    lettres: [
      { lettre: 'P', sens: 'Progresser', accepte: ['progression'], detail: 'Avancer à couvert, avec une allure adaptée à la menace.', exemple: 'Le soldat franchit la clairière par bonds.' },
      { lettre: 'P', sens: 'Se protéger', accepte: ['protection'], detail: 'Utiliser le terrain et l’aménager.', exemple: 'Il se place derrière un mur épais.' },
      { lettre: 'G', sens: 'Garder la liaison', accepte: ['liaison'], detail: 'Rester en vue de son trinôme.', exemple: 'Il vérifie du regard que ses deux camarades suivent.' },
      { lettre: 'A', sens: 'Apprécier une distance', accepte: ['apprécier les distances', 'appréciation des distances'], detail: 'Estimer un éloignement à l’œil ou avec une optique.', exemple: 'Il évalue la lisière à 200 mètres.' },
      { lettre: 'R', sens: 'Rendre compte', accepte: ['compte rendu'], detail: 'Informer son chef vite et avec exactitude.', exemple: 'Il annonce à son chef ce qu’il vient de voir et de faire.' },
      { lettre: 'D', sens: 'Désigner un objectif', accepte: ['désigner', 'désignation d’objectif'], detail: 'Montrer ce que l’on a repéré, avec DDRO par exemple.', exemple: 'Il indique à son voisin la fenêtre à surveiller.' },
      { lettre: 'C', sens: 'Se camoufler', accepte: ['camouflage'], detail: 'Se fondre dans le milieu, voir FOMECBLOT.', exemple: 'Il garnit son casque de végétation locale.' },
      { lettre: 'O', sens: 'Observer', accepte: ['observation'], detail: 'Balayer le terrain avec méthode.', exemple: 'Il fouille son secteur du regard, bande par bande.' },
      { lettre: 'C', sens: 'Communiquer', accepte: ['communication'], detail: 'À la voix, au geste, à la radio ou par signaux.', exemple: 'Il transmet « halte » d’un geste de la main.' },
      { lettre: 'O', sens: 'S’orienter', accepte: ['orientation'], detail: 'Trouver et garder une direction.', exemple: 'Il prend un azimut à la boussole.' },
      { lettre: 'M', sens: 'Mettre en œuvre son armement', accepte: ['mettre en œuvre son arme', 'mise en œuvre de l’armement'], detail: 'Connaître son arme et appliquer les règles de sécurité.', exemple: 'Il effectue les mesures de sécurité sur son fusil.' },
      { lettre: 'E', sens: 'Équiper', accepte: ['équipement'], detail: 'Préparer et vérifier son matériel avant de partir.', exemple: 'Il contrôle son sac et ses sangles avant le départ.' },
    ],
  },
  {
    id: 'safe-marche-ryan',
    sigle: 'SAFEMARCHERYAN',
    mots: [4, 6, 4],
    titre: 'Prendre en charge un blessé au combat',
    usage: 'Se rappeler l’ordre des priorités : sécuriser, traiter ce qui tue en premier, puis réévaluer.',
    situation: 'Une équipe prend en charge un blessé en exercice. À quelle étape chaque action se rattache-t-elle ?',
    avertissement: 'Aide à la mémorisation. Elle ne remplace pas une formation au sauvetage au combat, et certains gestes sont réservés au personnel qualifié.',
    sources: [{ titre: 'SAFE MARCHE RYAN, fiche AJMU (PDF)', url: 'https://ajmu.fr/wp-content/uploads/2026/05/26.-SAFE-MARCHE-RYAN.pdf' }],
    lettres: [
      { lettre: 'S', sens: 'Stopper la menace', accepte: ['stop the burning process', 'stopper le danger', 'faire cesser le danger'], detail: '« Stop the burning process » : faire cesser le danger.', exemple: 'L’équipe neutralise d’abord ce qui continue de blesser.' },
      { lettre: 'A', sens: 'Analyser la scène', accepte: ['assess the scene', 'analyser la situation', 'évaluer la scène', 'évaluer la situation'], detail: '« Assess the scene » : apprécier la situation dans son ensemble.', exemple: 'Le chef compte les victimes et repère un endroit sûr.' },
      { lettre: 'F', sens: 'Se mettre hors de danger', accepte: ['free of danger for you', 'free of danger', 'hors de danger', 'se mettre en sécurité'], detail: '« Free of danger for you » : la sécurité du sauveteur passe avant le soin.', exemple: 'Le sauveteur se place à l’abri avant de commencer.' },
      { lettre: 'E', sens: 'Évaluer le blessé', accepte: ['evaluate', 'évaluer', 'évaluation'], detail: '« Evaluate » : voies aériennes, hémorragie, conscience.', exemple: 'Premier bilan en quelques secondes : parle-t-il, saigne-t-il ?' },
      { lettre: 'M', sens: 'Hémorragies massives', accepte: ['massive bleeding control', 'massive bleeding', 'hémorragie'], detail: '« Massive bleeding control » : compression, pansement compressif, garrot.', exemple: 'Un garrot est posé sur la cuisse.' },
      { lettre: 'A', sens: 'Voies aériennes', accepte: ['airway'], detail: '« Airway » : libérer le passage de l’air.', exemple: 'On ouvre la bouche du blessé et on retire ce qui la gêne.' },
      { lettre: 'R', sens: 'Respiration', accepte: ['respirer'], detail: 'Observer le thorax et rechercher une détresse.', exemple: 'On regarde si le thorax se soulève des deux côtés.' },
      { lettre: 'C', sens: 'Circulation', accepte: ['choc'], detail: 'Rechercher un état de choc.', exemple: 'On cherche le pouls au poignet.' },
      { lettre: 'H', sens: 'Tête et hypothermie', accepte: ['head', 'hypothermia', 'hypothermie', 'tête'], detail: '« Head / Hypothermia » : examen neurologique rapide, puis protection contre le froid.', exemple: 'On contrôle les pupilles et on installe une couverture de survie.' },
      { lettre: 'E', sens: 'Évacuation', accepte: ['évacuer'], detail: 'Préparer le départ et rassurer le blessé.', exemple: 'Le blessé est sanglé sur un brancard.' },
      { lettre: 'R', sens: 'Réévaluation', accepte: ['réévaluer'], detail: 'Reprendre MARCHE et vérifier l’efficacité des soins.', exemple: 'On vérifie que le garrot est toujours efficace.' },
      { lettre: 'Y', sens: 'Yeux et oreilles', accepte: ['yeux'], detail: 'Inspecter et protéger, sans comprimer.', exemple: 'Un pansement non compressif protège l’œil.' },
      { lettre: 'A', sens: 'Analgésie et antibiotiques', accepte: ['analgésie', 'antalgie', 'antibiotiques', 'antibiothérapie'], detail: 'Traiter la douleur et prévenir l’infection.', exemple: 'Le personnel qualifié administre un antidouleur.' },
      { lettre: 'N', sens: 'Nettoyage', accepte: ['nettoyer'], detail: 'Nettoyer les plaies et refaire les pansements si besoin.', exemple: 'Les plaies sont désinfectées.' },
    ],
  },
  {
    id: 'cevital',
    sigle: 'CEVITAL',
    mots: [7],
    titre: 'Les étapes d’un tir maîtrisé',
    usage: 'Dérouler les étapes du tir de combat, de la décision au retour en sécurité.',
    situation: 'Un instructeur commente un exercice sur stand. De quelle étape parle-t-il ?',
    sources: [{ titre: 'Guide amateur « ISTC - CEVITAL » (source non officielle)', url: 'https://sites.google.com/view/guidelspdgl/armement/istc-cevital' }],
    lettres: [
      { lettre: 'C', sens: 'Certitude', detail: 'Identifier la cible et son environnement avant de décider.', exemple: '« As-tu bien identifié la cible et ce qu’il y a derrière ? »' },
      { lettre: 'E', sens: 'Élévation', accepte: ['élever'], detail: 'Amener l’arme à hauteur des yeux.', exemple: '« Monte l’arme jusqu’à tes yeux, pas l’inverse. »' },
      { lettre: 'V', sens: 'Visée', accepte: ['viser'], detail: 'Aligner les organes de visée sur la cible.', exemple: '« Aligne le guidon et l’œilleton. »' },
      { lettre: 'I', sens: 'Index', accepte: ['index sur la détente'], detail: 'Le doigt ne rejoint la détente qu’une fois l’arme alignée.', exemple: '« Maintenant seulement, le doigt va sur la détente. »' },
      { lettre: 'T', sens: 'Tir', accepte: ['tirer'], detail: 'Presser de façon continue jusqu’au départ du coup.', exemple: '« Presse sans à-coup jusqu’au départ. »' },
      { lettre: 'A', sens: 'Analyse', accepte: ['analyse du but', 'analyser'], detail: 'Observer le résultat, doigt hors de la détente.', exemple: '« Regarde le résultat avant de décider de la suite. »' },
      { lettre: 'L', sens: 'Liaison', detail: 'Reprendre contact avec ses équipiers, arme basse.', exemple: '« Arme basse, où sont tes équipiers ? »' },
    ],
  },
]

/** Le sigle avec ses espaces : « PP GARD COCOME ». */
export function sigleLisible(a: Acronyme): string {
  let i = 0
  return a.mots.map((n) => a.sigle.slice(i, (i += n))).join(' ')
}
