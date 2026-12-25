import type { Localized } from '../types'

export const downloadCopy = {
  title: { 'zh-TW': '下載中心', ja: 'ダウンロードセンター', en: 'Download hub' },
  lead: {
    'zh-TW':
      '軟體套件、A4 校正底紙、操作手冊與系統需求。發行通道為 v1.0.0；實際檔案網址與 SHA-256 由設定檔維護。',
    ja: 'ソフトウェア、A4 校正シート、操作マニュアル、システム要件。リリースチャネルは v1.0.0 です。実ファイルの URL と SHA-256 は設定ファイルで管理します。',
    en: 'Software packages, the A4 calibration sheet, operator manuals, and system requirements. The release channel is v1.0.0; file URLs and SHA-256 values are maintained in config.',
  },
  channel: {
    'zh-TW': '發行通道',
    ja: 'リリースチャネル',
    en: 'Release channel',
  },
  packagesTitle: {
    'zh-TW': '軟體套件',
    ja: 'ソフトウェアパッケージ',
    en: 'Software packages',
  },
  windowsInstaller: {
    title: {
      'zh-TW': 'Windows x64 安裝程式',
      ja: 'Windows x64 インストーラ',
      en: 'Windows x64 installer',
    },
    body: {
      'zh-TW': '適合固定工位與正式導入。安裝後以系統捷徑啟動。',
      ja: '固定ステーションと本番導入向け。インストール後はショートカットから起動します。',
      en: 'For fixed stations and production rollout. Launch from the system shortcut after setup.',
    },
  },
  windowsPortable: {
    title: {
      'zh-TW': 'Windows x64 免安裝包',
      ja: 'Windows x64 ポータブル',
      en: 'Windows x64 portable package',
    },
    body: {
      'zh-TW': '解壓到固定資料夾即可試用或離線攜帶，適合展示與臨時工位。',
      ja: '固定フォルダへ展開して試用またはオフライン持ち運びに使えます。デモや臨時ステーション向けです。',
      en: 'Extract to a fixed folder for trials or offline carry. Useful for demos and temporary stations.',
    },
  },
  linuxDeb: {
    title: {
      'zh-TW': 'Linux .deb 套件',
      ja: 'Linux .deb パッケージ',
      en: 'Linux .deb package',
    },
    body: {
      'zh-TW': '適用 Ubuntu 等 Debian 系 x64 工控環境。',
      ja: 'Ubuntu など Debian 系 x64 の産業 PC 向けです。',
      en: 'For Ubuntu and other Debian-family x64 industrial PCs.',
    },
  },
  sheetTitle: {
    'zh-TW': 'A4 校正底紙',
    ja: 'A4 校正シート',
    en: 'A4 calibration sheet',
  },
  sheetBody: {
    'zh-TW':
      '請以實際大小 / 100% 列印，關閉符合頁面。列印後用尺規確認 100 mm 比例尺無縮放，再平鋪於鏡頭下進行分析。',
    ja: '実際のサイズ / 100% で印刷し、「用紙に合わせる」はオフにします。印刷後、100 mm スケールが縮小されていないことを定規で確認し、レンズ下に敷いて解析します。',
    en: 'Print at Actual size / 100% with fit-to-page off. After printing, confirm the 100 mm scale bar with a ruler, then lay the sheet under the lens for analysis.',
  },
  manualsTitle: {
    'zh-TW': '操作手冊',
    ja: '操作マニュアル',
    en: 'Operator manuals',
  },
  manualsBody: {
    'zh-TW': '提供繁體中文與日本語現場手冊，內容已依首次登入、授權與 API 驗證修正。',
    ja: '繁体中文と日本語の現場マニュアルです。初回ログイン、ライセンス、API 認証の記述を訂正済みです。',
    en: 'Traditional Chinese and Japanese shop-floor manuals, corrected for first login, licensing, and API authentication.',
  },
  reqTitle: {
    'zh-TW': '系統需求與安裝驗證',
    ja: 'システム要件とインストール確認',
    en: 'System requirements and installation verification',
  },
  reqItems: {
    'zh-TW': [
      'Windows 10/11 x64 或 Ubuntu Linux x64。',
      'Intel Core CPU，支援 AVX2；建議 AVX-VNNI。',
      '建議 16 GB RAM、USB 3.0 相機埠。',
      '安裝後啟動程式，讀取 data/initial_admin_password.txt 並以 admin 登入。',
      '登入後變更密碼，輸入授權金鑰，開啟攝影機確認光學健康條。',
      '執行系統自我檢測，並用一張良品完成單次檢查。',
      '若下載了官方套件，請以公布的 SHA-256 核對檔案完整性。',
    ],
    ja: [
      'Windows 10/11 x64 または Ubuntu Linux x64。',
      'Intel Core CPU、AVX2 対応。AVX-VNNI 推奨。',
      '16 GB RAM、USB 3.0 カメラポート推奨。',
      '起動後、data/initial_admin_password.txt を読み、admin でログインします。',
      'ログイン後にパスワードを変更し、ライセンスキーを入力、カメラを起動して光学ヘルスバーを確認します。',
      'システムセルフテストを実行し、良品 1 枚で単発検査を完了します。',
      '公式パッケージを入手したら、公開された SHA-256 で完全性を確認します。',
    ],
    en: [
      'Windows 10/11 x64 or Ubuntu Linux x64.',
      'Intel Core CPU with AVX2; AVX-VNNI recommended.',
      '16 GB RAM and a USB 3.0 camera port recommended.',
      'After launch, read data/initial_admin_password.txt and sign in as admin.',
      'Change the password, enter the license key, start the camera, and confirm the optical health bar.',
      'Run the system self-test and complete one single inspection on an OK part.',
      'When an official package is published, verify the file against the listed SHA-256.',
    ],
  } satisfies Localized<string[]>,
  notesTitle: {
    'zh-TW': '發行說明 / 更新紀錄',
    ja: 'リリースノート / 変更履歴',
    en: 'Release notes / changelog',
  },
  notes: [
    {
      version: '1.0.0',
      date: '2026-12-25',
      items: {
        'zh-TW': [
          'KensaEye 官方公開網站上線：產品、文件、知識庫、支援與下載。',
          '公開說明首次啟動隨機管理員密碼、授權金鑰解鎖方案，以及需驗證的 HTTP 觸發端點。',
          '提供 A4 校正底紙與繁中／日本語操作手冊下載。',
          'Windows 安裝程式、免安裝包與 Linux .deb 將於套件簽署後填入下載網址與 SHA-256。',
        ],
        ja: [
          'KensaEye 公式公開サイトを公開：製品、ドキュメント、Wiki、サポート、ダウンロード。',
          '初回起動時のランダム管理者パスワード、ライセンスキーによるグレード解除、認証必須の HTTP トリガを明記。',
          'A4 校正シートと繁体中文／日本語マニュアルを提供。',
          'Windows インストーラ、ポータブル、Linux .deb はパッケージ署名後に URL と SHA-256 を掲載します。',
        ],
        en: [
          'Official public KensaEye site launched: Product, Docs, Wiki, Support, and Download.',
          'Public notes now state the random first-run admin password, license-key edition unlock, and authenticated HTTP trigger.',
          'A4 calibration sheet and Traditional Chinese / Japanese operator manuals are available.',
          'Windows installer, portable zip, and Linux .deb URLs and SHA-256 values will be filled in after packages are signed.',
        ],
      },
    },
  ],
  shaLabel: { 'zh-TW': 'SHA-256', ja: 'SHA-256', en: 'SHA-256' },
  fileLabel: { 'zh-TW': '檔名', ja: 'ファイル名', en: 'Filename' },
}
