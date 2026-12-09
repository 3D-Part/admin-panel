'use client'
import { tx } from '@/shared/i18n'
import { API } from '@/shared/helpers'
import { useProductSearch } from '@/shared/hooks/useProductSearch'
import SearchListFooter from '@/components/common/SearchListFooter/SearchListFooter'

import React, { useEffect, useState } from 'react'
import { Button, TextInput, ToggleSwitch } from 'flowbite-react'
import { HiArrowDown, HiArrowUp, HiTrash, HiX } from 'react-icons/hi'

/**
 * The admin's own product sliders on the home page (settings `homeSections`).
 * Each one shows its products in this order; its "Pogledaj sve" opens the
 * shop with only those products (/shop/all?section=<id>), like a sale.
 */
export type HomeSection = {
  id: string
  title: string
  active: boolean
  productIds: string[]
}

type ProductInfo = { id: string; name: string; price?: string | number; isPublished?: boolean }

export const readHomeSections = (settings: any): HomeSection[] =>
  Array.isArray(settings?.homeSections)
    ? settings.homeSections.map((section: any) => ({
        id: String(section.id),
        title: String(section.title ?? ''),
        active: section.active !== false,
        productIds: Array.isArray(section.productIds) ? section.productIds : [],
      }))
    : []

/** Why the sections cannot be saved, or null. */
export const homeSectionsProblem = (sections: HomeSection[]) => {
  if (sections.some((section) => !section.title.trim())) return 'Every home section needs a title.'
  if (sections.some((section) => section.title.trim().length > 60))
    return 'The title of a home section has at most 60 characters.'
  if (sections.some((section) => section.productIds.length > 200)) return 'A home section has at most 200 products.'
  return null
}

