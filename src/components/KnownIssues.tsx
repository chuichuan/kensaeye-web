import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  KNOWN_ISSUE_SEVERITIES,
  affectedLabels,
  countKnownIssuesBySeverity,
  getDownloadHighlightIssues,
  knownIssues,
  knownIssuesCopy,
  severityLabels,
  statusLabels,
  type KnownIssue,
  type KnownIssueSeverity,
  type KnownIssueStatus,
} from '../content/knownIssues'
import { useLocale } from '../i18n/LocaleContext'

type StatusFilter = 'all' | KnownIssueStatus
type SortMode = 'severity' | 'id'

function SeverityBadge({ severity }: { severity: KnownIssueSeverity }) {
  const { t } = useLocale()
  return (
    <span className={`severity-badge severity-${severity}`}>{t(severityLabels[severity])}</span>
  )
}

function StatusBadge({ status }: { status: KnownIssueStatus }) {
  const { t } = useLocale()
  return <span className={`status-badge status-${status}`}>{t(statusLabels[status])}</span>
}

function IssueCard({ issue }: { issue: KnownIssue }) {
  const { locale, t } = useLocale()
  const workaroundSep = locale === 'en' ? ': ' : '：'
  return (
    <article
      className={issue.status === 'fixed' ? 'card known-issue is-fixed' : 'card known-issue'}
      id={issue.id}
    >
      <div className="known-issue-meta">
        <code className="known-issue-id">{issue.id}</code>
        <SeverityBadge severity={issue.severity} />
        <StatusBadge status={issue.status} />
        {issue.fixedIn ? (
          <span className="mini-tag">
            {locale === 'en' ? `Fixed in ${issue.fixedIn}` : locale === 'ja' ? `${issue.fixedIn} で修正` : `已於 ${issue.fixedIn} 修正`}
          </span>
        ) : null}
        <span className="mini-tag">{t(issue.area)}</span>
        <span className="mini-tag">
          {t(knownIssuesCopy.affectedLabel)}: {t(affectedLabels[issue.affected])}
        </span>
      </div>
      <h3>{t(issue.title)}</h3>
      <p>{t(issue.text)}</p>
      <p className="note known-issue-workaround">
        <strong>
          {t(knownIssuesCopy.workaroundLabel)}
          {workaroundSep}
        </strong>
        {t(issue.workaround)}
      </p>
    </article>
  )
}

