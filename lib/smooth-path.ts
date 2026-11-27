type Point = [number, number]

/**
 * Smooth line through the points using a Catmull-Rom spline expressed as
 * cubic Béziers. `tension` 0 = straight segments, ~0.5 = soft curves.
 */
export function smoothPath(points: Point[], tension = 0.5) {
  if (points.length < 2) return ""
  let d = `M${points[0][0]},${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const t = tension / 3
    const c1: Point = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t]
    const c2: Point = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t]
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`
  }
  return d
}

/** Map a series to points in a 0..width × 0..height box (y grows downward). */
export function toPoints(
  values: number[],
  max: number,
  width = 100,
  height = 100
): Point[] {
  const step = values.length > 1 ? width / (values.length - 1) : 0
  return values.map((v, i) => [
    +(i * step).toFixed(2),
    +(height - (v / max) * height).toFixed(2),
  ])
}
