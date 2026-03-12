import type { DummyProduct } from "../../../shared/api";

export type SortKey = 'price' | 'rating' | null
export type SortOrder = 'asc' | 'desc'

export type ProductDraft = {
  title: string
  price: string
  brand: string
  sku: string
}

export type Product = DummyProduct

export type DraftErrors = Partial<Record<keyof ProductDraft, string>>
