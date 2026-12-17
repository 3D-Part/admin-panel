'use client'
import { tx } from '@/shared/i18n'

import React from 'react'
import { Button, Label, TextInput, Textarea } from 'flowbite-react'
import { HiOutlineTrash, HiPlus, HiArrowUp } from 'react-icons/hi'

/**
 * The "Povežite se sa 3D Part timom" block on the home page (settings
 * `contactSection`): title, text, button and contact lines added at will.
 */
export type ContactItem = { id: string; label: string; value: string; link: string }
export type ContactSection = { title: string; text: string; buttonLabel: string; items: ContactItem[] }

export const DEFAULT_CONTACT_SECTION: ContactSection = {
  title: 'Povežite se sa 3D Part timom',
  text:
    '3D Part je vaš izbor za sve vrste 3D printanih dijelova i pribora! Naš je cilj pružiti vam **iznimnu kvalitetu proizvoda i usluga**, kako bismo zadovoljili sve vaše potrebe u 3D printanju. Ako imate pitanja, prijedloge ili trebate tehničku podršku, naš stručni tim je uvijek spreman pomoći.\n\n' +
    'Slobodno nas kontaktirajte putem e-maila, telefona ili društvenih mreža, a mi ćemo vam se rado obratiti u najkraćem mogućem roku. Bez obzira na vaše potrebe, možete računati na našu podršku i stručnost.',
  buttonLabel: 'Kontaktirajte nas',
  items: [],
}

const MAX_ITEMS = 12
const LINK = /^(\/(?!\/)\S*|https?:\/\/\S+|mailto:\S+|tel:[+\d\s/()-]+)$/

export const readContactSection = (settings: any): ContactSection => {
  const saved = settings?.contactSection
  return saved && typeof saved === 'object' && saved.title
    ? { ...DEFAULT_CONTACT_SECTION, ...saved, items: Array.isArray(saved.items) ? saved.items : [] }
    : DEFAULT_CONTACT_SECTION
}

/** Why the block cannot be saved, or null. */
export const contactSectionProblem = (section: ContactSection) => {
  if (!section.title.trim()) return 'The contact block needs a title.'
  if (section.items.some((item) => !item.value.trim())) return 'Every contact line needs a value.'
  if (section.items.some((item) => item.link.trim() && !LINK.test(item.link.trim())))
    return 'A contact line has an invalid link: tel:, mailto:, /... or https://...'
  return null
}

export const contactSectionSettings = (section: ContactSection): ContactSection => ({
  title: section.title.trim(),
  text: section.text.trim(),
  buttonLabel: section.buttonLabel.trim(),
  items: section.items.map((item) => ({
    id: item.id,
    label: item.label.trim(),
    value: item.value.trim(),
    link: item.link.trim(),
  })),
})

// ready-made lines, the link filled in from the value
const PRESETS: { label: string; link: (value: string) => string; placeholder: string }[] = [
  { label: 'Telefon', link: (v) => `tel:${v.replace(/[^\d+]/g, '')}`, placeholder: '+387 66 684 675' },
  { label: 'E-mail', link: (v) => `mailto:${v}`, placeholder: 'info@3dpartshop.com' },
  { label: 'Instagram', link: () => 'https://instagram.com/', placeholder: '@3dpartshop' },
  { label: 'Adresa', link: () => '', placeholder: 'Blagoja Parovića 108, Banja Luka' },
]

const newId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

const withBold = (paragraph: string) =>
  paragraph.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <b key={i}>{part.slice(2, -2)}</b>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  )