export function KnownIssuesSection() {
  const { t } = useLocale()
  const [severity, setSeverity] = useState<KnownIssueSeverity | 'all'>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [sort, setSort] = useState<SortMode>('severity')

  const visible = useMemo(() => {
    const filtered = knownIssues.filter((issue) => {
      if (severity !== 'all' && issue.severity !== severity) return false
      if (status !== 'all' && issue.status !== status) return false
      return true
    })
    return [...filtered].sort((a, b) => {
      if (sort === 'id') return a.id.localeCompare(b.id)
      const severityDelta =
        KNOWN_ISSUE_SEVERITIES.indexOf(a.severity) - KNOWN_ISSUE_SEVERITIES.indexOf(b.severity)
      return severityDelta !== 0 ? severityDelta : a.id.localeCompare(b.id)
    })
  }, [severity, status, sort])

  const grouped = useMemo(() => {
    if (sort !== 'severity') return null
    return KNOWN_ISSUE_SEVERITIES.map((level) => ({
      level,
      items: visible.filter((issue) => issue.severity === level),
    })).filter((group) => group.items.length > 0)
  }, [sort, visible])

  return (
    <section className="section known-issues" id="known-issues">
      <h2>{t(knownIssuesCopy.title)}</h2>
      <p className="section-lead">{t(knownIssuesCopy.intro)}</p>
      <p className="muted known-issues-updated">{t(knownIssuesCopy.lastUpdated)}</p>

      <div className="known-issues-toolbar">
        <div className="tags" role="group" aria-label={t(knownIssuesCopy.severityLabel)}>
          <button
            type="button"
            className={severity === 'all' ? 'chip active' : 'chip'}
            onClick={() => setSeverity('all')}
          >
            {t(knownIssuesCopy.filterAll)}
          </button>
          {KNOWN_ISSUE_SEVERITIES.map((level) => (
            <button
              key={level}
              type="button"
              className={severity === level ? 'chip active' : 'chip'}
              onClick={() => setSeverity(level)}
            >
              {t(severityLabels[level])}
            </button>
          ))}
        </div>
        <div className="tags" role="group" aria-label={t(knownIssuesCopy.statusLabel)}>
          {(
            [
              ['all', knownIssuesCopy.filterAll],
              ['open', knownIssuesCopy.filterOpen],
              ['fixed', knownIssuesCopy.filterFixed],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={status === value ? 'chip active' : 'chip'}
              onClick={() => setStatus(value)}
            >
              {t(label)}
            </button>
          ))}
        </div>
        <label className="known-issues-sort">
          <span>{t(knownIssuesCopy.sortLabel)}</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
            <option value="severity">{t(knownIssuesCopy.sortSeverity)}</option>
            <option value="id">{t(knownIssuesCopy.sortId)}</option>
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="empty">{t(knownIssuesCopy.empty)}</div>
      ) : grouped ? (
        grouped.map((group) => (
          <div className="known-issue-group" key={group.level}>
            <h3 className="known-issue-group-title">
              <SeverityBadge severity={group.level} />
              <span>
                {t(severityLabels[group.level])} · {group.items.length}
              </span>
            </h3>
            <div className="known-issue-list">
              {group.items.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="known-issue-list">
          {visible.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      )}
    </section>
  )
}

export function KnownIssuesDownloadBox() {
  const { t } = useLocale()
  const openCounts = countKnownIssuesBySeverity(knownIssues, 'open')
  const fixedCounts = countKnownIssuesBySeverity(knownIssues, 'fixed')
  const highlights = getDownloadHighlightIssues()
  const openTotal = KNOWN_ISSUE_SEVERITIES.reduce((sum, level) => sum + openCounts[level], 0)
  const fixedTotal = KNOWN_ISSUE_SEVERITIES.reduce((sum, level) => sum + fixedCounts[level], 0)

  return (
    <section className="section">
      <article className="card known-issues-download">
        <h2>{t(knownIssuesCopy.downloadTitle)}</h2>
        <p>{t(knownIssuesCopy.downloadLead)}</p>
        <p className="muted">{t(knownIssuesCopy.lastUpdated)}</p>
        <div className="known-issues-counts">
          {KNOWN_ISSUE_SEVERITIES.map((level) => (
            <div className={`known-issues-count severity-${level}`} key={level}>
              <strong>{openCounts[level]}</strong>
              <span>{t(severityLabels[level])}</span>
            </div>
          ))}
        </div>
        <p className="muted">
          {openTotal} {t(knownIssuesCopy.openCount)}
          {fixedTotal > 0 ? ` · ${fixedTotal} ${t(knownIssuesCopy.fixedCount)}` : ''}
        </p>
        <h3>{t(knownIssuesCopy.highlightLabel)}</h3>
        <ul className="known-issues-highlights">
          {highlights.map((issue) => (
            <li key={issue.id}>
              <Link to={`/support#${issue.id}`}>
                <code>{issue.id}</code>
              </Link>{' '}
              <SeverityBadge severity={issue.severity} />{' '}
              {issue.status === 'fixed' ? <StatusBadge status={issue.status} /> : null}{' '}
              {t(issue.title)}
            </li>
          ))}
        </ul>
        <div className="card-actions">
          <Link className="btn btn-primary" to="/support#known-issues">
            {t(knownIssuesCopy.downloadLink)}
          </Link>
        </div>
      </article>
    </section>
  )
}
