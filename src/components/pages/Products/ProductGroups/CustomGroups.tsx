'use client'
import { tx } from '@/shared/i18n'
import { API } from '@/shared/helpers'
import { useProductSearch } from '@/shared/hooks/useProductSearch'
import SearchListFooter from '@/components/common/SearchListFooter/SearchListFooter'
import SettingsAPI, { ProductGroupSetting } from '@/services/settings'

import React, { useEffect, useState } from 'react'
import { Button, TextInput, ToggleSwitch } from 'flowbite-react'
import { HiArrowDown, HiArrowUp, HiExternalLink, HiX } from 'react-icons/hi'
import { toast } from 'react-toastify'

/**
 * The admin's own product groups, next to the fixed ones on Product groups
 * (settings `homeSections`). Each one has its products in the admin's order,
 * "Published" for its own page on the site (/shop/grupa/<id>) and "On the home
 * page" for a slider there. The id is made from the name once and never
 * changes, so links to the page keep working after a rename.
 */
export type CustomGroup = ProductGroupSetting

const SITE = 'https://www.3dpartshop.com'
export const groupPage = (id: string) => `${SITE}/shop/grupa/${id}`

type ProductInfo = { id: string; name: string; price?: string | number }

export const readCustomGroups = (settings: any): CustomGroup[] =>
  Array.isArray(settings?.homeSections)
    ? settings.homeSections.map((group: any) => ({
        id: String(group.id),
        title: String(group.title ?? ''),
        active: group.active !== false,
        published: group.published === true,
        productIds: Array.isArray(group.productIds) ? group.productIds : [],
      }))
    : []

export const loadCustomGroups = async (): Promise<CustomGroup[]> =>
  readCustomGroups((await SettingsAPI.getShopSettings())?.settings)

const LETTERS: Record<string, string> = { č: 'c', ć: 'c', š: 's', ž: 'z', đ: 'dj' }

/** The address of a new group from its name: "Novo u ponudi" → novo-u-ponudi, unique. */
export const groupId = (title: string, taken: string[]) => {
  const base =
    title
      .toLowerCase()
      .replace(/[čćšžđ]/g, (letter) => LETTERS[letter])
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 50) || 'grupa'
  let id = base
  for (let n = 2; taken.includes(id); n++) id = `${base}-${n}`
  return id
}

const move = <T,>(list: T[], from: number, to: number) => {
  if (to < 0 || to >= list.length) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}

// the names of the products in the group, read once
const useProductNames = (ids: string[]) => {
  const [names, setNames] = useState<Record<string, ProductInfo>>({})
  const key = ids.filter((id) => !names[id]).sort().join(',')
  useEffect(() => {
    if (!key) return
    const all = key.split(',')
    for (let i = 0; i < all.length; i += 100) {
      const chunk = all.slice(i, i + 100)
      API.get<{ rows: ProductInfo[] }>(
        `${process.env.API_KEY}/shop/products?filters[id][in]=${chunk.join(',')}&limit=${chunk.length}`
      )
        .then((data) => {
          const found: Record<string, ProductInfo> = {}
          chunk.forEach((id) => (found[id] = { id, name: '' }))
          ;(data?.rows ?? []).forEach((row) => (found[row.id] = row))
          setNames((prev) => ({ ...prev, ...found }))
        })
        .catch(() => undefined)
    }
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
    <div className="flex min-w-0 flex-col rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">{tx('Add products')}</h3>
      <TextInput
        placeholder={tx('Name or code of a product to add')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {search.trim().length < 2 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          {tx('Type at least two letters to find products that are not in the group yet.')}
        </p>
      ) : found.searched && found.count === 0 ? (
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{tx('No product found')}</p>
      ) : null}
      {found.rows.length > 0 && (
        <>
          <div className="mt-3 grid max-h-[60vh] gap-2 overflow-y-auto pr-1" onScroll={found.onScroll}>
            {rows.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-2 dark:border-gray-700"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{Number(product.price).toFixed(2)} KM</p>
                </div>
                <Button size="xs" color="purple" onClick={() => onAdd(product)}>
                  {tx('Add')}
                </Button>
              </div>
            ))}
          </div>
          <SearchListFooter
            shown={found.rows.length}
            count={found.count}
            loading={found.loading}
            hasMore={found.hasMore}
            onMore={found.loadMore}
          />
        </>
      )}
    </div>
  )
}

