export function formatRub(value: number): string {
  // Screenshot expects spaces as thousand separators and ",00" decimals.
  const fixed = value.toFixed(2)
  const [intPart, frac] = fixed.split('.')
  const spaced = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return `${spaced},${frac}`
}

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n))
}

