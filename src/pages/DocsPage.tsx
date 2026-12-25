import { useMemo, useState } from 'react'
import { docSections, docsIntro, type DocSection } from '../content/docs'
import { useLocale } from '../i18n/LocaleContext'
import { ui } from '../i18n/ui'
import { joinSearchText, matchesQuery } from '../lib/search'

function sectionText(section: DocSection) {
  const locales = ['zh-TW', 'ja', 'en'] as const
  const blockText = section.blocks.flatMap((block) => {
    if (block.type === 'code') return [block.text]
    if (block.type === 'ul' || block.type === 'ol') {
      return locales.flatMap((locale) => block.items[locale])
    }
    return locales.map((locale) => block.text[locale])
  })
  return joinSearchText([
    ...locales.map((locale) => section.title[locale]),
    ...locales.map((locale) => section.summary[locale]),
    ...locales.flatMap((locale) => section.tags[locale]),
    blockText,
  ])
}

export function DocsPage() {
  const { t } = useLocale()
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () => docSections.filter((section) => matchesQuery(sectionText(section), query)),
    [query],
  )

  return (
    <div className="wrap">
      <section className="page-hero">
        <div className="kicker">Docs</div>
        <h1>{t(docsIntro.title)}</h1>
        <p className="lead">{t(docsIntro.lead)}</p>
      </section>
      <div className="toolbar">
        <input
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t(ui.searchPlaceholder)}
          aria-label={t(ui.searchPlaceholder)}
        />
        <span className="muted">
          {visible.length} {t(ui.searchResults)}
        </span>
      </div>
      <div className="docs-layout">
        <nav className="toc" aria-label={t(ui.onThisPage)}>
          <strong>{t(ui.onThisPage)}</strong>
          {visible.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {t(section.title)}
            </a>
          ))}
        </nav>
        <div>
          {visible.length === 0 ? (
            <div className="empty">{t(ui.searchEmpty)}</div>
          ) : (
            visible.map((section) => (
              <article className="doc-section" id={section.id} key={section.id} style={{ marginBottom: 16 }}>
                <div className="meta">
                  {t(section.tags).map((tag) => (
                    <span className="mini-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h2>{t(section.title)}</h2>
                <p className="muted">{t(section.summary)}</p>
                {section.blocks.map((block, index) => {
                  if (block.type === 'p') return <p key={index}>{t(block.text)}</p>
                  if (block.type === 'h') return <h3 key={index}>{t(block.text)}</h3>
                  if (block.type === 'note')
                    return (
                      <p className="note" key={index}>
                        {t(block.text)}
                      </p>
                    )
                  if (block.type === 'code')
                    return (
                      <pre className="code" key={index}>
                        {block.text}
                      </pre>
                    )
                  const List = block.type === 'ol' ? 'ol' : 'ul'
                  return (
                    <List key={index}>
                      {t(block.items).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </List>
                  )
                })}
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
