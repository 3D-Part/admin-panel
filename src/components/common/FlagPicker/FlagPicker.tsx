'use client'
import { tx } from '@/shared/i18n'

import React, { useEffect, useRef, useState } from 'react'
import { HiChevronDown } from 'react-icons/hi'
import { CUSTOMER_FLAG_COLORS, CustomerFlagType } from '@/shared/helpers/customerFlags'

/**
 * Next to the sorting, while the list is sorted by a flag: which flags go
 * first. Every flag starts ticked (the plain flag sort); unticking leaves a
 * flag with the others after the ticked ones, Clear all unticks every one.
 * `picked` null means all ticked.
 */
const FlagPicker: React.FC<{
  types: CustomerFlagType[]
  picked: string[] | null
  onChange: (picked: string[] | null) => void
  label: string
}> = ({ types, picked, onChange, label }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const ticked = picked ?? types.map((type) => type.id)
  const all = ticked.length === types.length

  useEffect(() => {
    if (!open) return
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  const toggle = (id: string) => {
    const next = ticked.includes(id) ? ticked.filter((x) => x !== id) : [...ticked, id]
    // every flag ticked is the plain sort again
    onChange(next.length === types.length ? null : next)
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
      >
        {label}:{' '}
        <span className="text-cyan-600 dark:text-cyan-400">
          {all ? tx('all') : ticked.length === 0 ? tx('none') : `${ticked.length}/${types.length}`}
        </span>
        <HiChevronDown className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-1 w-64 rounded-lg border border-gray-200 bg-white p-2 shadow-lg dark:border-gray-700 dark:bg-gray-800">
          <p className="px-2 pb-1 text-xs text-gray-500 dark:text-gray-400">{tx('The ticked ones first, then the rest')}</p>
          {types.map((type) => (
            <label
              key={type.id}
              className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <input
                type="checkbox"
                checked={ticked.includes(type.id)}
                onChange={() => toggle(type.id)}
                className="h-4 w-4 rounded border-gray-300 text-cyan-600"
              />
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${CUSTOMER_FLAG_COLORS[type.color]?.dot ?? 'bg-gray-400'}`} />
              <span className="text-gray-900 dark:text-white">{type.label}</span>
            </label>
          ))}
          <div className="mt-1 flex justify-between border-t border-gray-200 px-2 pt-2 text-sm dark:border-gray-700">
            <button type="button" disabled={all} onClick={() => onChange(null)} className="text-cyan-600 hover:underline disabled:opacity-40 dark:text-cyan-400">
              {tx('Tick all')}
            </button>
            <button type="button" disabled={ticked.length === 0} onClick={() => onChange([])} className="text-red-600 hover:underline disabled:opacity-40 dark:text-red-400">
              {tx('Clear all')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default FlagPicker
