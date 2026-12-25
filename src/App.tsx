import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LocaleProvider } from './i18n/LocaleContext'
import { DocsPage } from './pages/DocsPage'
import { DownloadPage } from './pages/DownloadPage'
import { ProductPage } from './pages/ProductPage'
import { SupportPage } from './pages/SupportPage'
import { WikiPage } from './pages/WikiPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/product" replace />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/wiki" element={<WikiPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/dl" element={<DownloadPage />} />
            <Route path="*" element={<Navigate to="/product" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  )
}
