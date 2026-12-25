import { useMemo, useState } from 'react'
import { wikiArticles, wikiCategories, wikiIntro, type WikiCategory } from '../content/wiki'
import { useLocale } from '../i18n/LocaleContext'
import { ui } from '../i18n/ui'
import { joinSearchText, matchesQuery } from '../lib/search'

export function WikiPage() {
  const { t } = useLocale()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<WikiCategory | 'all'>('all')

  const visible = useMemo(() => {
    return wikiArticles.filter((article) => {
      if (category !== 'all' && article.category !== category) return false
      const locales = ['zh-TW', 'ja', 'en'] as const
      const haystack = joinSearchText([
        ...locales.map((item) => article.title[item]),
        ...locales.map((item) => article.summary[item]),
        ...locales.flatMap((item) => article.tags[item]),
        ...locales.flatMap((item) => article.body[item]),
      ])
      return matchesQuery(haystack, query)
    })
  }, [category, query])

  return (
    <div className="wrap">
      <section className="page-hero">
        <div className="kicker">Wiki</div>
        <h1>{t(wikiIntro.title)}</h1>
        <p className="lead">{t(wikiIntro.lead)}</p>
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
      <div className="tags" style={{ marginBottom: 16 }}>
        {wikiCategories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={category === item.id ? 'chip active' : 'chip'}
            onClick={() => setCategory(item.id)}
          >
            {t(item.label)}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="empty">{t(ui.searchEmpty)}</div>
      ) : (
        <div className="grid-2">
          {visible.map((article) => (
            <article className="article" id={article.id} key={article.id}>
              <div className="meta">
                {t(article.tags).map((tag) => (
                  <span className="mini-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <h3>{t(article.title)}</h3>
              <p className="muted">{t(article.summary)}</p>
              {t(article.body).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
