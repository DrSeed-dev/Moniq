// src/utils/format.ts
//
// Number formatting helpers. Nothing to install: Intl.NumberFormat is built
// into every browser. It is the same idea as calling .toLocaleString() in
// plain JavaScript, but you create the formatter once and reuse it.
//
// 'en-NG' is the English (Nigeria) locale. It puts the naira sign and the
// thousands separators in the right places.

const nairaWhole = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})

const nairaExact = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const plainNumber = new Intl.NumberFormat('en-NG')

/** 25000 -> "₦25,000" */
export function formatNaira(amount: number): string {
  return nairaWhole.format(amount)
}

/** 52.5 -> "₦52.50" (use when kobo matter) */
export function formatNairaExact(amount: number): string {
  return nairaExact.format(amount)
}

/** 25000 -> "25,000" (no currency sign, for inputs that show their own prefix) */
export function formatNumber(value: number): string {
  return plainNumber.format(value)
}
