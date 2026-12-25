import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { siteConfig } from '../config/site'
import { useLocale } from '../i18n/LocaleContext'
import { ui } from '../i18n/ui'
import { LOCALES, LOCALE_LABELS } from '../types'
import { Logo } from './Logo'

const links = [
  { to: '/product', key: 'navProduct' },
  { to: '/docs', key: 'navDocs' },
  { to: '/wiki', key: 'navWiki' },
  { to: '/support', key: 'navSupport' },
  { to: '/dl', key: 'navDl' },
] as const

export function Layout() {
  const { locale, setLocale, t } = useLocale()
  const [open, setOpen] = useState(false)

  return (
    <>
      <a className="skip-link" href="#main">
        {t(ui.skipToContent)}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/product" className="brand" onClick={() => setOpen(false)}>
            <Logo className="brand-mark" />
            <span>
              {siteConfig.productName}
              <small>
                {siteConfig.company} / {siteConfig.brand}
              </small>
            </span>
          </NavLink>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t(ui.closeMenu) : t(ui.menu)}
          </button>
          <nav className={open ? 'nav open' : 'nav'} aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={() => setOpen(false)}
              >
                {t(ui[link.key])}
              </NavLink>
            ))}
            <div className="lang-switch mobile" role="group" aria-label={t(ui.language)}>
              {LOCALES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={item === locale ? 'active' : undefined}
                  onClick={() => setLocale(item)}
                >
                  {LOCALE_LABELS[item]}
                </button>
              ))}
            </div>
          </nav>
          <div className="lang-switch desktop" role="group" aria-label={t(ui.language)}>
            {LOCALES.map((item) => (
              <button
                key={item}
                type="button"
                className={item === locale ? 'active' : undefined}
                onClick={() => setLocale(item)}
              >
                {LOCALE_LABELS[item]}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>{siteConfig.productName}</strong>
            <div>{t(ui.footerTagline)}</div>
          </div>
          <div>
            © 2026 {siteConfig.company} / {siteConfig.brand}. {t(ui.footerRights)}
          </div>
        </div>
      </footer>
    </>
  )
}
