'use client'

import React, { useMemo, useState } from 'react'
import { HiOutlineExclamation, HiOutlineSearch } from 'react-icons/hi'
import { useLanguageStore } from '@/shared/i18n'
import { GUIDE, GuideSection } from './guideContent'

const TEXT = {
  sr: {
    title: 'Uputstvo',
    intro: 'Kako radi admin, korak po korak. Klikni naslov u sadržaju ili potraži riječ (npr. predračun, akcija, lozinka).',
    search: 'Pretraži uputstvo',
    contents: 'Sadržaj',
    how: 'Kako',
    watch: 'Pazi',
    none: 'Ništa ne odgovara pretrazi.',
  },
  en: {
    title: 'Guide',
    intro: 'How the admin works, step by step. Click a title in the contents or search for a word (e.g. proforma, sale, password).',
    search: 'Search the guide',
    contents: 'Contents',
    how: 'How to',
    watch: 'Watch out',
    none: 'Nothing matches the search.',
  },
}

const URL_PATTERN = /(https?:\/\/[^\s)]+)/g

// addresses in the guide open in a new tab
const withLinks = (line: string) =>
  line.split(URL_PATTERN).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={part} target="_blank" rel="noreferrer" className="break-all text-purple-700 underline dark:text-purple-300">
        {part}
      </a>
    ) : (
      part
    )
  )

const sectionText = (section: GuideSection) =>
  [
    section.title,
    ...section.what,
    ...(section.tasks ?? []).flatMap((task) => [task.title, ...task.steps]),
    ...(section.notes ?? []),
  ]
    .join(' ')
    .toLowerCase()

const Guide = () => {
  // the language switch in the header covers the guide as well
  const language = useLanguageStore((state) => state.language)
  const text = TEXT[language]
  const [query, setQuery] = useState('')

  const sections = GUIDE[language]
  const shown = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return words.length ? sections.filter((section) => words.every((word) => sectionText(section).includes(word))) : sections
  }, [sections, query])

  return (
    <div className="w-full h-full overflow-y-auto p-4">
      <div className="mx-auto max-w-4xl space-y-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{text.title}</h2>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{text.intro}</p>
        </div>

        <div className="relative">
          <HiOutlineSearch className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={text.search}
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm text-gray-900 focus:border-purple-500 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />
        </div>

        {!query && (
          <nav className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <p className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">{text.contents}</p>
            <ol className="grid list-decimal gap-x-6 gap-y-1 pl-5 text-sm text-purple-700 dark:text-purple-300 sm:grid-cols-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#guide-${section.id}`} className="hover:underline">
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {shown.length === 0 && <p className="text-sm text-gray-500">{text.none}</p>}

        {shown.map((section) => (
          <section
            key={section.id}
            id={`guide-${section.id}`}
            className="scroll-mt-4 rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{section.title}</h3>
            <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {section.what.map((line) => (
                <p key={line}>{withLinks(line)}</p>
              ))}
            </div>

            {section.tasks?.map((task) => (
              <div key={task.title} className="mt-4">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {text.how}: {task.title.charAt(0).toLowerCase() + task.title.slice(1)}
                </p>
                <ol className="mt-1.5 list-decimal space-y-1 pl-6 text-sm leading-relaxed text-gray-700 marker:font-semibold marker:text-purple-600 dark:text-gray-300 dark:marker:text-purple-400">
                  {task.steps.map((step) => (
                    <li key={step}>{withLinks(step)}</li>
                  ))}
                </ol>
              </div>
            ))}

            {section.notes && section.notes.length > 0 && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-900/20">
                <p className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-amber-900 dark:text-amber-200">
                  <HiOutlineExclamation className="h-4 w-4" />
                  {text.watch}
                </p>
                <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-amber-900 dark:text-amber-100">
                  {section.notes.map((note) => (
                    <li key={note}>{withLinks(note)}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}

export default Guide
