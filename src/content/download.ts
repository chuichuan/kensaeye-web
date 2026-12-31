import type { Localized } from '../types'

export const downloadCopy = {
  title: { 'zh-TW': '下載中心', ja: 'ダウンロードセンター', en: 'Download hub' },
  lead: {
    'zh-TW':
      '軟體套件、業務簡報、A4 校正底紙、操作手冊與系統需求。目前提供 Engine v2.6.1（建置 f4d51d6，2027-01-01）的 Windows 10/11 x64 商用安裝程式與免安裝包（皆內建 30 天 Pro 試用）。此為未簽署的預覽／試產套件，Windows SmartScreen 可能在 Authenticode 簽署完成前提示。兩組 Google Drive 連結皆為私人／僅限電子郵件授權。',
    ja: 'ソフトウェア、営業資料、A4 校正シート、操作マニュアル、システム要件。現在は Engine v2.6.1（ビルド f4d51d6、2027-01-01）の Windows 10/11 x64 商用インストーラとポータブル（いずれも 30 日 Pro 試用内蔵）を提供します。未署名のプレビュー／パイロット版のため、Authenticode 署名が付くまでは Windows SmartScreen が表示されることがあります。両方の Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。',
    en: 'Software packages, sales decks, the A4 calibration sheet, operator manuals, and system requirements. The current packages are the Engine v2.6.1 (build f4d51d6, 2027-01-01) Windows 10/11 x64 commercial installer and portable zip, each with a built-in 30-day Pro trial. These are unsigned preview / pilot packages, so Windows SmartScreen may prompt until Authenticode signing is applied. Both Google Drive links are private and email-authorized only.',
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
        'Engine v2.6.1 · Windows 10/11 x64 商用安裝程式，內建 30 天 Pro 試用。支援目前使用者安裝（不需系統管理員）。靜默安裝可用 /VERYSILENT /CURRENTUSER；加上 /NOICONS 可略過捷徑。解除安裝預設保留資料。安裝後以系統捷徑啟動。',
      ja: 'Engine v2.6.1 · Windows 10/11 x64 商用インストーラ。30 日 Pro 試用を内蔵。現在のユーザーへのインストールに対応（管理者権限は不要）。サイレント導入は /VERYSILENT /CURRENTUSER。/NOICONS でショートカットを省略できます。アンインストール時は既定でデータを残します。導入後はショートカットから起動します。',
      en: 'Engine v2.6.1 · Windows 10/11 x64 commercial installer with a built-in 30-day Pro trial. Per-user install is supported and does not require administrator rights. Silent setup: /VERYSILENT /CURRENTUSER; add /NOICONS to skip shortcuts. Uninstall keeps data by default. Launch from the system shortcut after setup.',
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
        'Engine v2.6.1 商用免安裝包（建置 f4d51d6，內建 30 天試用，含 ResNet18 OpenVINO runtime、kensaeye_backbone.onnx，以及 Visual C++ 執行階段 DLL）。解壓後直接執行 KensaEye.exe，無需安裝程式。適合展示、臨時工位與離線攜帶。',
      ja: 'Engine v2.6.1 商用ポータブル（ビルド f4d51d6、30 日試用内蔵、ResNet18 OpenVINO ランタイム、kensaeye_backbone.onnx、Visual C++ ランタイム DLL を同梱）。展開後、インストーラなしで KensaEye.exe を直接起動します。デモ、臨時ステーション、オフライン持ち運びに使えます。',
      en: 'Commercial Engine v2.6.1 portable package (build f4d51d6, 30-day trial, ResNet18 OpenVINO runtime, kensaeye_backbone.onnx, and Visual C++ runtime DLLs included). Extract the zip and run KensaEye.exe directly without an installer. Useful for demos, temporary stations, and offline carry.',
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
      '提供繁體中文與日本語現場手冊，內容已涵蓋首次登入、Engine v2.6.0 僅良品學習與嚴格度、授權、API 驗證、PLC / Modbus TCP、標準 OPC-UA、MES 暫存轉送、條碼序號追溯、SPC 預警、品種回滾、三班交接，以及多工位同步檢查、缺陷 Pareto、熱力圖疊加與 Pilot SOP／FAT-SAT。本站目前未提供英文完整操作手冊。',
    ja: '繁体中文と日本語の現場マニュアルです。初回ログイン、Engine v2.6.0 の良品のみ学習と厳格度、ライセンス、API 認証、PLC / Modbus TCP、標準 OPC-UA、MES 蓄積転送、バーコード／シリアル追跡、SPC 早期警報、品種ロールバック、3 交代引き継ぎに加え、複数ステーション同期検査、欠陥 Pareto、ヒートマップ重ね表示、Pilot SOP／FAT-SAT を記載しています。英語の完全な操作マニュアルは現在このサイトでは提供していません。',
    en: 'Traditional Chinese and Japanese shop-floor manuals covering first login, Engine v2.6.0 OK-only learning and strictness, licensing, API authentication, PLC / Modbus TCP, standard OPC-UA, MES store-and-forward, barcode / serial traceability, SPC early warning, recipe rollback, 3-shift handover, plus multi-station synchronized inspection, defect Pareto, heatmap overlay, and Pilot SOP / FAT-SAT. A full English operator manual is not hosted on this site.',
  },
  reqTitle: {
    'zh-TW': '系統需求與安裝驗證',
    ja: 'システム要件とインストール確認',
    en: 'System requirements and installation verification',
  },
  reqItems: {
    'zh-TW': [
      'Windows 10/11 x64 或 Ubuntu Linux x64。',
      'Intel Core 或現代 x64 CPU，支援 AVX2；建議 AVX-VNNI。Engine v2.6.1 可在僅 CPU 上檢查，無需 NVIDIA GPU。',
      '建議 16 GB RAM、USB 3.0 相機埠。',
      '安裝後啟動程式，依首次上手精靈讀取 data/initial_admin_password.txt 並以 admin 登入。',
      '變更密碼，輸入授權金鑰或啟用 30 天 Pro 試用，開啟攝影機確認光學健康條。',
      '執行系統自我檢測，並用一張良品完成單次檢查。',
      '下載 Windows 安裝程式或免安裝包後，請以本頁公布的 SHA-256 核對檔案完整性後再安裝或解壓執行。安裝程式可採目前使用者安裝；靜默安裝使用 /VERYSILENT /CURRENTUSER，略過捷徑再加 /NOICONS。',
      '若導入 KensaEye Pro 工廠整合，請由管理員設定 PLC / Modbus TCP、OPC-UA 與 MES，並用工程師帳號完成連線測試與模擬觸發。',
      '上線後請確認 SPC 畫面可依品種查看 Cp／Cpk／Ppk，品種變更會留下版本快照，並設定三班時段後產出交接報告。',
      '若啟用多工位，請確認工位數量符合授權上限，任一站 NG 或 Fail-Safe 會合成工件判定。並確認缺陷分類、Pareto 圖、熱力圖開關與透明度，以及 Pilot SOP／FAT-SAT 清單可用。',
    ],
    ja: [
      'Windows 10/11 x64 または Ubuntu Linux x64。',
      'Intel Core または現行 x64 CPU、AVX2 対応。AVX-VNNI 推奨。Engine v2.6.1 は CPU のみで検査でき、NVIDIA GPU は不要です。',
      '16 GB RAM、USB 3.0 カメラポート推奨。',
      '起動後、初回オンボーディングに従い data/initial_admin_password.txt を読み、admin でログインします。',
      'パスワードを変更し、ライセンスキー入力または 30 日 Pro 試用を開始、カメラを起動して光学ヘルスバーを確認します。',
      'システムセルフテストを実行し、良品 1 枚で単発検査を完了します。',
      'Windows インストーラまたはポータブルを入手したら、このページの SHA-256 で完全性を確認してから導入します。インストーラは現在のユーザーへ導入できます。サイレント導入は /VERYSILENT /CURRENTUSER、ショートカット省略は /NOICONS を付けます。',
      'KensaEye Pro の工場連携を入れる場合は、管理者が PLC / Modbus TCP、OPC-UA、MES を設定し、エンジニアアカウントで接続試験と模擬トリガを完了します。',
      '本番後は、SPC 画面で品種ごとの Cp／Cpk／Ppk を確認できること、品種変更でバージョンスナップショットが残ること、3 交代の時間帯を設定して引き継ぎ帳票を出せることを確認します。',
      '複数ステーションを使う場合は、ステーション数がライセンス上限内であること、いずれかの NG または Fail-Safe がワーク判定へ合成されることを確認します。欠陥分類、Pareto 図、ヒートマップ切替と透明度、Pilot SOP／FAT-SAT チェックリストも使えることを確認します。',
    ],
    en: [
      'Windows 10/11 x64 or Ubuntu Linux x64.',
      'Intel Core or modern x64 CPU with AVX2; AVX-VNNI recommended. Engine v2.6.1 inspects on CPU only; an NVIDIA GPU is not required.',
      '16 GB RAM and a USB 3.0 camera port recommended.',
      'After launch, follow the first-run wizard, read data/initial_admin_password.txt, and sign in as admin.',
      'Change the password, enter the license key or start the 30-day Pro trial, start the camera, and confirm the optical health bar.',
      'Run the system self-test and complete one single inspection on an OK part.',
      'After downloading the Windows installer or portable package, verify the file against the SHA-256 listed on this page before installing or extracting it. The installer supports a per-user install; silent setup uses /VERYSILENT /CURRENTUSER, and /NOICONS skips shortcuts.',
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
      version: 'Engine v2.6.1',
      date: '2027-01-01',
      items: {
        'zh-TW': [
          "工件定位（Preview，預設關閉）：固定相機可自動將工件移回訓練照片的位置與方向，再使用與一般檢查相同的檢查框及模型評分。若工件已在訓練位置，檢查結果與關閉定位相同。關閉定位時，學習與檢查行為和 v2.6.0 完全相同。",
          "新增品種設定：允許轉正角度 maxRotationDeg（預設 10°，0–180°）與允許平移距離 maxShiftPct（預設為檢查框的 10%）。超出範圍或對位信心不足時，改用與關閉定位相同的判定；小幅修正不會清除原本已判定的缺陷。",
          "Preview 定位的已知限制：開啟定位時，Windows 正式版每張影像約增加 0.5–0.8 秒。尚未妥善處理：metal_nut 上下平移 ±30 像素，以及 bottle 旋轉 90°，這些良品仍可能被判為不良。接近對稱的工件若將允許角度調大，刮傷可能導致方向判斷錯誤。詳見支援頁的已知問題。",
          "修正 Modbus TCP 連線測試（KI-025）：PLC 回覆合法資料後正常關閉連線或重設連線（包括 Windows WSAECONNRESET），現在都判定為連線成功。",
          "清理使用者可見輸出中的產品名稱：授權提示、電子郵件及存檔檔名統一使用 KensaEye 名稱。",
          "修正示範環境重設權限：只有管理員可以重設示範品種，且執行前會顯示確認訊息；作業員與工程師無法重設。",
          "修正翻譯：修正授權提示未翻譯的問題，以及日文畫面中殘留的中文字詞；稽核紀錄、PLC 狀態與預設班別名現在會以目前選擇的語言顯示。",
          "其他修正：登入頁不再出現未登入造成的錯誤；尚無品種時，檢查紀錄的 SPC 會顯示空白報告而不是錯誤；新增品種未填名稱時會立即提示，沒有品種的檢查頁也會提示下一步；修正 Windows 金鑰保護檢查的誤報。改善前端載入效能並加強測試。",
          "Windows 安裝程式 KensaEye_Setup_v2.6.1.exe（119.8 MB，119,767,390 bytes）與免安裝包 KensaEye_Portable_v2.6.1-win64.zip（164.7 MB，164,743,886 bytes）透過私人 Google Drive 連結提供，需經擁有者授權才能下載。先前版本 v2.6.0 仍列於本頁。",
        ],
        ja: [
          "ワーク位置合わせ（Preview、初期値はオフ）：固定カメラでワークを学習画像の位置と向きに自動で戻し、通常検査と同じ検査領域とモデルで判定します。ワークがすでに学習時の位置にある場合、結果は位置合わせオフと同一です。位置合わせをオフにした場合、学習と検査の動作は v2.6.0 と完全に同じです。",
          "品種設定を追加：許容回転角度 maxRotationDeg（初期値 10°、0–180°）と許容平行移動量 maxShiftPct（初期値は検査領域の 10%）。範囲外または位置合わせの信頼度が低い場合は、位置合わせオフと同じ方法で判定します。小さな補正で、すでに検出された欠陥が消えることはありません。",
          "Preview 位置合わせの既知の制限：位置合わせをオンにすると、Windows 商用版では画像 1 枚あたり約 0.5–0.8 秒増加します。未対応の状況：metal_nut の上下 ±30 ピクセルの移動、および bottle の 90° 回転では、良品が不良と判定される場合があります。対称に近いワークで許容角度を広げると、傷によって向きを誤って推定することがあります。詳しくはサポートページの既知の問題をご覧ください。",
          "Modbus TCP 接続テストを修正（KI-025）：PLC が正常な応答を返したあとに接続を閉じた場合やリセットした場合（Windows の WSAECONNRESET を含む）も、接続成功と判定します。",
          "ユーザーに表示される出力の製品名を整理：ライセンス案内、メール、アーカイブのファイル名を KensaEye の名称に統一しました。",
          "デモ環境のリセット権限を修正：デモ品種をリセットできるのは管理者のみで、実行前に確認メッセージが表示されます。オペレーターとエンジニアはリセットできません。",
          "翻訳を修正：未翻訳だったライセンス案内と、日本語画面に残っていた中国語の語句を修正しました。監査ログ、PLC ステータス、初期のシフト名は、現在選択している言語で表示されます。",
          "その他の修正：ログインページで未ログインによるエラーが表示されなくなりました。品種がない場合、検査履歴の SPC はエラーではなく空のレポートを表示します。新規品種に名前がない場合はすぐに通知し、品種がない検査ページでは次の操作を案内します。Windows の鍵保護チェックの誤報も修正しました。フロントエンドの読み込み性能とテストを改善しました。",
          "Windows インストーラ KensaEye_Setup_v2.6.1.exe（119.8 MB、119,767,390 bytes）とポータブル KensaEye_Portable_v2.6.1-win64.zip（164.7 MB、164,743,886 bytes）は、非公開の Google Drive リンクで提供します。ダウンロードには所有者の承認が必要です。以前のバージョン v2.6.0 もこのページに掲載しています。",
        ],
        en: [
          "Workpiece localization (Preview, off by default): a fixed camera can automatically move the workpiece back to the position and orientation of the training photos, then score it with the same inspection region and model as a normal inspection. If the part is already in its training pose, the result is identical to localization off. With localization off, training and inspection behave exactly as in v2.6.0.",
          "New recipe settings: allowed rotation maxRotationDeg (default 10°, range 0–180°) and allowed shift maxShiftPct (default 10% of the inspection region). Outside this range, or when pose confidence is low, the image is judged as with localization off. A small correction does not clear a defect that was already detected.",
          "Known limits of Preview localization: Enabling localization adds about 0.5–0.8 seconds per image on the Windows commercial build. Not yet handled: metal_nut shifted vertically by ±30 pixels and bottle rotated 90°; these OK parts may still be judged defective. On nearly symmetric parts, widening the allowed angle can let a scratch cause the orientation to be estimated incorrectly. See Known issues on the Support page.",
          "Fixed the Modbus TCP connection test (KI-025): if the PLC returns a valid reply and then closes or resets the connection (including WSAECONNRESET on Windows), the test now reports success.",
          "Cleaned up the product name in user-visible outputs: license messages, emails, and archive file names now consistently use the KensaEye name.",
          "Fixed demo reset permissions: only administrators can reset demo recipes, and a confirmation is shown before resetting. Operators and engineers cannot reset them.",
          "Fixed translations: corrected untranslated license messages and Chinese text remaining in the Japanese interface. Audit logs, PLC status, and default shift names now appear in the selected language.",
          "Other fixes: the sign-in page no longer shows an error caused by being signed out; when there are no recipes, SPC in inspection history shows an empty report instead of an error; creating a recipe without a name prompts immediately, and the inspection page guides users when no recipes exist; fixed a false error in the Windows key-protection check. Improved frontend loading performance and testing.",
          "The Windows installer KensaEye_Setup_v2.6.1.exe (119.8 MB, 119,767,390 bytes) and portable package KensaEye_Portable_v2.6.1-win64.zip (164.7 MB, 164,743,886 bytes) are provided through private Google Drive links; downloading requires authorization from the owner. The previous version, v2.6.0, remains listed on this page.",
        ],
      },
    },
    {
      version: 'Engine v2.6.0',
      date: '2026-12-31',
      items: {
        'zh-TW': [
          'KensaEye Engine v2.6.0（建置 5360382，2026-12-31）。Windows 安裝程式 KensaEye_Setup_v2.6.0.exe（119.7 MB，119,670,078 bytes），SHA-256 37B75E181113BC664587D2CC143D75D139835E207020C7AF5F93B047F5315403。Windows 免安裝包 KensaEye_Portable_v2.6.0-win64.zip（164.6 MB，164,645,531 bytes），SHA-256 38020BAF0BA50678EE25160E70EE2DF9BC01952B1D78E6CB17355D17ABCD7F3B。兩組 Google Drive 連結皆為私人／僅限電子郵件授權。Linux .deb 尚未上架。',
          '標準 OPC-UA 伺服器（IEC 62541）：端點 opc.tcp://<host>:4840/kensaeye，支援 Security None 與 Basic256Sha256 SignAndEncrypt、匿名或使用者名稱登入，並自動產生自簽憑證。可與 UaExpert、SCADA 或 asyncua 搭配。此功能屬 Pro／試用。',
          '管理員可管理使用者帳號，角色為操作員／工程師／檢視者／管理員，變更會寫入稽核，並保護最後一位管理員不被移除。',
          '學習品質防護：至少需要 3 張良品；少於 10 張或出現離群樣本時會提出警告。',
          '編輯品種會建立版本快照。全系統還原不再需要重新啟動，且可在背景服務執行期間安全完成。',
          '支援診斷包會遮蔽權杖與密碼；金鑰檔以 Windows DPAPI 保護；HTTPS 下工作階段 Cookie 帶 Secure；API 時間戳使用 UTC。',
          '灰階 Code39 條碼可切換品種；診斷資訊會顯示實際啟用的引擎。',
          '封裝：Windows 檔案內容顯示版本 2.6.0、內附 Visual C++ 執行階段、可選 AES-256 加密壓縮，以及目前使用者安裝程式。套件仍未做 Authenticode 簽署。',
          '新增 Preview（預設關閉）：固定相機自動工件定位。可在固定相機畫面中找出工件，並正規化位置／旋轉／縮放（預設縮放容許 ±5%，最高 ±15%）。缺件或裁切不完整時採安全側處理；失焦時提示失焦，而不是誤判為缺陷 NG。尺寸改變時會警告毫米／像素校正無效。此功能標示為 Preview。',
          '公開 MVTec AD 參考集在嚴格度 50 的準確率與 v2.5 相同：bottle 96.0%、transistor 89.58%、metal_nut 88.0%。中位延遲相同或更快（約 70–93 ms）。實際量產準確率取決於打光、光學與每產品嚴格度校正，請用內建 kensaeye-bench 驗收工具選定門檻。',
        ],
        ja: [
          'KensaEye Engine v2.6.0（ビルド 5360382、2026-12-31）。Windows インストーラ KensaEye_Setup_v2.6.0.exe（119.7 MB、119,670,078 bytes）、SHA-256 37B75E181113BC664587D2CC143D75D139835E207020C7AF5F93B047F5315403。Windows ポータブル KensaEye_Portable_v2.6.0-win64.zip（164.6 MB、164,645,531 bytes）、SHA-256 38020BAF0BA50678EE25160E70EE2DF9BC01952B1D78E6CB17355D17ABCD7F3B。両方の Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。Linux .deb は未公開です。',
          '標準 OPC-UA サーバー（IEC 62541）：エンドポイントは opc.tcp://<host>:4840/kensaeye。Security None と Basic256Sha256 SignAndEncrypt、匿名またはユーザー名ログインに対応し、自己署名証明書を自動生成します。UaExpert、SCADA、asyncua と組み合わせできます。Pro／試用向けです。',
          '管理者はユーザーを管理できます。役割はオペレーター／エンジニア／閲覧者／管理者で、変更は監査に残り、最後の管理者は保護されます。',
          '学習品質ガード：良品は最低 3 枚必要です。10 枚未満、または外れ値サンプルがある場合は警告します。',
          '品種の編集でバージョンスナップショットを作成します。システム全体の復元は再起動不要で、バックグラウンドサービス稼働中でも安全に実行できます。',
          'サポート診断バンドルはトークンとパスワードをマスクします。鍵ファイルは Windows DPAPI で保護し、HTTPS ではセッション Cookie に Secure を付け、API のタイムスタンプは UTC です。',
          'グレースケール Code39 バーコードで品種切替ができます。診断画面は実際のエンジンを表示します。',
          'パッケージ：Windows のファイルプロパティにバージョン 2.6.0、Visual C++ ランタイム同梱、任意の AES-256 暗号化 zip、現在のユーザー向けインストーラ。Authenticode 署名はまだありません。',
          '新規 Preview（初期値オフ）：固定カメラの自動ワーク位置合わせ。固定カメラの画面内でワークを見つけ、位置／回転／スケールを正規化します（既定のスケール許容は ±5%、最大 ±15%）。欠品や欠けたワークは安全側で扱い、ピンぼけは欠陥 NG ではなくピンぼけとして知らせます。サイズが変わると mm/pixel 校正が無効になることを警告します。この機能は Preview です。',
          '公開 MVTec AD 参照セットの厳格度 50 における精度は v2.5 と同じです：bottle 96.0%、transistor 89.58%、metal_nut 88.0%。中央値レイテンシは同等またはより高速（約 70–93 ms）です。実際の量産精度は照明、光学、品種ごとの厳格度校正に依存します。内蔵の kensaeye-bench 受入ツールでしきい値を選んでください。',
        ],
        en: [
          'KensaEye Engine v2.6.0 (build 5360382, 2026-12-31). Windows installer KensaEye_Setup_v2.6.0.exe (119.7 MB, 119,670,078 bytes), SHA-256 37B75E181113BC664587D2CC143D75D139835E207020C7AF5F93B047F5315403. Windows portable package KensaEye_Portable_v2.6.0-win64.zip (164.6 MB, 164,645,531 bytes), SHA-256 38020BAF0BA50678EE25160E70EE2DF9BC01952B1D78E6CB17355D17ABCD7F3B. Both Google Drive links are private and email-authorized only. The Linux .deb is not yet published.',
          'Standard OPC-UA server (IEC 62541): endpoint opc.tcp://<host>:4840/kensaeye, Security None and Basic256Sha256 SignAndEncrypt, anonymous or username login, and an auto-generated self-signed certificate. Works with UaExpert, SCADA, and asyncua. Pro / trial.',
          'Admins can manage user accounts with Operator / Engineer / Viewer / Admin roles. Changes are audited, and the last admin is protected.',
          'Training quality guard: at least 3 OK samples are required; training warns when there are fewer than 10 samples or when outlier samples are present.',
          'Recipe edits create version snapshots. Full-system restore no longer needs a restart and is safe while background services are running.',
          'The support bundle masks tokens and passwords; the key file is protected with Windows DPAPI; session cookies use Secure under HTTPS; API timestamps are in UTC.',
          'Grayscale Code39 barcodes can switch recipes; diagnostics shows the real engine.',
          'Packaging: Windows file properties show version 2.6.0, the Visual C++ runtime is bundled, AES-256 encrypted zip is optional, and the installer supports per-user setup. Packages are still not Authenticode-signed.',
          'NEW (Preview, off by default): fixed-camera automatic part localization. It finds the part anywhere in a fixed camera frame and normalizes position, rotation, and scale (default scale tolerance ±5%, up to ±15%). Missing or cut-off parts fail safe; out-of-focus frames are reported as out of focus instead of a false defect NG; a warning notes that mm-per-pixel calibration is invalid when size changes. This feature is labeled Preview.',
          'Accuracy on the MVTec AD reference sets at strictness 50 is unchanged versus v2.5: bottle 96.0%, transistor 89.58%, metal_nut 88.0%. Median latency is equal or faster (about 70–93 ms). Actual production accuracy depends on lighting, optics, and per-product strictness calibration. Use the built-in kensaeye-bench acceptance tool to pick the threshold.',
        ],
      },
    },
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
  previousTitle: {
    'zh-TW': '先前版本（Engine v2.6.0）',
    ja: '以前のバージョン（Engine v2.6.0）',
    en: 'Previous version (Engine v2.6.0)',
  },
  previousLead: {
    'zh-TW':
      '若現場仍需 Engine v2.6.0，可使用下列私人 Google Drive 連結。未獲授權的訪客會看到「無法存取」，並需申請存取權。',
    ja: '現場で Engine v2.6.0 が必要な場合は、次の非公開 Google Drive リンクを使えます。未承認の訪問者には「アクセス権がありません」と表示され、アクセス申請が必要です。',
    en: 'If a station still needs Engine v2.6.0, use the private Google Drive links below. Unauthorized visitors will see “No access” and must request access.',
  },
  previousInstaller: {
    'zh-TW': 'Windows x64 安裝程式（v2.6.0）',
    ja: 'Windows x64 インストーラ（v2.6.0）',
    en: 'Windows x64 installer (v2.6.0)',
  },
  previousPortable: {
    'zh-TW': 'Windows x64 免安裝包（v2.6.0）',
    ja: 'Windows x64 ポータブル（v2.6.0）',
    en: 'Windows x64 portable package (v2.6.0)',
  },
  accessNote: {
    'zh-TW':
      '此 Google Drive 連結為私人／僅限電子郵件授權。未獲授權的訪客會看到 Google Drive 的「無法存取／要求存取權」畫面，必須申請存取權。',
    ja: 'この Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。未承認の訪問者には Google Drive の「アクセス権がありません／アクセスをリクエスト」画面が表示され、アクセス申請が必要です。',
    en: 'This Google Drive link is private and email-authorized only. Unauthorized visitors will see Google Drive’s “No access / Request access” screen and must request access.',
  },
}
