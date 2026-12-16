'use client'
import { tx } from '@/shared/i18n'
import FeedAPI, { FeedPartner, FeedRead, feedUrl } from '@/services/feed'
import { shortDateTime } from '@/shared/helpers/dateTimeFormat'
import { canSeeFeed } from '@/shared/helpers/feedAccess'
import { useCurrentUserStore } from '@/store/store'

import React, { useCallback, useEffect, useState } from 'react'
import { Button, TextInput, ToggleSwitch } from 'flowbite-react'
import { HiClipboardCopy, HiExternalLink } from 'react-icons/hi'
import { toast } from 'react-toastify'

const problem = (error: any, fallback: string) =>
  error?.response?.data?.errors?.[0]?.message ?? error?.response?.data?.message ?? tx(fallback)

const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    toast(tx('Copied'), { type: 'success', autoClose: 1500 })
  } catch {
    toast(tx('Could not copy, select the link and copy it by hand.'), { type: 'error', autoClose: 3000 })
  }
}

const LinkRow: React.FC<{ label: string; url: string; active: boolean }> = ({ label, url, active }) => (
  <div className="flex flex-wrap items-center gap-2">
    <span className="w-12 text-xs font-semibold text-gray-500 dark:text-gray-400">{label}</span>
    <code
      className={`min-w-0 flex-1 truncate rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-900 ${
        active ? 'text-gray-800 dark:text-gray-200' : 'text-gray-400 line-through'
      }`}
      title={url}
    >
      {url}
    </code>
    <Button size="xs" color="gray" onClick={() => copy(url)} title={tx('Copy')}>
      <HiClipboardCopy className="h-4 w-4" />
    </Button>
    <a href={url} target="_blank" rel="noreferrer" title={tx('Open')} className="text-purple-600 dark:text-purple-300">
      <HiExternalLink className="h-5 w-5" />
    </a>
  </div>
)

