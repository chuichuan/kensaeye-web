export type Locale = 'zh-TW' | 'ja' | 'en'

export type Localized<T = string> = Record<Locale, T>

export const LOCALES: Locale[] = ['zh-TW', 'ja', 'en']

export const LOCALE_LABELS: Record<Locale, string> = {
  'zh-TW': '繁中',
  ja: '日本語',
  en: 'EN',
}

export function isLocale(value: string | null): value is Locale {
  return value === 'zh-TW' || value === 'ja' || value === 'en'
}
