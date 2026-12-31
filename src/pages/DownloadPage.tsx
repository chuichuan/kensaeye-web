import { KnownIssuesDownloadBox } from '../components/KnownIssues'
import { hasDownloadUrl, siteConfig, type DownloadAsset } from '../config/site'
import { downloadCopy } from '../content/download'
import { useLocale } from '../i18n/LocaleContext'
import { ui } from '../i18n/ui'

function assetHref(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

function PackageCard({
  title,
  body,
  asset,
  showAccessNotes = false,
}: {
  title: string
  body: string
  asset: DownloadAsset
  showAccessNotes?: boolean
}) {
  const { t } = useLocale()
  const ready = hasDownloadUrl(asset)

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{body}</p>
      <p>
        {t(downloadCopy.fileLabel)}: <code>{asset.filename}</code>
      </p>
      {asset.sizeLabel ? (
        <p>
          {t(downloadCopy.sizeLabel)}: {asset.sizeLabel}
          {asset.sizeBytes ? ` (${asset.sizeBytes.toLocaleString('en-US')} bytes)` : ''}
        </p>
      ) : null}
      <p className="checksum">
        {t(downloadCopy.shaLabel)}: {asset.sha256 || t(ui.checksumPending)}
      </p>
      {showAccessNotes && ready ? (
        <>
          <p className="note">{t(downloadCopy.unsignedNote)}</p>
          <p className="note">{t(downloadCopy.accessNote)}</p>
        </>
      ) : null}
      <div className="card-actions">
        {ready ? (
          <a className="btn btn-primary" href={asset.url} target="_blank" rel="noreferrer">
            {t(ui.download)}
          </a>
        ) : (
          <>
            <span className="btn btn-primary disabled">{t(ui.comingSoon)}</span>
            <a className="btn btn-secondary" href={siteConfig.contact.inquiryUrl} target="_blank" rel="noreferrer">
              {t(ui.inquire)}
            </a>
          </>
        )}
      </div>
    </article>
  )
}

export function DownloadPage() {
  const { t } = useLocale()
  const { downloads } = siteConfig

  return (
    <div className="wrap">
      <section className="page-hero">
        <div className="kicker">Download</div>
        <h1>{t(downloadCopy.title)}</h1>
        <p className="lead">{t(downloadCopy.lead)}</p>
        <p>
          {t(downloadCopy.channel)}: <strong>{downloads.engine}</strong> · {downloads.channel} ·{' '}
          {downloads.releasedAt}
        </p>
      </section>

      <section className="section">
        <h2>{t(downloadCopy.decksTitle)}</h2>
        <p className="section-lead">{t(downloadCopy.decksBody)}</p>
        <div className="grid-3">
          {downloadCopy.decks.map((deck) => (
            <article className="card" key={deck.id}>
              <h3>{t(deck.title)}</h3>
              <p>{t(deck.body)}</p>
              <p>
                {t(downloadCopy.fileLabel)}: <code>{deck.filename}</code>
              </p>
              <div className="card-actions">
                <a className="btn btn-primary" href={assetHref(deck.path)} download={deck.filename}>
                  {deck.language}
                </a>
                <a
                  className="btn btn-secondary"
                  href={assetHref(deck.path)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t(ui.open)}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t(downloadCopy.packagesTitle)}</h2>
        <div className="grid-3">
          <PackageCard
            title={t(downloadCopy.windowsInstaller.title)}
            body={t(downloadCopy.windowsInstaller.body)}
            asset={downloads.windowsInstaller}
            showAccessNotes
          />
          <PackageCard
            title={t(downloadCopy.windowsPortable.title)}
            body={t(downloadCopy.windowsPortable.body)}
            asset={downloads.windowsPortable}
            showAccessNotes
          />
          <PackageCard
            title={t(downloadCopy.linuxDeb.title)}
            body={t(downloadCopy.linuxDeb.body)}
            asset={downloads.linuxDeb}
          />
        </div>
      </section>

      <section className="section">
        <details className="card previous-release">
          <summary>{t(downloadCopy.previousTitle)}</summary>
          <p>{t(downloadCopy.previousLead)}</p>
          <div className="grid-2">
            <PackageCard
              title={t(downloadCopy.previousInstaller)}
              body={t(downloadCopy.previousLead)}
              asset={downloads.previous.windowsInstaller}
              showAccessNotes
            />
            <PackageCard
              title={t(downloadCopy.previousPortable)}
              body={t(downloadCopy.previousLead)}
              asset={downloads.previous.windowsPortable}
              showAccessNotes
            />
          </div>
        </details>
      </section>

      <KnownIssuesDownloadBox />

      <section className="section">
        <h2>{t(downloadCopy.sheetTitle)}</h2>
        <article className="card">
          <p>{t(downloadCopy.sheetBody)}</p>
          <div className="card-actions">
            <a className="btn btn-primary" href={assetHref('calibration/kensaeye-a4-calibration.html')} target="_blank" rel="noreferrer">
              {t(ui.open)} / {t(ui.print)}
            </a>
            <a className="btn btn-secondary" href={assetHref('calibration/kensaeye-a4-calibration.svg')} download>
              SVG
            </a>
          </div>
        </article>
      </section>

      <section className="section">
        <h2>{t(downloadCopy.manualsTitle)}</h2>
        <article className="card">
          <p>{t(downloadCopy.manualsBody)}</p>
          <div className="card-actions">
            <a className="btn btn-primary" href={assetHref('manuals/kensaeye-manual-zh-TW.html')} target="_blank" rel="noreferrer">
              繁體中文
            </a>
            <a className="btn btn-secondary" href={assetHref('manuals/kensaeye-manual-ja.html')} target="_blank" rel="noreferrer">
              日本語
            </a>
          </div>
        </article>
      </section>

      <section className="section">
        <h2>{t(downloadCopy.reqTitle)}</h2>
        <article className="card">
          <ol>
            {t(downloadCopy.reqItems).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </article>
      </section>

      <section className="section">
        <h2>{t(downloadCopy.notesTitle)}</h2>
        {downloadCopy.notes.map((note) => (
          <article className="card" key={`${note.version}-${note.date}`}>
            <h3>
              {note.version === 'Website' || note.version.startsWith('Engine')
                ? note.version
                : `v${note.version}`}{' '}
              · {note.date}
            </h3>
            <ul>
              {t(note.items).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  )
}
