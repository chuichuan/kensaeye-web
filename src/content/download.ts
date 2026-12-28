import type { Localized } from '../types'

export const downloadCopy = {
  title: { 'zh-TW': '下載中心', ja: 'ダウンロードセンター', en: 'Download hub' },
  lead: {
    'zh-TW':
      '軟體套件、業務簡報、A4 校正底紙、操作手冊與系統需求。目前提供 Engine v2.5 的 Windows 10/11 x64 商用安裝程式與免安裝包（皆內建 30 天 Pro 試用）。此為未簽署的預覽／試產套件，Windows SmartScreen 可能在 Authenticode 簽署完成前提示。兩組 Google Drive 連結皆為私人／僅限電子郵件授權。',
    ja: 'ソフトウェア、営業資料、A4 校正シート、操作マニュアル、システム要件。現在は Engine v2.5 の Windows 10/11 x64 商用インストーラとポータブル（いずれも 30 日 Pro 試用内蔵）を提供します。未署名のプレビュー／パイロット版のため、Authenticode 署名が付くまでは Windows SmartScreen が表示されることがあります。両方の Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。',
    en: 'Software packages, sales decks, the A4 calibration sheet, operator manuals, and system requirements. The current packages are the Engine v2.5 Windows 10/11 x64 commercial installer and portable zip, each with a built-in 30-day Pro trial. These are unsigned preview / pilot packages, so Windows SmartScreen may prompt until Authenticode signing is applied. Both Google Drive links are private and email-authorized only.',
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
      'zh-TW':
        'Engine v2.5 · Windows 10/11 x64 商用安裝程式，內建 30 天 Pro 試用。適合固定工位與試產導入。安裝後以系統捷徑啟動。',
      ja: 'Engine v2.5 · Windows 10/11 x64 商用インストーラ。30 日 Pro 試用を内蔵。固定ステーションとパイロット導入向け。インストール後はショートカットから起動します。',
      en: 'Engine v2.5 · Windows 10/11 x64 commercial installer with a built-in 30-day Pro trial. For fixed stations and pilot rollout. Launch from the system shortcut after setup.',
    },
  },
  windowsPortable: {
    title: {
      'zh-TW': 'Windows x64 免安裝包',
      ja: 'Windows x64 ポータブル',
      en: 'Windows x64 portable package',
    },
    body: {
      'zh-TW':
        'Engine v2.5 商用免安裝包（3b66598，profile kensaeye，內建 30 天試用，含 ResNet18 OpenVINO runtime 與 kensaeye_backbone.onnx）。解壓 KensaEye_v2.5/ 後直接執行 KensaEye.exe，無需安裝程式。適合展示、臨時工位與離線攜帶。',
      ja: 'Engine v2.5 商用ポータブル（3b66598、profile kensaeye、30 日試用内蔵、ResNet18 OpenVINO ランタイムと kensaeye_backbone.onnx 同梱）。KensaEye_v2.5/ を展開し、インストーラなしで KensaEye.exe を直接起動します。デモ、臨時ステーション、オフライン持ち運びに使えます。',
      en: 'Commercial Engine v2.5 portable package (3b66598, profile kensaeye, 30-day trial, ResNet18 OpenVINO runtime and kensaeye_backbone.onnx included). Extract KensaEye_v2.5/ and run KensaEye.exe directly without an installer. Useful for demos, temporary stations, and offline carry.',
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
    'zh-TW':
      '提供繁體中文與日本語現場手冊，內容已涵蓋首次登入、Engine v2.5 僅良品學習與嚴格度、授權、API 驗證、PLC / Modbus TCP、OPC-UA、MES 暫存轉送、條碼序號追溯、SPC 預警、品種回滾、三班交接，以及多工位同步檢查、缺陷 Pareto、熱力圖疊加與 Pilot SOP／FAT-SAT。',
    ja: '繁体中文と日本語の現場マニュアルです。初回ログイン、Engine v2.5 の良品のみ学習と厳格度、ライセンス、API 認証、PLC / Modbus TCP、OPC-UA、MES 蓄積転送、バーコード／シリアル追跡、SPC 早期警報、品種ロールバック、3 交代引き継ぎに加え、複数ステーション同期検査、欠陥 Pareto、ヒートマップ重ね表示、Pilot SOP／FAT-SAT を記載しています。',
    en: 'Traditional Chinese and Japanese shop-floor manuals covering first login, Engine v2.5 OK-only learning and strictness, licensing, API authentication, PLC / Modbus TCP, OPC-UA, MES store-and-forward, barcode / serial traceability, SPC early warning, recipe rollback, 3-shift handover, plus multi-station synchronized inspection, defect Pareto, heatmap overlay, and Pilot SOP / FAT-SAT.',
  },
  reqTitle: {
    'zh-TW': '系統需求與安裝驗證',
    ja: 'システム要件とインストール確認',
    en: 'System requirements and installation verification',
  },
  reqItems: {
    'zh-TW': [
      'Windows 10/11 x64 或 Ubuntu Linux x64。',
      'Intel Core 或現代 x64 CPU，支援 AVX2；建議 AVX-VNNI。Engine v2.5 可在僅 CPU 上檢查，無需 NVIDIA GPU。',
      '建議 16 GB RAM、USB 3.0 相機埠。',
      '安裝後啟動程式，依首次上手精靈讀取 data/initial_admin_password.txt 並以 admin 登入。',
      '變更密碼，輸入授權金鑰或啟用 30 天 Pro 試用，開啟攝影機確認光學健康條。',
      '執行系統自我檢測，並用一張良品完成單次檢查。',
      '下載 Windows 安裝程式或免安裝包後，請以本頁公布的 SHA-256 核對檔案完整性後再安裝或解壓執行。',
      '若導入 KensaEye Pro 工廠整合，請由管理員設定 PLC / Modbus TCP、OPC-UA 與 MES，並用工程師帳號完成連線測試與模擬觸發。',
      '上線後請確認 SPC 畫面可依品種查看 Cp／Cpk／Ppk，品種變更會留下版本快照，並設定三班時段後產出交接報告。',
      '若啟用多工位，請確認工位數量符合授權上限，任一站 NG 或 Fail-Safe 會合成工件判定。並確認缺陷分類、Pareto 圖、熱力圖開關與透明度，以及 Pilot SOP／FAT-SAT 清單可用。',
    ],
    ja: [
      'Windows 10/11 x64 または Ubuntu Linux x64。',
      'Intel Core または現行 x64 CPU、AVX2 対応。AVX-VNNI 推奨。Engine v2.5 は CPU のみで検査でき、NVIDIA GPU は不要です。',
      '16 GB RAM、USB 3.0 カメラポート推奨。',
      '起動後、初回オンボーディングに従い data/initial_admin_password.txt を読み、admin でログインします。',
      'パスワードを変更し、ライセンスキー入力または 30 日 Pro 試用を開始、カメラを起動して光学ヘルスバーを確認します。',
      'システムセルフテストを実行し、良品 1 枚で単発検査を完了します。',
      'Windows インストーラまたはポータブルを入手したら、このページの SHA-256 で完全性を確認してから導入します。',
      'KensaEye Pro の工場連携を入れる場合は、管理者が PLC / Modbus TCP、OPC-UA、MES を設定し、エンジニアアカウントで接続試験と模擬トリガを完了します。',
      '本番後は、SPC 画面で品種ごとの Cp／Cpk／Ppk を確認できること、品種変更でバージョンスナップショットが残ること、3 交代の時間帯を設定して引き継ぎ帳票を出せることを確認します。',
      '複数ステーションを使う場合は、ステーション数がライセンス上限内であること、いずれかの NG または Fail-Safe がワーク判定へ合成されることを確認します。欠陥分類、Pareto 図、ヒートマップ切替と透明度、Pilot SOP／FAT-SAT チェックリストも使えることを確認します。',
    ],
    en: [
      'Windows 10/11 x64 or Ubuntu Linux x64.',
      'Intel Core or modern x64 CPU with AVX2; AVX-VNNI recommended. Engine v2.5 inspects on CPU only; an NVIDIA GPU is not required.',
      '16 GB RAM and a USB 3.0 camera port recommended.',
      'After launch, follow the first-run wizard, read data/initial_admin_password.txt, and sign in as admin.',
      'Change the password, enter the license key or start the 30-day Pro trial, start the camera, and confirm the optical health bar.',
      'Run the system self-test and complete one single inspection on an OK part.',
      'After downloading the Windows installer or portable package, verify the file against the SHA-256 listed on this page before installing or extracting it.',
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
      version: 'Website',
      date: '2026-12-28',
      items: {
        'zh-TW': [
          '下載中心新增 Engine v2.5 Windows 免安裝包 KensaEye_Portable_v2.5_win64.zip（178.8 MB，178,809,338 bytes），並公布私人 Google Drive 連結與 SHA-256。此連結為私人／僅限電子郵件授權。',
        ],
        ja: [
          'ダウンロードセンターに Engine v2.5 の Windows ポータブル KensaEye_Portable_v2.5_win64.zip（178.8 MB、178,809,338 bytes）を追加し、非公開 Google Drive リンクと SHA-256 を掲載しました。このリンクは非公開で、メール承認済みの利用者のみ取得できます。',
        ],
        en: [
          'Download hub now offers the Engine v2.5 Windows portable package KensaEye_Portable_v2.5_win64.zip (178.8 MB, 178,809,338 bytes) with a private Google Drive link and SHA-256. The link is private and email-authorized only.',
        ],
      },
    },
    {
      version: 'Engine v2.5',
      date: '2026-12-27',
      items: {
        'zh-TW': [
          'KensaEye Engine v2.5：OpenVINO ResNet18 單一骨幹、CPU 檢查，並以 Powered by BSeq™ 加快 CPU 前處理、提升細微缺陷敏感度。',
          '自動方位對齊：自由旋轉 0°–360° 的工件會先轉回標準姿態再檢查，且不做鏡像翻轉，因此上下顛倒或翻面缺陷仍可被檢出。',
          '公開 MVTec AD 實機基準（Intel Core Ultra 9 185H、僅 CPU、OpenVINO ResNet18 單一骨幹、kensaeye-bench -compare-bseq、每類 30 張良品）：Powered by BSeq™ 的 P50 為 92.5–100.0 ms，三組測試皆快於 Standard 前處理；現場學習約 7.9–10.7 秒。',
          '預設嚴格度 50（Powered by BSeq™）：bottle（900×900）96.0%（漏檢 0%，誤殺 10%），P50 92.5 ms（Standard 101.0 ms），學習 7.9 秒。transistor（1024×1024）89.58%（漏檢 10.71%，誤殺 10%），P50 94.0 ms（Standard 101.5 ms），學習 7.9 秒。metal_nut（700×700，自由旋轉）88.0%（漏檢 13.33%，誤殺 10%），P50 100.0 ms（Standard 115.5 ms），學習 10.7 秒。',
          '最佳嚴格度掃描（Powered by BSeq™，三類皆 0% 漏檢）：bottle s=40 為 98.0%（漏檢 0%，誤殺 5%）；transistor s=80 為 91.67%（漏檢 0%，誤殺 20%）；metal_nut s=70 為 96.0%（漏檢 0%，誤殺 10%）。',
          '實際量產準確率取決於打光、光學與每產品嚴格度校正，請用內建 kensaeye-bench 驗收工具選定門檻。',
          'Windows 安裝程式 KensaEye_Setup_v2.5.exe（129.6 MB，129,585,529 bytes）已公布私人 Google Drive 連結與 SHA-256。此為未簽署預覽／試產安裝包，Windows SmartScreen 可能在 Authenticode 簽署完成前提示。',
          'Windows 免安裝包 KensaEye_Portable_v2.5_win64.zip（178.8 MB，178,809,338 bytes）已公布私人 Google Drive 連結與 SHA-256。解壓 KensaEye_v2.5/ 後直接執行 KensaEye.exe，無需安裝程式。',
        ],
        ja: [
          'KensaEye Engine v2.5：OpenVINO ResNet18 単一バックボーンで CPU 検査し、Powered by BSeq™ により CPU 前処理を高速化し、微細欠陥の感度を高めます。',
          '自動姿勢合わせ：0°–360° で自由回転したワークを、鏡像反転せずに基準姿勢へ戻してから検査します。上下逆や裏返しの欠陥も検出できます。',
          '公開 MVTec AD 実機ベンチマーク（Intel Core Ultra 9 185H、CPU のみ、OpenVINO ResNet18 単一バックボーン、kensaeye-bench -compare-bseq、カテゴリあたり良品 30 枚）：Powered by BSeq™ の P50 は 92.5–100.0 ms で、3 セットすべて Standard 前処理より高速。現場学習は約 7.9–10.7 秒。',
          '初期厳格度 50（Powered by BSeq™）：bottle（900×900）96.0%（見逃し 0%、過検出 10%）、P50 92.5 ms（Standard 101.0 ms）、学習 7.9 秒。transistor（1024×1024）89.58%（見逃し 10.71%、過検出 10%）、P50 94.0 ms（Standard 101.5 ms）、学習 7.9 秒。metal_nut（700×700、自由回転）88.0%（見逃し 13.33%、過検出 10%）、P50 100.0 ms（Standard 115.5 ms）、学習 10.7 秒。',
          '最適厳格度スイープ（Powered by BSeq™、3 カテゴリとも見逃し 0%）：bottle s=40 は 98.0%（見逃し 0%、過検出 5%）、transistor s=80 は 91.67%（見逃し 0%、過検出 20%）、metal_nut s=70 は 96.0%（見逃し 0%、過検出 10%）。',
          '実際の量産精度は照明、光学、品種ごとの厳格度校正に依存します。内蔵の kensaeye-bench 受入ツールでしきい値を選んでください。',
          'Windows インストーラ KensaEye_Setup_v2.5.exe（129.6 MB、129,585,529 bytes）の非公開 Google Drive リンクと SHA-256 を掲載しました。未署名のプレビュー／パイロット版のため、Authenticode 署名が付くまでは Windows SmartScreen が表示されることがあります。',
          'Windows ポータブル KensaEye_Portable_v2.5_win64.zip（178.8 MB、178,809,338 bytes）の非公開 Google Drive リンクと SHA-256 を掲載しました。KensaEye_v2.5/ を展開し、インストーラなしで KensaEye.exe を直接起動します。',
        ],
        en: [
          'KensaEye Engine v2.5: OpenVINO ResNet18 single-backbone CPU inspection, with Powered by BSeq™ for faster CPU pre-processing and finer defect sensitivity.',
          'Automatic orientation alignment derotates freely rotated 0°–360° parts to a canonical pose before inspection, without mirror-flipping, so upside-down or flipped defects are still caught.',
          'Public MVTec AD real-hardware benchmarks (Intel Core Ultra 9 185H, CPU-only, OpenVINO ResNet18 single backbone, kensaeye-bench -compare-bseq, 30 OK training samples per category): Powered by BSeq™ P50 is 92.5–100.0 ms and faster than Standard pre-processing on all three test sets; on-site training is about 7.9–10.7 seconds.',
          'Default strictness 50 (Powered by BSeq™): bottle (900×900) 96.0% (0% miss, 10% FRR), P50 92.5 ms (Standard 101.0 ms), train 7.9 s. transistor (1024×1024) 89.58% (10.71% miss, 10% FRR), P50 94.0 ms (Standard 101.5 ms), train 7.9 s. metal_nut (700×700, freely rotated) 88.0% (13.33% miss, 10% FRR), P50 100.0 ms (Standard 115.5 ms), train 10.7 s.',
          'Optimal strictness sweep (Powered by BSeq™, 0% miss on all 3 categories): bottle s=40 is 98.0% (0% miss, 5% FRR); transistor s=80 is 91.67% (0% miss, 20% FRR); metal_nut s=70 is 96.0% (0% miss, 10% FRR).',
          'Actual production accuracy depends on lighting, optics, and per-product strictness calibration. Use the built-in kensaeye-bench acceptance tool to pick the threshold.',
          'Windows installer KensaEye_Setup_v2.5.exe (129.6 MB, 129,585,529 bytes) is published with a private Google Drive link and SHA-256. This is an unsigned preview / pilot installer, so Windows SmartScreen may prompt until Authenticode signing is applied.',
          'Windows portable package KensaEye_Portable_v2.5_win64.zip (178.8 MB, 178,809,338 bytes) is published with a private Google Drive link and SHA-256. Extract KensaEye_v2.5/ and run KensaEye.exe directly without an installer.',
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
  sizeLabel: { 'zh-TW': '檔案大小', ja: 'ファイルサイズ', en: 'File size' },
  unsignedNote: {
    'zh-TW':
      '未簽署預覽／試產套件：Windows SmartScreen 可能在 Authenticode 簽署完成前提示。',
    ja: '未署名のプレビュー／パイロット版：Authenticode 署名が付くまでは Windows SmartScreen が表示されることがあります。',
    en: 'Unsigned preview / pilot package: Windows SmartScreen may prompt before Authenticode signing is applied.',
  },
  accessNote: {
    'zh-TW':
      '此 Google Drive 連結為私人／僅限電子郵件授權。未獲授權的訪客會看到 Google Drive 的「無法存取／要求存取權」畫面，直到其電子郵件經山宏有限公司／AI-TigerSTOR 核准。',
    ja: 'この Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。未承認の訪問者には、山宏有限公司／AI-TigerSTOR がメールを承認するまで、Google Drive の「アクセス権がありません／アクセスをリクエスト」画面が表示されます。',
    en: 'This Google Drive link is private and email-authorized only. Unauthorized visitors will see Google Drive’s “No access / Request access” screen until their email is approved by 山宏有限公司 / AI-TigerSTOR.',
  },
}
