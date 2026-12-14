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

type LabelPlace = 'above' | 'below' | 'left' | 'right'

export function buildServiceMapSvg(o: MapOptions): string {
  const W = o.w || 640
  const H = o.h || 480
  const narrow = W < 600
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
  const fs = narrow ? Math.max(13, Math.round(t.fs * (W / 620))) : t.fs
  const ring = narrow ? Math.max(16, Math.round(t.ring * 0.78)) : t.ring
  const dot = narrow ? Math.max(7, Math.round(t.dot * 0.9)) : t.dot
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

  const labelXY = (
    cx: number,
    cy: number,
    place: LabelPlace,
    size: number,
  ): { x: number; y: number; anchor: string } => {
    const gap = 8
    switch (place) {
      case 'left':
        return { x: cx - ring - gap, y: cy + size * 0.35, anchor: 'end' }
      case 'right':
        return { x: cx + ring + gap, y: cy + size * 0.35, anchor: 'start' }
      case 'below':
        return { x: cx, y: cy + ring + size + 4, anchor: 'middle' }
      case 'above':
      default:
        return { x: cx, y: cy - ring - 10, anchor: 'middle' }
    }
  }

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
  s += `<text x="${cl1[0]}" y="${cl1[1]}" text-anchor="end" font-size="${fs * 0.72}" letter-spacing="2" fill="${t.muted}">JACKSON CO.</text><text x="${cl2[0]}" y="${cl2[1]}" font-size="${fs * 0.72}" letter-spacing="2" fill="${t.muted}">LAFAYETTE CO.</text>`
  s += `<path d="${path(river)}" fill="none" stroke="${t.water}" stroke-width="${t.rw || 9}" stroke-linecap="round" stroke-linejoin="round"/>`
  const rl = P(39.215, -94.3)
  s += `<text x="${rl[0]}" y="${+rl[1] - 12}" font-size="${fs * 0.7}" font-style="italic" fill="${t.waterText}">Missouri River</text>`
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
  // Keep the eastern 70 shield east of Oak Grove so labels don't cover it
  s += sh(39.0, -93.99, '70') + sh(39.055, -94.49, '70') + sh(38.92, -94.36, '50')

  // Reference city labels — prefer anchors that stay clear of the I-70 core towns
  // (Lee's Summit is a core lawn town now, so it is not listed here.)
  const ref: [string, number, number, LabelPlace, number, number][] = [
    ['Kansas City', 39.0997, -94.5786, 'right', 0, narrow ? 10 : 16],
    ['Independence', 39.0911, -94.4155, 'left', 0, narrow ? -18 : -24],
    ['Lone Jack', 38.8706, -94.1736, 'left', 0, narrow ? 18 : 10],
    // Keep Pleasant Hill clear of the bottom-right mobile legend
    ['Pleasant Hill', 38.7875, -94.2691, narrow ? 'left' : 'right', narrow ? -6 : 0, narrow ? -22 : 0],
  ]
  const refr = t.refr || 3.5
  ref.forEach((r) => {
    const c = P(r[1], r[2])
    const cx = +c[0]
    const cy = +c[1]
    const place = r[3]
    let x = cx + r[4]
    let y = cy + 4 + r[5]
    let anchor = 'start'
    const gap = 9
    if (place === 'left') {
      x = cx - gap + r[4]
      anchor = 'end'
    } else if (place === 'right') {
      x = cx + gap + r[4]
      anchor = 'start'
    } else if (place === 'above') {
      y = cy - 10 + r[5]
      anchor = 'middle'
    } else {
      y = cy + 14 + r[5]
      anchor = 'middle'
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${refr}" fill="${o.holiday ? t.holiday : t.muted}"/><text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${fs * 0.82}" fill="${t.muted}">${r[0]}</text>`
  })

  // Core service towns — side/stacked placements keep corridor labels readable
  // at phone and desktop widths without colliding with Independence or HQ.
  // Lee's Summit sits south of I-70; label left keeps it clear of Blue Springs
  // and Pleasant Hill at 375–390px and desktop.
  const core: [string, number, number, LabelPlace][] = [
    ['Blue Springs', 39.017, -94.2816, 'left'],
    ['Grain Valley', 39.015, -94.1986, 'above'],
    ['Oak Grove', 39.005, -94.1294, 'below'],
    ['Odessa', 38.9992, -93.953, 'above'],
    ["Lee's Summit", 38.9108, -94.3822, narrow ? 'below' : 'left'],
  ]

  core.forEach((r) => {
    const c = P(r[1], r[2])
    const cx = +c[0]
    const cy = +c[1]
    s += `<circle cx="${cx}" cy="${cy}" r="${ring}" fill="${t.dotRing}"/><circle cx="${cx}" cy="${cy}" r="${dot}" fill="${t.dotc}" stroke="${t.dotStroke}" stroke-width="3"/>`
    const lab = labelXY(cx, cy, r[3], fs)
    const name = t.upper ? r[0].toUpperCase() : r[0]
    s += `<text x="${lab.x}" y="${lab.y}" text-anchor="${lab.anchor}" font-size="${fs}" font-weight="${t.fw || 700}" fill="${t.label}" ${t.halo ? `paint-order="stroke" stroke="${t.halo}" stroke-width="5"` : ''} letter-spacing="${narrow ? Math.min(t.ls || 0, 1) : t.ls || 0}">${name}</text>`
  })

  if (o.hq) {
    const odessaPt = P(38.9992, -93.953)
    const odessaX = +odessaPt[0]
    const odessaY = +odessaPt[1]
    const hqFs = fs * (narrow ? 0.6 : 0.68)
    const hqLs = narrow ? 0.6 : 1.2
    // Always end-anchor near the right edge so the long HQ string stays inside
    const hqX = Math.min(odessaX + (narrow ? 2 : 6), W - 10)
    // Sit below Oak Grove's below-label band and clear Lone Jack
    const hqY = odessaY + ring + hqFs + (narrow ? 32 : 42)
    s += `<text x="${hqX}" y="${hqY}" text-anchor="end" font-size="${hqFs}" letter-spacing="${hqLs}" fill="${t.muted}">HQ · 614 W. MAIN ST.</text>`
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
