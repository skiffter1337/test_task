import type { DraftErrors, ProductDraft, SortKey, SortOrder } from './types'

export function parseSort(v: string | null): SortKey {
  if (v === 'price' || v === 'rating') return v
  return null
}

export function parseOrder(v: string | null): SortOrder {
  return v === 'desc' ? 'desc' : 'asc'
}

export function validateDraft(d: ProductDraft): DraftErrors {
  const e: DraftErrors = {}
  if (!d.title.trim()) e.title = 'Обязательное поле'
  if (!d.price.trim()) e.price = 'Обязательное поле'
  if (d.price.trim() && Number.isNaN(Number(d.price))) e.price = 'Введите число'
  if (!d.brand.trim()) e.brand = 'Обязательное поле'
  if (!d.sku.trim()) e.sku = 'Обязательное поле'
  return e
}

