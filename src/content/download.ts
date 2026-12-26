import type { Localized } from '../types'

export const downloadCopy = {
  title: { 'zh-TW': '下載中心', ja: 'ダウンロードセンター', en: 'Download hub' },
  lead: {
    'zh-TW':
      '軟體套件、業務簡報、A4 校正底紙、操作手冊與系統需求。發行通道仍為 v1.0.0；正式簽署套件尚未上架，下載網址與 SHA-256 會在簽署後公布。發行說明已加入 KensaEye Engine v2.3 重點。',
    ja: 'ソフトウェア、営業資料、A4 校正シート、操作マニュアル、システム要件。リリースチャネルは引き続き v1.0.0 です。正式署名パッケージは未公開で、ダウンロード URL と SHA-256 は署名後に掲載します。リリースノートに KensaEye Engine v2.3 の要点を追加しました。',
    en: 'Software packages, sales decks, the A4 calibration sheet, operator manuals, and system requirements. The release channel remains v1.0.0; official signed packages are not published yet, and download URLs plus SHA-256 values will appear after signing. Release notes now include KensaEye Engine v2.3 highlights.',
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
  decksTitle: {
    'zh-TW': '業務簡報',
    ja: '営業資料',
    en: 'Sales decks',
  },
  decksBody: {
    'zh-TW':
      'KensaEye 24 頁 B2B 產品業務簡報，提供繁體中文、English 與日本語 PDF，可直接下載。',
    ja: 'KensaEye の 24 ページ B2B 製品紹介資料です。繁体中文、English、日本語の PDF を直接ダウンロードできます。',
    en: '24-slide B2B product sales decks for KensaEye. Download the Traditional Chinese, English, or Japanese PDF directly.',
  },
  decks: [
    {
      id: 'zh-TW',
      filename: 'KensaEye_Sales_Deck_zh-TW.pdf',
      path: 'downloads/KensaEye_Sales_Deck_zh-TW.pdf',
      language: '繁體中文 PDF',
      title: {
        'zh-TW': '繁體中文業務簡報',
        ja: '繁体中文の営業資料',
        en: 'Traditional Chinese sales deck',
      },
      body: {
        'zh-TW': '24 頁繁體中文產品業務簡報，適合對內簡報與客戶提案。',
        ja: '24 ページの繁体中文製品紹介資料。社内説明や顧客提案に使えます。',
        en: '24-slide Traditional Chinese product sales deck for internal briefings and customer proposals.',
      },
    },
    {
      id: 'en',
      filename: 'KensaEye_Sales_Deck_EN.pdf',
      path: 'downloads/KensaEye_Sales_Deck_EN.pdf',
      language: 'English PDF',
      title: {
        'zh-TW': 'English 業務簡報',
        ja: 'English 営業資料',
        en: 'English sales deck',
      },
      body: {
        'zh-TW': '24 頁英文產品業務簡報，適合國際客戶與海外導入說明。',
        ja: '24 ページの英語製品紹介資料。海外顧客や導入説明向けです。',
        en: '24-slide English product sales deck for international customers and rollout briefings.',
      },
    },
    {
      id: 'ja',
      filename: 'KensaEye_Sales_Deck_JA.pdf',
      path: 'downloads/KensaEye_Sales_Deck_JA.pdf',
      language: '日本語 PDF',
      title: {
        'zh-TW': '日本語業務簡報',
        ja: '日本語の営業資料',
        en: 'Japanese sales deck',
      },
      body: {
        'zh-TW': '24 頁日本語產品業務簡報，適合日本市場與現場導入說明。',
        ja: '24 ページの日本語製品紹介資料。日本市場や現場導入の説明に使えます。',
        en: '24-slide Japanese product sales deck for the Japan market and shop-floor rollout briefings.',
      },
    },
  ],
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
    'zh-TW':       '提供繁體中文與日本語現場手冊，內容已涵蓋首次登入、Engine v2.3 僅良品學習與嚴格度、授權、API 驗證、PLC / Modbus TCP、OPC-UA、MES 暫存轉送、條碼序號追溯、SPC 預警、品種回滾、三班交接，以及多工位同步檢查、缺陷 Pareto、熱力圖疊加與 Pilot SOP／FAT-SAT。',
    ja: '繁体中文と日本語の現場マニュアルです。初回ログイン、Engine v2.3 の良品のみ学習と厳格度、ライセンス、API 認証、PLC / Modbus TCP、OPC-UA、MES 蓄積転送、バーコード／シリアル追跡、SPC 早期警報、品種ロールバック、3 交代引き継ぎに加え、複数ステーション同期検査、欠陥 Pareto、ヒートマップ重ね表示、Pilot SOP／FAT-SAT を記載しています。',
    en: 'Traditional Chinese and Japanese shop-floor manuals covering first login, Engine v2.3 OK-only learning and strictness, licensing, API authentication, PLC / Modbus TCP, OPC-UA, MES store-and-forward, barcode / serial traceability, SPC early warning, recipe rollback, 3-shift handover, plus multi-station synchronized inspection, defect Pareto, heatmap overlay, and Pilot SOP / FAT-SAT.',
  },
  reqTitle: {
    'zh-TW': '系統需求與安裝驗證',
    ja: 'システム要件とインストール確認',
    en: 'System requirements and installation verification',
  },
  reqItems: {
    'zh-TW': [
      'Windows 10/11 x64 或 Ubuntu Linux x64。',
      'Intel Core 或現代 x64 CPU，支援 AVX2；建議 AVX-VNNI。Engine v2.3 可在僅 CPU 上檢查，無需 NVIDIA GPU。',
      '建議 16 GB RAM、USB 3.0 相機埠。',
      '安裝後啟動程式，依首次上手精靈讀取 data/initial_admin_password.txt 並以 admin 登入。',
      '變更密碼，輸入授權金鑰或啟用 30 天 Pro 試用，開啟攝影機確認光學健康條。',
      '執行系統自我檢測，並用一張良品完成單次檢查。',
      '若下載了官方套件，請以公布的 SHA-256 核對檔案完整性後再安裝。',
      '若導入 KensaEye Pro 工廠整合，請由管理員設定 PLC / Modbus TCP、OPC-UA 與 MES，並用工程師帳號完成連線測試與模擬觸發。',
      '上線後請確認 SPC 畫面可依品種查看 Cp／Cpk／Ppk，品種變更會留下版本快照，並設定三班時段後產出交接報告。',
      '若啟用多工位，請確認工位數量符合授權上限，任一站 NG 或 Fail-Safe 會合成工件判定。並確認缺陷分類、Pareto 圖、熱力圖開關與透明度，以及 Pilot SOP／FAT-SAT 清單可用。',
    ],
    ja: [
      'Windows 10/11 x64 または Ubuntu Linux x64。',
      'Intel Core または現行 x64 CPU、AVX2 対応。AVX-VNNI 推奨。Engine v2.3 は CPU のみで検査でき、NVIDIA GPU は不要です。',
      '16 GB RAM、USB 3.0 カメラポート推奨。',
      '起動後、初回オンボーディングに従い data/initial_admin_password.txt を読み、admin でログインします。',
      'パスワードを変更し、ライセンスキー入力または 30 日 Pro 試用を開始、カメラを起動して光学ヘルスバーを確認します。',
      'システムセルフテストを実行し、良品 1 枚で単発検査を完了します。',
      '公式パッケージを入手したら、公開された SHA-256 で完全性を確認してから導入します。',
      'KensaEye Pro の工場連携を入れる場合は、管理者が PLC / Modbus TCP、OPC-UA、MES を設定し、エンジニアアカウントで接続試験と模擬トリガを完了します。',
      '本番後は、SPC 画面で品種ごとの Cp／Cpk／Ppk を確認できること、品種変更でバージョンスナップショットが残ること、3 交代の時間帯を設定して引き継ぎ帳票を出せることを確認します。',
      '複数ステーションを使う場合は、ステーション数がライセンス上限内であること、いずれかの NG または Fail-Safe がワーク判定へ合成されることを確認します。欠陥分類、Pareto 図、ヒートマップ切替と透明度、Pilot SOP／FAT-SAT チェックリストも使えることを確認します。',
    ],
    en: [
      'Windows 10/11 x64 or Ubuntu Linux x64.',
      'Intel Core or modern x64 CPU with AVX2; AVX-VNNI recommended. Engine v2.3 inspects on CPU only; an NVIDIA GPU is not required.',
      '16 GB RAM and a USB 3.0 camera port recommended.',
      'After launch, follow the first-run wizard, read data/initial_admin_password.txt, and sign in as admin.',
      'Change the password, enter the license key or start the 30-day Pro trial, start the camera, and confirm the optical health bar.',
      'Run the system self-test and complete one single inspection on an OK part.',
      'When an official package is published, verify the file against the listed SHA-256 before installing.',
      'If you deploy KensaEye Pro factory integration, have an Admin configure PLC / Modbus TCP, OPC-UA, and MES, then complete the connection test and simulate trigger with an Engineer account.',
      'After go-live, confirm the SPC view can show Cp / Cpk / Ppk per recipe, recipe edits leave a version snapshot, and 3-shift windows are set so a handover report can be produced.',
      'If multi-station inspection is enabled, confirm station count stays within the license limit and that any station NG or Fail-Safe becomes the combined workpiece verdict. Also confirm defect classification, the Pareto chart, heatmap toggle and opacity, and the Pilot SOP / FAT-SAT checklist are usable.',
    ],
  } satisfies Localized<string[]>,
  notesTitle: {
    'zh-TW': '發行說明 / 更新紀錄',
    ja: 'リリースノート / 変更履歴',
    en: 'Release notes / changelog',
  },
  notes: [
    {
      version: 'Engine v2.3',
      date: '2026-12-26',
      items: {
        'zh-TW': [
          'KensaEye Engine v2.3：OpenVINO 雙分支異常檢查（全域表面缺陷 + 位置感知結構缺陷），並以 Powered by BSeq™ 直接做高解析前處理。',
          '公開 MVTec AD 參考基準（CIC_NB、Intel Core Ultra 9 185H、僅 CPU、每類 30 張良品、b115b07）：僅良品學習約 6.7–8.8 秒；高解析影像 P50 約 80–116 ms，比 Engine v1 快 9–12 倍；學習比 Engine v1 快 60–150 倍。',
          'bottle（900×900）預設嚴格度 50：98.0%，漏檢 0%，誤殺 5%，P50 116 ms，學習 8.8 秒。transistor（1024×1024）預設 50 為 77.1%，校正 80 為 89.6%（漏檢 3.6%），P50 106 ms，學習 6.7 秒。metal_nut（700×700）預設 50 為 78.0%，校正 70 為 84.0%（漏檢 10.0%），P50 80 ms，學習 7.1 秒。',
          '實際量產準確率取決於打光、光學與每產品嚴格度校正，請用內建 kensaeye-bench 驗收工具選定門檻。',
          '正式簽署安裝包尚未上架。下載頁的網址與 SHA-256 仍維持待公布狀態，不會放置失效連結。',
        ],
        ja: [
          'KensaEye Engine v2.3：OpenVINO のデュアルブランチ異常検査（大域的な表面欠陥 + 位置を考慮した構造欠陥）。高解像度前処理は Powered by BSeq™ で直接行います。',
          '公開 MVTec AD 参照ベンチマーク（CIC_NB、Intel Core Ultra 9 185H、CPU のみ、カテゴリあたり良品 30 枚、b115b07）：良品のみ学習は約 6.7–8.8 秒。高解像度画像の P50 は約 80–116 ms で Engine v1 より 9–12 倍高速。学習は Engine v1 より 60–150 倍高速。',
          'bottle（900×900）初期厳格度 50：98.0%、見逃し 0%、過検出 5%、P50 116 ms、学習 8.8 秒。transistor（1024×1024）初期値 50 は 77.1%、校正 80 は 89.6%（見逃し 3.6%）、P50 106 ms、学習 6.7 秒。metal_nut（700×700）初期値 50 は 78.0%、校正 70 は 84.0%（見逃し 10.0%）、P50 80 ms、学習 7.1 秒。',
          '実際の量産精度は照明、光学、品種ごとの厳格度校正に依存します。内蔵の kensaeye-bench 受入ツールでしきい値を選んでください。',
          '正式署名インストーラは未公開です。ダウンロードページの URL と SHA-256 は公開待ちのままとし、無効リンクは置きません。',
        ],
        en: [
          'KensaEye Engine v2.3: OpenVINO dual-branch anomaly inspection (global surface defects + position-aware structural defects), with direct high-resolution pre-processing Powered by BSeq™.',
          'Public MVTec AD reference benchmarks (CIC_NB, Intel Core Ultra 9 185H, CPU-only, 30 OK training samples per category, b115b07): OK-only learning in about 6.7–8.8 seconds; P50 of about 80–116 ms on high-resolution images, 9–12× faster than Engine v1; learning 60–150× faster than Engine v1.',
          'bottle (900×900) at default strictness 50: 98.0%, 0% miss, 5% false reject, P50 116 ms, train 8.8 s. transistor (1024×1024): 77.1% at default 50 / 89.6% at calibrated 80 (3.6% miss), P50 106 ms, train 6.7 s. metal_nut (700×700): 78.0% at default 50 / 84.0% at calibrated 70 (10.0% miss), P50 80 ms, train 7.1 s.',
          'Actual production accuracy depends on lighting, optics, and per-product strictness calibration. Use the built-in kensaeye-bench acceptance tool to pick the threshold.',
          'Official signed installers are not published yet. Download URLs and SHA-256 values remain pending, and dead links are not posted.',
        ],
      },
    },
    {
      version: '1.0.0',
      date: '2026-12-25',
      items: {
        'zh-TW': [
          '商用里程碑（Phase 1）：四階授權方案、硬體綁定 Ed25519 授權、30 天 Pro 試用，以及 Powered by BSeq™ 高解析前處理。',
          '商用里程碑（Phase 2）：工廠驗收基準套件（kensaeye-bench + Web UI）、全系統備份還原，以及 24/7 相機看門狗健康監看。',
          '商用里程碑（Phase 3）：一鍵支援診斷包、Fail-Safe NG、每日／批號良率分析，以及首次 5 分鐘上手精靈。',
          '商用里程碑（Phase 4）：工廠角色權限、ISO 稽核軌跡、連續 NG 停線警報，以及 A4 批號檢驗成績書。',
          '商用里程碑（Phase 5）：PLC / Modbus TCP 雙模式、OPC-UA 工業遙測、MES 離線暫存轉送、條碼／序號追溯，以及 MES 權杖遮蔽。',
          '商用里程碑（Phase 6）：SPC 統計製程管制與漂移預警、品種版本／差異／一鍵回滾，以及三班交接報告。',
          '商用里程碑（Phase 7）：多工位／多相機同步檢查、NG 缺陷分類與 Pareto 80/20 分析、異常熱力圖疊加，以及 Pilot SOP／FAT-SAT 商用交付。',
          'Windows 安裝程式、免安裝包與 Linux .deb 將於套件簽署後公布下載網址與 SHA-256。',
        ],
        ja: [
          '商用マイルストーン（Phase 1）：4 グレード、ハードウェア紐付け Ed25519 ライセンス、30 日 Pro 試用、Powered by BSeq™ の高解像前処理。',
          '商用マイルストーン（Phase 2）：工場受入ベンチマーク（kensaeye-bench + Web UI）、システム全体バックアップ／復元、24/7 カメラ・ウォッチドッグ。',
          '商用マイルストーン（Phase 3）：ワンクリック・サポート診断バンドル、Fail-Safe NG、日次／ロット歩留まり分析、初回 5 分オンボーディング。',
          '商用マイルストーン（Phase 4）：工場の役割権限、ISO 監査証跡、連続 NG 停止アラーム、A4 ロット検査成績書。',
          '商用マイルストーン（Phase 5）：PLC / Modbus TCP デュアルモード、OPC-UA 産業テレメトリ、MES オフライン蓄積転送、バーコード／シリアル追跡、MES トークンの秘匿。',
          '商用マイルストーン（Phase 6）：SPC 統計的工程管理とドリフト早期警報、品種バージョン／差分／ワンクリックロールバック、3 交代引き継ぎ帳票。',
          '商用マイルストーン（Phase 7）：複数ステーション／複数カメラの同期検査、NG 欠陥分類と Pareto 80/20 分析、異常ヒートマップ重ね表示、Pilot SOP／FAT-SAT の商用納入。',
          'Windows インストーラ、ポータブル、Linux .deb は、パッケージ署名後に URL と SHA-256 を公開します。',
        ],
        en: [
          'Commercial milestone (Phase 1): four license-bound editions, hardware-bound Ed25519 licensing, 30-day Pro trial, and Powered by BSeq™ high-resolution pre-processing.',
          'Commercial milestone (Phase 2): factory acceptance benchmark suite (kensaeye-bench + Web UI), full-system backup and restore, and 24/7 camera watchdog health.',
          'Commercial milestone (Phase 3): one-click support diagnostics bundle, Fail-Safe NG, daily/lot yield analytics, and the first-run 5-minute onboarding wizard.',
          'Commercial milestone (Phase 4): factory RBAC, ISO audit trail, consecutive-NG alerts, and the A4 lot certificate of inspection.',
          'Commercial milestone (Phase 5): Modbus TCP dual mode, OPC-UA industrial telemetry, MES offline store-and-forward, barcode / serial traceability, and MES token redaction.',
          'Commercial milestone (Phase 6): SPC statistical process control and drift early warning, recipe versioning / diff / one-click rollback, and 3-shift handover reports.',
          'Commercial milestone (Phase 7): multi-station / multi-camera synchronized inspection, NG defect classification and Pareto 80/20 analytics, anomaly heatmap overlay, and Pilot SOP / FAT-SAT commercial delivery.',
          'Windows installer, portable zip, and Linux .deb URLs and SHA-256 values will be published after packages are signed.',
        ],
      },
    },
    {
      version: 'Website',
      date: '2026-12-26',
      items: {
        'zh-TW': [
          '下載中心新增 KensaEye 24 頁業務簡報 PDF：繁體中文、English、日本語。',
        ],
        ja: [
          'ダウンロードセンターに KensaEye の 24 ページ営業資料 PDF（繁体中文、English、日本語）を追加。',
        ],
        en: [
          'Download hub now offers the 24-slide KensaEye sales-deck PDFs in Traditional Chinese, English, and Japanese.',
        ],
      },
    },
    {
      version: 'Website',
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
