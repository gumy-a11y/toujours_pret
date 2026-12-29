import type { Source } from './acronymes'

export type Categorie = 'Char de combat' | 'Transport et combat d’infanterie' | 'Reconnaissance' | 'Artillerie' | 'Hélicoptère'

export interface Materiel {
  id: string
  nom: string
  categorie: Categorie
  origine: string
  /** Ce qu'il faut regarder pour l'identifier. */
  indices: string[]
  /** Identifiant du matériel avec lequel on le confond le plus. */
  confusion: { avec: string; difference: string }
  /** Pages qui confirment les indices. */
  sources: Source[]
}

export const materiels: Materiel[] = [
  {
    id: 'leclerc', nom: 'Leclerc', categorie: 'Char de combat', origine: 'France',
    indices: ['Six galets de roulement par côté', 'Viseur panoramique du chef sur le toit de tourelle', 'Tourelle prolongée vers l’arrière par une nuque, qui loge le chargeur automatique'],
    confusion: { avec: 'leopard-2', difference: 'Le Leopard 2 a sept galets par côté, le Leclerc six.' },
    sources: [{ titre: 'Army Recognition', url: 'https://www.armyrecognition.com/military-products/army/main-battle-tanks/main-battle-tanks/leclerc-mbt-france-uk' }, { titre: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/AMX_Leclerc' }],
  },
  {
    id: 'leopard-2', nom: 'Leopard 2', categorie: 'Char de combat', origine: 'Allemagne',
    indices: ['Sept galets régulièrement espacés par côté', 'À partir de la version A5, avant de tourelle en coin', 'Deux grilles rondes sur le dessus de la caisse, à l’arrière'],
    confusion: { avec: 'm1-abrams', difference: 'L’Abrams a une turbine à gaz : son échappement est à l’arrière de la caisse, sans les deux grilles rondes du Leopard.' },
    sources: [{ titre: 'US Army, cours IN0535', url: 'https://www.globalsecurity.org/military/library/policy/army/accp/in0535/ch1.htm' }, { titre: 'Army Recognition', url: 'https://www.armyrecognition.com/military-products/army/main-battle-tanks/main-battle-tanks/leopard-2a6-germany-uk' }, { titre: 'Gary’s Combat Vehicle Reference Guide', url: 'https://inetres.com/gp/military/cv/tank/Leopard2.html' }],
  },
  {
    id: 'm1-abrams', nom: 'M1 Abrams', categorie: 'Char de combat', origine: 'États-Unis',
    indices: ['Sept galets par côté, avec un espace plus grand entre le 1er et le 2e', 'Échappement de la turbine à l’arrière de la caisse', 'Tourelle effilée vers l’avant, aux flancs plats et très inclinés'],
    confusion: { avec: 'leopard-2', difference: 'Le Leopard 2 a deux grilles rondes sur le dessus de la caisse, à l’arrière.' },
    sources: [{ titre: 'US Army, cours IN0535', url: 'https://www.globalsecurity.org/military/library/policy/army/accp/in0535/ch1.htm' }, { titre: 'Army Recognition', url: 'https://www.armyrecognition.com/military-products/army/main-battle-tanks/main-battle-tanks/m1a1-abrams-united-states-uk' }, { titre: 'Gary’s Combat Vehicle Reference Guide', url: 'https://inetres.com/gp/military/cv/tank/M1.html' }],
  },
  {
    id: 't-72', nom: 'T-72', categorie: 'Char de combat', origine: 'Union soviétique',
    indices: ['Tourelle basse et arrondie', 'Six grands galets par côté', 'Projecteur infrarouge à droite du canon'],
    confusion: { avec: 't-90', difference: 'Le T-90 porte souvent deux projecteurs, un de chaque côté du canon.' },
    sources: [{ titre: 'FAS', url: 'https://man.fas.org/dod-101/sys/land/row/t72tank.htm' }, { titre: 'Gary’s Combat Vehicle Reference Guide', url: 'https://inetres.com/gp/military/cv/tank/T-72.html' }],
  },
  {
    id: 't-90', nom: 'T-90', categorie: 'Char de combat', origine: 'Russie',
    indices: ['Allure générale du T-72, dont il est dérivé', 'Briques de blindage réactif sur la tourelle et l’avant de la caisse', 'Sur de nombreux exemplaires, deux projecteurs Chtora encadrant le canon'],
    confusion: { avec: 't-72', difference: 'Le T-72 n’a qu’un projecteur infrarouge près du canon, à droite.' },
    sources: [{ titre: 'GlobalSecurity', url: 'https://www.globalsecurity.org/military/world/russia//t-90.htm' }, { titre: 'Army Recognition', url: 'https://armyrecognition.com/focus-analysis-conflicts/army/analysis-defense-and-security-industry/focus-shtora-aps-an-outdated-russian-response-to-guided-missile-threats' }],
  },
  {
    id: 'vbci', nom: 'VBCI', categorie: 'Transport et combat d’infanterie', origine: 'France',
    indices: ['Huit roues motrices', 'Tourelle monoplace avec canon de 25 mm', 'Grande rampe à l’arrière'],
    confusion: { avec: 'btr-80', difference: 'Le BTR-80 a une coque en forme de bateau et des portes latérales entre le 2e et le 3e essieu.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/infantry-fighting-vehicles/wheeled-vehicles/vbci-nexter-france-uk' }],
  },
  {
    id: 'griffon', nom: 'Griffon', categorie: 'Transport et combat d’infanterie', origine: 'France',
    indices: ['Six roues, sur une base de camion tout-terrain', 'Cabine à l’avant, avec un grand pare-brise blindé', 'Tourelleau téléopéré sur le toit'],
    confusion: { avec: 'jaguar', difference: 'Le Jaguar a une vraie tourelle à deux places, avec un canon de 40 mm.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/armoured-personnel-carriers/wheeled-vehicles/griffon-vbmr-france-uk' }],
  },
  {
    id: 'bmp-2', nom: 'BMP-2', categorie: 'Transport et combat d’infanterie', origine: 'Union soviétique',
    indices: ['Chenillé bas, 2,45 m de haut', 'Six galets par côté', 'Tourelle à deux places avec canon de 30 mm, lance-missiles sur le toit'],
    confusion: { avec: 'bradley', difference: 'Le Bradley fait un demi-mètre de plus en hauteur et porte son lance-missiles sur le flanc gauche de la tourelle.' },
    sources: [{ titre: 'History of War', url: 'https://www.historyofwar.org/articles/weapons_bmp2.html' }, { titre: 'Weaponsystems.net', url: 'https://old.weaponsystems.net/weaponsystem/CC04%20-%20BMP-2.html' }],
  },
  {
    id: 'btr-80', nom: 'BTR-80', categorie: 'Transport et combat d’infanterie', origine: 'Union soviétique',
    indices: ['Huit roues, coque en forme de bateau aux flancs inclinés', 'Porte latérale entre le 2e et le 3e essieu', 'Petite tourelle conique'],
    confusion: { avec: 'vbci', difference: 'Le VBCI a une rampe arrière et un canon de 25 mm.' },
    sources: [{ titre: 'FAS', url: 'https://man.fas.org/dod-101/sys/land/row/btr-80.htm' }, { titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/armoured-personnel-carriers/wheeled-vehicles/btr-80-russia-uk' }],
  },
  {
    id: 'bradley', nom: 'M2 Bradley', categorie: 'Transport et combat d’infanterie', origine: 'États-Unis',
    indices: ['Chenillé haut, 2,97 m', 'Six galets par côté, avec un espace entre le 3e et le 4e, et des jupes droites', 'Canon de 25 mm et caisson lance-missiles TOW sur le flanc gauche de la tourelle'],
    confusion: { avec: 'bmp-2', difference: 'Le BMP-2 est plus bas d’un demi-mètre et porte son lance-missiles sur le toit.' },
    sources: [{ titre: 'US Army, cours IN0535', url: 'https://www.globalsecurity.org/military/library/policy/army/accp/in0535/ch2.htm' }, { titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/infantry-fighting-vehicles/tracked-vehicles/bradley-m2-united-states-uk' }],
  },
  {
    id: 'jaguar', nom: 'Jaguar', categorie: 'Reconnaissance', origine: 'France',
    indices: ['Six roues', 'Tourelle à deux places avec canon de 40 mm', 'Lance-missiles logé dans la tourelle, relevé pour le tir'],
    confusion: { avec: 'amx-10-rc', difference: 'L’AMX-10 RC porte un canon de 105 mm.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/armored-vehicles/reconnaissance-vehicles/jaguar-ebrc-france-uk' }],
  },
  {
    id: 'amx-10-rc', nom: 'AMX-10 RC', categorie: 'Reconnaissance', origine: 'France',
    indices: ['Six roues non directrices : il tourne comme un engin chenillé', 'Canon de 105 mm sur une tourelle à trois places', 'Suspension réglable, qui change la hauteur et l’inclinaison de la caisse'],
    confusion: { avec: 'jaguar', difference: 'Le Jaguar a un canon de 40 mm.' },
    sources: [{ titre: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/AMX-10_RC' }],
  },
  {
    id: 'vbl', nom: 'VBL', categorie: 'Reconnaissance', origine: 'France',
    indices: ['Quatre roues, très petit gabarit : 3,80 m de long et 2,02 m de large', 'Moteur à l’avant, équipage à l’arrière', 'Sur la version de base, une mitrailleuse sur circulaire au-dessus du chef'],
    confusion: { avec: 'griffon', difference: 'Le Griffon a six roues et une base de camion.' },
    sources: [{ titre: 'Army Recognition', url: 'https://www.armyrecognition.com/military-products/army/armoured-personnel-carriers/wheeled-vehicles/vbl-panhard-french-uk' }],
  },
  {
    id: 'caesar', nom: 'CAESAR', categorie: 'Artillerie', origine: 'France',
    indices: ['Canon de 155 mm monté sur un camion', 'Cabine à l’avant, canon à l’arrière du châssis', 'Grande bêche arrière abaissée en position de tir'],
    confusion: { avec: 'bm-21', difference: 'Le BM-21 porte un bloc de 40 tubes, pas un canon.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/artillery-vehicles-and-weapons/self-propelled-howitzers/6x6-self-propelled-howitzer-155mm-caesar' }],
  },
  {
    id: 'bm-21', nom: 'BM-21 Grad', categorie: 'Artillerie', origine: 'Union soviétique',
    indices: ['Camion à six roues', 'Bloc de 40 tubes de 122 mm', 'Lanceur orientable, à l’arrière du châssis'],
    confusion: { avec: 'caesar', difference: 'Le CAESAR n’a qu’un seul long tube.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/artillery-vehicles-and-weapons/multiple-launch-rocket-systems/bm-21-grad-russia-uk' }, { titre: 'FAS', url: 'https://man.fas.org/dod-101/sys/land/row/bm-21.htm' }],
  },
  {
    id: '2s19', nom: '2S19 Msta-S', categorie: 'Artillerie', origine: 'Union soviétique',
    indices: ['Chenillé haut, 2,99 m au toit de la tourelle', 'Canon de 152 mm avec frein de bouche', 'Six galets par côté'],
    confusion: { avec: 't-72', difference: 'La tourelle du T-72 est basse et arrondie.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/army/artillery-vehicles-and-weapons/self-propelled-howitzers/2s19-russia-uk' }, { titre: 'Weaponsystems.net', url: 'https://old.weaponsystems.net/weaponsystem/DD04%20-%202S19%20Msta.html' }],
  },
  {
    id: 'tigre', nom: 'Tigre', categorie: 'Hélicoptère', origine: 'France et Allemagne',
    indices: ['Deux places en tandem', 'Rotor principal à quatre pales', 'Moignons d’ailes portant l’armement'],
    confusion: { avec: 'mi-24', difference: 'Le Mi-24 a cinq pales et une soute pour huit soldats.' },
    sources: [{ titre: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/Tiger_ARH' }],
  },
  {
    id: 'nh90', nom: 'NH90 Caïman', categorie: 'Hélicoptère', origine: 'Europe',
    indices: ['Fuselage à section en losange', 'Grandes portes latérales coulissantes et rampe arrière', 'Rotor principal à quatre pales'],
    confusion: { avec: 'mi-24', difference: 'Le Mi-24 a des ailes d’emport et un double cockpit en bulles.' },
    sources: [{ titre: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/NHIndustries_NH90' }, { titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/air/helicopters/transport-helicopters/nh90' }],
  },
  {
    id: 'mi-24', nom: 'Mi-24 Hind', categorie: 'Hélicoptère', origine: 'Union soviétique',
    indices: ['Deux cockpits en bulles, l’un derrière l’autre, à partir de la version D', 'Ailes d’emport inclinées vers le bas', 'Rotor principal à cinq pales'],
    confusion: { avec: 'ka-52', difference: 'Le Ka-52 a deux rotors superposés et pas de rotor de queue.' },
    sources: [{ titre: 'FAS', url: 'https://man.fas.org/dod-101/sys/ac/row/mi-24.htm' }, { titre: 'Wikipédia (en)', url: 'https://en.wikipedia.org/wiki/Mi-24' }],
  },
  {
    id: 'ka-52', nom: 'Ka-52 Alligator', categorie: 'Hélicoptère', origine: 'Russie',
    indices: ['Deux rotors superposés', 'Pas de rotor de queue', 'Deux places côte à côte'],
    confusion: { avec: 'mi-24', difference: 'Le Mi-24 a un seul rotor principal et un rotor de queue.' },
    sources: [{ titre: 'Army Recognition', url: 'https://armyrecognition.com/military-products/air/helicopters/attack-helicopters/ka-52-alligator-hokum-b-kamov' }],
  },
]
