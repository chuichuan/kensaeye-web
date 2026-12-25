import type { Localized } from '../types'

export const supportCopy = {
  title: { 'zh-TW': '技術支援中心', ja: 'テクニカルサポート', en: 'Technical support' },
  lead: {
    'zh-TW':
      '導入前請先核對硬體與作業系統。授權、支援診斷包、離線 SHA-256 更新與常見問題整理如下；聯絡資訊由站方設定檔統一維護。',
    ja: '導入前にハードウェアと OS を確認してください。ライセンス、サポート診断バンドル、オフライン SHA-256 更新、よくある質問をまとめます。連絡先はサイト設定ファイルで一元管理します。',
    en: 'Check hardware and OS before rollout. Licensing, the support diagnostics bundle, offline SHA-256 updates, and FAQ are below. Contact details are maintained in one site config file.',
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
      '處理器：Intel Core 系列，需支援 AVX2；建議具備 AVX-VNNI 以發揮 OpenVINO CPU 推論。',
      '記憶體：建議 16 GB RAM；系統碟建議 512 GB NVMe，並預留檢查影像與備份空間。',
      '顯示與操作：可使用本機瀏覽器開啟操作介面；產線工控機可不裝獨立顯示卡。',
      '相機：USB 攝影機、USB 3.0 工業相機或 RTSP。移動工件建議全域快門。',
      '網路：可完全離線運行。若使用 LINE WORKS 或遠端維護，再規劃內網或對外通道。',
      '光學：固定機架、穩定光源、可列印的 A4 校正底紙。避免日光直射與強烈頻閃。',
      '權限：安裝帳號需能寫入程式資料目錄，以便保存初始密碼檔、品種與檢查紀錄。',
    ],
    ja: [
      'OS：Windows 10 / 11（x64）または Ubuntu Linux（x64）。',
      'CPU：Intel Core 系で AVX2 必須。OpenVINO の CPU 推論には AVX-VNNI を推奨します。',
      'メモリ：16 GB RAM 推奨。システムディスクは 512 GB NVMe を推奨し、検査画像とバックアップ容量を確保します。',
      '表示と操作：ローカルブラウザで操作画面を開けます。ライン PC に専用 GPU は不要です。',
      'カメラ：USB カメラ、USB 3.0 産業カメラ、または RTSP。移動ワークはグローバルシャッタを推奨します。',
      'ネットワーク：完全オフライン稼働が可能です。LINE WORKS や遠隔保守を使う場合のみ経路を設計します。',
      '光学：固定架台、安定照明、印刷可能な A4 校正シート。直射日光と強いフリッカを避けます。',
      '権限：初期パスワードファイル、品種、検査履歴を保存できるよう、データディレクトリへ書き込めること。',
    ],
    en: [
      'OS: Windows 10 / 11 (x64) or Ubuntu Linux (x64).',
      'CPU: Intel Core with AVX2 required; AVX-VNNI recommended for OpenVINO CPU inference.',
      'Memory: 16 GB RAM recommended; 512 GB NVMe system disk with room for inspection images and backups.',
      'Display: the operator UI runs in a local browser. Line PCs do not need a discrete GPU.',
      'Camera: USB webcam, USB 3.0 industrial camera, or RTSP. Prefer global shutter for moving parts.',
      'Network: fully offline operation is supported. Plan LAN or outbound access only if you use LINE WORKS or remote maintenance.',
      'Optics: a rigid stand, stable lighting, and a printable A4 calibration sheet. Avoid direct sun and heavy flicker.',
      'Permissions: the install account must write to the data directory for the initial password file, recipes, and history.',
    ],
  } satisfies Localized<string[]>,
  license: {
    'zh-TW': [
      'KensaEye 以硬體綁定的 Ed25519 授權金鑰啟用方案：標準版、KensaEye+、KensaEye TEXT、KensaEye Pro。首次導入可啟用 30 天 Pro 試用。',
      '請向山宏有限公司 / AI-TigerSTOR 授權窗口取得金鑰，並在設備設定中輸入。未授權功能不會因切換畫面選項而開啟。',
      '升級方案時更換或更新金鑰即可，品種與檢查紀錄可保留；升級後請用自我檢測與實物再確認新功能。',
      '授權與安裝媒體請存放於受控位置。不要把授權檔、API 權杖或 data 目錄放到公開下載區。',
    ],
    ja: [
      'KensaEye はハードウェア紐付けの Ed25519 ライセンスキーでグレードを有効化します：標準、KensaEye+、KensaEye TEXT、KensaEye Pro。導入時は 30 日間の Pro 試用を開始できます。',
      '山宏有限公司 / AI-TigerSTOR の窓口でキーを入手し、機器設定へ入力します。未ライセンス機能は画面オプションの切替だけでは開きません。',
      'アップグレード時はキーを更新すれば、品種と検査履歴を残せます。更新後はセルフテストと実物で新機能を再確認します。',
      'ライセンスとインストール媒体は管理された場所に保管します。ライセンスファイル、API トークン、data ディレクトリを公開ダウンロードへ置かないでください。',
    ],
    en: [
      'KensaEye editions unlock with a hardware-bound Ed25519 license key: Standard, KensaEye+, KensaEye TEXT, and KensaEye Pro. Rollout can start with a 30-day Pro trial.',
      'Obtain the key from 山宏有限公司 / AI-TigerSTOR and enter it in Device Settings. Unlicensed features do not open by switching a UI option.',
      'For an upgrade, replace or refresh the key; recipes and history can remain. After upgrading, rerun self-test and real parts to confirm new features.',
      'Store licenses and install media in a controlled location. Do not place license files, API tokens, or the data directory on a public download share.',
    ],
  } satisfies Localized<string[]>,
  maintain: {
    'zh-TW': [
      '正式套件以 v1.0.0 發行通道提供。下載頁的檔名、網址與 SHA-256 由設定檔更新，上架前不會放置失效連結。',
      '工廠可離線更新：在管制電腦下載安裝包並核對 SHA-256 後，再以 USB 或內網派送至產線 PC。',
      '更新前請匯出 kensaeye-system.zip 全系統備份與必要的 .kensaeye.zip 品種備份，並複製檢查紀錄。更新後先自我檢測，再恢復連續檢查。',
      '維護窗口不要求提供 BSeq™ 內部實作資料。現場只需提供版本號、作業系統、相機型號、授權方案與可重現步驟。',
    ],
    ja: [
      '正式パッケージは v1.0.0 リリースチャネルで提供します。ダウンロードページのファイル名、URL、SHA-256 は設定ファイルで更新し、公開前に無効リンクは置きません。',
      '工場ではオフライン更新できます。管理 PC でインストーラを取得し SHA-256 を照合したあと、USB または社内 LAN でライン PC へ配布します。',
      '更新前に kensaeye-system.zip の全体バックアップと必要な .kensaeye.zip 品種バックアップを書き出し、検査履歴を複製します。更新後はセルフテストを行い、連続検査を再開します。',
      '保守窓口は BSeq™ の内部実装資料を求めません。現場からはバージョン、OS、カメラ型番、ライセンスグレード、再現手順があれば十分です。',
    ],
    en: [
      'Official packages ship on the v1.0.0 release channel. Filenames, URLs, and SHA-256 values on the Download page are updated in config; dead links are not published before release.',
      'Plants can update offline: download on a controlled PC, verify SHA-256, then distribute by USB or the internal LAN.',
      'Before updating, export a kensaeye-system.zip full-system backup plus any needed .kensaeye.zip recipe backups, and copy inspection history. After updating, run self-test before restoring continuous inspection.',
      'Support does not require BSeq™ implementation material. Provide version, OS, camera model, licensed edition, and reproducible steps.',
    ],
  } satisfies Localized<string[]>,
  diagnostics: {
    'zh-TW': [
      '請由管理員登入後，在支援或維護畫面執行「一鍵匯出支援診斷包」，取得 kensaeye-support.zip。',
      '診斷包會自動排除密碼、授權金鑰、API 權杖與客戶產品影像，只保留版本、設定摘要、健康狀態與去識別日誌，方便遠端判斷。',
      '匯出後仍請用受控管道傳送，不要放到公開雲端連結。來信時可附上軟體版本、作業系統、相機型號與重現步驟。',
      '若問題與特定缺陷影像有關，請由客戶品保另行決定是否提供經核准的樣本，不要把完整 data 目錄或 kensaeye-system.zip 直接外傳。',
    ],
    ja: [
      '管理者でログインし、サポートまたは保守画面から「サポート診断バンドルをワンクリック書き出し」を実行して kensaeye-support.zip を取得します。',
      'バンドルはパスワード、ライセンスキー、API トークン、顧客製品画像を自動除外し、バージョン、設定要約、ヘルス状態、秘匿化ログだけを残します。',
      '書き出し後も管理された経路で送付し、公開クラウドリンクへ置かないでください。連絡時はソフトバージョン、OS、カメラ型番、再現手順を添えてください。',
      '特定欠陥画像が必要な場合は、顧客品質が承認したサンプルだけを別途判断してください。data ディレクトリ全体や kensaeye-system.zip をそのまま外部送付しないでください。',
    ],
    en: [
      'Sign in as Admin, then use One-click export support diagnostics to download kensaeye-support.zip from the support or maintenance screen.',
      'The bundle automatically excludes passwords, license keys, API tokens, and customer product images. It keeps version, settings summary, health status, and sanitized logs for remote diagnosis.',
      'After export, still send the file through a controlled channel, not a public cloud link. Include software version, OS, camera model, and repro steps in the ticket.',
      'If a defect image is required, let customer QA decide whether to share an approved sample. Do not send the full data directory or kensaeye-system.zip off site.',
    ],
  } satisfies Localized<string[]>,
  shaCheck: {
    'zh-TW': [
      '從官方下載頁或授權窗口取得安裝包後，先在管制電腦核對公布的 SHA-256，再複製到產線 USB 或內網。',
      'Windows 可用 CertUtil -hashfile <檔名> SHA256；Linux 可用 sha256sum <檔名>。結果須與下載頁或發行說明完全一致。',
      'KensaEye 離線更新會先做 SHA-256 預檢。雜湊不符時請停止安裝，重新下載套件，不要略過驗證。',
      '下載頁在套件尚未上架前不會放置失效連結；SHA-256 會在正式發行後與套件一併公布。',
    ],
    ja: [
      '公式ダウンロードページまたは窓口からパッケージを入手したら、まず管理 PC で公開 SHA-256 を照合し、その後ライン USB や社内 LAN へ複製します。',
      'Windows では CertUtil -hashfile <ファイル名> SHA256、Linux では sha256sum <ファイル名> を使います。結果はダウンロードページまたはリリースノートと完全一致させてください。',
      'KensaEye のオフライン更新は SHA-256 事前確認を行います。不一致なら導入を止め、再ダウンロードしてください。検証を省略しないでください。',
      'パッケージ公開前、ダウンロードページに無効リンクは置きません。SHA-256 は正式リリース後にパッケージと一緒に公開します。',
    ],
    en: [
      'After obtaining a package from the official Download page or licensing desk, verify the published SHA-256 on a controlled PC before copying it to a line USB stick or the internal LAN.',
      'On Windows use CertUtil -hashfile <filename> SHA256; on Linux use sha256sum <filename>. The result must match the Download page or release notes exactly.',
      'KensaEye offline update runs a SHA-256 pre-flight check. If the hash does not match, stop, download the package again, and do not skip verification.',
      'The Download page does not publish dead links before packages exist. SHA-256 values are published with the packages after official release.',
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
        'zh-TW': '不需要。KensaEye 以 Intel OpenVINO 在 CPU 上推論，建議 Intel Core 並支援 AVX2。',
        ja: '不要です。KensaEye は Intel OpenVINO で CPU 推論します。AVX2 対応の Intel Core を推奨します。',
        en: 'No. KensaEye infers on CPU with Intel OpenVINO. An Intel Core CPU with AVX2 is recommended.',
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
          '不會。kensaeye-support.zip 會自動排除密碼、金鑰與客戶產品影像。請仍以受控管道傳送，並勿改附完整系統備份。',
        ja: '含まれません。kensaeye-support.zip はパスワード、キー、顧客製品画像を自動除外します。それでも管理された経路で送り、システム全体バックアップは添付しないでください。',
        en: 'No. kensaeye-support.zip automatically excludes passwords, keys, and customer product images. Still send it through a controlled channel, and do not attach a full-system backup instead.',
      },
    },
  ],
  emailLabel: { 'zh-TW': '電子郵件', ja: 'メール', en: 'Email' },
  phoneLabel: { 'zh-TW': '電話', ja: '電話', en: 'Phone' },
  hoursLabel: { 'zh-TW': '服務時間', ja: '受付時間', en: 'Hours' },
  inquiryLabel: { 'zh-TW': '詢問連結', ja: '問い合わせリンク', en: 'Inquiry link' },
  formHint: {
    'zh-TW': '來信請附上：軟體版本、作業系統、相機型號、授權方案、問題步驟與畫面截圖。請勿附上授權金鑰或 API 權杖。',
    ja: 'ご連絡時は、ソフトバージョン、OS、カメラ型番、ライセンスグレード、再現手順、画面キャプチャを添えてください。ライセンスキーや API トークンは送らないでください。',
    en: 'Include software version, OS, camera model, licensed edition, repro steps, and screenshots. Do not send license keys or API tokens.',
  },
}
