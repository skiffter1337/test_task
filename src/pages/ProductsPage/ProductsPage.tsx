import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { dummyProducts, type DummyProduct } from "../../shared/api";
import { PRODUCTS_PAGE_SIZE, UI } from "../../shared/config";
import { useDebouncedCallback } from "../../shared/hooks";
import { clamp } from "../../shared/lib";
import { useToast } from "../../shared/ui/toast";
import {
  PRODUCTS_PARAMS,
  ProductUpsertModal,
  ProductsCardHeader,
  ProductsPagination,
  ProductsTable,
  ProductsTopBar,
  parseOrder,
  parseSort,
  validateDraft,
  type DraftErrors,
  type ProductDraft,
  type SortKey,
  type SortOrder,
} from '../../features/products'
import { createLocalThumb, PRODUCTS_PAGE } from './model'
import styles from './ProductsPage.module.scss'

export function ProductsPage() {
  const toast = useToast()
  const [params, setParams] = useSearchParams()

  const q = params.get(PRODUCTS_PARAMS.q) ?? ''
  const page = clamp(Number(params.get(PRODUCTS_PARAMS.page) ?? '1') || 1, 1, PRODUCTS_PAGE.maxPage)
  const sortKey = parseSort(params.get(PRODUCTS_PARAMS.sort))
  const sortOrder = parseOrder(params.get(PRODUCTS_PARAMS.order))

  const [searchUi, setSearchUi] = useState(q)
  const [data, setData] = useState<{ products: DummyProduct[]; total: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [adds, setAdds] = useState<DummyProduct[]>([])
  const [overrides, setOverrides] = useState<Record<number, Partial<DummyProduct>>>({})

  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState<number | null>(null)
  const [draft, setDraft] = useState<ProductDraft>({ title: '', price: '', brand: '', sku: '' })
  const [draftErrors, setDraftErrors] = useState<DraftErrors>({})

  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PRODUCTS_PAGE_SIZE) || 1)
  const safePage = clamp(page, 1, totalPages)

  useEffect(() => {
    if (page !== safePage) {
      const next = new URLSearchParams(params)
      next.set(PRODUCTS_PARAMS.page, String(safePage))
      setParams(next, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalPages])

  useEffect(() => {
    setSearchUi(q)
  }, [q])

  const setPage = (p: number) => {
    const next = new URLSearchParams(params)
    next.set(PRODUCTS_PARAMS.page, String(clamp(p, 1, totalPages)))
    setParams(next)
  }

  const setSort = (key: SortKey) => {
    const next = new URLSearchParams(params)
    if (!key) {
      next.delete(PRODUCTS_PARAMS.sort)
      next.delete(PRODUCTS_PARAMS.order)
    } else {
      const prevKey = parseSort(next.get(PRODUCTS_PARAMS.sort))
      const prevOrder = parseOrder(next.get(PRODUCTS_PARAMS.order))
      const order: SortOrder = prevKey === key ? (prevOrder === 'asc' ? 'desc' : 'asc') : 'asc'
      next.set(PRODUCTS_PARAMS.sort, key)
      next.set(PRODUCTS_PARAMS.order, order)
    }
    setParams(next)
  }

  const refetch = () => {
    const next = new URLSearchParams(params)
    setParams(next)
  }

  const applySearch = useDebouncedCallback((value: string) => {
    const next = new URLSearchParams(params)
    if (value.trim()) next.set(PRODUCTS_PARAMS.q, value.trim())
    else next.delete(PRODUCTS_PARAMS.q)
    next.set(PRODUCTS_PARAMS.page, '1')
    setParams(next)
  }, UI.searchDebounceMs)

  useEffect(() => {
    const ac = new AbortController()
    setLoading(true)
    setError(null)
    const skip = (safePage - 1) * PRODUCTS_PAGE_SIZE
    dummyProducts({ limit: PRODUCTS_PAGE_SIZE, skip, q: q.trim() ? q.trim() : undefined })
      .then((res) => {
        if (ac.signal.aborted) return
        setData({ products: res.products, total: res.total })
      })
      .catch((e) => {
        if (ac.signal.aborted) return
        setError(e instanceof Error ? e.message : 'Ошибка загрузки')
        setData(null)
      })
      .finally(() => {
        if (ac.signal.aborted) return
        setLoading(false)
      })
    return () => ac.abort()
  }, [q, safePage, params])

  const pageProducts = useMemo(() => {
    const base = data?.products ?? []
    const merged = base.map((p) => ({ ...p, ...(overrides[p.id] ?? {}) }))
    const withAdds = safePage === 1 && !q.trim() ? [...adds, ...merged] : merged

    if (!sortKey) return withAdds
    const dir = sortOrder === 'asc' ? 1 : -1
    return [...withAdds].sort((a, b) => (a[sortKey] - b[sortKey]) * dir)
  }, [adds, data, overrides, q, safePage, sortKey, sortOrder])

  const shownFrom = total === 0 ? 0 : (safePage - 1) * PRODUCTS_PAGE_SIZE + 1
  const shownTo = total === 0 ? 0 : Math.min(safePage * PRODUCTS_PAGE_SIZE, total)

  const pages = useMemo(() => {
    const max = totalPages
    const cur = safePage
    const out: number[] = []
    const start = clamp(cur - 1, 1, Math.max(1, max - 4))
    const end = Math.min(max, start + 4)
    for (let i = start; i <= end; i++) out.push(i)
    return out
  }, [safePage, totalPages])

  const openAdd = () => {
    setDraft({ title: '', price: '', brand: '', sku: '' })
    setDraftErrors({})
    setEditId(null)
    setModalOpen(true)
  }

  const openEdit = (p: DummyProduct) => {
    setDraft({ title: p.title, price: String(p.price), brand: p.brand ?? '', sku: p.sku ?? '' })
    setDraftErrors({})
    setEditId(p.id)
    setModalOpen(true)
  }

  const submitDraft = () => {
    const e = validateDraft(draft)
    setDraftErrors(e)
    if (Object.keys(e).length) return

    const price = Number(draft.price)

    if (editId != null) {
      setOverrides((prev) => ({
        ...prev,
        [editId]: { title: draft.title.trim(), price, brand: draft.brand.trim(), sku: draft.sku.trim() },
      }))
      setModalOpen(false)
      toast.show('Товар обновлён')
      return
    }

    const item: DummyProduct = {
      id: -Math.floor(Date.now() / 1000),
      title: draft.title.trim(),
      category: '—',
      price,
      rating: 5,
      stock: 0,
      brand: draft.brand.trim(),
      sku: draft.sku.trim(),
      thumbnail: createLocalThumb(),
    }
    setAdds((prev) => [item, ...prev])
    setModalOpen(false)
    toast.show('Товар добавлен')
  }

  return (
    <div className={styles.page}>
      <ProductsTopBar
        title="Товары"
        query={searchUi}
        onQueryChange={(v) => {
          setSearchUi(v)
          applySearch(v)
        }}
      />

      <ProductsCardHeader title="Все позиции" onRefresh={refetch} onAdd={openAdd}>
        <ProductsTable
          products={pageProducts}
          loading={loading}
          error={error}
          sortKey={sortKey}
          sortOrder={sortOrder}
          onSort={(k) => setSort(k)}
          onEdit={openEdit}
        />

        <ProductsPagination
          from={shownFrom}
          to={shownTo}
          total={total}
          pages={pages}
          page={safePage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </ProductsCardHeader>

      <ProductUpsertModal
        open={modalOpen}
        title={editId != null ? 'Редактирование товара' : 'Добавление товара'}
        draft={draft}
        errors={draftErrors}
        onChange={(patch) => setDraft((p) => ({ ...p, ...patch }))}
        onClose={() => setModalOpen(false)}
        onSubmit={submitDraft}
      />
    </div>
  )
}