const ContactSectionSettings: React.FC<{
  value: ContactSection
  onChange: (next: ContactSection) => void
}> = ({ value, onChange }) => {
  const set = (patch: Partial<ContactSection>) => onChange({ ...value, ...patch })
  const setItem = (index: number, patch: Partial<ContactItem>) =>
    set({ items: value.items.map((item, i) => (i === index ? { ...item, ...patch } : item)) })
  const addItem = (label = '') => set({ items: [...value.items, { id: newId(), label, value: '', link: '' }] })
  const removeItem = (index: number) => set({ items: value.items.filter((_, i) => i !== index) })
  const moveUp = (index: number) => {
    if (index === 0) return
    const items = [...value.items]
    ;[items[index - 1], items[index]] = [items[index], items[index - 1]]
    set({ items })
  }
  const full = value.items.length >= MAX_ITEMS

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="space-y-4">
        <div>
          <Label htmlFor="contact-title" value={tx('Title')} />
          <TextInput id="contact-title" value={value.title} maxLength={80} onChange={(e) => set({ title: e.target.value })} />
        </div>
        <div>
          <Label htmlFor="contact-text" value={tx('Text')} />
          <Textarea
            id="contact-text"
            rows={7}
            maxLength={2000}
            value={value.text}
            onChange={(e) => set({ text: e.target.value })}
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {tx('An empty line starts a new paragraph, **text** is bold.')}
          </p>
        </div>
        <div>
          <Label htmlFor="contact-button" value={tx('Button text')} />
          <TextInput
            id="contact-button"
            value={value.buttonLabel}
            maxLength={30}
            placeholder="Kontaktirajte nas"
            onChange={(e) => set({ buttonLabel: e.target.value })}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">{tx('Contact lines')}</h3>
          {value.items.length === 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{tx('No contact lines yet, the block shows only the text.')}</p>
          )}
          {value.items.map((item, index) => {
            const preset = PRESETS.find((p) => p.label === item.label)
            return (
              <div key={item.id} className="grid gap-2 rounded-lg border border-gray-200 p-3 dark:border-gray-700 sm:grid-cols-[1fr_1.5fr_1.5fr_auto]">
                <TextInput
                  sizing="sm"
                  value={item.label}
                  maxLength={40}
                  placeholder={tx('Label')}
                  onChange={(e) => setItem(index, { label: e.target.value })}
                />
                <TextInput
                  sizing="sm"
                  value={item.value}
                  maxLength={120}
                  placeholder={preset?.placeholder ?? tx('Value')}
                  onChange={(e) => setItem(index, { value: e.target.value })}
                  onBlur={() => {
                    if (preset && !item.link && item.value.trim()) setItem(index, { link: preset.link(item.value.trim()) })
                  }}
                />
                <TextInput
                  sizing="sm"
                  value={item.link}
                  placeholder="tel:, mailto:, https://..."
                  onChange={(e) => setItem(index, { link: e.target.value })}
                />
                <div className="flex gap-1">
                  <Button size="xs" color="gray" disabled={index === 0} onClick={() => moveUp(index)} title={tx('Move up')}>
                    <HiArrowUp />
                  </Button>
                  <Button size="xs" color="failure" onClick={() => removeItem(index)} title={tx('Remove')}>
                    <HiOutlineTrash />
                  </Button>
                </div>
              </div>
            )
          })}
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <Button key={preset.label} size="xs" color="light" disabled={full} onClick={() => addItem(preset.label)}>
                <HiPlus className="mr-1" /> {preset.label}
              </Button>
            ))}
            <Button size="xs" color="gray" disabled={full} onClick={() => addItem()}>
              <HiPlus className="mr-1" /> {tx('Other line')}
            </Button>
          </div>
        </div>

        <Button size="xs" color="gray" onClick={() => onChange(DEFAULT_CONTACT_SECTION)}>
          {tx('Back to the original text')}
        </Button>
      </div>

      {/* roughly how the site shows it */}
      <div>
        <Label value={tx('Preview')} />
        <div className="mt-1 rounded-lg bg-gradient-to-r from-[rgba(36,99,235,0.69)] to-[#101010] p-6 text-white">
          <div className="mb-4 text-2xl font-bold">{value.title}</div>
          {value.text
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean)
            .map((p, i) => (
              <p key={i} className={`text-sm ${i ? 'mt-3' : ''}`}>
                {withBold(p)}
              </p>
            ))}
          {value.items.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {value.items.map((item) => (
                <li key={item.id} className="rounded-lg bg-white/10 px-3 py-2 text-xs">
                  {item.label && <span className="text-gray-300">{item.label}: </span>}
                  <span className={`font-semibold ${item.link ? 'underline' : ''}`}>{item.value || '…'}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-5 w-fit rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold">
            {value.buttonLabel || 'Kontaktirajte nas'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactSectionSettings
