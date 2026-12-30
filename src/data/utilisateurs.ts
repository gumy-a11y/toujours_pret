import type { Source } from './acronymes'

/** Date à laquelle les listes ont été vérifiées. À changer à chaque mise à jour. */
export const DATE_UTILISATEURS = 'décembre 2026'

export interface Utilisateurs {
  /** Pays qui l'emploient, sans les anciens utilisateurs, les commandes non livrées ni les prises de guerre. */
  pays: string[]
  /** Pays cités par une seule source, ou sur lesquels les sources se contredisent. */
  aConfirmer?: string[]
  note?: string
  sources: Source[]
}

const liste = (s: string) => s.split(',').map((p) => p.trim()).sort((a, b) => a.localeCompare(b, 'fr'))
const wiki = (page: string): Source => ({ titre: 'Wikipédia (en)', url: `https://en.wikipedia.org/wiki/${page}` })
const gm = (page: string): Source => ({ titre: 'Global Military', url: `https://www.globalmilitary.net/${page}` })
const dml = (page: string): Source => ({ titre: 'DefenseMatrixLab', url: `https://www.defensematrixlab.com/en/equipment/${page}` })

export const utilisateurs: Record<string, Utilisateurs> = {
  leclerc: {
    pays: liste('France, Émirats arabes unis, Jordanie'),
    sources: [wiki('Leclerc_tank'), gm('vehicles/leclerc/')],
  },
  'leopard-2': {
    pays: liste('Allemagne, Autriche, Canada, Chili, Danemark, Espagne, Finlande, Grèce, Hongrie, Indonésie, Norvège, Pays-Bas, Pologne, Portugal, Qatar, Singapour, Slovaquie, Suède, Suisse, Tchéquie, Turquie, Ukraine'),
    aConfirmer: ['Croatie'],
    note: 'La Lituanie en a commandé, sans livraison à ce jour.',
    sources: [wiki('List_of_main_battle_tanks_by_country'), gm('vehicles/leopard-2a1/')],
  },
  'm1-abrams': {
    pays: liste('Arabie saoudite, Australie, Égypte, États-Unis, Irak, Koweït, Maroc, Pologne, Taïwan, Ukraine'),
    aConfirmer: ['Bahreïn'],
    note: 'La Roumanie en a commandé, sans livraison à ce jour.',
    sources: [wiki('M1_Abrams'), dml('m1-abrams')],
  },
  't-72': {
    pays: liste('Algérie, Arménie, Azerbaïdjan, Biélorussie, Bulgarie, Éthiopie, Hongrie, Inde, Irak, Iran, Kazakhstan, Maroc, Mongolie, Myanmar, Nigeria, Ouganda, Ouzbékistan, Russie, Serbie, Slovaquie, Soudan, Turkménistan, Ukraine, Venezuela'),
    aConfirmer: liste('Angola, Géorgie, Kirghizistan, Laos, Nicaragua, Pologne, Soudan du Sud, Syrie, Tadjikistan, Yémen'),
    note: 'Les dérivés construits sous un autre nom, comme le M-84 croate ou le PT-91 malaisien, ne sont pas comptés.',
    sources: [wiki('T-72_operators_and_variants'), gm('vehicles/t-72/')],
  },
  't-90': {
    pays: liste('Algérie, Arménie, Azerbaïdjan, Inde, Irak, Ouganda, Russie, Turkménistan, Viêt Nam'),
    aConfirmer: ['Syrie'],
    note: 'L’Ukraine n’emploie que des chars capturés.',
    sources: [wiki('T-90'), gm('vehicles/t-90/')],
  },
  vbci: { pays: ['France'], sources: [wiki('VBCI'), gm('vehicles/vbci')] },
  griffon: {
    pays: ['Belgique', 'France'],
    note: 'Le Luxembourg en a commandé, sans livraison à ce jour.',
    sources: [wiki('VBMR_Griffon'), { titre: 'Wikipédia (en), armée belge', url: 'https://en.wikipedia.org/wiki/List_of_equipment_of_the_Belgian_Army' }],
  },
  'bmp-2': {
    pays: liste('Algérie, Arménie, Azerbaïdjan, Biélorussie, Finlande, Inde, Iran, Kazakhstan, Koweït, Ouganda, Ouzbékistan, Russie, Slovaquie, Soudan, Sri Lanka, Turkménistan, Ukraine'),
    aConfirmer: liste('Afghanistan, Angola, Côte d’Ivoire, Géorgie, Indonésie, Kirghizistan, Libye, Macédoine du Nord, Maldives, Myanmar, Nigeria, Syrie, Tadjikistan, Tchéquie, Togo, Viêt Nam, Yémen'),
    sources: [wiki('BMP-2'), gm('vehicles/bmp-2')],
  },
  'btr-80': {
    pays: liste('Algérie, Arménie, Azerbaïdjan, Bangladesh, Biélorussie, Corée du Nord, Hongrie, Irak, Kazakhstan, Mongolie, Ouzbékistan, Roumanie, Russie, Serbie, Soudan, Sri Lanka, Turkménistan, Ukraine, Venezuela'),
    aConfirmer: liste('Afghanistan, Angola, Burundi, Colombie, Côte d’Ivoire, Djibouti, Géorgie, Indonésie, Kirghizistan, Macédoine du Nord, Moldavie, Myanmar, Nicaragua, Ouganda, Pakistan, Syrie, Tadjikistan, Tchad, Yémen'),
    sources: [wiki('BTR-80'), gm('vehicles/btr-80/'), { titre: 'Global Military, armée russe', url: 'https://www.globalmilitary.net/armies/rus/' }],
  },
  bradley: {
    pays: liste('Arabie saoudite, Croatie, États-Unis, Grèce, Liban, Ukraine'),
    sources: [wiki('M2_Bradley'), gm('vehicles/m2-m3-bradley/'), dml('m2-bradley')],
  },
  jaguar: {
    pays: ['France'],
    note: 'La Belgique a reçu son premier véhicule en novembre 2026, pour une mise en service prévue en 2027. Le Luxembourg attend les siens à partir de 2028.',
    sources: [wiki('EBRC_Jaguar'), { titre: 'Army Recognition', url: 'https://www.armyrecognition.com/news/army-news/2026/belgian-army-receives-first-french-jaguar-6x6-combat-reconnaissance-vehicle-for-cavalry-revival' }],
  },
  'amx-10-rc': {
    pays: liste('France, Maroc, Qatar, Ukraine'),
    note: 'En France, le Jaguar le remplace progressivement.',
    sources: [wiki('AMX-10_RC'), gm('vehicles/amx-10-rc')],
  },
  vbl: {
    pays: liste('France, Grèce, Mexique, Nigeria, Oman, Portugal, Qatar'),
    aConfirmer: liste('Arabie saoudite, Bénin, Botswana, Cameroun, Djibouti, Émirats arabes unis, Gabon, Indonésie, Koweït, Niger, Rwanda, Sénégal, Togo'),
    sources: [wiki('Panhard_VBL'), gm('vehicles/vbl/')],
  },
  caesar: {
    pays: liste('Arabie saoudite, Estonie, France, Indonésie, Maroc, Thaïlande, Ukraine'),
    aConfirmer: ['Arménie'],
    note: 'Commandé, sans livraison à ce jour : Belgique, Bulgarie, Croatie, Lituanie, Malaisie, Portugal, Slovénie, Tchéquie. Le Danemark a cédé les siens à l’Ukraine.',
    sources: [wiki('CAESAR_self-propelled_howitzer'), gm('vehicles/caesar/')],
  },
  'bm-21': {
    pays: liste('Algérie, Arménie, Azerbaïdjan, Biélorussie, Bulgarie, Cambodge, Chypre, Cuba, Égypte, Équateur, Érythrée, Éthiopie, Inde, Irak, Iran, Kazakhstan, Liban, Maroc, Mongolie, Myanmar, Nigeria, Ouganda, Ouzbékistan, Pakistan, Pérou, Russie, Soudan, Tanzanie, Turkménistan, Ukraine, Venezuela, Viêt Nam'),
    aConfirmer: liste('Afghanistan, Angola, Bangladesh, Bosnie-Herzégovine, Botswana, Burkina Faso, Burundi, Cameroun, Chine, Congo, Corée du Nord, Côte d’Ivoire, Croatie, Émirats arabes unis, Finlande, Géorgie, Ghana, Grèce, Kirghizistan, Macédoine du Nord, Mali, Mauritanie, Mexique, Mozambique, Namibie, Nicaragua, Palestine, Pologne, Qatar, RD Congo, Roumanie, Rwanda, Sénégal, Slovaquie, Somalie, Soudan du Sud, Sri Lanka, Syrie, Tadjikistan, Tchad, Thaïlande, Togo, Turquie, Zambie, Zimbabwe'),
    note: 'Les groupes armés non étatiques ne sont pas comptés.',
    sources: [wiki('BM-21_Grad'), gm('vehicles/bm-21-grad')],
  },
  '2s19': {
    pays: liste('Azerbaïdjan, Russie, Ukraine, Venezuela'),
    aConfirmer: liste('Biélorussie, Éthiopie, Géorgie'),
    sources: [wiki('2S19_Msta-S'), dml('2s19-msta-s')],
  },
  tigre: {
    pays: liste('Allemagne, Espagne, France'),
    note: 'L’Australie a retiré les siens en septembre 2026. L’Allemagne prévoit de le faire d’ici 2032.',
    sources: [wiki('Eurocopter_Tiger'), gm('news/australia-retires-tiger-attack-helicopters-world-fleets-gmn-data/')],
  },
  nh90: {
    pays: liste('Allemagne, Belgique, Espagne, Finlande, France, Grèce, Italie, Nouvelle-Zélande, Oman, Pays-Bas, Qatar, Suède'),
    note: 'La Suède est en train de le retirer. La Belgique ne garde que la version navale, dont le retrait est prévu.',
    sources: [wiki('NHIndustries_NH90'), gm('aircraft/nh-90')],
  },
  'mi-24': {
    pays: liste('Afghanistan, Algérie, Angola, Arménie, Azerbaïdjan, Biélorussie, Bulgarie, Burkina Faso, Burundi, Congo, Cuba, Djibouti, Égypte, Érythrée, Éthiopie, Géorgie, Guinée, Inde, Indonésie, Irak, Kazakhstan, Kirghizistan, Libye, Mali, Mozambique, Myanmar, Namibie, Niger, Nigeria, Ouganda, Ouzbékistan, Pakistan, Pérou, Pologne, RD Congo, Russie, Rwanda, Sénégal, Serbie, Soudan, Sri Lanka, Tadjikistan, Tchad, Turkménistan, Ukraine, Venezuela, Yémen, Zimbabwe'),
    aConfirmer: liste('Corée du Nord, Côte d’Ivoire, Guinée équatoriale, Soudan du Sud, Syrie, Togo'),
    note: 'Versions Mi-25 et Mi-35 comprises. Les États-Unis n’en ont que pour l’entraînement.',
    sources: [wiki('Mi-24'), gm('aircraft/mi-24-hind'), { titre: 'Global Military, Mi-35M', url: 'https://www.globalmilitary.net/aircraft/mi-35m/' }],
  },
  'ka-52': {
    pays: ['Égypte', 'Russie'],
    sources: [wiki('Kamov_Ka-50'), { titre: 'Indian Defence News, septembre 2026', url: 'https://www.indiandefensenews.in/2026/09/russia-to-showcase-major-upgraded-of.html' }],
  },
}