/** The reads as a table: when, address, format, products, program. */
const ReadsTable: React.FC<{ reads: FeedRead[] | null; empty: string }> = ({ reads, empty }) => {
  if (!reads) return <p className="text-xs text-gray-500">…</p>
  if (reads.length === 0) return <p className="text-xs text-gray-500 dark:text-gray-400">{empty}</p>
  return (
    <div className="max-h-80 overflow-auto rounded border border-gray-200 dark:border-gray-700">
      <table className="w-full text-left text-xs">
        <thead className="sticky top-0 bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-gray-300">
          <tr>
            <th className="px-2 py-1.5">{tx('Time')}</th>
            <th className="px-2 py-1.5">{tx('IP address')}</th>
            <th className="px-2 py-1.5">{tx('Format')}</th>
            <th className="px-2 py-1.5">{tx('Products')}</th>
            <th className="px-2 py-1.5">{tx('Program')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {reads.map((read) => (
            <tr key={read.id} className={read.ok ? '' : 'bg-red-50 dark:bg-red-900/20'}>
              <td className="whitespace-nowrap px-2 py-1">{shortDateTime(read.createdAt, true)}</td>
              <td className="whitespace-nowrap px-2 py-1 font-mono">{read.ip}</td>
              <td className="px-2 py-1 uppercase">{read.format}</td>
              <td className="px-2 py-1">{read.ok ? read.items : <span className="text-red-600 dark:text-red-400">{tx('refused')}</span>}</td>
              <td className="max-w-[18rem] truncate px-2 py-1 text-gray-500" title={read.userAgent}>
                {read.userAgent || '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const PartnerCard: React.FC<{ partner: FeedPartner; onChanged: () => void }> = ({ partner, onChanged }) => {
  const [name, setName] = useState(partner.name)
  const [busy, setBusy] = useState(false)
  const [reads, setReads] = useState<FeedRead[] | null>(null)
  const [showReads, setShowReads] = useState(false)
  useEffect(() => setName(partner.name), [partner.name])
  useEffect(() => {
    if (!showReads) return
    setReads(null)
    FeedAPI.reads(partner.id).then(setReads).catch(() => setReads([]))
  }, [showReads, partner.id, partner.accessCount])

  const run = async (action: () => Promise<unknown>, done: string, fallback: string) => {
    setBusy(true)
    try {
      await action()
      toast(done, { type: 'success', autoClose: 2000 })
      onChanged()
    } catch (error) {
      toast(problem(error, fallback), { type: 'error', autoClose: 3500 })
    }
    setBusy(false)
  }

  return (
    <div className="space-y-3 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex flex-wrap items-center gap-3">
        <TextInput className="min-w-[12rem] flex-1" value={name} maxLength={120} onChange={(e) => setName(e.target.value)} />
        {name.trim() !== partner.name && (
          <Button size="sm" color="purple" disabled={busy || !name.trim()} onClick={() => run(() => FeedAPI.update(partner.id, { name: name.trim() }), tx('Saved'), 'Not saved')}>
            {tx('Save')}
          </Button>
        )}
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            partner.active
              ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'
              : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
          }`}
        >
          {partner.active ? tx('Feed on') : tx('Feed off')}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        <ToggleSwitch
          checked={partner.active}
          disabled={busy}
          label={tx('Can read the feed')}
          onChange={(active) => run(() => FeedAPI.update(partner.id, { active }), active ? tx('Feed on') : tx('Feed off'), 'Not saved')}
        />
        <ToggleSwitch
          checked={partner.onlyInStock}
          disabled={busy}
          label={tx('Only products in stock')}
          onChange={(onlyInStock) => run(() => FeedAPI.update(partner.id, { onlyInStock }), tx('Saved'), 'Not saved')}
        />
      </div>

      <div className="space-y-1.5">
        <LinkRow label="XML" url={feedUrl(partner, 'xml')} active={partner.active} />
        <LinkRow label="JSON" url={feedUrl(partner, 'json')} active={partner.active} />
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400">
        {partner.lastAccessAt
          ? tx('Last read {when} · read {count} times in total', { when: shortDateTime(partner.lastAccessAt, true), count: partner.accessCount })
          : tx('Not read yet')}
      </p>

      <div>
        <button type="button" className="text-sm font-medium text-purple-700 hover:underline dark:text-purple-300" onClick={() => setShowReads((v) => !v)}>
          {showReads ? tx('Hide the reads') : tx('Show the reads (time and IP address)')}
        </button>
        {showReads && (
          <div className="mt-2">
            <ReadsTable reads={reads} empty={tx('Not read yet')} />
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          size="xs"
          color="warning"
          disabled={busy}
          onClick={() =>
            window.confirm(tx('Make a new key for {name}? The old links stop working at once and you send them the new ones.', { name: partner.name })) &&
            run(() => FeedAPI.newKey(partner.id), tx('New key made'), 'Not saved')
          }
        >
          {tx('New key')}
        </Button>
        <Button
          size="xs"
          color="failure"
          disabled={busy}
          onClick={() =>
            window.confirm(tx('Remove {name}? Its links stop working at once.', { name: partner.name })) &&
            run(() => FeedAPI.remove(partner.id), tx('Partner removed'), 'Not saved')
          }
        >
          {tx('Remove partner')}
        </Button>
      </div>
    </div>
  )
}

/** Tries with a key that does not exist, to see whether someone guesses. */
const WrongKeys = () => {
  const [open, setOpen] = useState(false)
  const [reads, setReads] = useState<FeedRead[] | null>(null)
  useEffect(() => {
    if (open) FeedAPI.wrongKeys().then(setReads).catch(() => setReads([]))
  }, [open])
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <button type="button" className="text-sm font-medium text-purple-700 hover:underline dark:text-purple-300" onClick={() => setOpen((v) => !v)}>
        {open ? tx('Hide the tries with a wrong key') : tx('Tries with a wrong key')}
      </button>
      {open && (
        <div className="mt-2">
          <ReadsTable reads={reads} empty={tx('None.')} />
        </div>
      )}
    </div>
  )
}

/**
 * Products → Product feed: the shops that may read our catalog (e.g. svex.ba),
 * each with its own key and links, switched on or off here.
 */
const FeedPartners = () => {
  const { currentUser } = useCurrentUserStore()
  if (currentUser && !canSeeFeed(currentUser.email)) {
    return <p className="p-6 text-sm text-gray-500 dark:text-gray-400">{tx('Only admin@3dpartshop.com can see the product feed.')}</p>
  }
  if (!currentUser) return null
  return <FeedPartnersPage />
}

const FeedPartnersPage = () => {
  const [partners, setPartners] = useState<FeedPartner[]>([])
  const [counts, setCounts] = useState<{ inStock: number; all: number } | null>(null)
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [creating, setCreating] = useState(false)

  const load = useCallback(async () => {
    try {
      const data = await FeedAPI.list()
      setPartners(data?.partners ?? [])
      setCounts(data?.counts ?? null)
    } catch (error) {
      toast(problem(error, 'The partners could not be loaded'), { type: 'error', autoClose: 3500 })
    }
    setLoading(false)
  }, [])
  useEffect(() => {
    load()
  }, [load])

  const create = async () => {
    if (!name.trim()) return
    setCreating(true)
    try {
      await FeedAPI.create(name.trim())
      setName('')
      toast(tx('Partner added'), { type: 'success', autoClose: 2000 })
      await load()
    } catch (error) {
      toast(problem(error, 'Not saved'), { type: 'error', autoClose: 3500 })
    }
    setCreating(false)
  }

  return (
    <div className="w-full overflow-y-auto p-4">
      <div className="mx-auto max-w-4xl space-y-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">{tx('Product feed')}</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            {tx('Other shops (e.g. svex.ba) read our catalog with their own link: XML or JSON. They can only read it, nothing in the shop changes. Each partner has its own key; switch it off or make a new one at any time.')}
          </p>
        </div>

        {counts && (
          <div className="rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
            {tx('In the feed now: {all} published products, {inStock} of them in stock; the others can be ordered (availability on_order).', counts)}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-purple-200 bg-purple-50 p-3 dark:border-purple-800 dark:bg-purple-900/20">
          <TextInput
            className="min-w-[14rem] flex-1"
            placeholder={tx('Name of the partner, e.g. svex.ba')}
            value={name}
            maxLength={120}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && create()}
          />
          <Button color="purple" size="sm" disabled={!name.trim() || creating} isProcessing={creating} onClick={create}>
            {tx('Add partner')}
          </Button>
        </div>

        {!loading && partners.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">{tx('No partner yet. Add one and send them its link.')}</p>
        )}
        {partners.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} onChanged={load} />
        ))}

        <WrongKeys />

        <div className="space-y-2 rounded-lg border border-gray-200 bg-white p-4 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
          <h2 className="font-semibold text-gray-900 dark:text-white">{tx('What the partner gets')}</h2>
          <p>
            {tx('For each product: our id, category, name, retail price with VAT (MPC) and the sale price while a sale is on, brand, code, availability (in_stock or on_order: not in stock, can still be ordered), pictures, specifications, description, link to the product and when it last changed (lastUpdated).')}
          </p>
          <p>
            {tx('Never: stock counts, purchase prices, suppliers, customers or orders. Only what the site already shows to everyone.')}
          </p>
          <p>
            {tx('For the partner: read the whole feed once a day; a product that is not in it any more is not sold any more. Adding &updatedSince=<time> gives only what changed after that time. At most 60 reads an hour per key.')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default FeedPartners
