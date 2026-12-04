'use client'
import { tx } from '@/shared/i18n'

import React from 'react'
import { Checkbox, Label } from 'flowbite-react'

/**
 * A code that counts on the customer's first order only. The newest such code
 * is the welcome code a logged in customer gets for saying yes to the shop's
 * e-mails (made as DOBRODOSLI5, 5%, if there is none yet).
 */
const FirstOrderOnly: React.FC<{
  value: boolean
  onChange: (value: boolean) => void
}> = ({ value, onChange }) => (
  <div className="w-full">
    <div className="flex items-center gap-2">
      <Checkbox
        id="firstOrderOnly"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
      />
      <Label htmlFor="firstOrderOnly" value={tx('First order only')} />
    </div>
    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
      {tx(
        'Counts only on the customer’s first order. The newest such code is the welcome code a customer gets for saying yes to the shop’s e-mails.'
      )}
    </p>
  </div>
)

export default FirstOrderOnly
