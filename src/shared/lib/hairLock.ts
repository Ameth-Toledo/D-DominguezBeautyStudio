// Mechón de cabello liso dibujado en vivo: cientos de hebras que siguen una curva en S,
// se tuercen como una cinta de seda y reflejan un brillo que viaja a lo largo.
const TAU = Math.PI * 2

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Strand = { o: number; ph: number; wob: number; depth: number }

// Color del cabello por nivel de brillo: de vino profundo a champán rosado
const ANCHORS: [number, number, number][] = [
  [58, 14, 40],
  [84, 22, 58],
  [112, 32, 76],
  [140, 46, 94],
  [168, 70, 112],
  [196, 104, 134],
  [224, 146, 162],
  [244, 190, 188],
  [255, 232, 222],
]
// Color continuo según el nivel de brillo (0 a 1)
const toneAt = (level: number, alpha: number) => {
  const pos = Math.min(1, Math.max(0, level)) * (ANCHORS.length - 1)
  const lo = Math.floor(pos)
  const hi = Math.min(ANCHORS.length - 1, lo + 1)
  const f = pos - lo
  const c = [0, 1, 2].map((i) => Math.round(ANCHORS[lo][i] + (ANCHORS[hi][i] - ANCHORS[lo][i]) * f))
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`
}

export function createHairLock(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  let W = 0
  let H = 0
  let strands: Strand[] = []
  let density = 1 // 1 = calidad completa; baja en equipos lentos

  const build = () => {
    const rand = mulberry32(5)
    const count = Math.round((W < 700 ? 150 : 230) * density)
    strands = Array.from({ length: count }, (_, i) => ({
      o: (i / (count - 1)) * 2 - 1 + (rand() - 0.5) * 0.02,
      ph: rand() * TAU,
      wob: 0.015 + rand() * 0.03,
      depth: rand(),
    }))
  }

  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    W = rect.width
    H = rect.height
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    build()
  }

  /** t: segundos · reveal: 0 a 1, cuánto del mechón ya cayó · lean: -1 a 1, inclinación por el cursor */
  const draw = (t: number, reveal: number, lean: number) => {
    ctx.clearRect(0, 0, W, H)
    const portrait = H > W
    const sway1 = Math.sin(t * 0.5) * 0.02 + lean * 0.03
    const sway2 = Math.sin(t * 0.4 + 1) * 0.025 + lean * 0.045

    // Curva en S del mechón (puntos de control en fracciones de la pantalla)
    const pts = portrait
      ? [[1.15, 0.42], [0.55 + sway1, 0.58], [0.95 + sway2, 0.82], [0.25, 1.08]]
      : [[0.86, -0.14], [0.56 + sway1, 0.26], [0.92 + sway2, 0.66], [0.62, 1.14]]
    const [p0, p1, p2, p3] = pts.map(([x, y]) => [x * W, y * H])
    const spine = (u: number) => {
      const v = 1 - u
      const a = v * v * v
      const b = 3 * v * v * u
      const c = 3 * v * u * u
      const d = u * u * u
      return [
        a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
        a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
      ]
    }
    const tangent = (u: number) => {
      const v = 1 - u
      const dx = 3 * v * v * (p1[0] - p0[0]) + 6 * v * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0])
      const dy = 3 * v * v * (p1[1] - p0[1]) + 6 * v * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1])
      const len = Math.hypot(dx, dy) || 1
      return [dx / len, dy / len]
    }

    const baseWidth = (portrait ? 0.4 : 0.15) * W
    const steps = 110
    const maxU = Math.min(1, Math.max(0, reveal))
    if (maxU <= 0) return

    // Sombra suave bajo el mechón, para dar volumen
    ctx.lineCap = 'round'
    ctx.strokeStyle = 'rgba(94,26,65,0.1)'
    ctx.lineWidth = baseWidth * 0.9
    ctx.beginPath()
    for (let k = 0; k <= steps; k++) {
      const u = (k / steps) * maxU
      const [x, y] = spine(u)
      if (k === 0) ctx.moveTo(x + 18, y + 24)
      else ctx.lineTo(x + 18, y + 24)
    }
    ctx.stroke()

    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = (W < 700 ? 2.6 : 2.3) / Math.sqrt(density)

    const [startX, startY] = spine(0)
    const [endX, endY] = spine(maxU)
    const chordX = endX - startX
    const chordY = endY - startY
    const chordLen2 = chordX * chordX + chordY * chordY || 1
    const stopsCount = 9
    const draws = 40

    for (const st of strands) {
      // Posición de un punto del mechón para esta hebra
      const place = (u: number) => {
        const [sx, sy] = spine(u)
        const [tx, ty] = tangent(u)
        const twist = Math.cos(0.9 * Math.sin(u * TAU * 1.1 + t * 0.35))
        const taper = 0.3 + 0.7 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.96 + 0.02)), 0.75)
        const off = (st.o * twist + st.wob * Math.sin(u * TAU * 3 + st.ph + t * 0.6)) * baseWidth * taper * 0.5
        return { x: sx - ty * off, y: sy + tx * off, twist }
      }

      // Degradado a lo largo de la hebra: el brillo viaja por el mechón
      const gradient = ctx.createLinearGradient(startX, startY, endX, endY)
      for (let k = 0; k <= stopsCount; k++) {
        const u = (k / stopsCount) * maxU
        const { x, y, twist } = place(u)
        const f = Math.min(1, Math.max(0, ((x - startX) * chordX + (y - startY) * chordY) / chordLen2))
        const sheen = Math.pow(0.5 + 0.5 * Math.sin(TAU * (u * 1.6 - t * 0.09 + (st.depth - 0.5) * 0.05) + st.o * 2.2 * twist + st.ph * 0.15), 9)
        const rim = Math.pow(Math.abs(st.o), 6) * 0.35
        const level = 0.1 + 0.3 * st.depth + sheen * 0.8 + rim
        gradient.addColorStop(f, toneAt(level, level < 0.35 ? 0.9 : 0.8))
      }

      ctx.strokeStyle = gradient
      ctx.beginPath()
      for (let k = 0; k <= draws; k++) {
        const { x, y } = place((k / draws) * maxU)
        if (k === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }
  }

  /** Reduce la cantidad de hebras (y engorda un poco cada una) para equipos lentos */
  const lowerQuality = () => {
    density = 0.55
    build()
  }

  resize()
  return { resize, draw, lowerQuality }
}
