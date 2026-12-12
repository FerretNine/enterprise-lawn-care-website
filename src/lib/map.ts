type MapTheme = {
  land: string
  metro: string
  county: string
  muted: string
  water: string
  waterText: string
  road: string
  roadCase: string
  road2: string
  iw: number
  shield: string
  shieldStroke: string
  shieldText: string
  holiday: string
  dot: number
  ring: number
  dotc: string
  dotRing: string
  dotStroke: string
  label: string
  fs: number
  fw?: number
  font?: string
  upper?: boolean
  ls?: number
  halo?: string
  stripes?: number
  stripec?: string
  grid?: number
  gridc?: string
  refr?: number
  rw?: number
}

type MapOptions = {
  w: number
  h: number
  l0?: number
  l1?: number
  mid?: number
  theme: MapTheme
  holiday?: boolean
  hq?: boolean
}

export function buildServiceMapSvg(o: MapOptions): string {
  const W = o.w || 640
  const H = o.h || 480
  const L0 = o.l0 ?? -94.72
  const L1 = o.l1 ?? -93.8
  const span = (L1 - L0) * 0.777 * (H / W)
  const mid = o.mid ?? 39.0
  const A1 = mid + span / 2
  const A0 = mid - span / 2
  const sx = W / (L1 - L0)
  const sy = H / (A1 - A0)
  const P = (lat: number, lon: number): [string, string] => [
    ((lon - L0) * sx).toFixed(1),
    ((A1 - lat) * sy).toFixed(1),
  ]
  const path = (pts: number[][]) =>
    'M' + pts.map((p) => P(p[0], p[1]).join(',')).join(' L')
  const t = o.theme
  const river = [
    [39.115, -94.66],
    [39.12, -94.6],
    [39.15, -94.53],
    [39.18, -94.47],
    [39.19, -94.4],
    [39.2, -94.3],
    [39.21, -94.22],
    [39.2, -94.12],
    [39.19, -94.02],
    [39.18, -93.92],
    [39.19, -93.8],
  ]
  const i70 = [
    [39.1, -94.66],
    [39.1, -94.58],
    [39.07, -94.52],
    [39.045, -94.45],
    [39.035, -94.38],
    [39.035, -94.31],
    [39.03, -94.26],
    [39.02, -94.2],
    [39.012, -94.13],
    [39.005, -94.06],
    [39.0, -93.96],
    [38.995, -93.88],
    [38.99, -93.8],
  ]
  const us50 = [
    [39.06, -94.55],
    [39.0, -94.47],
    [38.93, -94.4],
    [38.9, -94.33],
    [38.87, -94.2],
    [38.85, -94.05],
    [38.83, -93.8],
  ]
  const i470 = [
    [39.03, -94.43],
    [38.97, -94.4],
    [38.93, -94.42],
  ]
  const lakes: [number, number, number, number][] = [
    [38.985, -94.315, 14, 9],
    [38.93, -94.27, 10, 7],
  ]

  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="${t.font || 'inherit'}" aria-hidden="true">`
  s += `<rect width="${W}" height="${H}" fill="${t.land}"/>`
  if (t.stripes) {
    for (let i = -H; i < W; i += t.stripes * 2) {
      s += `<path d="M${i} ${H}L${i + H} 0" stroke="${t.stripec}" stroke-width="${t.stripes}"/>`
    }
  }
  const kc = P(39.07, -94.56)
  s += `<ellipse cx="${kc[0]}" cy="${kc[1]}" rx="${W * 0.12}" ry="${H * 0.16}" fill="${t.metro}"/>`
  const c1 = P(39.24, -94.104)
  const c2 = P(38.74, -94.104)
  s += `<path d="M${c1} L${c2}" stroke="${t.county}" stroke-width="1.5" stroke-dasharray="6 5"/>`
  const cll = A1 - (A1 - A0) * 0.045
  const cl1 = P(cll, -94.13)
  const cl2 = P(cll, -94.08)
  s += `<text x="${cl1[0]}" y="${cl1[1]}" text-anchor="end" font-size="${t.fs * 0.72}" letter-spacing="2" fill="${t.muted}">JACKSON CO.</text><text x="${cl2[0]}" y="${cl2[1]}" font-size="${t.fs * 0.72}" letter-spacing="2" fill="${t.muted}">LAFAYETTE CO.</text>`
  s += `<path d="${path(river)}" fill="none" stroke="${t.water}" stroke-width="${t.rw || 9}" stroke-linecap="round" stroke-linejoin="round"/>`
  const rl = P(39.215, -94.3)
  s += `<text x="${rl[0]}" y="${+rl[1] - 12}" font-size="${t.fs * 0.7}" font-style="italic" fill="${t.waterText}">Missouri River</text>`
  lakes.forEach((l) => {
    const c = P(l[0], l[1])
    s += `<ellipse cx="${c[0]}" cy="${c[1]}" rx="${l[2]}" ry="${l[3]}" fill="${t.water}"/>`
  })
  ;[us50, i470].forEach((r) => {
    s += `<path d="${path(r)}" fill="none" stroke="${t.road2}" stroke-width="3" stroke-linecap="round"/>`
  })
  s += `<path d="${path(i70)}" fill="none" stroke="${t.roadCase}" stroke-width="${t.iw + 4}" stroke-linecap="round" stroke-linejoin="round"/>`
  s += `<path d="${path(i70)}" fill="none" stroke="${t.road}" stroke-width="${t.iw}" stroke-linecap="round" stroke-linejoin="round"/>`
  const sh = (lat: number, lon: number, lab: string) => {
    const c = P(lat, lon)
    return `<g transform="translate(${c[0]},${c[1]})"><path d="M-13 -11h26v12c0 7-7 10-13 12-6-2-13-5-13-12z" fill="${t.shield}" stroke="${t.shieldStroke}" stroke-width="1.5"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="${t.shieldText}">${lab}</text></g>`
  }
  s += sh(39.005, -94.02, '70') + sh(39.055, -94.49, '70') + sh(38.92, -94.36, '50')
  const ref: [string, number, number, string][] = [
    ['Kansas City', 39.0997, -94.5786, 'start'],
    ['Independence', 39.0911, -94.4155, 'start'],
    ["Lee's Summit", 38.9108, -94.3822, 'end'],
    ['Lone Jack', 38.8706, -94.1736, 'start'],
    ['Pleasant Hill', 38.7875, -94.2691, 'end'],
  ]
  ref.forEach((r) => {
    const c = P(r[1], r[2])
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="${t.refr || 3.5}" fill="${o.holiday ? t.holiday : t.muted}"/><text x="${+c[0] + (r[3] === 'end' ? -9 : 9)}" y="${+c[1] + 4}" text-anchor="${r[3]}" font-size="${t.fs * 0.82}" fill="${t.muted}">${r[0]}</text>`
  })
  const core: [string, number, number, number][] = [
    ['Blue Springs', 39.017, -94.2816, -1],
    ['Grain Valley', 39.015, -94.1986, 1],
    ['Oak Grove', 39.005, -94.1294, -1],
    ['Odessa', 38.9992, -93.953, 1],
  ]
  core.forEach((r) => {
    const c = P(r[1], r[2])
    s += `<circle cx="${c[0]}" cy="${c[1]}" r="${t.ring}" fill="${t.dotRing}"/><circle cx="${c[0]}" cy="${c[1]}" r="${t.dot}" fill="${t.dotc}" stroke="${t.dotStroke}" stroke-width="3"/>`
    const ty = +c[1] + (r[3] < 0 ? -(t.ring + 12) : t.ring + t.fs + 6)
    s += `<text x="${c[0]}" y="${ty}" text-anchor="middle" font-size="${t.fs}" font-weight="${t.fw || 700}" fill="${t.label}" ${t.halo ? `paint-order="stroke" stroke="${t.halo}" stroke-width="5"` : ''} letter-spacing="${t.ls || 0}">${t.upper ? r[0].toUpperCase() : r[0]}</text>`
  })
  if (o.hq) {
    const c = P(38.9992, -93.953)
    s += `<text x="${c[0]}" y="${+c[1] + t.ring + t.fs * 2 + 10}" text-anchor="middle" font-size="${t.fs * 0.68}" letter-spacing="1.5" fill="${t.muted}">HQ · 614 W. MAIN ST.</text>`
  }
  s += '</svg>'
  return s
}

export const MAP_THEME_C3: MapTheme = {
  land: '#232426',
  metro: 'rgba(255,255,255,.04)',
  county: '#444548',
  muted: '#8d8f92',
  water: '#2f4047',
  waterText: '#5f7c86',
  road: '#79D021',
  roadCase: '#232426',
  road2: '#3d3e41',
  iw: 6,
  shield: '#79D021',
  shieldStroke: '#232426',
  shieldText: '#1B1C1E',
  holiday: '#A7A9AC',
  dot: 9,
  ring: 24,
  dotc: '#79D021',
  dotRing: 'rgba(121,208,33,.2)',
  dotStroke: '#1B1C1E',
  label: '#fff',
  fs: 20,
  fw: 800,
  font: 'Barlow Condensed, sans-serif',
  upper: true,
  ls: 1.5,
  halo: '#232426',
  stripes: 26,
  stripec: 'rgba(255,255,255,.018)',
  refr: 4,
}
