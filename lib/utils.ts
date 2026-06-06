import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Tailwind class merger */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Format numbers: 3254 → 3,254 */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(n)
}

/** Format percentage change */
export function formatPercent(n: number): string {
  const sign = n >= 0 ? '+' : ''
  return `${sign}${n}%`
}
