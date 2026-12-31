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
  title: Localized
  text: Localized
  workaround: Localized
}

export const KNOWN_ISSUES_META = {
  product: 'Engine v2.5',
  build: '3b66598',
  testedAt: '2026-12-31',
  lastUpdated: '2026-12-31',
} as const

export const KNOWN_ISSUE_SEVERITIES: KnownIssueSeverity[] = [
  'critical',
  'high',
  'medium',
  'low',
]

export const DOWNLOAD_HIGHLIGHT_IDS = [
  'KI-004',
  'KI-009',
  'KI-012',
  'KI-016',
  'KI-005',
  'KI-013',
] as const

export const knownIssuesCopy = {
  title: { 'zh-TW': '已知問題', ja: '既知の問題', en: 'Known issues' },
  intro: {
    'zh-TW':
      '本清單來自 2026-12-31 對 Engine v2.5（建置 3b66598）進行的自動化全功能測試。下列項目目前狀態皆為開放（open），修正將於後續版本公布。',
    ja: 'この一覧は、2026-12-31 に Engine v2.5（ビルド 3b66598）へ実施した自動の全機能テストに基づきます。掲載項目の状態は現在すべてオープン（open）で、修正は今後のリリースで公開します。',
    en: 'This list comes from automated full-feature testing of Engine v2.5 (build 3b66598) on 2026-12-31. Every item is currently open, and fixes will be published in a later release.',
  },
  lastUpdated: {
    'zh-TW': '最後更新：2026-12-31',
    ja: '最終更新：2026-12-31',
    en: 'Last updated: 2026-12-31',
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
    status: 'open',
    title: {
      'zh-TW': 'OPC-UA 端點目前僅為預覽級簡化封包，尚未相容標準 SCADA／UaExpert 客戶端',
      ja: 'OPC-UA エンドポイントは現在簡易実装であり、標準 SCADA／UaExpert クライアントに未対応',
      en: 'OPC-UA endpoint uses simplified framing and is not yet compatible with standard OPC-UA clients',
    },
    text: {
      'zh-TW':
        '目前版本內建的 OPC-UA 端點僅提供簡化節點查詢，尚未完整相容標準 IEC 62541 OPC-UA 客戶端（如 UaExpert、Ignition 或一般 SCADA）。若需立即與產線 PLC／上位系統連動，建議先使用已驗證的 Modbus TCP 或 MES REST／Watch-Folder 介面，完整標準 OPC-UA 伺服器將於後續版本補齊。',
      ja: '現バージョンの OPC-UA 機能は簡易ノード応答のみで、UaExpert や一般的な SCADA などの標準 IEC 62541 クライアントからの接続・参照には未対応です。現場連携には検証済みの Modbus TCP または MES（REST／Watch-Folder）をご利用ください。',
      en: 'The current OPC-UA endpoint returns a simplified node dump and is not yet compatible with standard IEC 62541 clients (such as UaExpert, asyncua, or industrial SCADA). For immediate factory integration, use the verified Modbus TCP or MES (REST / Watch-Folder) interfaces.',
    },
    workaround: {
      'zh-TW':
        '目前工廠端整合建議改用已通過驗證的 Modbus TCP（Server／Client）或 MES REST / Watch-Folder 介面。',
      ja: '現時点の工場連携では、検証済みの Modbus TCP（Server／Client）または MES REST / Watch-Folder インターフェースの利用を推奨します。',
      en: 'For factory integration today, use the verified Modbus TCP (Server / Client) or MES REST / Watch-Folder interfaces.',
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
    status: 'open',
    title: {
      'zh-TW': '多帳號管理介面尚未開放（目前僅提供單一管理員帳號）',
      ja: 'マルチユーザー管理画面が未実装（現在は管理者アカウント 1 件のみ）',
      en: 'User management UI/API is not yet available (single admin account only)',
    },
    text: {
      'zh-TW':
        '雖然系統底層已具備角色權限控管架構，但目前版本尚未提供建立「操作員／工程師」等多組帳號的管理畫面。導入初期請先以主管理員帳號搭配現場作業權限規範使用，完整多帳號管理功能將於後續更新提供。',
      ja: 'ロールベースの権限制御基盤は内蔵していますが、現バージョンではオペレーターやエンジニアなどの追加アカウントを作成・管理する画面が未提供です。当面は管理者アカウントで運用いただき、今後のアップデートで対応予定です。',
      en: 'While role-based permission checks exist internally, the current release does not yet include a UI or API to create or manage additional Operator or Engineer accounts. Operate with the primary administrator account until multi-user management is added.',
    },
    workaround: {
      'zh-TW':
        '目前版本請以單一管理員帳號搭配作業規範管理，待後續版本補齊使用者管理介面。',
      ja: '現バージョンでは単一の管理者アカウントと作業手順で運用し、ユーザー管理画面は今後のバージョンで提供されるまでお待ちください。',
      en: 'For this release, operate with the single administrator account together with your shop-floor procedures until the user-management UI is added in a later version.',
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
    status: 'open',
    title: {
      'zh-TW': '內建自我檢測（Self-Test）中 PRO-500 示範項目出現誤判（7/9 通過）',
      ja: '内蔵セルフテストの PRO-500 デモ項目で誤検出が発生（7/9 合格）',
      en: 'Built-in Self-Test fails 2 of 9 checks on the PRO-500 demo recipe',
    },
    text: {
      'zh-TW':
        '執行系統內建自我檢測時，PRO-500 三段複合示範配方的 2 項測試（含配方匯出入驗證）在目前版本會將示範良品誤判為 NG，顯示 7/9 通過。此問題僅限內建示範資料，不影響您以實際產線工件建立的檢查配方，將於下版修正示範配方門檻。',
      ja: '内蔵セルフテストを実行すると、PRO-500 複合デモレシピに関する 2 項目（エクスポート／インポート検証含む）でデモ良品が NG と判定され 7/9 合格となります。実ワークで学習する本番レシピには影響せず、次回アップデートで修正予定です。',
      en: 'Running the built-in Self-Test reports 7/9 passed because the bundled PRO-500 multi-stage demo recipe false-rejects its demo OK images (affecting both the multi-stage check and the recipe bundle round-trip check). This only affects the bundled demo recipe, not user-trained production recipes.',
    },
    workaround: {
      'zh-TW':
        '不影響自行建立並以實際產線良品學習之配方；執行驗收時請以實物樣本建立專屬配方，勿以內建 PRO-500 示範配方作為判準。',
      ja: '実ラインの良品で学習した自作レシピには影響しません。受入時は実サンプルで専用レシピを作成し、内蔵 PRO-500 デモレシピを判定基準にしないでください。',
      en: 'This does not affect recipes you create and train on real production OK parts. For acceptance, build a dedicated recipe from physical samples and do not use the bundled PRO-500 demo recipe as the pass/fail criterion.',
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
        'Engine v2.5 目前僅提供 Windows 10/11 x64 安裝版與免安裝版，Ubuntu 24.04 .deb 安裝包尚在打包整備中，待完成驗證後將同步補上載點與 SHA-256。',
      ja: 'Engine v2.5 は現在 Windows 10/11 x64 版（インストーラー／ポータブル）のみの提供です。Ubuntu 24.04 向け .deb パッケージは整備完了後に公開予定です。',
      en: 'Engine v2.5 is currently available for Windows 10/11 x64 (installer and portable) only. The Ubuntu 24.04 .deb package is pending commercial build packaging and validation.',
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
    status: 'open',
    title: {
      'zh-TW': '執行全系統還原後必須立即重啟程式，否則會出現存取異常',
      ja: 'システム復元後は必ずアプリ／サービスを再起動してください',
      en: 'Restart is required immediately after full-system restore to avoid HTTP 500 errors',
    },
    text: {
      'zh-TW':
        '匯入全系統備份（kensaeye-system.zip）完成後，請務必立即完全關閉並重新啟動 KensaEye 程式或服務。若未重啟即繼續操作，部分頁面與 API 可能因資料庫檔案已切換而回傳錯誤。',
      ja: 'システムバックアップ（kensaeye-system.zip）の復元完了後は、直ちに KensaEye を完全終了して再起動してください。再起動せずに操作を続けると一部画面でエラーが発生する場合があります。',
      en: 'After restoring a full-system backup (kensaeye-system.zip), immediately quit and restart KensaEye (or its Windows service). Continuing to use the app before restarting can cause database errors on subsequent requests.',
    },
    workaround: {
      'zh-TW':
        '執行系統還原後，請務必立即完全關閉並重新啟動 KensaEye（或重新啟動 Windows 服務），再繼續任何操作。',
      ja: 'システム復元のあと、必ず直ちに KensaEye を完全終了して再起動する（または Windows サービスを再起動する）まで、ほかの操作を続けないでください。',
      en: 'After a system restore, fully quit and restart KensaEye (or restart the Windows service) immediately before continuing with any other operation.',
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
    status: 'open',
    title: {
      'zh-TW': 'MES 驗證標頭欄位請勿填入權杖，以免匯出支援診斷包時外洩',
      ja: 'MES 設定の Auth Header 欄にはトークンを入力しないでください（診断バンドルにそのまま出力されます）',
      en: 'Do not paste secrets into the MES Auth Header field (exported verbatim in support bundles)',
    },
    text: {
      'zh-TW':
        '匯出支援診斷包時，系統會自動遮罩 MES 的「權杖（Auth Token）」欄位，但不會遮罩「標頭名稱（Auth Header）」欄位。請確認標頭名稱僅填寫如 Authorization，勿將機密權杖貼入標頭名稱欄位；外送診斷包前仍建議人工檢視一次。',
      ja: 'サポート診断バンドル出力時、MES の Auth Token 欄は自動的にマスクされますが、Auth Header 欄はマスクされません。Auth Header 欄には Authorization などのヘッダー名のみを入力し、シークレットやトークンを記入しないようご注意ください。',
      en: 'Support diagnostics bundles automatically mask the MES Auth Token field, but not the Auth Header name field. Ensure Auth Header contains only a header name (e.g., Authorization) and never a bearer token or secret.',
    },
    workaround: {
      'zh-TW':
        '設定 MES 驗證時，請確保「驗證標頭名稱（Auth Header）」僅填寫標頭名稱（如 Authorization），切勿將 Token 貼入此欄位；Token 務必只填於「驗證權杖（Auth Token）」欄位。',
      ja: 'MES 認証を設定するときは、「認証ヘッダー名（Auth Header）」には Authorization などのヘッダー名だけを入力し、Token をこの欄へ貼らないでください。Token は必ず「認証トークン（Auth Token）」欄だけに入力します。',
      en: 'When configuring MES authentication, put only a header name (such as Authorization) in Auth Header and never paste a token into that field. Enter the token only in the Auth Token field.',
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
    status: 'open',
    title: {
      'zh-TW': 'Windows 資料目錄請以系統權限控管（本機金鑰尚未啟用 Windows DPAPI）',
      ja: 'Windows のデータフォルダは NTFS 権限で保護してください（DPAPI 未対応）',
      en: 'Restrict Windows data folder NTFS permissions (Windows DPAPI key protection pending)',
    },
    text: {
      'zh-TW':
        '目前版本於 Windows 平台上尚未整合 Windows DPAPI 硬體／帳戶金鑰保護。部署於產線工控機時，請透過 Windows 資料夾安全性設定（NTFS ACL）限制資料目錄僅限管理員與服務帳號讀寫，並避免將資料目錄備份至未加密的共用空間。',
      ja: '現バージョンでは Windows DPAPI によるローカル鍵保護が未実装です。工場 PC へ導入する際は、データフォルダのアクセス権限（NTFS ACL）を管理者および実行アカウントのみに制限してください。',
      en: 'Local secret key storage on Windows does not yet use Windows DPAPI. Restrict NTFS permissions on the KensaEye data folder to administrators and the service account, and never share the data directory.',
    },
    workaround: {
      'zh-TW':
        '請於 Windows 檔案系統（NTFS ACL）手動限制 KensaEye 資料目錄（預設 C:\\ProgramData\\KensaEye\\data 或免安裝版 data\\）僅限執行服務帳號與系統管理員存取，切勿將資料夾分享或放入公開雲端。',
      ja: 'Windows のファイルシステム（NTFS ACL）で、KensaEye のデータディレクトリ（既定は C:\\ProgramData\\KensaEye\\data、ポータブル版は data\\）へのアクセスを、実行サービスアカウントとシステム管理者だけに手動で制限してください。フォルダを共有したり公開クラウドへ置いたりしないでください。',
      en: 'On the Windows file system (NTFS ACL), manually restrict the KensaEye data directory (default C:\\ProgramData\\KensaEye\\data, or data\\ for the portable package) so that only the service account and administrators can access it. Do not share the folder or place it on a public cloud.',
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
    status: 'open',
    title: {
      'zh-TW': '免安裝版在全新 Windows 電腦上需先安裝 Microsoft Visual C++ 執行階段（x64）',
      ja: 'ポータブル版をクリーンな Windows で起動するには Visual C++ 再頒布可能パッケージ（x64）が必要',
      en: 'Portable package requires Microsoft Visual C++ 2015–2022 Redistributable (x64) on clean Windows PCs',
    },
    text: {
      'zh-TW':
        'Windows 免安裝壓縮包未內附 Visual C++ 2015–2022 執行階段 DLL。若於全新系統環境啟動失敗或提示缺少 vcruntime140.dll／msvcp140.dll，請先安裝 Microsoft 官方 Visual C++ 2015–2022 Redistributable (x64)。',
      ja: 'Windows ポータブル版には vcruntime140.dll／msvcp140.dll が同梱されていません。新規インストール直後の Windows 環境で起動できない場合は、Microsoft 公式の Visual C++ 2015–2022 Redistributable (x64) を事前に導入してください。',
      en: 'The Windows portable zip does not bundle Visual C++ runtime DLLs. On a clean Windows installation, install the official Microsoft Visual C++ 2015–2022 Redistributable (x64) if startup reports missing vcruntime140.dll or msvcp140.dll.',
    },
    workaround: {
      'zh-TW':
        '於全新 Windows 電腦部署前，請先從 Microsoft 官方安裝 Visual C++ 2015–2022 Redistributable (x64)。',
      ja: 'クリーンな Windows PC へ導入する前に、Microsoft 公式の Visual C++ 2015–2022 Redistributable (x64) をインストールしてください。',
      en: 'Before deploying on a clean Windows PC, install the official Microsoft Visual C++ 2015–2022 Redistributable (x64).',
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
    status: 'open',
    title: {
      'zh-TW': '命令列驗收工具（kensaeye-bench）需先指定已設定完成的配方 ID',
      ja: 'CLI 評価ツール（kensaeye-bench）は事前に設定済みのレシピ ID 指定が必要',
      en: 'kensaeye-bench CLI requires a pre-configured recipe ID even when -dataset is provided',
    },
    text: {
      'zh-TW':
        '執行命令列驗收工具時，即使已指定資料集資料夾，目前仍需先在系統內建立並完成參數設定的配方再傳入配方 ID。若傳入未完成參數初始化的空白配方，可能導致所有良品被判為 NG。',
      ja: 'コマンドライン評価ツールはデータセット指定時でも既存のレシピ ID が必須です。パラメータ未設定の空レシピを指定すると良品がすべて NG 判定される場合があるため、UI で設定済みのレシピをご利用ください。',
      en: 'The kensaeye-bench CLI does not auto-create a temporary recipe for -dataset runs and requires an existing configured recipe ID. Passing an uninitialized recipe can cause 100% false rejection without a warning.',
    },
    workaround: {
      'zh-TW':
        '使用 kensaeye-bench 進行驗收評估時，請先在 KensaEye UI 內完整建立並設定好含有效 ROI 與嚴格度參數之配方後，再指定其 recipe ID 執行。',
      ja: 'kensaeye-bench で受入評価するときは、先に KensaEye UI で有効な ROI と厳格度パラメータを含むレシピを完全に作成・設定し、その recipe ID を指定して実行してください。',
      en: 'When using kensaeye-bench for acceptance evaluation, first fully create and configure a recipe in the KensaEye UI with a valid ROI and strictness, then run the tool with that recipe ID.',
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
    status: 'open',
    title: {
      'zh-TW': 'Windows 免安裝壓縮包未設定解壓密碼（請妥善保管授權下載檔案）',
      ja: 'Windows ポータブル版 ZIP はパスワード未設定です（保管にご注意ください）',
      en: 'Windows portable zip archive is not password-encrypted',
    },
    text: {
      'zh-TW':
        '目前的 Windows 免安裝 .zip 檔未設定壓縮檔密碼，僅透過私人下載連結之帳號授權進行存取控管。取得檔案後請存放於廠內受控空間，勿轉傳或上傳至公開分享平台。',
      ja: '現在の Windows ポータブル版 .zip には展開パスワードが設定されておらず、非公開ダウンロードリンクのアクセス制御のみで保護されています。取得後は社内管理領域に保管し、再配布はお控えください。',
      en: 'The Windows portable .zip archive is currently unencrypted and relies on private download link access control. Store downloaded copies in a controlled internal location and do not redistribute.',
    },
    workaround: {
      'zh-TW':
        '目前以私人 Google Drive 僅限授權 Email 存取控管下載權限；如需以 USB 或內部傳檔，建議自行另行加密保存。',
      ja: '現時点では非公開の Google Drive により、許可されたメールアドレスだけがダウンロードできるよう制御しています。USB や社内転送が必要な場合は、別途暗号化して保管することを推奨します。',
      en: 'Download access is currently controlled through a private Google Drive link limited to authorized email addresses. If you need to copy the file by USB or internal transfer, encrypt it separately for storage.',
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
    status: 'open',
    title: {
      'zh-TW': '程式內部版本顯示為建置雜湊碼（3b66598）且 Windows 檔案詳細資料未填入版本號',
      ja: 'アプリ内のバージョン表記がビルドハッシュ（3b66598）となり、Windows プロパティにバージョンが空欄',
      en: 'In-app version displays build hash (3b66598) and Windows EXE FileVersion metadata is blank',
    },
    text: {
      'zh-TW':
        '本版（Engine v2.5）於系統資訊頁與 VERSION.txt 中顯示的是內部建置識別碼（3b66598），且 Windows 檔案右鍵內容的「詳細資料」版本欄位目前為空白。此為外觀顯示問題，不影響功能，建議以官網 SHA-256 作為版本確認依據。',
      ja: '本リリース（Engine v2.5）ではアプリ内表記や VERSION.txt に内部ビルド識別子（3b66598）が表示され、Windows のファイルプロパティ詳細のバージョン欄が空欄になっています。機能への影響はありません。',
      en: 'Engine v2.5 currently reports its internal build hash (3b66598) in VERSION.txt and the version endpoint, and Windows file properties show blank FileVersion fields. This is cosmetic only; verify releases via the published SHA-256 checksum.',
    },
    workaround: {
      'zh-TW': '核對安裝版本時請同時比對官網下載頁之檔名（v2.5）與 SHA-256 雜湊值。',
      ja: 'インストール済みバージョンを確認するときは、公式ダウンロードページのファイル名（v2.5）と SHA-256 ハッシュをあわせて照合してください。',
      en: 'When verifying the installed version, also match the filename (v2.5) and SHA-256 checksum published on the Download page.',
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
    status: 'open',
    title: {
      'zh-TW': '僅修改配方名稱或基本描述時不會自動建立版本快照',
      ja: 'レシピの基本情報（名称など）のみを変更した場合はバージョン履歴が自動作成されません',
      en: 'Editing recipe metadata (e.g., name) does not automatically create a version snapshot',
    },
    text: {
      'zh-TW':
        '目前版本在僅編輯配方基本欄位（如名稱、備註）時不會自動產生新的版本快照。若需保留變更前後的完整紀錄，建議同步使用配方匯出（.kensaeye.zip）功能留存備份。',
      ja: '現バージョンではレシピ名などの基本項目のみを編集した場合、自動的にバージョンスナップショットが作成されません。重要な変更前にはレシピのエクスポート（.kensaeye.zip）によるバックアップを併用してください。',
      en: 'Updating basic recipe metadata alone does not currently create a recipe version snapshot. Export the recipe (.kensaeye.zip) before major edits if you need a guaranteed backup point.',
    },
    workaround: {
      'zh-TW':
        '變更重要檢測參數或訓練模型後，建議搭配匯出 `.kensaeye.zip` 作為額外版本留存。',
      ja: '重要な検査パラメータや学習モデルを変更したあとは、追加の版管理として `.kensaeye.zip` の書き出しを併用することを推奨します。',
      en: 'After changing important inspection parameters or retraining a model, also export a `.kensaeye.zip` as an extra version backup.',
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
    status: 'open',
    title: {
      'zh-TW': '條碼自動切換配方對部分 1D 條碼（如 Code39）或灰階影像可能無法辨識',
      ja: 'バーコードによる品種切替で一部の 1D バーコード（Code39 等）やグレースケール画像が認識されない場合があります',
      en: 'Barcode recipe switching may fail to decode certain 1D barcodes (e.g., Code39) or grayscale images',
    },
    text: {
      'zh-TW':
        '自動化測試中發現條碼切換功能對部分合成 Code39 灰階條碼影像會回報找不到條碼。上線導入條碼切線功能前，請務必使用實際工單條碼（建議優先採用 QR Code 或 Code128）於現場光源下實測確認。',
      ja: '自動テストにおいて、一部の Code39 グレースケール画像でバーコード未検出（422）となる事象を確認しました。本番導入前に実際の帳票バーコード（QR コードまたは Code128 を推奨）で実機検証を行ってください。',
      en: 'Automated testing observed barcode_not_found on a clean synthetic Code39 grayscale PNG. Before relying on barcode-triggered recipe switching in production, test with your actual work-order labels (QR Code or Code128 recommended).',
    },
    workaround: {
      'zh-TW':
        '實務上請優先使用 QR Code 或 Code128 條碼，並以 24-bit RGB 彩色攝影機畫面進行掃描測試。',
      ja: '実運用では QR コードまたは Code128 を優先し、24-bit RGB のカラーカメラ画像でスキャン試験を行ってください。',
      en: 'In practice, prefer QR Code or Code128 barcodes, and test scanning with 24-bit RGB color camera frames.',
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
    status: 'open',
    title: {
      'zh-TW': 'Windows 安裝版需系統管理員權限，且解除安裝後會保留歷史資料夾',
      ja: 'Windows インストーラー版は管理者権限が必要で、アンインストール後もデータフォルダが残ります',
      en: 'Windows installer requires administrator privileges and retains ProgramData on uninstall',
    },
    text: {
      'zh-TW':
        'Windows 安裝版需要本機系統管理員權限方可安裝；解除安裝時為避免誤刪產線歷史檢測紀錄，系統會保留 C:\\ProgramData\\KensaEye 資料夾。若無管理員權限請改用免安裝版；若需完全清除資料請於移除後手動刪除該資料夾。',
      ja: 'インストーラー版は管理者権限が必要です。また、検査履歴の誤削除を防ぐためアンインストール後も C:\\ProgramData\\KensaEye フォルダが保持されます。管理者権限がない場合はポータブル版をご利用ください。',
      en: 'The Windows installer requires administrator rights. To prevent accidental loss of inspection records, C:\\ProgramData\\KensaEye is preserved after uninstall—delete it manually if you want a complete wipe, or use the portable zip for non-admin setups.',
    },
    workaround: {
      'zh-TW':
        '無系統管理員權限之環境請改用免安裝版（.zip）；若需徹底移除本機資料，解除安裝後請手動刪除 C:\\ProgramData\\KensaEye。',
      ja: '管理者権限がない環境ではポータブル版（.zip）を使ってください。ローカルデータを完全に削除する場合は、アンインストール後に C:\\ProgramData\\KensaEye を手動で削除してください。',
      en: 'On systems without administrator rights, use the portable package (.zip). To fully remove local data, delete C:\\ProgramData\\KensaEye manually after uninstalling.',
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
      'zh-TW': '官網目前尚未提供英文版完整使用手冊，部分預留欄位仍待更新',
      ja: 'オンライン詳細マニュアルは現在繁体字中国語・日本語版のみ（英語版は準備中）',
      en: 'Full online user manual is currently available in Traditional Chinese and Japanese only',
    },
    text: {
      'zh-TW':
        '目前線上完整使用手冊提供繁體中文與日文版本，英文版完整手冊將於後續補齊（英文讀者可先下載英文產品簡報並瀏覽官網英文文件區）；官網聯絡窗口與 Linux 套件版本名稱亦將隨後續版本同步更新。',
      ja: 'オンライン操作マニュアルは現在繁体字中国語版と日本語版のみ提供しています（英語版は今後追加予定。英語の製品紹介資料 PDF はダウンロード可能です）。',
      en: 'The standalone HTML user manual is currently published in Traditional Chinese and Japanese; an English HTML manual is planned (the English sales deck PDF and English web documentation are available now).',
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
    status: 'open',
    title: {
      'zh-TW': '系統診斷資訊頁之引擎名稱顯示為「Pure Go」（實際已啟用 OpenVINO 加速）',
      ja: '診断情報のエンジン表記が「Pure Go」のまま（実際は OpenVINO が有効）',
      en: "Diagnostics endpoint labels the engine as 'Pure Go' even when OpenVINO is active",
    },
    text: {
      'zh-TW':
        '診斷資訊端點目前固定顯示「Pure Go」字樣，屬顯示文字未隨商業版建置標籤切換之小瑕疵；實際推論已啟用 OpenVINO 加速，可由安裝目錄下 VERSION.txt 確認。',
      ja: '診断画面のエンジン名表記が「Pure Go」固定になっていますが、商業ビルドでは OpenVINO 推論が有効です（VERSION.txt で確認可能）。表示のみの軽微な不具合です。',
      en: "The diagnostics endpoint currently hardcodes the label 'Pure Go' even in the OpenVINO-enabled commercial build. This is a display-only issue; verify active acceleration in VERSION.txt.",
    },
    workaround: {
      'zh-TW':
        '可透過 runtime\\VERSION.txt 確認 OpenVINO / OpenCV / zxing 均已啟用（enabled）。',
      ja: 'runtime\\VERSION.txt で OpenVINO / OpenCV / zxing がいずれも有効（enabled）であることを確認できます。',
      en: 'You can confirm in runtime\\VERSION.txt that OpenVINO / OpenCV / zxing are all enabled.',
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
    status: 'open',
    title: {
      'zh-TW': '學習階段尚未自動阻擋樣本數過少或疑似混入不良品的訓練集',
      ja: '学習時にサンプル数不足や不良品混入の自動警告はまだありません',
      en: 'Training does not yet warn on too few OK samples or contaminated training sets',
    },
    text: {
      'zh-TW':
        '系統目前允許極少量（甚至 1 張）影像完成學習，且不會自動偵測訓練集是否誤混不良品。為確保檢測穩定度，建議每個品項至少收集 15–30 張經確認的純良品圖片再進行學習。',
      ja: '現バージョンでは 1 枚のみのサンプルでも学習が完了し、学習セットへの不良品混入も自動検知されません。安定した精度を得るため、確認済みの良品画像を 15〜30 枚以上ご用意ください。',
      en: 'Training currently succeeds even with a single OK image and does not automatically detect defective samples accidentally included in the OK training set. Always use at least 15–30 verified OK images per product.',
    },
    workaround: {
      'zh-TW':
        '訓練每個品項時，請務必提供至少 15–30 張經人工複核確認的純良品影像，避免混入任何瑕疵件。',
      ja: '各品種を学習するときは、人手で再確認した純良品画像を少なくとも 15–30 枚用意し、不良品が混入しないようにしてください。',
      en: 'When training each product, always provide at least 15–30 verified OK-only images that have been reviewed by a person, and do not include any defective parts.',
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
    status: 'open',
    title: {
      'zh-TW': '部分 API 回傳時間戳混用 UTC 與本機時區格式',
      ja: '一部 API のタイムスタンプで UTC とローカル時刻オフセットが混在',
      en: 'API timestamps mix UTC (Z) and local timezone offsets across endpoints',
    },
    text: {
      'zh-TW':
        '系統不同 API 端點回傳的 RFC 3339 時間戳目前有部分使用 UTC（Z）、部分使用主機本機時區偏移。進行第三方程式串接時請使用標準 RFC 3339 日期時間解析函式，即可正確轉換。',
      ja: '一部の API 応答で RFC 3339 形式の UTC（Z）とローカルタイムゾーン表記が混在しています。外部連携時は標準の RFC 3339 パーサーで読み取ってください。',
      en: 'Some API endpoints return RFC 3339 timestamps in UTC (Z) while others use the host local offset. Use a standard RFC 3339 parser when integrating external tools.',
    },
    workaround: {
      'zh-TW':
        '外部整合程式解析時間戳時請使用標準 RFC 3339 解析器（自動處理 Z 與時區偏移）。',
      ja: '外部連携プログラムでタイムスタンプを解析するときは、標準の RFC 3339 パーサー（Z とタイムゾーンオフセットを自動処理）を使ってください。',
      en: 'When an external integration parses timestamps, use a standard RFC 3339 parser (which handles both Z and timezone offsets automatically).',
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
      'zh-TW': 'Engine v2.5 僅提供單一最佳化視覺骨幹（不支援切換重型模型）',
      ja: 'Engine v2.5 は軽量単一バックボーンのみ提供（重量級モデル切替は非対応）',
      en: 'Engine v2.5 uses a single CPU-optimized backbone (no heavy backbone switching)',
    },
    text: {
      'zh-TW':
        '為確保無獨立顯示卡之工業電腦也能穩定維持約 100 ms 內的即時檢測速度，Engine v2.5 採用單一輕量最佳化骨幹模型，不另提供重型骨幹切換選項。',
      ja: 'GPU 非搭載の産業用 PC でも約 100 ms クラスの推論速度を安定維持するため、Engine v2.5 は最適化された単一バックボーンのみを採用しています。',
      en: 'To keep CPU-only inference near ~100 ms on fanless industrial PCs, Engine v2.5 ships with a single optimized backbone and does not offer heavier backbone options.',
    },
    workaround: {
      'zh-TW': '維持使用預設 ResNet18 骨幹即可兼顧 ~92–100 ms CPU 延遲與精度。',
      ja: '既定の ResNet18 バックボーンを使い続ければ、約 92–100 ms の CPU 遅延と精度を両立できます。',
      en: 'Continue using the default ResNet18 backbone to keep both ~92–100 ms CPU latency and accuracy.',
    },
  },
  {
    id: 'KI-025',
    severity: 'low',
    area: {
      'zh-TW': '工廠整合（Modbus TCP）',
      ja: '工場連携（Modbus TCP）',
      en: 'Factory Integration (Modbus TCP)',
    },
    affected: 'all',
    status: 'open',
    title: {
      'zh-TW': 'Modbus TCP 客戶端模式建議搭配維持長連線（Keep-Alive）之 PLC',
      ja: 'Modbus TCP クライアントモードでは Keep-Alive 対応の PLC を推奨',
      en: 'Modbus TCP Client mode expects persistent TCP connections from the PLC',
    },
    text: {
      'zh-TW':
        '若使用 KensaEye 作為 Modbus TCP 客戶端主動輪詢 PLC，請確保 PLC 端支援並維持 TCP 長連線；若 PLC 會在每次回應後立即斷線，建議改由 KensaEye 擔任 Modbus TCP 伺服器端並由 PLC 主動讀寫暫存器。',
      ja: 'KensaEye を Modbus TCP クライアントとして使用する際、応答直後に接続を切断する PLC では接続テストが失敗する場合があります。TCP 長接続を維持するか、KensaEye を Modbus TCP サーバーモードで運用してください。',
      en: 'When running KensaEye as a Modbus TCP Client, PLCs that immediately close the TCP socket after a single response can trigger a connection test error. Keep TCP connections alive on the PLC or run KensaEye in Modbus TCP Server mode.',
    },
    workaround: {
      'zh-TW':
        '請確認 PLC 端 Modbus TCP Server 保持標準 TCP Keep-Alive 長連線，或改採 KensaEye 作為 Modbus TCP Server 由 PLC 主動讀寫。',
      ja: 'PLC 側の Modbus TCP Server が標準の TCP Keep-Alive 長接続を維持することを確認するか、KensaEye を Modbus TCP Server にして PLC からレジスタを読み書きしてください。',
      en: 'Confirm that the PLC-side Modbus TCP Server keeps a standard TCP Keep-Alive persistent connection, or run KensaEye as the Modbus TCP Server so the PLC reads and writes the registers.',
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
    status: 'open',
    title: {
      'zh-TW': '跨機區網存取時建議搭配 HTTPS 反向代理以保護登入連線',
      ja: '工場 LAN からのリモートアクセス時は HTTPS リバースプロキシの併用を推奨',
      en: 'Use an HTTPS reverse proxy when exposing KensaEye to the factory LAN',
    },
    text: {
      'zh-TW':
        '系統預設僅監聽本機 127.0.0.1 並採 HTTP 連線，登入 Cookie 未強制啟用 Secure 旗標。若您變更設定開放工廠區網跨機操作，建議搭配區網 HTTPS 反向代理以確保登入工作階段安全。',
      ja: '初期設定ではローカル（127.0.0.1）HTTP 接続のため Session Cookie に Secure 属性は付与されません。工場 LAN 内の別 PC から操作する場合は、HTTPS リバースプロキシ経由での運用を推奨します。',
      en: 'Because KensaEye listens on localhost HTTP by default, session cookies do not set the Secure flag. If you bind the server to a LAN interface for remote browser access, place it behind an internal HTTPS reverse proxy.',
    },
    workaround: {
      'zh-TW':
        '如需跨機區網存取，請務必於前端架設 HTTPS 反向代理（如 Caddy / Nginx）並限制僅工廠內網連線。',
      ja: '別 PC からの LAN アクセスが必要な場合は、必ず前段に HTTPS リバースプロキシ（Caddy / Nginx など）を置き、工場内ネットワークからの接続だけに制限してください。',
      en: 'If you need cross-machine LAN access, place an HTTPS reverse proxy (such as Caddy / Nginx) in front and restrict connections to the factory internal network.',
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
