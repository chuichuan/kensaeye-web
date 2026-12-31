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
    version: '2.6.1',
    engine: 'Engine v2.6.1',
    build: 'f4d51d6',
    channel: 'pilot',
    releasedAt: '2027-01-01',
    windowsInstaller: {
      filename: 'KensaEye_Setup_v2.6.1.exe',
      url: 'https://drive.google.com/file/d/172IQzJHEsbu_zIPDbGnCgTXxshePAOL9/view',
      sha256: '7167E0395D48071585CBBFE32C52284051CA85B195D30B3E8A77ADDD92221C72',
      sizeLabel: '119.8 MB',
      sizeBytes: 119767390,
    },
    windowsPortable: {
      filename: 'KensaEye_Portable_v2.6.1-win64.zip',
      url: 'https://drive.google.com/file/d/1yhvpiqtPlKu4jEzrtZqhGx1qQpXpkC-C/view',
      sha256: 'E8D433AED694602CD3047E19617685CA3F00BC053A14594FC37D1AB4B4720734',
      sizeLabel: '164.7 MB',
      sizeBytes: 164743886,
    },
    linuxDeb: {
      filename: 'kensaeye_2.6.0_amd64.deb',
      url: '',
      sha256: '',
    },
    previous: {
      version: '2.6.0',
      engine: 'Engine v2.6.0',
      windowsInstaller: {
        filename: 'KensaEye_Setup_v2.6.0.exe',
        url: 'https://drive.google.com/file/d/1MCZWJz_K14JTpSq4zLwISobRuazpGrKB/view',
        sha256: '37B75E181113BC664587D2CC143D75D139835E207020C7AF5F93B047F5315403',
        sizeLabel: '119.7 MB',
        sizeBytes: 119670078,
      },
      windowsPortable: {
        filename: 'KensaEye_Portable_v2.6.0-win64.zip',
        url: 'https://drive.google.com/file/d/1HBXbWACr-eeEphG9Y2p4N4vLR2j8tCnP/view',
        sha256: '38020BAF0BA50678EE25160E70EE2DF9BC01952B1D78E6CB17355D17ABCD7F3B',
        sizeLabel: '164.6 MB',
        sizeBytes: 164645531,
      },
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

export function hasContactValue(value: string): boolean {
  return value.trim().length > 0
}
