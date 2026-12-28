/**
 * Central owner-editable configuration.
 * Update contact details, download URLs, and SHA-256 checksums here.
 * Leave a download `url` empty until that package is published —
 * the Download page will show a “coming soon / inquire” state instead of a 404.
 */
export const siteConfig = {
  productName: 'KensaEye',
  productNameJa: 'ケンサアイ',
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
    version: '2.5',
    engine: 'Engine v2.5',
    channel: 'pilot',
    releasedAt: '2026-12-27',
    windowsInstaller: {
      filename: 'KensaEye_Setup_v2.5.exe',
      url: 'https://drive.google.com/file/d/1_BhtPahljdzFgAec_tjhwo47xctFUxuD/view',
      sha256: '03061FA27796921221485129EEA026664D5ECFFE777CBFDDF07046E87D450BD3',
      sizeLabel: '129.6 MB',
      sizeBytes: 129585529,
    },
    windowsPortable: {
      filename: 'KensaEye_Portable_v2.5_win64.zip',
      url: 'https://drive.google.com/file/d/1F_151oXzpjA7wEPaMqLNtTsLpGTvIGSc/view',
      sha256: '2574EFECED33B2A5C35F041AED66045FEE2B0CB6F4D9B49414AD84805574859C',
      sizeLabel: '178.8 MB',
      sizeBytes: 178809338,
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
  sizeLabel?: string
  sizeBytes?: number
}

export function hasDownloadUrl(asset: DownloadAsset): boolean {
  return asset.url.trim().length > 0
}

export function hasContactEmail(): boolean {
  return siteConfig.contact.email.trim().length > 0
}
