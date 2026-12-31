import { KnownIssuesSection } from '../components/KnownIssues'
import { hasContactEmail, hasContactValue, siteConfig } from '../config/site'
import { supportCopy } from '../content/support'
import { useLocale } from '../i18n/LocaleContext'
import { ui } from '../i18n/ui'

export function SupportPage() {
  const { t } = useLocale()
  const { contact } = siteConfig

  return (
    <div className="wrap">
      <section className="page-hero">
        <div className="kicker">Support</div>
        <h1>{t(supportCopy.title)}</h1>
        <p className="lead">{t(supportCopy.lead)}</p>
      </section>

      <KnownIssuesSection />

      <section className="section">
        <h2>{t(supportCopy.checklistTitle)}</h2>
        <article className="card">
          <ul>
            {t(supportCopy.checklist).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section">
        <h2>{t(supportCopy.licenseTitle)}</h2>
        <article className="card">
          <ul>
            {t(supportCopy.license).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section">
        <h2>{t(supportCopy.maintainTitle)}</h2>
        <article className="card">
          <ul>
            {t(supportCopy.maintain).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section">
        <h2>{t(supportCopy.diagnosticsTitle)}</h2>
        <article className="card">
          <ul>
            {t(supportCopy.diagnostics).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section">
        <h2>{t(supportCopy.shaTitle)}</h2>
        <article className="card">
          <ul>
            {t(supportCopy.shaCheck).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section">
        <h2>{t(supportCopy.faqTitle)}</h2>
        <div className="grid-2">
          {supportCopy.faqs.map((item) => (
            <article className="card" key={t(item.q)}>
              <h3>{t(item.q)}</h3>
              <p>{t(item.a)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{t(supportCopy.contactTitle)}</h2>
        <article className="card">
          {!hasContactEmail() && !hasContactValue(contact.phone) ? (
            <p className="note">{t(ui.contactUnset)}</p>
          ) : null}
          <ul>
            {hasContactValue(contact.email) ? (
              <li>
                {t(supportCopy.emailLabel)}:{' '}
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            ) : null}
            {hasContactValue(contact.phone) ? (
              <li>
                {t(supportCopy.phoneLabel)}: {contact.phone}
              </li>
            ) : null}
            {hasContactValue(contact.hours) ? (
              <li>
                {t(supportCopy.hoursLabel)}: {contact.hours}
              </li>
            ) : null}
            {hasContactValue(contact.address) ? (
              <li>{contact.address}</li>
            ) : null}
            {hasContactValue(contact.inquiryUrl) ? (
              <li>
                {t(supportCopy.inquiryLabel)}:{' '}
                <a href={contact.inquiryUrl} target="_blank" rel="noreferrer">
                  {contact.inquiryUrl}
                </a>
              </li>
            ) : null}
          </ul>
          <p>{t(supportCopy.formHint)}</p>
        </article>
      </section>
    </div>
  )
}
