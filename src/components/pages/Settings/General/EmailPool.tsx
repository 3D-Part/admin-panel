'use client'
import { tx } from '@/shared/i18n'

import React, { useEffect, useState } from 'react'
import { Button, Spinner, TextInput } from 'flowbite-react'
import { toast } from 'react-toastify'
import { HiCheck, HiOutlineClipboardCopy, HiOutlineRefresh, HiX } from 'react-icons/hi'
import { BackofficeAPI } from '@/services'

const GROUP = 100

/**
 * Every e-mail address of the shop once (the registered customers and everyone
 * who ever ordered), in groups of 100 to copy and paste into the CC or Bcc of
 * an e-mail. New addresses join at the end, so the groups already copied stay
 * the same; the marks of the copied groups are kept in this browser.
 */
const EmailPool: React.FC = () => {
  const [emails, setEmails] = useState<string[] | null>(null)
  const [copied, setCopied] = useState<Record<string, boolean>>({})
  // left out of this list only: the customer and their orders stay
  const [excluded, setExcluded] = useState<string[]>([])
  const [toExclude, setToExclude] = useState('')
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setEmails(null)
    const data = await BackofficeAPI.getEmailPool()
    setEmails(data?.emails ?? [])
    setExcluded(data?.excluded ?? [])
  }

  const saveExcluded = async (next: string[]) => {
    setSaving(true)
    const saved = await BackofficeAPI.setEmailPoolExcluded(next)
    setSaving(false)
    if (!saved) {
      toast(tx('Could not save'), { type: 'error', autoClose: 2500 })
      return false
    }
    await load()
    return true
  }

  const exclude = async () => {
    const email = toExclude.trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast(tx('Not an e-mail address'), { type: 'error', autoClose: 2500 })
      return
    }
    if (excluded.includes(email)) {
      setToExclude('')
      return
    }
    if (await saveExcluded([...excluded, email])) {
      setToExclude('')
      toast(tx('{email} is left out of the list', { email }), { type: 'success', autoClose: 2500 })
    }
  }

  useEffect(() => {
    load()
    try {
      setCopied(JSON.parse(window.localStorage.getItem('emailPool.copied') || '{}'))
    } catch {
      // no marks kept in this browser
    }
  }, [])

  // a group is known by its first and last address, so it stays marked while new ones join after it
  const keyOf = (group: string[]) => `${group[0]}|${group[group.length - 1]}|${group.length}`

  const mark = (key: string, value: boolean) => {
    const next = { ...copied, [key]: value }
    setCopied(next)
    try {
      window.localStorage.setItem('emailPool.copied', JSON.stringify(next))
    } catch {
      // the marks last until the page is left
    }
  }

  const copy = async (group: string[]) => {
    try {
      await navigator.clipboard.writeText(group.join(', '))
      toast(tx('{count} addresses copied: paste them into CC or Bcc', { count: group.length }), {
        type: 'success',
        autoClose: 2500,
        hideProgressBar: true,
      })
      mark(keyOf(group), true)
    } catch {
      toast(tx('Could not copy'), { type: 'error', autoClose: 2500 })
    }
  }

  const groups: string[][] = []
  for (let i = 0; i < (emails?.length ?? 0); i += GROUP) groups.push(emails!.slice(i, i + GROUP))
  const doneCount = groups.filter((group) => copied[keyOf(group)]).length

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-700 dark:text-gray-300">
          {emails === null
            ? tx('Loading...')
            : tx('{count} addresses in {groups} groups of at most {size}; {done} copied', {
                count: emails.length,
                groups: groups.length,
                size: GROUP,
                done: doneCount,
              })}
        </p>
        <div className="flex gap-2">
          <Button size="xs" color="light" type="button" onClick={load} disabled={emails === null}>
            <HiOutlineRefresh className="mr-1 h-4 w-4" />
            {tx('Refresh')}
          </Button>
          {doneCount > 0 && (
            <Button
              size="xs"
              color="light"
              type="button"
              onClick={() => {
                setCopied({})
                try {
                  window.localStorage.removeItem('emailPool.copied')
                } catch {
                  // nothing kept
                }
              }}
            >
              {tx('Clear the marks')}
            </Button>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 p-3 dark:border-gray-700">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">{tx('Left out of this list')}</p>
        <p className="mb-2 text-xs text-gray-500 dark:text-gray-400">
          {tx('For someone who does not want to get the group e-mails. Only this list leaves them out: the customer, their orders and their order e-mails stay as they are.')}
        </p>
        {/* not a form: this sits inside the settings form, and a submit here would save the settings */}
        <div className="flex flex-wrap gap-2">
          <TextInput
            sizing="sm"
            type="email"
            value={toExclude}
            placeholder="ime@primjer.com"
            onChange={(e) => setToExclude(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                exclude()
              }
            }}
            className="min-w-[260px]"
          />
          <Button size="xs" color="failure" type="button" disabled={saving || !toExclude.trim()} onClick={exclude}>
            {tx('Leave out')}
          </Button>
        </div>
        {excluded.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {excluded.map((email) => (
              <span
                key={email}
                className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-800 dark:bg-gray-700 dark:text-gray-200"
              >
                {email}
                <button
                  type="button"
                  title={tx('Put back into the list')}
                  disabled={saving}
                  onClick={() => saveExcluded(excluded.filter((e) => e !== email))}
                  className="text-gray-500 hover:text-red-600"
                >
                  <HiX className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {emails === null && (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      )}

      <div className="space-y-3" data-testid="email-pool">
        {groups.map((group, i) => {
          const done = !!copied[keyOf(group)]
          return (
            <div
              key={keyOf(group)}
              className={`rounded-lg border p-3 ${
                done
                  ? 'border-green-300 bg-green-50 dark:border-green-700 dark:bg-green-900/20'
                  : 'border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                  {tx('Group {number}', { number: i + 1 })}
                  <span className="font-normal text-gray-500 dark:text-gray-400">
                    ({i * GROUP + 1}–{i * GROUP + group.length})
                  </span>
                  {done && (
                    <span className="flex items-center gap-1 text-xs font-medium text-green-700 dark:text-green-400">
                      <HiCheck className="h-4 w-4" />
                      {tx('Copied')}
                    </span>
                  )}
                </span>
                <div className="flex gap-2">
                  {done && (
                    <Button size="xs" color="light" type="button" onClick={() => mark(keyOf(group), false)}>
                      {tx('Unmark')}
                    </Button>
                  )}
                  <Button size="xs" color="purple" type="button" onClick={() => copy(group)}>
                    <HiOutlineClipboardCopy className="mr-1 h-4 w-4" />
                    {tx('Copy')}
                  </Button>
                </div>
              </div>
              <textarea
                readOnly
                value={group.join(', ')}
                rows={3}
                onFocus={(e) => e.target.select()}
                className="w-full resize-y rounded-md border border-gray-200 bg-gray-50 p-2 font-mono text-xs text-gray-700 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default EmailPool
