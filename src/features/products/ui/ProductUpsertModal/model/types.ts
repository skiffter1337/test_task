import type { DraftErrors, ProductDraft } from '../../../model'

export type ProductUpsertModalProps = {
  open: boolean
  title: string
  draft: ProductDraft
  errors: DraftErrors
  onChange: (patch: Partial<ProductDraft>) => void
  onClose: () => void
  onSubmit: () => void
}