const newId = () => `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

const move = <T,>(list: T[], from: number, to: number) => {
  if (to < 0 || to >= list.length) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

// the names of the products already in the sections, read once
const useProductNames = (ids: string[]) => {
  const [names, setNames] = useState<Record<string, ProductInfo>>({})
  const missing = ids.filter((id) => !names[id])
  const key = missing.slice().sort().join(',')
  useEffect(() => {
    if (!key) return
    const chunks: string[][] = []
    const all = key.split(',')
    for (let i = 0; i < all.length; i += 100) chunks.push(all.slice(i, i + 100))
    chunks.forEach(async (chunk) => {
      try {
        const data = await API.get<{ rows: ProductInfo[] }>(
          `${process.env.API_KEY}/shop/products?filters[id][in]=${chunk.join(',')}&limit=${chunk.length}`
        )
        const found: Record<string, ProductInfo> = {}
        chunk.forEach((id) => (found[id] = { id, name: '' }))
        ;(data?.rows ?? []).forEach((row) => (found[row.id] = row))
        setNames((prev) => ({ ...prev, ...found }))
      } catch {
        // the ids stay shown
      }
    })
  }, [key])
  return {
    names,
    remember: (product: ProductInfo) => setNames((prev) => ({ ...prev, [product.id]: product })),
  }
}

const ProductAdder: React.FC<{ taken: Set<string>; onAdd: (product: ProductInfo) => void }> = ({ taken, onAdd }) => {
  const [search, setSearch] = useState('')
  const found = useProductSearch(search)
  const rows = found.rows.filter((product) => !taken.has(product.id))
  return (
    <div>
      <TextInput
        sizing="sm"
        placeholder={tx('Add a product: name or code')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {found.searched && found.count === 0 && (
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{tx('No product found')}</p>
      )}
      {found.rows.length > 0 && (
        <div className="mt-1">
          <div className="grid gap-1 max-h-48 overflow-y-auto" onScroll={found.onScroll}>
            {rows.map((product) => (
              <button
                key={product.id}
                type="button"
                className="text-left text-sm px-2 py-1 rounded border border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-gray-700"
                onClick={() => onAdd(product)}
              >
                + {product.name}{' '}
                <span className="text-xs text-gray-500">· {Number(product.price).toFixed(2)} KM</span>
              </button>
            ))}
          </div>
          <SearchListFooter
            shown={found.rows.length}
            count={found.count}
            loading={found.loading}
            hasMore={found.hasMore}
            onMore={found.loadMore}
          />
        </div>
      )}
    </div>
  )
}

const HomeSectionsSettings: React.FC<{
  value: HomeSection[]
  onChange: (next: HomeSection[]) => void
}> = ({ value, onChange }) => {
  const { names, remember } = useProductNames(value.flatMap((section) => section.productIds))

  const update = (index: number, patch: Partial<HomeSection>) =>
    onChange(value.map((section, i) => (i === index ? { ...section, ...patch } : section)))

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {tx('Each section is a product slider on the home page, under the sales. Its "Pogledaj sve" opens the shop with only its products. Click Save at the bottom.')}
      </p>

      {value.map((section, index) => {
        const taken = new Set(section.productIds)
        return (
          <div key={section.id} className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <TextInput
                className="flex-1 min-w-[12rem]"
                placeholder={tx('Section title, e.g. Novo u ponudi')}
                value={section.title}
                maxLength={60}
                onChange={(e) => update(index, { title: e.target.value })}
              />
              <ToggleSwitch
                checked={section.active}
                label={tx('Shown')}
                onChange={(active) => update(index, { active })}
              />
              <Button size="xs" color="gray" disabled={index === 0} onClick={() => onChange(move(value, index, index - 1))} title={tx('Move up')}>
                <HiArrowUp />
              </Button>
              <Button size="xs" color="gray" disabled={index === value.length - 1} onClick={() => onChange(move(value, index, index + 1))} title={tx('Move down')}>
                <HiArrowDown />
              </Button>
              <Button
                size="xs"
                color="failure"
                title={tx('Delete section')}
                onClick={() => {
                  if (window.confirm(tx('Delete the section {title}?', { title: section.title || '—' })))
                    onChange(value.filter((_, i) => i !== index))
                }}
              >
                <HiTrash />
              </Button>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400">
              {tx('Products')}: {section.productIds.length}
              {section.active && section.productIds.length === 0 ? ` · ${tx('A section without products is not shown.')}` : ''}
            </p>

            {section.productIds.length > 0 && (
              <ol className="grid gap-1 max-h-72 overflow-y-auto">
                {section.productIds.map((id, i) => {
                  const product = names[id]
                  return (
                    <li key={id} className="flex items-center gap-2 text-sm px-2 py-1 rounded bg-gray-50 dark:bg-gray-700/50">
                      <span className="w-6 text-xs text-gray-400">{i + 1}.</span>
                      <span className="flex-1 truncate text-gray-900 dark:text-white">
                        {product ? product.name || <span className="text-red-500">{tx('Not on the site (unpublished or deleted)')}</span> : '…'}
                      </span>
                      <button type="button" title={tx('Move up')} disabled={i === 0} className="disabled:opacity-30" onClick={() => update(index, { productIds: move(section.productIds, i, i - 1) })}>
                        <HiArrowUp />
                      </button>
                      <button type="button" title={tx('Move down')} disabled={i === section.productIds.length - 1} className="disabled:opacity-30" onClick={() => update(index, { productIds: move(section.productIds, i, i + 1) })}>
                        <HiArrowDown />
                      </button>
                      <button type="button" title={tx('Remove')} className="text-red-500" onClick={() => update(index, { productIds: section.productIds.filter((p) => p !== id) })}>
                        <HiX />
                      </button>
                    </li>
                  )
                })}
              </ol>
            )}

            <ProductAdder
              taken={taken}
              onAdd={(product) => {
                remember(product)
                update(index, { productIds: [...section.productIds, product.id] })
              }}
            />
          </div>
        )
      })}

      <Button
        color="purple"
        size="sm"
        disabled={value.length >= 20}
        onClick={() => onChange([...value, { id: newId(), title: '', active: true, productIds: [] }])}
      >
        {tx('Add section')}
      </Button>
    </div>
  )
}

export default HomeSectionsSettings
