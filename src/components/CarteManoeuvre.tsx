/** Extrait de carte avec symboles APP-6, pour illustrer Mission Brief. */
export default function CarteManoeuvre() {
  const courbes = [
    'M-10 60C40 20 110 30 150 62S260 120 330 70 430 30 470 50',
    'M-10 85C50 48 105 56 145 88S265 146 335 96 430 58 470 76',
    'M-10 112C55 78 100 84 140 114S270 172 340 122 430 88 470 104',
    'M-10 142C60 110 96 112 134 142S274 198 346 150 430 120 470 134',
    'M-10 175C60 146 92 142 128 170S280 226 352 180 430 154 470 166',
    'M-10 210C60 184 90 174 124 200S286 252 358 212 430 190 470 200',
  ]
  return (
    <svg viewBox="0 0 460 260" className="carte" role="img" aria-label="Carte avec une unité amie d’infanterie et une unité adverse blindée">
      <g className="courbes">{courbes.map((d) => <path key={d} d={d} />)}</g>
      <path className="riviere" d="M250-10C230 50 268 90 246 140S270 220 240 270" />
      <path className="axe" d="M118 168C170 150 196 118 214 104S280 78 312 78" />
      <path className="axe" d="M298 68l16 10-15 12" />
      <g className="ami"><rect x="48" y="150" width="66" height="42" /><path d="M48 150l66 42M114 150l-66 42" /><g className="echelon"><circle cx="73" cy="141" r="2.6" /><circle cx="81" cy="141" r="2.6" /><circle cx="89" cy="141" r="2.6" /></g></g>
      <g className="ennemi"><path d="M362 44l34 34-34 34-34-34z" /><rect x="346" y="70" width="32" height="16" rx="8" /></g>
    </svg>
  )
}
