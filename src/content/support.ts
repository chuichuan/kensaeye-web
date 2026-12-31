import type { Localized } from '../types'

export const supportCopy = {
  title: { 'zh-TW': '技術支援中心', ja: 'テクニカルサポート', en: 'Technical support' },
  lead: {
    'zh-TW':
      '導入前請先核對硬體與作業系統。Engine v2.6.0 可在 CPU 上完成檢查與僅良品學習。授權、支援診斷包、離線 SHA-256 更新、工廠整合（PLC / Modbus TCP、OPC-UA、MES、條碼追溯）、SPC 預警、品種回滾、三班交接、多工位同步檢查、缺陷 Pareto、熱力圖疊加、Pilot SOP／FAT-SAT 與常見問題整理如下；聯絡資訊由站方設定檔統一維護。',
    ja: '導入前にハードウェアと OS を確認してください。Engine v2.6.0 は CPU 上で検査と良品のみ学習を完了できます。ライセンス、サポート診断バンドル、オフライン SHA-256 更新、工場連携（PLC / Modbus TCP、OPC-UA、MES、バーコード追跡）、SPC 早期警報、品種ロールバック、3 交代引き継ぎ、複数ステーション同期検査、欠陥 Pareto、ヒートマップ重ね表示、Pilot SOP／FAT-SAT、よくある質問をまとめます。連絡先はサイト設定ファイルで一元管理します。',
    en: 'Check hardware and OS before rollout. Engine v2.6.0 can complete inspection and OK-only learning on CPU. Licensing, the support diagnostics bundle, offline SHA-256 updates, factory integration (PLC / Modbus TCP, OPC-UA, MES, barcode traceability), SPC early warning, recipe rollback, 3-shift handover, multi-station synchronized inspection, defect Pareto, heatmap overlay, Pilot SOP / FAT-SAT, and FAQ are below. Contact details are maintained in one site config file.',
  },
  checklistTitle: {
    'zh-TW': '導入前硬體與環境檢查表',
    ja: '導入前ハードウェア／環境チェックリスト',
    en: 'Pre-deployment hardware and environment checklist',
  },
  licenseTitle: {
    'zh-TW': '授權與方案升級',
    ja: 'ライセンスとグレードアップグレード',
    en: 'Licensing and edition upgrades',
  },
  maintainTitle: {
    'zh-TW': '維護與離線更新政策',
    ja: '保守とオフライン更新方針',
    en: 'Maintenance and offline update policy',
  },
  diagnosticsTitle: {
    'zh-TW': '一鍵支援診斷包（kensaeye-support.zip）',
    ja: 'ワンクリック・サポート診断バンドル（kensaeye-support.zip）',
    en: 'One-click support diagnostics bundle (kensaeye-support.zip)',
  },
  shaTitle: {
    'zh-TW': '離線更新的 SHA-256 預檢',
    ja: 'オフライン更新の SHA-256 事前確認',
    en: 'SHA-256 pre-flight for offline updates',
  },
  faqTitle: { 'zh-TW': '支援常見問題', ja: 'サポート FAQ', en: 'Support FAQ' },
  contactTitle: { 'zh-TW': '聯絡與詢問', ja: 'お問い合わせ', en: 'Contact and inquiry' },
  checklist: {
    'zh-TW': [
      '作業系統：Windows 10 / 11（x64）或 Ubuntu Linux（x64）。',
      '處理器：Intel Core 系列或現代 x64，需支援 AVX2；建議具備 AVX-VNNI 以發揮 OpenVINO CPU 推論。公開 MVTec AD 實機基準在 Intel Core Ultra 9 185H、僅 CPU 上，Powered by BSeq™ 的中位延遲約 70–93 ms，僅良品學習約 7.9–10.7 秒。',
      '記憶體：建議 16 GB RAM；系統碟建議 512 GB NVMe，並預留檢查影像與備份空間。',
      '顯示與操作：可使用本機瀏覽器開啟操作介面；產線工控機可不裝獨立顯示卡，也不需要 NVIDIA GPU。',
      '相機：USB 攝影機、USB 3.0 工業相機或 RTSP。移動工件建議全域快門。若要追溯批號／序號，請準備 USB HID 條碼槍。多工位導入時，相機數量不可超過授權上限：標準版 1 站、KensaEye+／TEXT 最多 2 站、Pro 最多 4 站。',
      '網路：可完全離線運行。若使用 LINE WORKS 或遠端維護，再規劃內網或對外通道。KensaEye Pro 的 PLC / Modbus TCP、OPC-UA 與 MES 請走工廠內網；MES 可用 REST 或氣隙 Watch-Folder。',
      '光學：固定機架、穩定光源、可列印的 A4 校正底紙。避免日光直射與強烈頻閃。',
      '權限：安裝帳號需能寫入程式資料目錄，以便保存初始密碼檔、品種、版本快照與檢查紀錄。',
      '品保作業：確認早班／中班／晚班時段、A4 交接單列印，以及工程師／管理員可執行品種回滾。',
      '商用交付：準備 Pilot SOP、雙語 FAT／SAT 清單，並確認缺陷分類、Pareto 報告與熱力圖透明度可在現場使用。',
    ],
    ja: [
      'OS：Windows 10 / 11（x64）または Ubuntu Linux（x64）。',
      'CPU：Intel Core 系または現行 x64 で AVX2 必須。OpenVINO の CPU 推論には AVX-VNNI を推奨します。公開 MVTec AD 実機ベンチマークは Intel Core Ultra 9 185H の CPU のみで、Powered by BSeq™ の中央値レイテンシは約 70–93 ms、良品のみ学習は約 7.9–10.7 秒です。',
      'メモリ：16 GB RAM 推奨。システムディスクは 512 GB NVMe を推奨し、検査画像とバックアップ容量を確保します。',
      '表示と操作：ローカルブラウザで操作画面を開けます。ライン PC に専用 GPU は不要で、NVIDIA GPU も必須ではありません。',
      'カメラ：USB カメラ、USB 3.0 産業カメラ、または RTSP。移動ワークはグローバルシャッタを推奨します。ロット／シリアル追跡には USB HID バーコードスキャナを用意します。複数ステーション導入では、カメラ台数がライセンス上限を超えないようにします：標準 1、KensaEye+／TEXT は最大 2、Pro は最大 4。',
      'ネットワーク：完全オフライン稼働が可能です。LINE WORKS や遠隔保守を使う場合のみ経路を設計します。KensaEye Pro の PLC / Modbus TCP、OPC-UA、MES は工場 LAN に置き、MES は REST またはエアギャップの Watch-Folder を使えます。',
      '光学：固定架台、安定照明、印刷可能な A4 校正シート。直射日光と強いフリッカを避けます。',
      '権限：初期パスワードファイル、品種、バージョンスナップショット、検査履歴を保存できるよう、データディレクトリへ書き込めること。',
      '品質運用：朝番／中番／夜番の時間帯、A4 引き継ぎ票の印刷、エンジニア／管理者による品種ロールバックを確認します。',
      '商用納入：Pilot SOP と二言語の FAT／SAT チェックリストを用意し、欠陥分類、Pareto 帳票、ヒートマップ透明度が現場で使えることを確認します。',
    ],
    en: [
      'OS: Windows 10 / 11 (x64) or Ubuntu Linux (x64).',
      'CPU: Intel Core or modern x64 with AVX2 required; AVX-VNNI recommended for OpenVINO CPU inference. Public MVTec AD real-hardware benchmarks on an Intel Core Ultra 9 185H, CPU-only, show Powered by BSeq™ median latency of about 70–93 ms and OK-only learning in about 7.9–10.7 seconds.',
      'Memory: 16 GB RAM recommended; 512 GB NVMe system disk with room for inspection images and backups.',
      'Display: the operator UI runs in a local browser. Line PCs do not need a discrete GPU or an NVIDIA GPU.',
      'Camera: USB webcam, USB 3.0 industrial camera, or RTSP. Prefer global shutter for moving parts. For lot / serial tracing, prepare a USB HID barcode scanner. For multi-station rollout, camera count must stay within the license limit: 1 station on Standard, up to 2 on KensaEye+ / TEXT, and up to 4 on Pro.',
      'Network: fully offline operation is supported. Plan LAN or outbound access only if you use LINE WORKS or remote maintenance. Keep KensaEye Pro PLC / Modbus TCP, OPC-UA, and MES on the factory LAN; MES can use REST or an air-gapped Watch-Folder.',
      'Optics: a rigid stand, stable lighting, and a printable A4 calibration sheet. Avoid direct sun and heavy flicker.',
      'Permissions: the install account must write to the data directory for the initial password file, recipes, version snapshots, and history.',
      'QA operations: confirm Morning / Swing / Night windows, A4 handover-sheet printing, and that Engineers / Admins can roll back a recipe.',
      'Commercial delivery: prepare the Pilot SOP and bilingual FAT / SAT checklist, and confirm defect classification, Pareto reports, and heatmap opacity can be used on the floor.',
    ],
  } satisfies Localized<string[]>,
  license: {
    'zh-TW': [
      'KensaEye 以硬體綁定的 Ed25519 授權金鑰啟用方案：標準版、KensaEye+、KensaEye TEXT、KensaEye Pro。首次導入可啟用 30 天 Pro 試用。多工位上限隨方案而定：標準版 1 站、Plus／TEXT 最多 2 站、Pro 最多 4 站。',
      '請向授權窗口取得金鑰，並在設備設定中輸入。未授權功能不會因切換畫面選項而開啟。',
      '升級方案時更換或更新金鑰即可，品種與檢查紀錄可保留；升級後請用自我檢測與實物再確認新功能。',
      '授權與安裝媒體請存放於受控位置。不要把授權檔、API 權杖、MES 權杖或 data 目錄放到公開下載區。PLC / OPC-UA / MES 寫入設定僅限管理員，工程師可執行連線測試。',
    ],
    ja: [
      'KensaEye はハードウェア紐付けの Ed25519 ライセンスキーでグレードを有効化します：標準、KensaEye+、KensaEye TEXT、KensaEye Pro。導入時は 30 日間の Pro 試用を開始できます。複数ステーション上限はグレードに従います：標準 1、Plus／TEXT は最大 2、Pro は最大 4。',
      'ライセンス窓口でキーを入手し、機器設定へ入力します。未ライセンス機能は画面オプションの切替だけでは開きません。',
      'アップグレード時はキーを更新すれば、品種と検査履歴を残せます。更新後はセルフテストと実物で新機能を再確認します。',
      'ライセンスとインストール媒体は管理された場所に保管します。ライセンスファイル、API トークン、MES トークン、data ディレクトリを公開ダウンロードへ置かないでください。PLC / OPC-UA / MES の書き込み設定は管理者のみで、エンジニアは接続試験を実行できます。',
    ],
    en: [
      'KensaEye editions unlock with a hardware-bound Ed25519 license key: Standard, KensaEye+, KensaEye TEXT, and KensaEye Pro. Rollout can start with a 30-day Pro trial. Multi-station limits follow the edition: 1 station on Standard, up to 2 on Plus / TEXT, and up to 4 on Pro.',
      'Obtain the key from the licensing desk and enter it in Device Settings. Unlicensed features do not open by switching a UI option.',
      'For an upgrade, replace or refresh the key; recipes and history can remain. After upgrading, rerun self-test and real parts to confirm new features.',
      'Store licenses and install media in a controlled location. Do not place license files, API tokens, MES tokens, or the data directory on a public download share. PLC / OPC-UA / MES write settings are Admin-only; Engineers can run connection tests.',
    ],
  } satisfies Localized<string[]>,
  maintain: {
    'zh-TW': [
      '目前下載頁提供 Engine v2.6.0 的 Windows 安裝程式 KensaEye_Setup_v2.6.0.exe 與免安裝包 KensaEye_Portable_v2.6.0-win64.zip。兩組 Google Drive 連結皆為私人／僅限電子郵件授權；檔名、網址、檔案大小與 SHA-256 由設定檔維護。',
      '工廠可離線更新：在管制電腦下載安裝程式或免安裝包並核對 SHA-256 後，再以 USB 或內網派送至產線 PC。',
      '更新前請匯出 kensaeye-system.zip 全系統備份與必要的 .kensaeye.zip 品種備份，並複製檢查紀錄。品種版本快照可協助回滾，但不能取代全系統備份。更新後先自我檢測，再恢復連續檢查。',
      '維護窗口不要求提供 BSeq™ 內部實作資料。現場只需提供版本號、作業系統、相機型號、授權方案與可重現步驟。',
    ],
    ja: [
      '現在のダウンロードページは Engine v2.6.0 の Windows インストーラ KensaEye_Setup_v2.6.0.exe とポータブル KensaEye_Portable_v2.6.0-win64.zip を提供します。両方の Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。ファイル名、URL、サイズ、SHA-256 は設定ファイルで管理します。',
      '工場ではオフライン更新できます。管理 PC でインストーラまたはポータブルを取得し SHA-256 を照合したあと、USB または社内 LAN でライン PC へ配布します。',
      '更新前に kensaeye-system.zip の全体バックアップと必要な .kensaeye.zip 品種バックアップを書き出し、検査履歴を複製します。品種のバージョンスナップショットはロールバックに使えますが、全体バックアップの代わりにはなりません。更新後はセルフテストを行い、連続検査を再開します。',
      '保守窓口は BSeq™ の内部実装資料を求めません。現場からはバージョン、OS、カメラ型番、ライセンスグレード、再現手順があれば十分です。',
    ],
    en: [
      'The Download page currently offers the Engine v2.6.0 Windows installer KensaEye_Setup_v2.6.0.exe and the portable package KensaEye_Portable_v2.6.0-win64.zip. Both Google Drive links are private and email-authorized only; filename, URL, file size, and SHA-256 are maintained in config.',
      'Plants can update offline: download the installer or portable package on a controlled PC, verify SHA-256, then distribute by USB or the internal LAN.',
      'Before updating, export a kensaeye-system.zip full-system backup plus any needed .kensaeye.zip recipe backups, and copy inspection history. Recipe version snapshots help with rollback, but they do not replace a full-system backup. After updating, run self-test before restoring continuous inspection.',
      'Support does not require BSeq™ implementation material. Provide version, OS, camera model, licensed edition, and reproducible steps.',
    ],
  } satisfies Localized<string[]>,
  diagnostics: {
    'zh-TW': [
      '請由管理員登入後，在支援或維護畫面執行「一鍵匯出支援診斷包」，取得 kensaeye-support.zip。',
      '診斷包會自動遮蔽權杖與密碼，並排除授權金鑰與客戶產品影像，只保留版本、設定摘要、健康狀態與去識別日誌，方便遠端判斷。設定讀取畫面同樣會遮蔽 MES 權杖。',
      '匯出後仍請用受控管道傳送，不要放到公開雲端連結。來信時可附上軟體版本、作業系統、相機型號與重現步驟。',
      '若問題與特定缺陷影像有關，請由客戶品保另行決定是否提供經核准的樣本，不要把完整 data 目錄或 kensaeye-system.zip 直接外傳。',
    ],
    ja: [
      '管理者でログインし、サポートまたは保守画面から「サポート診断バンドルをワンクリック書き出し」を実行して kensaeye-support.zip を取得します。',
      'バンドルはトークンとパスワードを自動でマスクし、ライセンスキーと顧客製品画像を除外して、バージョン、設定要約、ヘルス状態、秘匿化ログだけを残します。設定画面の読み取りでも MES トークンは秘匿されます。',
      '書き出し後も管理された経路で送付し、公開クラウドリンクへ置かないでください。連絡時はソフトバージョン、OS、カメラ型番、再現手順を添えてください。',
      '特定欠陥画像が必要な場合は、顧客品質が承認したサンプルだけを別途判断してください。data ディレクトリ全体や kensaeye-system.zip をそのまま外部送付しないでください。',
    ],
    en: [
      'Sign in as Admin, then use One-click export support diagnostics to download kensaeye-support.zip from the support or maintenance screen.',
      'The bundle automatically masks tokens and passwords, and excludes license keys and customer product images. It keeps version, settings summary, health status, and sanitized logs for remote diagnosis. Settings reads also redact the MES token.',
      'After export, still send the file through a controlled channel, not a public cloud link. Include software version, OS, camera model, and repro steps in the ticket.',
      'If a defect image is required, let customer QA decide whether to share an approved sample. Do not send the full data directory or kensaeye-system.zip off site.',
    ],
  } satisfies Localized<string[]>,
  shaCheck: {
    'zh-TW': [
      '從官方下載頁或授權窗口取得安裝包後，先在管制電腦核對公布的 SHA-256，再複製到產線 USB 或內網。',
      'Windows 可用 CertUtil -hashfile <檔名> SHA256；Linux 可用 sha256sum <檔名>。結果須與下載頁或發行說明完全一致。',
      'KensaEye 離線更新會先做 SHA-256 預檢。雜湊不符時請停止安裝，重新下載套件，不要略過驗證。',
      'Windows 安裝程式與免安裝包的 SHA-256 已與各自的下載連結一併公布。此為未簽署預覽／試產套件，Windows SmartScreen 可能提示。',
    ],
    ja: [
      '公式ダウンロードページまたは窓口からパッケージを入手したら、まず管理 PC で公開 SHA-256 を照合し、その後ライン USB や社内 LAN へ複製します。',
      'Windows では CertUtil -hashfile <ファイル名> SHA256、Linux では sha256sum <ファイル名> を使います。結果はダウンロードページまたはリリースノートと完全一致させてください。',
      'KensaEye のオフライン更新は SHA-256 事前確認を行います。不一致なら導入を止め、再ダウンロードしてください。検証を省略しないでください。',
      'Windows インストーラとポータブルの SHA-256 は、それぞれのダウンロードリンクと一緒に掲載しています。未署名のプレビュー／パイロット版のため、Windows SmartScreen が表示されることがあります。',
    ],
    en: [
      'After obtaining a package from the official Download page or licensing desk, verify the published SHA-256 on a controlled PC before copying it to a line USB stick or the internal LAN.',
      'On Windows use CertUtil -hashfile <filename> SHA256; on Linux use sha256sum <filename>. The result must match the Download page or release notes exactly.',
      'KensaEye offline update runs a SHA-256 pre-flight check. If the hash does not match, stop, download the package again, and do not skip verification.',
      'The Windows installer and portable package SHA-256 values are published with their download links. These are unsigned preview / pilot packages, so Windows SmartScreen may prompt.',
    ],
  } satisfies Localized<string[]>,
  faqs: [
    {
      q: {
        'zh-TW': '一定要 NVIDIA 顯示卡嗎？',
        ja: 'NVIDIA GPU は必須ですか？',
        en: 'Is an NVIDIA GPU required?',
      },
      a: {
        'zh-TW':
          '不需要。KensaEye Engine v2.6.0 以 Intel OpenVINO ResNet18 在 CPU 上推論。公開 MVTec AD 實機基準在 Intel Core Ultra 9 185H、僅 CPU 上，Powered by BSeq™ 的中位延遲約 70–93 ms，僅良品學習約 7.9–10.7 秒。建議現代 x64／Intel Core 並支援 AVX2。',
        ja: '不要です。KensaEye Engine v2.6.0 は Intel OpenVINO ResNet18 で CPU 推論します。公開 MVTec AD 実機ベンチマークは Intel Core Ultra 9 185H の CPU のみで、Powered by BSeq™ の中央値レイテンシは約 70–93 ms、良品のみ学習は約 7.9–10.7 秒です。AVX2 対応の現行 x64／Intel Core を推奨します。',
        en: 'No. KensaEye Engine v2.6.0 infers on CPU with Intel OpenVINO ResNet18. Public MVTec AD real-hardware benchmarks on an Intel Core Ultra 9 185H, CPU-only, show Powered by BSeq™ median latency of about 70–93 ms and OK-only learning in about 7.9–10.7 seconds. A modern x64 / Intel Core CPU with AVX2 is recommended.',
      },
    },
    {
      q: {
        'zh-TW': '上線前如何做驗收與嚴格度校正？',
        ja: '本番前の受入と厳格度校正はどう進めますか？',
        en: 'How do I run acceptance and strictness calibration before go-live?',
      },
      a: {
        'zh-TW':
          '準備與訓練照片分開的 OK／NG 測試集，用 Web UI 或 kensaeye-bench 檢視漏檢率、誤殺率、嚴格度掃描與 CPU 延遲。可從預設嚴格度 50 開始；若要 0% 漏檢，公開掃描點為 bottle 40、metal_nut 70、transistor 80。公開 MVTec AD 數字只是參考，實際量產準確率取決於打光、光學與每產品校正。',
        ja: '学習写真と分けた OK／NG テストセットを用意し、Web UI または kensaeye-bench で見逃し率、過検出率、厳格度スイープ、CPU 遅延を確認します。初期厳格度 50 から始め、見逃し 0% が必要な場合の公開スイープ点は bottle 40、metal_nut 70、transistor 80 です。公開 MVTec AD の数字は参照値であり、実際の量産精度は照明、光学、品種ごとの校正に依存します。',
        en: 'Prepare OK / NG test sets separate from training photos, then use the Web UI or kensaeye-bench to review miss rate, false reject rate, the strictness sweep, and CPU latency. Start at default strictness 50; for 0% miss, the public sweep points are bottle 40, metal_nut 70, and transistor 80. Public MVTec AD figures are reference values only; actual production accuracy depends on lighting, optics, and per-product calibration.',
      },
    },
    {
      q: {
        'zh-TW': '可以在沒有網際網路的工廠使用嗎？',
        ja: 'インターネットのない工場で使えますか？',
        en: 'Can it run in a plant with no internet?',
      },
      a: {
        'zh-TW': '可以。檢查、學習、紀錄與成績書都在本機完成。只有通知或遠端維護才需要對外連線。',
        ja: '可能です。検査、学習、履歴、成績書はローカルで完結します。通知や遠隔保守のときだけ外部接続が必要です。',
        en: 'Yes. Inspection, training, history, and reports stay local. Outbound access is only needed for notifications or remote maintenance.',
      },
    },
    {
      q: {
        'zh-TW': '如何從標準版升級到 Pro？',
        ja: '標準版から Pro へ上げるには？',
        en: 'How do I upgrade from Standard to Pro?',
      },
      a: {
        'zh-TW': '購買對應授權後，在設備設定輸入新的授權金鑰。功能以金鑰為準，不是在設定裡自由切換方案名稱。',
        ja: '該当ライセンス購入後、機器設定へ新しいキーを入力します。機能はキーに従い、設定画面でグレード名を自由切替するものではありません。',
        en: 'After purchasing the edition, enter the new license key in Device Settings. Features follow the key; you do not freely switch edition names in settings.',
      },
    },
    {
      q: {
        'zh-TW': '外部系統如何觸發檢查？',
        ja: '外部システムから検査を起動するには？',
        en: 'How does an external system trigger inspection?',
      },
      a: {
        'zh-TW':
          '對本機 /api/v2/aoi/trigger 發送 POST，並附上操作員或 API 權杖。匿名請求會被拒絕。',
        ja: 'ローカルの /api/v2/aoi/trigger へ POST し、オペレータまたは API トークンを付けます。匿名リクエストは拒否されます。',
        en: 'POST to the local /api/v2/aoi/trigger endpoint with an operator or API token. Anonymous requests are rejected.',
      },
    },
    {
      q: {
        'zh-TW': '支援診斷包會包含產品照片或密碼嗎？',
        ja: 'サポート診断バンドルに製品写真やパスワードは入りますか？',
        en: 'Does the support bundle include product photos or passwords?',
      },
      a: {
        'zh-TW':
          '不會。kensaeye-support.zip 會自動排除密碼、金鑰、MES 權杖與客戶產品影像。請仍以受控管道傳送，並勿改附完整系統備份。',
        ja: '含まれません。kensaeye-support.zip はパスワード、キー、MES トークン、顧客製品画像を自動除外します。それでも管理された経路で送り、システム全体バックアップは添付しないでください。',
        en: 'No. kensaeye-support.zip automatically excludes passwords, keys, MES tokens, and customer product images. Still send it through a controlled channel, and do not attach a full-system backup instead.',
      },
    },
    {
      q: {
        'zh-TW': '沒有 PLC 硬體也能驗證 Modbus TCP 嗎？',
        ja: 'PLC ハードがなくても Modbus TCP を確認できますか？',
        en: 'Can I verify Modbus TCP without PLC hardware?',
      },
      a: {
        'zh-TW':
          '可以。KensaEye Pro 提供即時連線測試與無硬體模擬觸發。請由工程師先跑 Trigger／Ready／Busy／結果握手，再由管理員寫入正式暫存器對應。Fail-Safe 時 Result Code 為 3。',
        ja: 'できます。KensaEye Pro はライブ接続試験とハードなし模擬トリガを提供します。エンジニアが Trigger／Ready／Busy／結果のハンドシェイクを確認し、その後に管理者が本番レジスタ対応を書き込みます。Fail-Safe 時の Result Code は 3 です。',
        en: 'Yes. KensaEye Pro provides a live connection test and a no-hardware simulate trigger. An Engineer can prove the Trigger / Ready / Busy / result handshake first; an Admin then writes the production register map. Fail-Safe sets Result Code to 3.',
      },
    },
    {
      q: {
        'zh-TW': 'MES 斷線時檢查紀錄會不會遺失？',
        ja: 'MES が切断されると検査記録は消えますか？',
        en: 'Are inspection records lost if MES disconnects?',
      },
      a: {
        'zh-TW':
          '不會。KensaEye Pro 會先把紀錄寫入本機 SQLite 待送佇列，網路恢復後以指數退避自動重送。氣隙環境可改用 Watch-Folder 原子投放 CSV／JSON。',
        ja: '消えません。KensaEye Pro は記録をまずローカルの SQLite 送信待ちキューへ書き、復旧後に指数バックオフで自動再送します。エアギャップ環境では Watch-Folder へ CSV／JSON を原子的に投下できます。',
        en: 'No. KensaEye Pro writes records first to a local SQLite outbox and automatically replays them with exponential backoff after the network returns. Air-gapped sites can drop CSV/JSON atomically into a Watch-Folder instead.',
      },
    },
    {
      q: {
        'zh-TW': 'OPC-UA 可以對網際網路開放嗎？',
        ja: 'OPC-UA をインターネットへ公開できますか？',
        en: 'Can the OPC-UA endpoint be opened to the internet?',
      },
      a: {
        'zh-TW':
          '不建議。請把可設定的 OPC-UA 端點留在工廠內網，並用內建即時節點檢視器核對工業節點，包含 spcStatus。寫入設定僅限管理員。',
        ja: '推奨しません。設定可能な OPC-UA エンドポイントは工場 LAN に置き、内蔵ライブノードビューアで産業ノード（spcStatus を含む）を照合してください。書き込み設定は管理者のみです。',
        en: 'That is not recommended. Keep the configurable OPC-UA endpoint on the factory LAN and use the built-in live node viewer to check the industrial nodes, including spcStatus. Write settings are Admin-only.',
      },
    },
    {
      q: {
        'zh-TW': 'SPC 預警和連續 NG 停線有什麼不同？',
        ja: 'SPC 警報と連続 NG 停止はどう違いますか？',
        en: 'How is an SPC warning different from a consecutive-NG stop-line?',
      },
      a: {
        'zh-TW':
          '連續 NG 停線是已經連續出現不良後的保護動作。SPC 會依品種（可選批號）監看平均值、警告限、Cpk 與光學漂移，在停線前通知工程師，並可反映到健康狀態與 OPC-UA spcStatus。',
        ja: '連続 NG 停止は、すでに不良が続いたあとの保護動作です。SPC は品種（任意でロット）ごとに平均、警告限界、Cpk、光学ドリフトを監視し、停止前にエンジニアへ知らせ、ヘルス状態と OPC-UA の spcStatus にも反映できます。',
        en: 'A consecutive-NG stop-line is a protective action after defects have already repeated. SPC watches mean, warning limits, Cpk, and optical drift per recipe (and optional lot), alerts engineers before that stop, and can surface the state in Health status and OPC-UA spcStatus.',
      },
    },
    {
      q: {
        'zh-TW': '誰可以一鍵回滾品種？',
        ja: '品種のワンクリックロールバックは誰ができますか？',
        en: 'Who can one-click rollback a recipe?',
      },
      a: {
        'zh-TW':
          '工程師與管理員可以。操作員不可回滾。回滾前請先看欄位級差異，必要時回到 Verified Golden；系統會寫入 recipe_rollback 稽核事件。',
        ja: 'エンジニアと管理者です。オペレータはロールバックできません。戻す前に項目単位の差分を確認し、必要なら Verified Golden へ戻します。システムは recipe_rollback の監査イベントを残します。',
        en: 'Engineers and Admins can. Operators cannot. Review the field-level diff first and return to Verified Golden when needed; the system writes a recipe_rollback audit event.',
      },
    },
    {
      q: {
        'zh-TW': '三班交接報告要準備什麼？',
        ja: '3 交代の引き継ぎ帳票には何が必要ですか？',
        en: 'What do I need for 3-shift handover reports?',
      },
      a: {
        'zh-TW':
          '先設定早班／中班／晚班時段。班後可查看當班件數、良率、主要 NG、Pareto 前段缺陷、停線與 SPC 事件，列印含班長／品保簽核欄的 A4 交接單，並匯出 UTF-8 BOM CSV。',
        ja: 'まず朝番／中番／夜番の時間帯を設定します。交代後は当番の件数、歩留まり、主な NG、Pareto 上位欠陥、停止と SPC イベントを確認し、班長／品質の押印欄付き A4 票を印刷し、UTF-8 BOM 付き CSV を書き出せます。',
        en: 'Set the Morning / Swing / Night windows first. After the shift you can review totals, yield, top NG causes, leading Pareto defects, and stop-line plus SPC events, print an A4 sheet with shift-lead / QA sign-off boxes, and export a UTF-8 BOM CSV.',
      },
    },
    {
      q: {
        'zh-TW': '各方案最多可以接幾站同步檢查？',
        ja: '各グレードで同期検査できるステーション数は？',
        en: 'How many stations can each edition inspect in sync?',
      },
      a: {
        'zh-TW':
          '標準版 1 站，KensaEye+ 與 KensaEye TEXT 最多 2 站，KensaEye Pro 最多 4 站。上限以授權金鑰為準，不能在設定畫面任意加開未授權工位。',
        ja: '標準は 1 ステーション、KensaEye+ と KensaEye TEXT は最大 2 ステーション、KensaEye Pro は最大 4 ステーションです。上限はライセンスキーに従い、設定画面で未ライセンスのステーションを自由に増やすことはできません。',
        en: 'Standard supports 1 station, KensaEye+ and KensaEye TEXT support up to 2 stations, and KensaEye Pro supports up to 4 stations. The limit follows the license key; unlicensed stations cannot be opened by switching a settings option.',
      },
    },
    {
      q: {
        'zh-TW': '多工位時，只有一站 NG 會怎樣？',
        ja: '複数ステーションで 1 ステーションだけ NG になるとどうなりますか？',
        en: 'What happens if only one station is NG in multi-station inspection?',
      },
      a: {
        'zh-TW':
          '任一工位 NG 或 Fail-Safe，都會合成工件 NG／FAIL-SAFE，並自動傳送到停線警報、PLC 與 MES。不可因其他站 OK 而放行整件工件。',
        ja: 'いずれかのステーションが NG または Fail-Safe になると、ワーク NG／FAIL-SAFE へ合成され、停止アラーム、PLC、MES へ自動伝達されます。他ステーションが OK でもワーク全体を通過させないでください。',
        en: 'Any station NG or Fail-Safe becomes a combined workpiece NG / FAIL-SAFE verdict and is propagated automatically to stop-line alerts, PLC, and MES. Do not pass the workpiece because the other stations were OK.',
      },
    },
    {
      q: {
        'zh-TW': 'Pareto 分析會用哪些缺陷類別？',
        ja: 'Pareto 分析ではどの欠陥分類を使いますか？',
        en: 'Which defect categories does Pareto analytics use?',
      },
      a: {
        'zh-TW':
          '內建三語類別為刮傷 Scratch、污漬 Stain、缺料 Missing、變形 Deform、異物 Foreign Matter、其他 Other。管理員可新增自訂標籤。Pareto 長條圖與累積百分比會帶入三班交接報告與 A4 批號成績書。',
        ja: '内蔵の三言語分類はキズ Scratch、汚れ Stain、欠品 Missing、変形 Deform、異物 Foreign Matter、その他 Other です。管理者はカスタムタグを追加できます。Pareto 棒グラフと累積％は 3 交代引き継ぎ帳票と A4 ロット成績書へ反映されます。',
        en: 'Built-in trilingual categories are Scratch 刮傷, Stain 污漬, Missing 缺料, Deform 變形, Foreign Matter 異物, and Other 其他. Admins can add custom tags. The Pareto bar chart and cumulative % feed into 3-shift handover reports and A4 lot certificates.',
      },
    },
    {
      q: {
        'zh-TW': '熱力圖可以關掉或調淡嗎？',
        ja: 'ヒートマップをオフにしたり薄くしたりできますか？',
        en: 'Can the heatmap be turned off or made lighter?',
      },
      a: {
        'zh-TW':
          '可以。即時檢查與檢查紀錄畫面都能開關異常熱力圖，並用透明度滑桿調整疊加強度，方便同時看清原圖與缺陷位置。',
        ja: 'できます。ライブ検査画面と検査履歴画面の両方で異常ヒートマップを切り替え、透明度スライダーで重ね具合を調整し、原画像と欠陥位置を同時に確認できます。',
        en: 'Yes. Live inspection and History can both toggle the anomaly heatmap and use an opacity slider to set overlay strength, so the original image and defect location stay readable together.',
      },
    },
    {
      q: {
        'zh-TW': 'FAT 和 SAT 有什麼不同？',
        ja: 'FAT と SAT はどう違いますか？',
        en: 'How is FAT different from SAT?',
      },
      a: {
        'zh-TW':
          'FAT 是工廠驗收，用獨立 OK/NG 測試集與量化報告確認系統達標。SAT 是現場驗收，在客戶產線確認相機、工位、PLC／MES 與停線回路。兩者都應使用雙語清單，並對齊四階授權與工位上限。Pilot SOP 則用於試產導入，不能取代 FAT 或 SAT。',
        ja: 'FAT は工場受入で、独立した OK/NG テストセットと定量帳票によりシステムが基準を満たすことを確認します。SAT は現地受入で、顧客ラインのカメラ、ステーション、PLC／MES、停止回路を確認します。どちらも二言語チェックリストを使い、4 グレードとステーション上限に合わせます。Pilot SOP は試作導入用であり、FAT や SAT の代わりにはなりません。',
        en: 'FAT is factory acceptance: independent OK/NG sets and a quantitative report confirm the system meets the standard. SAT is site acceptance: the customer line confirms cameras, stations, PLC / MES, and the stop-line circuit. Both should use the bilingual checklist and follow the 4-edition matrix and station limits. The Pilot SOP is for trial rollout and does not replace FAT or SAT.',
      },
    },
  ],
  emailLabel: { 'zh-TW': '電子郵件', ja: 'メール', en: 'Email' },
  phoneLabel: { 'zh-TW': '電話', ja: '電話', en: 'Phone' },
  hoursLabel: { 'zh-TW': '服務時間', ja: '受付時間', en: 'Hours' },
  inquiryLabel: { 'zh-TW': '詢問連結', ja: '問い合わせリンク', en: 'Inquiry link' },
  formHint: {
    'zh-TW': '來信請附上：軟體版本、作業系統、相機型號、授權方案、問題步驟與畫面截圖。請勿附上授權金鑰、API 權杖或 MES 權杖。',
    ja: 'ご連絡時は、ソフトバージョン、OS、カメラ型番、ライセンスグレード、再現手順、画面キャプチャを添えてください。ライセンスキー、API トークン、MES トークンは送らないでください。',
    en: 'Include software version, OS, camera model, licensed edition, repro steps, and screenshots. Do not send license keys, API tokens, or MES tokens.',
  },
}
