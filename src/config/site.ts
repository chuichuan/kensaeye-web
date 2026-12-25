/**
 * Central owner-editable configuration.
 * Update contact details, download URLs, and SHA-256 checksums here.
 * Leave a download `url` empty until the official package is published —
 * the Download page will show a “coming soon / inquire” state instead of a 404.
 * After signing a package, paste the public URL and SHA-256 into the matching
 * windowsInstaller / windowsPortable / linuxDeb fields below.
 */
export const siteConfig = {
  productName: 'KensaEye',
  productNameJa: 'ケンサアイ',
  company: '山宏有限公司',
  brand: 'AI-TigerSTOR',
  siteRepo: 'https://github.com/chuichuan/kensaeye-web',
  pagesUrl: 'https://chuichuan.github.io/kensaeye-web/',
  defaultPort: 8480,

  contact: {
    email: '',
    phone: '',
    hours: '',
    inquiryUrl: 'https://github.com/chuichuan/kensaeye-web/issues',
    address: '',
  },

  downloads: {
    version: '1.0.0',
    channel: 'stable',
    releasedAt: '2026-12-25',
    windowsInstaller: {
      filename: 'KensaEye-v1.0.0-win64-setup.exe',
      url: '',
      sha256: '',
    },
    windowsPortable: {
      filename: 'KensaEye-v1.0.0-win64-portable.zip',
      url: '',
      sha256: '',
    },
    linuxDeb: {
      filename: 'kensaeye_1.0.0_amd64.deb',
      url: '',
      sha256: '',
    },
  },
} as const

export type DownloadAsset = {
  filename: string
  url: string
  sha256: string
}

export function hasDownloadUrl(asset: DownloadAsset): boolean {
  return asset.url.trim().length > 0
}

export function hasContactEmail(): boolean {
  return siteConfig.contact.email.trim().length > 0
}
