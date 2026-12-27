import { Link } from 'react-router-dom'
import { productCopy } from '../content/product'
import { useLocale } from '../i18n/LocaleContext'

export function ProductPage() {
  const { t } = useLocale()

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-grid">
          <div>
            <div className="kicker">{t(productCopy.kicker)}</div>
            <h1>{t(productCopy.title)}</h1>
            <p className="lead">{t(productCopy.subtitle)}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/docs">
                {t(productCopy.ctaDocs)}
              </Link>
              <Link className="btn btn-secondary" to="/dl">
                {t(productCopy.ctaDl)}
              </Link>
              <Link className="btn btn-ghost" to="/wiki">
                {t(productCopy.ctaWiki)}
              </Link>
            </div>
          </div>
          <aside className="optical-panel" aria-hidden="true">
            <div className="viewfinder">
              <div className="crosshair" />
            </div>
            <div className="status-row">
              <span className="pill ok">OK</span>
              <span className="pill ng">NG</span>
            </div>
            <p className="bseq">
              <strong>{t(productCopy.bseqBadge)}</strong>
              <br />
              {t(productCopy.bseqLine)}
            </p>
          </aside>
        </div>
        <div className="stats">
          {productCopy.stats.map((stat) => (
            <div className="stat" key={t(stat.label)}>
              <strong>{t(stat.value)}</strong>
              <span>{t(stat.label)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t(productCopy.engineTitle)}</h2>
        <p className="section-lead">{t(productCopy.engineLead)}</p>
        <div className="grid-2">
          {productCopy.enginePoints.map((item) => (
            <article className="card" key={t(item.title)}>
              <h3>{t(item.title)}</h3>
              <p>{t(item.body)}</p>
            </article>
          ))}
        </div>
        <article className="card bench-card">
          <h3>{t(productCopy.benchTitle)}</h3>
          <p>{t(productCopy.benchLead)}</p>
          <p>
            <strong>{t(productCopy.benchProgress)}</strong>
          </p>
          <p className="muted bench-scroll-hint">{t(productCopy.benchScrollHint)}</p>
          <div className="table-wrap">
            <table className="bench-table">
              <thead>
                <tr>
                  <th>{t(productCopy.benchHeaders.dataset)}</th>
                  <th>{t(productCopy.benchHeaders.resolution)}</th>
                  <th>{t(productCopy.benchHeaders.accuracy)}</th>
                  <th>{t(productCopy.benchHeaders.p50)}</th>
                  <th>{t(productCopy.benchHeaders.train)}</th>
                </tr>
              </thead>
              <tbody>
                {productCopy.benchRows.map((row) => (
                  <tr key={row.dataset}>
                    <td>
                      <code>{row.dataset}</code>
                    </td>
                    <td>{row.resolution}</td>
                    <td>{t(row.accuracy)}</td>
                    <td>{row.p50}</td>
                    <td>{t(row.train)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>{t(productCopy.sweepTitle)}</h3>
          <div className="table-wrap">
            <table className="bench-table">
              <thead>
                <tr>
                  <th>{t(productCopy.sweepHeaders.dataset)}</th>
                  <th>{t(productCopy.sweepHeaders.strictness)}</th>
                  <th>{t(productCopy.sweepHeaders.accuracy)}</th>
                  <th>{t(productCopy.sweepHeaders.miss)}</th>
                  <th>{t(productCopy.sweepHeaders.frr)}</th>
                </tr>
              </thead>
              <tbody>
                {productCopy.sweepRows.map((row) => (
                  <tr key={row.dataset}>
                    <td>
                      <code>{row.dataset}</code>
                    </td>
                    <td>{row.strictness}</td>
                    <td>{row.accuracy}</td>
                    <td>{row.miss}</td>
                    <td>{row.frr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">{t(productCopy.benchNote)}</p>
        </article>
      </section>

      <section className="section">
        <h2>{t(productCopy.advantagesTitle)}</h2>
        <div className="grid-3">
          {productCopy.advantages.map((item) => (
            <article className="card" key={t(item.title)}>
              <h3>{t(item.title)}</h3>
              <p>{t(item.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t(productCopy.factoryTitle)}</h2>
        <p className="section-lead">{t(productCopy.factoryLead)}</p>
        <div className="grid-3">
          {productCopy.factory.map((item) => (
            <article className="card" key={t(item.title)}>
              <h3>{t(item.title)}</h3>
              <p>{t(item.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t(productCopy.workflowTitle)}</h2>
        <div className="grid-4">
          {productCopy.steps.map((step) => (
            <article className="card" key={step.n}>
              <div className="kicker">{step.n}</div>
              <h3>{t(step.title)}</h3>
              <p>{t(step.body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t(productCopy.editionsTitle)}</h2>
        <p className="section-lead">{t(productCopy.editionsLead)}</p>
        <div className="grid-4" style={{ marginBottom: 16 }}>
          {productCopy.editionBlurbs.map((edition) => (
            <article className="card" key={edition.name}>
              <h3>{edition.name}</h3>
              <p className="muted">{t(edition.role)}</p>
            </article>
          ))}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t(productCopy.tableHeaders.feature)}</th>
                <th>{t(productCopy.tableHeaders.standard)}</th>
                <th>{t(productCopy.tableHeaders.plus)}</th>
                <th>{t(productCopy.tableHeaders.text)}</th>
                <th>{t(productCopy.tableHeaders.pro)}</th>
              </tr>
            </thead>
            <tbody>
              {productCopy.rows.map((row) => (
                <tr key={t(row.feature)}>
                  <td>{t(row.feature)}</td>
                  {(['standard', 'plus', 'text', 'pro'] as const).map((col) => (
                    <td key={col} className={row[col] ? 'yes' : 'no'}>
                      {row[col] ? t(productCopy.yes) : t(productCopy.no)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
