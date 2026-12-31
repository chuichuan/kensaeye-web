import type { Localized } from '../types'

export type KnownIssueSeverity = 'critical' | 'high' | 'medium' | 'low'
export type KnownIssueStatus = 'open' | 'fixed'
export type KnownIssueAffected = 'all' | 'linux' | 'portable' | 'installer'

export type KnownIssue = {
  id: string
  severity: KnownIssueSeverity
  area: Localized
  affected: KnownIssueAffected
  status: KnownIssueStatus
  fixedIn?: string
  title: Localized
  text: Localized
  workaround: Localized
}

export const KNOWN_ISSUES_META = {
  product: 'Engine v2.6.1',
  build: 'f4d51d6',
  testedAt: '2027-01-01',
  lastUpdated: '2027-01-01',
} as const

export const KNOWN_ISSUE_SEVERITIES: KnownIssueSeverity[] = [
  'critical',
  'high',
  'medium',
  'low',
]

export const DOWNLOAD_HIGHLIGHT_IDS = [
  'KI-004',
  'KI-005',
  'KI-009',
  'KI-012',
  'KI-016',
  'KI-013',
] as const

export const knownIssuesCopy = {
  title: { 'zh-TW': '已知問題', ja: '既知の問題', en: 'Known issues' },
  intro: {
    'zh-TW':
      '本清單對應 Engine v2.6.1（建置 f4d51d6，2027-01-01）。已在此版本修正的項目會標示為已修正；仍開放的項目與 Preview 定位功能的已知限制列於下方。',
    ja: 'この一覧は Engine v2.6.1（ビルド f4d51d6、2027-01-01）に対応します。この版で修正した項目は修正済みと表示し、未解決の項目と Preview 位置合わせの既知の制限を下に掲載します。',
    en: 'This list covers Engine v2.6.1 (build f4d51d6, 2027-01-01). Items fixed in this release are marked fixed; remaining open items and Preview localization limits are listed below.',
  },
  lastUpdated: {
    'zh-TW': '最後更新：2027-01-01',
    ja: '最終更新：2027-01-01',
    en: 'Last updated: 2027-01-01',
  },
  filterAll: { 'zh-TW': '全部', ja: 'すべて', en: 'All' },
  filterOpen: { 'zh-TW': '開放中', ja: 'オープン', en: 'Open' },
  filterFixed: { 'zh-TW': '已修正', ja: '修正済み', en: 'Fixed' },
  sortLabel: { 'zh-TW': '排序', ja: '並び替え', en: 'Sort' },
  sortSeverity: { 'zh-TW': '依嚴重程度', ja: '重大度順', en: 'By severity' },
  sortId: { 'zh-TW': '依編號', ja: 'ID 順', en: 'By ID' },
  severityLabel: { 'zh-TW': '嚴重程度', ja: '重大度', en: 'Severity' },
  statusLabel: { 'zh-TW': '狀態', ja: '状態', en: 'Status' },
  areaLabel: { 'zh-TW': '範圍', ja: '領域', en: 'Area' },
  affectedLabel: { 'zh-TW': '影響對象', ja: '影響範囲', en: 'Affected' },
  workaroundLabel: { 'zh-TW': '因應方式', ja: '回避策', en: 'Workaround' },
  empty: {
    'zh-TW': '目前沒有符合篩選條件的已知問題。',
    ja: '条件に一致する既知の問題はありません。',
    en: 'No known issues match the current filters.',
  },
  downloadTitle: {
    'zh-TW': '此版本已知問題',
    ja: 'このリリースの既知の問題',
    en: 'Known issues for this release',
  },
  downloadLead: {
    'zh-TW':
      '下載或安裝前請先確認下列與套件相關的已知問題。完整清單見支援頁。',
    ja: 'ダウンロードやインストールの前に、パッケージ関連の既知の問題を確認してください。全件はサポートページにあります。',
    en: 'Review these package-related known issues before you download or install. The full list is on the Support page.',
  },
  downloadLink: {
    'zh-TW': '查看完整已知問題清單',
    ja: '既知の問題の全一覧を見る',
    en: 'View the full known issues list',
  },
  highlightLabel: {
    'zh-TW': '下載與安裝相關',
    ja: 'ダウンロード／インストール関連',
    en: 'Download and install',
  },
  openCount: { 'zh-TW': '開放中', ja: 'オープン', en: 'open' },
  fixedCount: { 'zh-TW': '已修正', ja: '修正済み', en: 'fixed' },
}

export const severityLabels: Record<KnownIssueSeverity, Localized> = {
  critical: { 'zh-TW': '嚴重', ja: '重大', en: 'Critical' },
  high: { 'zh-TW': '高', ja: '高', en: 'High' },
  medium: { 'zh-TW': '中', ja: '中', en: 'Medium' },
  low: { 'zh-TW': '低', ja: '低', en: 'Low' },
}

export const statusLabels: Record<KnownIssueStatus, Localized> = {
  open: { 'zh-TW': '開放中', ja: 'オープン', en: 'Open' },
  fixed: { 'zh-TW': '已修正', ja: '修正済み', en: 'Fixed' },
}

export const affectedLabels: Record<KnownIssueAffected, Localized> = {
  all: { 'zh-TW': '全部套件', ja: 'すべてのパッケージ', en: 'All packages' },
  linux: { 'zh-TW': 'Linux', ja: 'Linux', en: 'Linux' },
  portable: { 'zh-TW': '免安裝版', ja: 'ポータブル版', en: 'Portable' },
  installer: { 'zh-TW': '安裝版', ja: 'インストーラ版', en: 'Installer' },
}