/** Name the new group; its address is made from the name. */
export const NewGroupForm: React.FC<{
  groups: CustomGroup[]
  onCreated: (groups: CustomGroup[], id: string) => void
  onCancel: () => void
}> = ({ groups, onCreated, onCancel }) => {
  const [title, setTitle] = useState('')
  const [saving, setSaving] = useState(false)
  const create = async () => {
    const name = title.trim()
    if (!name) return
    const id = groupId(name, groups.map((group) => group.id))
    const next = [...groups, { id, title: name, active: false, published: false, productIds: [] }]
    setSaving(true)
    try {
      await SettingsAPI.setHomeSections(next)
      onCreated(next, id)
    } catch {
      toast(tx('The group was not saved'), { type: 'error', autoClose: 3000 })
    }
    setSaving(false)
  }
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-purple-200 bg-purple-50 p-3 dark:border-purple-800 dark:bg-purple-900/20">
      <TextInput
        autoFocus
        className="min-w-[16rem] flex-1"
        placeholder={tx('Name of the group, e.g. Novo u ponudi')}
        value={title}
        maxLength={60}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && create()}
      />
      <Button size="sm" color="purple" disabled={!title.trim() || saving} isProcessing={saving} onClick={create}>
        {tx('Create group')}
      </Button>
      <Button size="sm" color="gray" disabled={saving} onClick={onCancel}>
        {tx('Cancel')}
      </Button>
    </div>
  )
}

