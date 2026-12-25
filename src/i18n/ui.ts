import type { Localized } from '../types'

export const ui = {
  skipToContent: {
    'zh-TW': '跳至主要內容',
    ja: '本文へスキップ',
    en: 'Skip to content',
  },
  navProduct: { 'zh-TW': '產品', ja: '製品', en: 'Product' },
  navDocs: { 'zh-TW': '文件', ja: 'ドキュメント', en: 'Docs' },
  navWiki: { 'zh-TW': '知識庫', ja: 'Wiki', en: 'Wiki' },
  navSupport: { 'zh-TW': '支援', ja: 'サポート', en: 'Support' },
  navDl: { 'zh-TW': '下載', ja: 'ダウンロード', en: 'Download' },
  menu: { 'zh-TW': '選單', ja: 'メニュー', en: 'Menu' },
  closeMenu: { 'zh-TW': '關閉選單', ja: 'メニューを閉じる', en: 'Close menu' },
  language: { 'zh-TW': '語言', ja: '言語', en: 'Language' },
  footerTagline: {
    'zh-TW': '拍一下就會用，免 GPU 直覺式工業外觀 AI 檢查。',
    ja: '撮るだけ、直感AI。GPU不要の産業外観検査。',
    en: 'Snap, inspect, done — GPU-free intuitive industrial visual AI.',
  },
  footerRights: {
    'zh-TW': '版權所有。',
    ja: 'All rights reserved.',
    en: 'All rights reserved.',
  },
  searchPlaceholder: {
    'zh-TW': '搜尋關鍵字、標籤或章節…',
    ja: 'キーワード、タグ、章を検索…',
    en: 'Search keywords, tags, or sections…',
  },
  searchEmpty: {
    'zh-TW': '找不到符合的內容，請改用其他關鍵字。',
    ja: '一致する項目がありません。別のキーワードをお試しください。',
    en: 'No matching results. Try a different keyword.',
  },
  searchResults: {
    'zh-TW': '筆結果',
    ja: '件',
    en: 'results',
  },
  allCategories: { 'zh-TW': '全部', ja: 'すべて', en: 'All' },
  onThisPage: { 'zh-TW': '本頁目錄', ja: 'このページ', en: 'On this page' },
  comingSoon: {
    'zh-TW': '正式發行後提供',
    ja: '正式リリース後に公開',
    en: 'Available at official release',
  },
  inquire: { 'zh-TW': '洽詢取得', ja: 'お問い合わせ', en: 'Inquire' },
  checksumPending: {
    'zh-TW': 'SHA-256 將於套件上架後填入',
    ja: 'SHA-256 はパッケージ公開後に記載します',
    en: 'SHA-256 will be published with the package',
  },
  copy: { 'zh-TW': '複製', ja: 'コピー', en: 'Copy' },
  copied: { 'zh-TW': '已複製', ja: 'コピーしました', en: 'Copied' },
  open: { 'zh-TW': '開啟', ja: '開く', en: 'Open' },
  download: { 'zh-TW': '下載', ja: 'ダウンロード', en: 'Download' },
  print: { 'zh-TW': '列印', ja: '印刷', en: 'Print' },
  contactUnset: {
    'zh-TW':
      '聯絡信箱與電話可由站方在設定檔更新。目前請透過下方詢問連結與我們聯繫。',
    ja: '連絡先メールと電話番号は設定ファイルで更新できます。現時点では下記のお問い合わせリンクをご利用ください。',
    en: 'Email and phone can be updated in the site config. Until then, please use the inquiry link below.',
  },
} as const satisfies Record<string, Localized>