export const knownIssues: KnownIssue[] = [
  {
    id: 'KI-001',
    severity: 'critical',
    area: {
      'zh-TW': '工廠整合（OPC-UA）',
      ja: '工場連携（OPC-UA）',
      en: 'Factory Integration (OPC-UA)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '標準 OPC-UA 伺服器已於 2.6.0 提供（IEC 62541）',
      ja: '標準 OPC-UA サーバーは 2.6.0 で提供（IEC 62541）',
      en: 'Standard OPC-UA server is available in 2.6.0 (IEC 62541)',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 提供標準 OPC-UA 伺服器（IEC 62541）。端點為 opc.tcp://<host>:4840/kensaeye，支援 Security None 與 Basic256Sha256 SignAndEncrypt、匿名或使用者名稱登入，並自動產生自簽憑證。可與 UaExpert、SCADA 或 asyncua 搭配。此功能屬 Pro／試用。',
      ja: 'Engine v2.6.0 は標準 OPC-UA サーバー（IEC 62541）を提供します。エンドポイントは opc.tcp://<host>:4840/kensaeye で、Security None と Basic256Sha256 SignAndEncrypt、匿名またはユーザー名ログインに対応し、自己署名証明書を自動生成します。UaExpert、SCADA、asyncua と組み合わせできます。Pro／試用向けです。',
      en: 'Engine v2.6.0 provides a standard OPC-UA server (IEC 62541). The endpoint is opc.tcp://<host>:4840/kensaeye, with Security None and Basic256Sha256 SignAndEncrypt, anonymous or username login, and an auto-generated self-signed certificate. It works with UaExpert, SCADA, and asyncua. Pro / trial.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。請將 OPC-UA 端點留在工廠內網，並依現場資安政策選擇 Security None 或 Basic256Sha256 SignAndEncrypt。',
      ja: '2.6.0 で修正済みです。OPC-UA エンドポイントは工場 LAN に置き、現場のセキュリティ方針に合わせて Security None または Basic256Sha256 SignAndEncrypt を選んでください。',
      en: 'Fixed in 2.6.0. Keep the OPC-UA endpoint on the factory LAN and choose Security None or Basic256Sha256 SignAndEncrypt to match site policy.',
    },
  },
  {
    id: 'KI-002',
    severity: 'high',
    area: {
      'zh-TW': '品質與資安（RBAC）',
      ja: '品質・セキュリティ（RBAC）',
      en: 'Quality & Security (RBAC)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '管理員使用者管理已於 2.6.0 提供',
      ja: '管理者向けユーザー管理は 2.6.0 で提供',
      en: 'Admin user management is available in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 提供管理員使用者管理，角色為操作員／工程師／檢視者／管理員。帳號變更會寫入稽核，並保護最後一位管理員不被移除。',
      ja: 'Engine v2.6.0 は管理者向けユーザー管理を提供します。役割はオペレーター／エンジニア／閲覧者／管理者です。変更は監査に残り、最後の管理者は保護されます。',
      en: 'Engine v2.6.0 provides admin user management with Operator / Engineer / Viewer / Admin roles. Account changes are audited, and the last admin is protected.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。請由管理員為現場人員建立具名帳號，避免共用 admin。',
      ja: '2.6.0 で修正済みです。管理者が現場担当者ごとに記名アカウントを作成し、admin の共用を避けてください。',
      en: 'Fixed in 2.6.0. Have an Admin create a named account for each shop-floor user instead of sharing admin.',
    },
  },
  {
    id: 'KI-003',
    severity: 'high',
    area: {
      'zh-TW': '檢查引擎（自我檢測）',
      ja: '検査エンジン（セルフテスト）',
      en: 'Inspection Engine (Self-Test)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '內建自我檢測已於 2.6.0 通過 9/9',
      ja: '内蔵セルフテストは 2.6.0 で 9/9 合格',
      en: 'Built-in Self-Test now passes 9/9 in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的內建自我檢測為 9/9 通過。先前 PRO-500 示範項目造成的 7/9 結果已修正。',
      ja: 'Engine v2.6.0 の内蔵セルフテストは 9/9 合格です。以前の PRO-500 デモ項目による 7/9 は修正済みです。',
      en: 'The built-in Self-Test in Engine v2.6.0 reports 9/9 passed. The earlier 7/9 result on the PRO-500 demo checks is fixed.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。驗收時仍建議以實際產線樣本建立專屬配方。',
      ja: '2.6.0 で修正済みです。受入時は引き続き実サンプルで専用レシピを作成してください。',
      en: 'Fixed in 2.6.0. For acceptance, still build a dedicated recipe from physical production samples.',
    },
  },
  {
    id: 'KI-004',
    severity: 'high',
    area: {
      'zh-TW': '封裝與發行',
      ja: 'パッケージングと配布',
      en: 'Packaging & Distribution',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': 'Windows 安裝檔與免安裝執行檔尚未簽署數位簽章（會出現 SmartScreen 提示）',
      ja: 'Windows インストーラー／実行ファイルは未署名（SmartScreen 警告が表示されます）',
      en: 'Windows installer and binaries are not Authenticode-signed (SmartScreen warning)',
    },
    text: {
      'zh-TW':
        '目前試產版 Windows 安裝檔與免安裝執行檔尚未套用商業程式碼簽章，首次執行時 Windows SmartScreen 會顯示未知發行者警告。請務必先核對本頁公布的 SHA-256 驗證碼相符後，再點選「其他資訊」→「仍要執行」。',
      ja: '現在のパイロット版は Authenticode コード署名を行っていないため、初回起動時に Windows SmartScreen の警告が表示されます。本ページ記載の SHA-256 ハッシュを照合のうえ、「詳細情報」→「実行」で起動してください。',
      en: 'Pilot Windows packages are currently unsigned, so Windows Defender SmartScreen will show an unrecognized publisher warning on first launch. Verify the published SHA-256 checksum on the Download page, then choose More info -> Run anyway.',
    },
    workaround: {
      'zh-TW':
        '下載後請先核對官網公布的 SHA-256 雜湊值確認檔案完整無誤，於 SmartScreen 視窗點選「其他資訊」→「仍要執行」。',
      ja: 'ダウンロード後は、まず公式サイトに掲載された SHA-256 ハッシュを照合してファイルの完全性を確認し、SmartScreen 画面で「詳細情報」→「実行」を選択してください。',
      en: 'After download, first verify the published SHA-256 checksum on this website to confirm the file is intact, then in the SmartScreen dialog choose More info → Run anyway.',
    },
  },
  {
    id: 'KI-005',
    severity: 'high',
    area: {
      'zh-TW': '封裝與發行（Linux）',
      ja: 'パッケージングと配布（Linux）',
      en: 'Packaging & Distribution (Linux)',
    },
    affected: 'linux',
    status: 'open',
    title: {
      'zh-TW': 'Ubuntu 24.04 Linux（.deb）安裝包尚未上架',
      ja: 'Ubuntu 24.04 Linux（.deb）パッケージは準備中',
      en: 'Ubuntu 24.04 Linux (.deb) package is not yet available',
    },
    text: {
      'zh-TW':
        'Engine v2.6.0 目前僅提供 Windows 10/11 x64 安裝版與免安裝版，Ubuntu 24.04 .deb 安裝包尚未上架。完成驗證後將同步補上載點與 SHA-256。',
      ja: 'Engine v2.6.0 は現在 Windows 10/11 x64 版（インストーラー／ポータブル）のみの提供です。Ubuntu 24.04 向け .deb パッケージはまだ公開していません。',
      en: 'Engine v2.6.0 is currently available for Windows 10/11 x64 (installer and portable) only. The Ubuntu 24.04 .deb package is not yet published.',
    },
    workaround: {
      'zh-TW':
        '目前請使用 Windows 10/11 (x64) 安裝版或免安裝版；若有 Ubuntu 24.04 導入需求請聯繫支援安排建置。',
      ja: '現時点では Windows 10/11 (x64) のインストーラ版またはポータブル版をご利用ください。Ubuntu 24.04 への導入が必要な場合は、サポートへご連絡のうえビルドを手配してください。',
      en: 'For now, use the Windows 10/11 (x64) installer or portable package. If you need an Ubuntu 24.04 deployment, contact support to arrange a build.',
    },
  },
  {
    id: 'KI-006',
    severity: 'high',
    area: {
      'zh-TW': '備份與還原',
      ja: 'バックアップと復元',
      en: 'Backup & Restore',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '全系統還原已於 2.6.0 不再需要重新啟動',
      ja: 'システム全体の復元は 2.6.0 で再起動不要',
      en: 'Full-system restore no longer requires a restart in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的全系統還原不再需要重新啟動，且可在背景服務執行期間安全完成。先前還原後立即操作可能出現 HTTP 500 的問題已修正。',
      ja: 'Engine v2.6.0 のシステム全体復元は再起動が不要で、バックグラウンドサービス稼働中でも安全に実行できます。復元直後の HTTP 500 は修正済みです。',
      en: 'Full-system restore in Engine v2.6.0 no longer needs a restart and is safe while background services are running. The earlier HTTP 500 errors after restore are fixed.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。還原前仍請核對備份檔 SHA-256。',
      ja: '2.6.0 で修正済みです。復元前には引き続きバックアップの SHA-256 を照合してください。',
      en: 'Fixed in 2.6.0. Still verify the backup SHA-256 before restore.',
    },
  },
  {
    id: 'KI-007',
    severity: 'high',
    area: {
      'zh-TW': '支援診斷包與資安',
      ja: 'サポートバンドルとセキュリティ',
      en: 'Support Bundle & Security',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '支援診斷包已於 2.6.0 遮蔽權杖與密碼',
      ja: 'サポート診断バンドルは 2.6.0 でトークンとパスワードをマスク',
      en: 'Support bundle masks tokens and passwords in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的支援診斷包會遮蔽權杖與密碼。先前 MES 標頭欄位可能帶出機密的問題已修正。外送診斷包前仍建議以受控管道傳送。',
      ja: 'Engine v2.6.0 のサポート診断バンドルはトークンとパスワードをマスクします。MES ヘッダー欄から秘密情報が出る問題は修正済みです。送付は引き続き管理された経路で行ってください。',
      en: 'The Engine v2.6.0 support bundle masks tokens and passwords. The earlier risk of secrets leaving through the MES header field is fixed. Still send the bundle through a controlled channel.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。仍請勿把完整系統備份或未去識別資料外傳。',
      ja: '2.6.0 で修正済みです。システム全体バックアップや未秘匿データは引き続き外部へ出さないでください。',
      en: 'Fixed in 2.6.0. Still do not send a full-system backup or unsanitized data off site.',
    },
  },
  {
    id: 'KI-008',
    severity: 'high',
    area: {
      'zh-TW': '資安（Windows）',
      ja: 'セキュリティ（Windows）',
      en: 'Security (Windows)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': 'Windows 金鑰檔已於 2.6.0 以 DPAPI 保護',
      ja: 'Windows の鍵ファイルは 2.6.0 で DPAPI 保護',
      en: 'Windows key file is protected with DPAPI in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 在 Windows 上以 DPAPI 保護金鑰檔。仍建議以 NTFS 權限限制資料目錄，且不要把資料目錄放到未加密的共用空間。',
      ja: 'Engine v2.6.0 は Windows で鍵ファイルを DPAPI により保護します。データフォルダの NTFS 権限制限と、未暗号化の共有領域へ置かない運用は引き続き推奨します。',
      en: 'Engine v2.6.0 protects the Windows key file with DPAPI. Restricting NTFS permissions on the data folder and keeping that folder off unencrypted shares is still recommended.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。部署時仍請限制資料目錄僅限執行帳號與系統管理員存取。',
      ja: '2.6.0 で修正済みです。導入時は引き続きデータディレクトリを実行アカウントと管理者だけに制限してください。',
      en: 'Fixed in 2.6.0. Still restrict the data directory to the service account and administrators.',
    },
  },
  {
    id: 'KI-009',
    severity: 'high',
    area: {
      'zh-TW': '封裝與執行階段相依',
      ja: 'パッケージングとランタイム依存',
      en: 'Packaging & Runtime Dependencies',
    },
    affected: 'portable',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '免安裝包已於 2.6.0 內附 Visual C++ 執行階段 DLL',
      ja: 'ポータブル版は 2.6.0 で Visual C++ ランタイム DLL を同梱',
      en: 'Portable package bundles Visual C++ runtime DLLs in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 Windows 免安裝包已內附 Visual C++ 執行階段 DLL，全新 Windows 電腦不必再另行安裝該執行階段即可啟動。',
      ja: 'Engine v2.6.0 の Windows ポータブル版は Visual C++ ランタイム DLL を同梱します。クリーンな Windows でも、別途ランタイムを入れずに起動できます。',
      en: 'The Engine v2.6.0 Windows portable zip bundles Visual C++ runtime DLLs, so a clean Windows PC can start the package without installing that runtime separately.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。下載後仍請核對公布的 SHA-256。',
      ja: '2.6.0 で修正済みです。入手後は引き続き公開 SHA-256 を照合してください。',
      en: 'Fixed in 2.6.0. Still verify the published SHA-256 after download.',
    },
  },
  {
    id: 'KI-010',
    severity: 'medium',
    area: {
      'zh-TW': '檢查引擎（精度與校正）',
      ja: '検査エンジン（精度と校正）',
      en: 'Inspection Engine (Accuracy & Calibration)',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': '不同材質與外觀工件建議逐品項校正嚴格度（預設值 50 未必為零漏檢最佳點）',
      ja: '品種ごとの厳格度キャリブレーションを推奨（初期値 50 では見逃しが出る場合があります）',
      en: 'Per-product strictness calibration is recommended (default strictness 50 may not minimize misses)',
    },
    text: {
      'zh-TW':
        '在公開基準測試中，預設嚴格度 50 可作為起點，但部分高反光金屬或細小接腳類工件（如金屬螺帽、電晶體）在預設值下仍可能出現漏檢。上線前請務必利用系統掃描功能依各品項微調嚴格度，以達成您的零漏檢與誤殺率目標。',
      ja: '公開ベンチマークでは初期厳格度 50 を基準としていますが、金属部品や微細ピン部品などでは初期値で見逃しが発生する場合があります。本番導入前に品種ごとの厳格度スイープを行い、目標の見逃し率・過検出率に合わせて調整してください。',
      en: 'Default strictness 50 is a starting baseline, but reflective metal or fine-detail parts (such as metal nuts or transistors) can still exhibit misses at s=50. Always run a strictness sweep per product before production rollout to meet your zero-miss target.',
    },
    workaround: {
      'zh-TW':
        '導入新產品時，建議先以少量良品與不良品進行嚴格度掃描（例如 40–80 區間），為每項產品設定專屬嚴格度，勿直接沿用預設值 50。',
      ja: '新製品を導入するときは、少量の良品と不良品で厳格度スイープ（例: 40–80）を行い、品種ごとに専用の厳格度を設定してください。初期値 50 をそのまま使わないでください。',
      en: 'When introducing a new product, run a strictness sweep on a small set of OK and NG samples (for example in the 40–80 range), set a dedicated strictness for each product, and do not keep the default value of 50 unchanged.',
    },
  },
  {
    id: 'KI-011',
    severity: 'medium',
    area: {
      'zh-TW': '檢查引擎（驗收命令列）',
      ja: '検査エンジン（ベンチマーク CLI）',
      en: 'Inspection Engine (Benchmark CLI)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': 'kensaeye-bench 已於 2.6.0 可只指定 -dataset 執行',
      ja: 'kensaeye-bench は 2.6.0 で -dataset のみで実行可能',
      en: 'kensaeye-bench works with -dataset only in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的 kensaeye-bench 在指定 -dataset 時即可執行，不必再先準備已完成參數設定的配方 ID。',
      ja: 'Engine v2.6.0 の kensaeye-bench は -dataset を指定すれば実行でき、事前に設定済みレシピ ID を用意する必要はありません。',
      en: 'In Engine v2.6.0, kensaeye-bench works when only -dataset is provided and no longer requires a pre-configured recipe ID.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。驗收時仍請使用與訓練照片分開的 OK／NG 測試集。',
      ja: '2.6.0 で修正済みです。受入では引き続き学習写真と分けた OK／NG テストセットを使ってください。',
      en: 'Fixed in 2.6.0. For acceptance, still use OK / NG test sets kept separate from training photos.',
    },
  },
  {
    id: 'KI-012',
    severity: 'medium',
    area: {
      'zh-TW': '封裝與資安',
      ja: 'パッケージングとセキュリティ',
      en: 'Packaging & Security',
    },
    affected: 'portable',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '2.6.0 提供可選的 AES-256 加密壓縮',
      ja: '2.6.0 では任意の AES-256 暗号化 zip を提供',
      en: 'Optional AES-256 encrypted zip is available in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 提供可選的 AES-256 加密壓縮。下載仍以私人 Google Drive 連結控管；未獲授權的訪客會看到無法存取，並需申請存取權。',
      ja: 'Engine v2.6.0 は任意の AES-256 暗号化 zip を提供します。ダウンロードは引き続き非公開 Google Drive リンクで制御し、未承認の訪問者にはアクセス権なしと表示され、申請が必要です。',
      en: 'Engine v2.6.0 offers an optional AES-256 encrypted zip. Download access remains controlled by a private Google Drive link; unauthorized visitors see no access and must request access.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。取得檔案後仍請存放於廠內受控空間，勿轉傳至公開分享平台。',
      ja: '2.6.0 で修正済みです。取得後は社内の管理領域に保管し、公開共有へ再配布しないでください。',
      en: 'Fixed in 2.6.0. After download, still store copies in a controlled internal location and do not redistribute them publicly.',
    },
  },
  {
    id: 'KI-013',
    severity: 'medium',
    area: {
      'zh-TW': '封裝與版本標示',
      ja: 'パッケージングとバージョン表記',
      en: 'Packaging & Versioning',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': 'Windows 檔案內容已於 2.6.0 顯示版本 2.6.0',
      ja: 'Windows のファイルプロパティは 2.6.0 でバージョン 2.6.0 を表示',
      en: 'Windows file properties show version 2.6.0 in this release',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的 Windows 檔案內容會顯示版本 2.6.0。先前版本欄位空白、僅顯示建置雜湊的問題已修正。核對發行檔時仍請比對檔名與 SHA-256。',
      ja: 'Engine v2.6.0 では Windows のファイルプロパティにバージョン 2.6.0 が表示されます。バージョン欄が空欄でビルドハッシュだけが出る問題は修正済みです。配布ファイルの確認では、引き続きファイル名と SHA-256 を照合してください。',
      en: 'Windows file properties for Engine v2.6.0 show version 2.6.0. The earlier blank FileVersion field is fixed. Still match the filename and SHA-256 when verifying a release.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。核對安裝版本時請同時比對下載頁檔名（v2.6.0）與 SHA-256。',
      ja: '2.6.0 で修正済みです。導入済みバージョンの確認では、ダウンロードページのファイル名（v2.6.0）と SHA-256 をあわせて照合してください。',
      en: 'Fixed in 2.6.0. When verifying the installed version, also match the Download page filename (v2.6.0) and SHA-256.',
    },
  },
  {
    id: 'KI-014',
    severity: 'medium',
    area: {
      'zh-TW': '配方與版本',
      ja: 'レシピとバージョン',
      en: 'Recipes & Versioning',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '編輯品種已於 2.6.0 建立版本快照',
      ja: '品種の編集は 2.6.0 でバージョンスナップショットを作成',
      en: 'Recipe edits create version snapshots in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 在編輯品種時會建立版本快照，包含先前不會留下快照的基本欄位變更。',
      ja: 'Engine v2.6.0 では品種を編集するとバージョンスナップショットが作成されます。以前は履歴が残らなかった基本項目の変更も対象です。',
      en: 'Engine v2.6.0 creates a version snapshot when a recipe is edited, including metadata edits that previously left no snapshot.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。重大換線前仍建議另外匯出 .kensaeye.zip 與全系統備份。',
      ja: '2.6.0 で修正済みです。大きな段取り替えの前には、引き続き .kensaeye.zip と全体バックアップを取得してください。',
      en: 'Fixed in 2.6.0. Before a major changeover, still export a .kensaeye.zip and a full-system backup.',
    },
  },
  {
    id: 'KI-015',
    severity: 'medium',
    area: {
      'zh-TW': '相機與條碼（zxing）',
      ja: 'カメラとバーコード（zxing）',
      en: 'Camera & Barcode (zxing)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '灰階 Code39 條碼切換已於 2.6.0 修正',
      ja: 'グレースケール Code39 の品種切替は 2.6.0 で修正',
      en: 'Grayscale Code39 barcode switching is fixed in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 支援灰階 Code39 條碼切換品種。上線前仍建議以實際工單條碼於現場光源下實測。',
      ja: 'Engine v2.6.0 はグレースケール Code39 バーコードによる品種切替に対応します。本番前には実際の帳票バーコードで現場照明のまま確認してください。',
      en: 'Engine v2.6.0 supports grayscale Code39 barcode recipe switching. Before production use, still test with the actual work-order labels under shop-floor lighting.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。導入前請用現場實際條碼再確認一次。',
      ja: '2.6.0 で修正済みです。導入前に現場の実バーコードでもう一度確認してください。',
      en: 'Fixed in 2.6.0. Still confirm with the actual shop-floor barcodes before rollout.',
    },
  },
  {
    id: 'KI-016',
    severity: 'medium',
    area: {
      'zh-TW': '封裝與安裝程式',
      ja: 'パッケージングとインストーラ',
      en: 'Packaging & Installer',
    },
    affected: 'installer',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '安裝程式已於 2.6.0 支援目前使用者安裝，解除安裝預設保留資料',
      ja: 'インストーラは 2.6.0 で現在のユーザーへの導入に対応し、アンインストール時は既定でデータを残す',
      en: 'Installer supports per-user setup in 2.6.0; uninstall keeps data by default',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 Windows 安裝程式支援目前使用者安裝，不需系統管理員權限。靜默安裝可用 /VERYSILENT /CURRENTUSER；加上 /NOICONS 可略過捷徑。解除安裝預設保留資料。套件仍未做 Authenticode 簽署。',
      ja: 'Engine v2.6.0 の Windows インストーラは現在のユーザーへのインストールに対応し、管理者権限は不要です。サイレント導入は /VERYSILENT /CURRENTUSER、ショートカット省略は /NOICONS です。アンインストール時は既定でデータを残します。Authenticode 署名はまだありません。',
      en: 'The Engine v2.6.0 Windows installer supports per-user install and does not require administrator rights. Silent setup uses /VERYSILENT /CURRENTUSER; add /NOICONS to skip shortcuts. Uninstall keeps data by default. The package is still not Authenticode-signed.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。若需完全清除本機資料，解除安裝後請再手動刪除保留的資料資料夾。',
      ja: '2.6.0 で修正済みです。ローカルデータを完全に削除する場合は、アンインストール後に残ったデータフォルダを手動で削除してください。',
      en: 'Fixed in 2.6.0. To fully remove local data, delete the retained data folder manually after uninstalling.',
    },
  },
  {
    id: 'KI-017',
    severity: 'medium',
    area: {
      'zh-TW': '文件與網站一致性',
      ja: 'ドキュメントとサイトの整合',
      en: 'Docs & Website Consistency',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': '官網目前尚未提供英文版完整使用手冊',
      ja: 'オンライン詳細マニュアルは現在繁体字中国語・日本語版のみ（英語版は未掲載）',
      en: 'Full online user manual is currently available in Traditional Chinese and Japanese only',
    },
    text: {
      'zh-TW':
        '目前線上完整使用手冊提供繁體中文與日文版本，本站未提供英文完整操作手冊。英文讀者可先下載英文產品簡報並瀏覽官網英文文件區。本站已隱藏空白的聯絡欄位，並將目前產品相關的舊版 1.0.0 字樣更新為 2.6.0；英文手冊本身仍未上架，因此本項維持開放。',
      ja: 'オンライン操作マニュアルは現在繁体字中国語版と日本語版のみです。英語の完全な操作マニュアルはこのサイトに掲載していません。英語の利用者は英語の製品紹介資料 PDF とサイトの英語ドキュメントを参照できます。サイト側では空の連絡先欄を非表示にし、現行製品を指す古い 1.0.0 表記を 2.6.0 に更新しました。英語マニュアル自体は未掲載のため、この項目はオープンのままです。',
      en: 'The standalone HTML user manual is published in Traditional Chinese and Japanese only; this site does not host a full English operator manual. English-speaking users can use the English sales deck PDF and the English documentation pages. Website-side leftovers are resolved: blank contact fields are hidden, and current-product 1.0.0 strings on this site now read 2.6.0. The English manual itself is still unpublished, so this item stays open.',
    },
    workaround: {
      'zh-TW':
        '英文使用者目前可先參閱英文版產品簡報（KensaEye_Sales_Deck_EN.pdf）與網站英文版文件頁。',
      ja: '英語の利用者は、当面は英語版の製品紹介資料（KensaEye_Sales_Deck_EN.pdf）とサイトの英語ドキュメントページをご覧ください。',
      en: 'English-speaking users can currently refer to the English sales deck (KensaEye_Sales_Deck_EN.pdf) and the English documentation pages on this website.',
    },
  },
  {
    id: 'KI-020',
    severity: 'low',
    area: {
      'zh-TW': '檢查引擎（診斷）',
      ja: '検査エンジン（診断）',
      en: 'Inspection Engine (Diagnostics)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '診斷資訊已於 2.6.0 顯示實際引擎',
      ja: '診断情報は 2.6.0 で実際のエンジンを表示',
      en: 'Diagnostics shows the real engine in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的診斷資訊會顯示實際啟用的引擎，不再固定顯示不正確的引擎名稱。',
      ja: 'Engine v2.6.0 の診断情報は、実際に有効なエンジンを表示します。誤ったエンジン名の固定表示は修正済みです。',
      en: 'Diagnostics in Engine v2.6.0 shows the real engine that is active, instead of a hardcoded incorrect engine label.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。',
      ja: '2.6.0 で修正済みです。',
      en: 'Fixed in 2.6.0.',
    },
  },
  {
    id: 'KI-021',
    severity: 'low',
    area: {
      'zh-TW': '檢查引擎（學習驗證）',
      ja: '検査エンジン（学習検証）',
      en: 'Inspection Engine (Training Validation)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': '學習品質防護已於 2.6.0 提供',
      ja: '学習品質ガードは 2.6.0 で提供',
      en: 'Training quality guard is available in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的學習至少需要 3 張良品；少於 10 張或出現離群樣本時會提出警告。',
      ja: 'Engine v2.6.0 の学習には良品が最低 3 枚必要です。10 枚未満、または外れ値サンプルがある場合は警告します。',
      en: 'Training in Engine v2.6.0 needs at least 3 OK samples, and warns when there are fewer than 10 samples or when outlier samples are present.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。現場仍建議收集足夠且經確認的純良品影像再學習。',
      ja: '2.6.0 で修正済みです。現場では引き続き、確認済みの純良品画像を十分に用意してから学習してください。',
      en: 'Fixed in 2.6.0. Still collect enough verified OK-only images before training.',
    },
  },
  {
    id: 'KI-022',
    severity: 'low',
    area: {
      'zh-TW': '後端 HTTP API',
      ja: 'バックエンド HTTP API',
      en: 'Backend HTTP API',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': 'API 時間戳已於 2.6.0 統一為 UTC',
      ja: 'API タイムスタンプは 2.6.0 で UTC に統一',
      en: 'API timestamps are in UTC in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 的 API 時間戳使用 UTC。先前混用 UTC 與本機時區的問題已修正。',
      ja: 'Engine v2.6.0 の API タイムスタンプは UTC です。UTC とローカル時刻が混在する問題は修正済みです。',
      en: 'API timestamps in Engine v2.6.0 are in UTC. The earlier mix of UTC and local offsets is fixed.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。外部整合仍建議使用標準 RFC 3339 解析器。',
      ja: '2.6.0 で修正済みです。外部連携では引き続き標準の RFC 3339 パーサーを使ってください。',
      en: 'Fixed in 2.6.0. External integrations should still use a standard RFC 3339 parser.',
    },
  },
  {
    id: 'KI-023',
    severity: 'low',
    area: {
      'zh-TW': '檢查引擎（骨幹）',
      ja: '検査エンジン（バックボーン）',
      en: 'Inspection Engine (Backbone)',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': 'Engine v2.6.0 僅提供單一最佳化視覺骨幹（不支援切換重型模型）',
      ja: 'Engine v2.6.0 は軽量単一バックボーンのみ提供（重量級モデル切替は非対応）',
      en: 'Engine v2.6.0 uses a single CPU-optimized backbone (no heavy backbone switching)',
    },
    text: {
      'zh-TW':
        '為確保無獨立顯示卡之工業電腦也能穩定維持即時檢測速度，Engine v2.6.0 採用單一輕量最佳化骨幹模型，不另提供重型骨幹切換選項。公開 MVTec AD 參考集的中位延遲約 70–93 ms。',
      ja: 'GPU 非搭載の産業用 PC でもリアルタイム検査を安定維持するため、Engine v2.6.0 は最適化された単一バックボーンのみを採用しています。公開 MVTec AD 参照セットの中央値レイテンシは約 70–93 ms です。',
      en: 'To keep real-time CPU-only inspection stable on industrial PCs without a discrete GPU, Engine v2.6.0 ships with a single optimized backbone and does not offer heavier backbone options. Median latency on the public MVTec AD reference sets is about 70–93 ms.',
    },
    workaround: {
      'zh-TW': '維持使用預設 ResNet18 骨幹即可兼顧約 70–93 ms 的中位 CPU 延遲與精度。',
      ja: '既定の ResNet18 バックボーンを使い続ければ、約 70–93 ms の中央値 CPU 遅延と精度を両立できます。',
      en: 'Continue using the default ResNet18 backbone to keep both about 70–93 ms median CPU latency and accuracy.',
    },
  },
  {
    id: "KI-025",
    severity: "low",
    area: {
      'zh-TW': "工廠整合（Modbus TCP）",
      ja: "工場連携（Modbus TCP）",
      en: "Factory Integration (Modbus TCP)",
    },
    affected: "all",
    status: "fixed",
    fixedIn: "2.6.1",
    title: {
      'zh-TW': "Modbus TCP 對端回應後立即斷線的問題已於 2.6.1 修正",
      ja: "Modbus TCP で相手が応答後すぐに切断する問題を 2.6.1 で修正",
      en: "Modbus TCP reply-then-close connection test fixed in 2.6.1",
    },
    text: {
      'zh-TW': "Engine v2.6.1 的 Modbus TCP 連線測試：PLC 回覆合法資料後，即使立即正常關閉連線或重設連線（包括 Windows WSAECONNRESET），也會判定為連線成功。",
      ja: "Engine v2.6.1 の Modbus TCP 接続テストでは、PLC が正常な応答を返した直後に接続を閉じたり、リセットしたりした場合（Windows の WSAECONNRESET を含む）も、接続成功と判定します。",
      en: "In Engine v2.6.1, the Modbus TCP connection test reports success when the PLC returns a valid reply and then immediately closes or resets the connection, including WSAECONNRESET on Windows.",
    },
    workaround: {
      'zh-TW': "已於 2.6.1 修正。若仍使用舊版，請更新至 Engine v2.6.1，或讓 PLC 維持長連線。",
      ja: "2.6.1 で修正済みです。旧版を使用している場合は Engine v2.6.1 に更新するか、PLC 側で接続を維持してください。",
      en: "Fixed in 2.6.1. If you are using an older version, update to Engine v2.6.1 or keep the PLC connection alive.",
    },
  },
  {
    id: 'KI-026',
    severity: 'low',
    area: {
      'zh-TW': '資安（工作階段 Cookie）',
      ja: 'セキュリティ（セッション Cookie）',
      en: 'Security (Session Cookie)',
    },
    affected: 'all',
    status: 'fixed',
    fixedIn: '2.6.0',
    title: {
      'zh-TW': 'HTTPS 下工作階段 Cookie 已於 2.6.0 帶 Secure',
      ja: 'HTTPS ではセッション Cookie に 2.6.0 で Secure を付与',
      en: 'Session cookies use Secure under HTTPS in 2.6.0',
    },
    text: {
      'zh-TW': 'Engine v2.6.0 在 HTTPS 下會為工作階段 Cookie 加上 Secure。跨機區網存取時仍建議搭配 HTTPS 反向代理，並限制僅工廠內網連線。',
      ja: 'Engine v2.6.0 は HTTPS 利用時にセッション Cookie へ Secure を付けます。別 PC からの LAN アクセスでは、引き続き HTTPS リバースプロキシを使い、工場 LAN に限定してください。',
      en: 'Engine v2.6.0 sets the Secure flag on session cookies under HTTPS. For cross-machine LAN access, still place the service behind an HTTPS reverse proxy and keep it on the factory LAN.',
    },
    workaround: {
      'zh-TW': '已於 2.6.0 修正。如需跨機區網存取，請使用 HTTPS。',
      ja: '2.6.0 で修正済みです。別 PC から LAN アクセスする場合は HTTPS を使ってください。',
      en: 'Fixed in 2.6.0. Use HTTPS when cross-machine LAN access is required.',
    },
  },
  {
    id: 'KI-027',
    severity: 'medium',
    area: {
      'zh-TW': '檢查引擎（Preview 定位）',
      ja: '検査エンジン（Preview 位置合わせ）',
      en: 'Inspection Engine (Preview localization)',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': 'Preview 定位開啟時，旋轉的良品仍可能被判為 NG',
      ja: 'Preview 位置合わせをオンにすると、回転した良品が NG になる場合がある',
      en: 'Localization preview: rotated OK parts may still be judged NG',
    },
    text: {
      'zh-TW':
        '固定相機自動工件定位為 Preview，預設關閉。開啟定位後，旋轉的良品（15°／45°／90°）仍可能被判為 NG。旋轉正規化仍在改善中。',
      ja: '固定カメラの自動ワーク位置合わせは Preview で、初期値はオフです。位置合わせをオンにすると、回転した良品（15°／45°／90°）が NG と判定される場合があります。回転の正規化は改善中です。',
      en: 'Fixed-camera automatic part localization is a Preview feature and is off by default. With localization ON, rotated OK parts (15°/45°/90°) may still be judged NG. Rotation normalization is being improved.',
    },
    workaround: {
      'zh-TW':
        '請維持定位關閉，或將工件放在一致的角度。',
      ja: '位置合わせはオフのままにするか、ワークを一定の角度で置いてください。',
      en: 'Keep localization off, or place parts at a consistent angle.',
    },
  },
  {
    id: 'KI-028',
    severity: 'medium',
    area: {
      'zh-TW': '檢查引擎（Preview 定位）',
      ja: '検査エンジン（Preview 位置合わせ）',
      en: 'Inspection Engine (Preview localization)',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': 'Preview 定位開啟時，對稱或反光工件可能被誤判為尺寸改變或失焦',
      ja: 'Preview 位置合わせをオンにすると、対称・光沢ワークがサイズ変化やピンぼけと誤判定される場合がある',
      en: 'Localization preview: symmetric or shiny parts may be rejected as size-changed or out of focus',
    },
    text: {
      'zh-TW':
        '固定相機自動工件定位為 Preview，預設關閉。開啟定位後，圓形反光工件（例如金屬螺帽）在小幅位移後可能被判定為「尺寸已改變」，偶發的良品影像也可能被標為失焦。',
      ja: '固定カメラの自動ワーク位置合わせは Preview で、初期値はオフです。位置合わせをオンにすると、円形で光沢のあるワーク（金属ナットなど）がわずかなずれのあと「サイズが変わった」として拒否される場合があり、まれに良品画像がピンぼけと判定されることもあります。',
      en: 'Fixed-camera automatic part localization is a Preview feature and is off by default. With localization ON, round shiny parts (for example metal nuts) may be rejected as “size changed” after small shifts, and an occasional OK image may be flagged out of focus.',
    },
    workaround: {
      'zh-TW':
        '這類工件請維持定位關閉。',
      ja: 'このようなワークでは位置合わせをオフのままにしてください。',
      en: 'Keep localization off for such parts.',
    },
  },
  {
    id: "KI-029",
    severity: "low",
    area: {
      'zh-TW': "介面與輸出（產品名稱）",
      ja: "画面と出力（製品名）",
      en: "UI and Outputs (Product Name)",
    },
    affected: "all",
    status: "fixed",
    fixedIn: "2.6.1",
    title: {
      'zh-TW': "使用者可見輸出中的產品名稱已於 2.6.1 統一",
      ja: "ユーザーに表示される出力の製品名を 2.6.1 で統一",
      en: "Product name unified in user-visible outputs in 2.6.1",
    },
    text: {
      'zh-TW': "先前版本的部分授權提示、電子郵件及存檔檔名未使用一致的產品名稱。Engine v2.6.1 已將這些使用者可見輸出統一為 KensaEye。",
      ja: "以前のバージョンでは、一部のライセンス案内、メール、アーカイブのファイル名で製品名が統一されていませんでした。Engine v2.6.1 では、これらのユーザーに表示される出力を KensaEye に統一しました。",
      en: "In earlier versions, some license messages, emails, and archive file names used an inconsistent product name. Engine v2.6.1 unifies these user-visible outputs under the KensaEye name.",
    },
    workaround: {
      'zh-TW': "已於 2.6.1 修正。請更新至 Engine v2.6.1。",
      ja: "2.6.1 で修正済みです。Engine v2.6.1 に更新してください。",
      en: "Fixed in 2.6.1. Update to Engine v2.6.1.",
    },
  },
  {
    id: "KI-030",
    severity: "medium",
    area: {
      'zh-TW': "權限（示範品種）",
      ja: "権限（デモ品種）",
      en: "Permissions (Demo Recipes)",
    },
    affected: "all",
    status: "fixed",
    fixedIn: "2.6.1",
    title: {
      'zh-TW': "示範品種重設已於 2.6.1 限制為管理員並需確認",
      ja: "デモ品種のリセットを 2.6.1 で管理者のみに制限し確認を追加",
      en: "Demo recipe reset requires administrator confirmation in 2.6.1",
    },
    text: {
      'zh-TW': "先前版本中，作業員可以重設示範品種。Engine v2.6.1 起，只有管理員可以重設示範品種，且執行前必須確認；作業員與工程師無法執行此操作。",
      ja: "以前のバージョンでは、オペレーターがデモ品種をリセットできました。Engine v2.6.1 からは、管理者のみがデモ品種をリセットでき、実行前に確認が必要です。オペレーターとエンジニアはこの操作を実行できません。",
      en: "In earlier versions, an operator could reset demo recipes. Starting with Engine v2.6.1, only administrators can reset demo recipes and must confirm before the reset; operators and engineers cannot perform this action.",
    },
    workaround: {
      'zh-TW': "已於 2.6.1 修正。若仍使用舊版，請更新至 Engine v2.6.1 並先備份品種。",
      ja: "2.6.1 で修正済みです。旧版を使用している場合は、品種をバックアップしてから Engine v2.6.1 に更新してください。",
      en: "Fixed in 2.6.1. If you are using an older version, back up your recipes and update to Engine v2.6.1.",
    },
  },
  {
    id: "KI-031",
    severity: "low",
    area: {
      'zh-TW': "介面（多語系翻譯）",
      ja: "画面（多言語翻訳）",
      en: "UI (Translations)",
    },
    affected: "all",
    status: "fixed",
    fixedIn: "2.6.1",
    title: {
      'zh-TW': "多語系翻譯問題已於 2.6.1 修正",
      ja: "多言語翻訳の問題を 2.6.1 で修正",
      en: "Translation issues fixed in 2.6.1",
    },
    text: {
      'zh-TW': "先前版本的部分授權提示、日文畫面、PLC 狀態、稽核紀錄與預設班別名未完整翻譯。Engine v2.6.1 已修正這些翻譯，會依目前選擇的語言顯示。",
      ja: "以前のバージョンでは、一部のライセンス案内、日本語画面、PLC ステータス、監査ログ、初期のシフト名が十分に翻訳されていませんでした。Engine v2.6.1 でこれらの翻訳を修正し、現在選択している言語で表示します。",
      en: "Earlier versions had incomplete translations in some license messages, the Japanese interface, PLC status, audit logs, and default shift names. Engine v2.6.1 fixes these translations so they appear in the selected language.",
    },
    workaround: {
      'zh-TW': "已於 2.6.1 修正。請更新至 Engine v2.6.1。",
      ja: "2.6.1 で修正済みです。Engine v2.6.1 に更新してください。",
      en: "Fixed in 2.6.1. Update to Engine v2.6.1.",
    },
  },
  {
    id: "KI-032",
    severity: "medium",
    area: {
      'zh-TW': "檢查引擎（Preview 定位）",
      ja: "検査エンジン（Preview 位置合わせ）",
      en: "Inspection Engine (Preview localization)",
    },
    affected: "all",
    status: "open",
    title: {
      'zh-TW': "Engine v2.6.1 Preview 工件定位的已知限制",
      ja: "Engine v2.6.1 Preview ワーク位置合わせの既知の制限",
      en: "Known limits of Preview workpiece localization in Engine v2.6.1",
    },
    text: {
      'zh-TW': "工件定位為 Preview 功能，預設關閉。開啟定位時，Windows 正式版每張影像約增加 0.5–0.8 秒。尚未妥善處理：metal_nut 上下平移 ±30 像素，以及 bottle 旋轉 90°，這些良品仍可能被判為不良。接近對稱的工件若將允許角度調大，刮傷可能導致方向判斷錯誤。",
      ja: "ワーク位置合わせは Preview 機能で、初期値はオフです。位置合わせをオンにすると、Windows 商用版では画像 1 枚あたり約 0.5–0.8 秒増加します。未対応の状況：metal_nut の上下 ±30 ピクセルの移動、および bottle の 90° 回転では、良品が不良と判定される場合があります。対称に近いワークで許容角度を広げると、傷によって向きを誤って推定することがあります。",
      en: "Workpiece localization is a Preview feature and is off by default.Enabling localization adds about 0.5–0.8 seconds per image on the Windows commercial build. Not yet handled: metal_nut shifted vertically by ±30 pixels and bottle rotated 90°; these OK parts may still be judged defective. On nearly symmetric parts, widening the allowed angle can let a scratch cause the orientation to be estimated incorrectly.",
    },
    workaround: {
      'zh-TW': "若遇到上述情況，請維持定位關閉，或保持工件的位置與方向一致。接近對稱的工件請勿任意調大允許轉正角度（maxRotationDeg）。啟用前請以實際工件驗證判定結果與檢查時間。",
      ja: "上記の状況が発生する場合は、位置合わせをオフのままにするか、ワークの位置と向きを一定にしてください。対称に近いワークでは、許容回転角度（maxRotationDeg）をむやみに広げないでください。有効にする前に、実際のワークで判定結果と検査時間を確認してください。",
      en: "If these cases occur, keep localization off or place parts in a consistent position and orientation. For nearly symmetric parts, do not widen the allowed rotation (maxRotationDeg) unnecessarily. Before enabling the feature, verify inspection results and inspection time with actual parts.",
    },
  },

]

export function countKnownIssuesBySeverity(
  issues: KnownIssue[],
  status?: KnownIssueStatus,
): Record<KnownIssueSeverity, number> {
  const counts: Record<KnownIssueSeverity, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  }
  for (const issue of issues) {
    if (status && issue.status !== status) continue
    counts[issue.severity] += 1
  }
  return counts
}

export function getKnownIssueById(id: string): KnownIssue | undefined {
  return knownIssues.find((issue) => issue.id === id)
}

export function getDownloadHighlightIssues(): KnownIssue[] {
  return DOWNLOAD_HIGHLIGHT_IDS.map((id) => getKnownIssueById(id)).filter(
    (issue): issue is KnownIssue => issue !== undefined,
  )
}