/** One own group: its name, Published, On the home page and its products. */
export const CustomGroupEditor: React.FC<{
  groups: CustomGroup[]
  id: string
  canEdit: boolean
  onSaved: (groups: CustomGroup[]) => void
  onDeleted: (groups: CustomGroup[]) => void
}> = ({ groups, id, canEdit, onSaved, onDeleted }) => {
  const saved = groups.find((group) => group.id === id)
  const [draft, setDraft] = useState<CustomGroup | undefined>(saved)
  const [saving, setSaving] = useState(false)
  useEffect(() => setDraft(saved), [saved])
  const { names, remember } = useProductNames(draft?.productIds ?? [])
  if (!draft || !saved) return null

  const changed = JSON.stringify(draft) !== JSON.stringify(saved)
  const update = (patch: Partial<CustomGroup>) => setDraft({ ...draft, ...patch })

  const save = async (next: CustomGroup[], done: (groups: CustomGroup[]) => void, message: string) => {
    setSaving(true)
    try {
      await SettingsAPI.setHomeSections(next)
      done(next)
      toast(message, { type: 'success', autoClose: 2000 })
    } catch (error: any) {
      toast(error?.response?.data?.errors?.[0]?.message ?? tx('The group was not saved'), {
        type: 'error',
        autoClose: 3500,
      })
    }
    setSaving(false)
  }

  const saveDraft = () => {
    if (!draft.title.trim()) {
      toast(tx('The group needs a name.'), { type: 'error', autoClose: 2500 })
      return
    }
    save(
      groups.map((group) => (group.id === id ? { ...draft, title: draft.title.trim() } : group)),
      onSaved,
      tx('Saved')
    )
  }

  const remove = () => {
    if (!window.confirm(tx('Delete the group {title}? Its page and home slider go away; the products stay.', { title: saved.title })))
      return
    save(groups.filter((group) => group.id !== id), onDeleted, tx('Group deleted'))
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
        <div className="flex flex-wrap items-center gap-3">
          <TextInput
            className="min-w-[16rem] flex-1"
            value={draft.title}
            maxLength={60}
            disabled={!canEdit}
            onChange={(e) => update({ title: e.target.value })}
          />
          {canEdit && (
            <>
              <Button size="sm" color="purple" disabled={!changed || saving} isProcessing={saving} onClick={saveDraft}>
                {tx('Save')}
              </Button>
              <Button size="sm" color="failure" disabled={saving} onClick={remove}>
                {tx('Delete group')}
              </Button>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <ToggleSwitch
            checked={draft.published}
            disabled={!canEdit}
            label={tx('Published (its own page)')}
            onChange={(published) => update({ published })}
          />
          <ToggleSwitch
            checked={draft.active}
            disabled={!canEdit}
            label={tx('On the home page (slider)')}
            onChange={(active) => update({ active })}
          />
        </div>
        {saved.published && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-900/40 dark:text-green-300">
            <span className="h-2 w-2 rounded-full bg-green-500" /> {tx('Released on the web')}
          </span>
        )}
        <p className="flex flex-wrap items-center gap-1 text-sm text-gray-600 dark:text-gray-300">
          {tx('Page')}:
          {saved.published || saved.active ? (
            <a
              href={groupPage(saved.id)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-purple-700 hover:underline dark:text-purple-300"
            >
              {groupPage(saved.id)} <HiExternalLink />
            </a>
          ) : (
            <span className="font-mono text-gray-400">{groupPage(saved.id)}</span>
          )}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {tx('Published: the group has its own page with its products, which can also go in the menu (Settings → Menu). On the home page: a slider under the sales, its Pogledaj sve opens the page. A group without products is not shown. Changes are on the site after Save, within 5 minutes.')}
        </p>
        {changed && canEdit && (
          <p className="text-sm font-medium text-amber-600 dark:text-amber-400">{tx('Not saved yet: click Save.')}</p>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
          <h3 className="mb-3 text-base font-semibold text-gray-900 dark:text-white">
            {tx('In this group')} <span className="text-purple-600 dark:text-purple-300">({draft.productIds.length})</span>
          </h3>
          {draft.productIds.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">{tx('The group is empty.')}</p>
          ) : (
            <ol className="grid max-h-[60vh] gap-1 overflow-y-auto pr-1">
              {draft.productIds.map((productId, i) => {
                const product = names[productId]
                return (
                  <li
                    key={productId}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700"
                  >
                    <span className="w-6 text-xs text-gray-400">{i + 1}.</span>
                    <span className="flex-1 truncate text-gray-900 dark:text-white">
                      {product ? (
                        product.name || <span className="text-red-500">{tx('Not on the site (unpublished or deleted)')}</span>
                      ) : (
                        '…'
                      )}
                    </span>
                    {canEdit && (
                      <>
                        <button type="button" title={tx('Move up')} disabled={i === 0} className="disabled:opacity-30" onClick={() => update({ productIds: move(draft.productIds, i, i - 1) })}>
                          <HiArrowUp />
                        </button>
                        <button type="button" title={tx('Move down')} disabled={i === draft.productIds.length - 1} className="disabled:opacity-30" onClick={() => update({ productIds: move(draft.productIds, i, i + 1) })}>
                          <HiArrowDown />
                        </button>
                        <button type="button" title={tx('Take out')} className="text-red-500" onClick={() => update({ productIds: draft.productIds.filter((p) => p !== productId) })}>
                          <HiX />
                        </button>
                      </>
                    )}
                  </li>
                )
              })}
            </ol>
          )}
        </div>
        {canEdit && (
          <ProductAdder
            taken={new Set(draft.productIds)}
            onAdd={(product) => {
              if (draft.productIds.length >= 200) {
                toast(tx('A group has at most 200 products.'), { type: 'error', autoClose: 2500 })
                return
              }
              remember(product)
              update({ productIds: [...draft.productIds, product.id] })
            }}
          />
        )}
      </div>
    </div>
  )
}
