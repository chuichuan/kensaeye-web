import type { Localized } from '../types'

export type DocSection = {
  id: string
  title: Localized
  summary: Localized
  tags: Localized<string[]>
  blocks: Array<
    | { type: 'p'; text: Localized }
    | { type: 'h'; text: Localized }
    | { type: 'ul'; items: Localized<string[]> }
    | { type: 'ol'; items: Localized<string[]> }
    | { type: 'note'; text: Localized }
    | { type: 'code'; text: string }
  >
}

export const docsIntro = {
  title: { 'zh-TW': '操作文件與快速上手', ja: '操作ドキュメントとクイックスタート', en: 'Manual and quickstart' },
  lead: {
    'zh-TW':
      '本文件依現場操作流程整理，涵蓋首次上手精靈、KensaEye Engine v2.6.1、角色權限、工廠驗收、Fail-Safe 停線、全系統備份、批號成績書、PLC / Modbus TCP、OPC-UA、MES 暫存轉送、條碼序號追溯、SPC 漂移預警、品種版本回滾、三班交接報告，以及多工位／多相機同步檢查、NG 缺陷分類與 Pareto 80/20、異常熱力圖疊加、Pilot SOP 與 FAT／SAT 交付。內容提供繁中、日文與英文。',
    ja: '現場手順に沿って整理し、初回オンボーディング、KensaEye Engine v2.6.1、役割権限、工場受入、Fail-Safe 停止、システム全体バックアップ、ロット成績書、PLC / Modbus TCP、OPC-UA、MES 蓄積転送、バーコード／シリアル追跡、SPC ドリフト早期警報、品種バージョンのロールバック、3 交代引き継ぎに加え、複数ステーション／複数カメラ同期検査、NG 欠陥分類と Pareto 80/20、異常ヒートマップ重ね表示、Pilot SOP と FAT／SAT 納入まで扱います。繁体中文・日本語・英語に対応します。',
    en: 'This guide follows the operator workflow and now covers the first-run wizard, KensaEye Engine v2.6.0, role permissions, factory acceptance, Fail-Safe stop-line, full-system backup, lot certificates, PLC / Modbus TCP, OPC-UA, MES store-and-forward, barcode / serial traceability, SPC drift early warning, recipe rollback, 3-shift handover reports, plus multi-station / multi-camera synchronized inspection, NG defect classification with Pareto 80/20, anomaly heatmap overlay, and Pilot SOP / FAT-SAT delivery. Content is available in Traditional Chinese, Japanese, and English.',
  },
}

export const docSections: DocSection[] = [
  {
    id: 'install',
    title: { 'zh-TW': '安裝與首次登入', ja: 'インストールと初回ログイン', en: 'Installation and first login' },
    summary: {
      'zh-TW': 'Windows / Linux 安裝、隨機初始密碼、語言切換。',
      ja: 'Windows / Linux の導入、ランダム初期パスワード、言語切替。',
      en: 'Windows / Linux setup, random initial password, language switch.',
    },
    tags: {
      'zh-TW': ['安裝', '登入', '密碼'],
      ja: ['インストール', 'ログイン', 'パスワード'],
      en: ['install', 'login', 'password'],
    },
    blocks: [
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '自下載頁取得 Engine v2.6.1 Windows 安裝程式 KensaEye_Setup_v2.6.1.exe，或免安裝包 KensaEye_Portable_v2.6.1-win64.zip。兩組 Google Drive 連結皆為私人／僅限電子郵件授權；下載後請核對公布的 SHA-256。',
            '此套件尚未做 Authenticode 簽署，Windows SmartScreen 可能提示。確認來源與雜湊後再繼續安裝，或解壓免安裝包後直接執行 KensaEye.exe。',
            '安裝程式支援目前使用者安裝，不需系統管理員。靜默安裝可用 /VERYSILENT /CURRENTUSER；加上 /NOICONS 可略過捷徑。解除安裝預設保留資料。安裝完成後以系統捷徑啟動 KensaEye；若使用免安裝包，則直接執行 KensaEye.exe。可先啟用內建的 30 天 Pro 試用。',
            '瀏覽器開啟本機操作介面後，依首次上手精靈完成語言、密碼、授權與自我檢測。',
          ],
          ja: [
            'ダウンロードページから Engine v2.6.1 の Windows インストーラ KensaEye_Setup_v2.6.1.exe、またはポータブル KensaEye_Portable_v2.6.1-win64.zip を入手します。両方の Google Drive リンクは非公開で、メール承認済みの利用者のみ取得できます。入手後は公開 SHA-256 を照合します。',
            'このパッケージは Authenticode 未署名のため、Windows SmartScreen が表示されることがあります。入手元とハッシュを確認してから導入を続けるか、ポータブルを展開して KensaEye.exe を直接起動します。',
            'インストーラは現在のユーザーへの導入に対応し、管理者権限は不要です。サイレント導入は /VERYSILENT /CURRENTUSER、ショートカット省略は /NOICONS です。アンインストール時は既定でデータを残します。導入後はショートカットから KensaEye を起動します。ポータブルの場合は KensaEye.exe を直接起動します。内蔵の 30 日 Pro 試用を開始できます。',
            'ブラウザでローカル操作画面を開き、初回オンボーディングで言語、パスワード、ライセンス、自己診断を完了します。',
          ],
          en: [
            'Obtain the Engine v2.6.1 Windows installer KensaEye_Setup_v2.6.1.exe or the portable package KensaEye_Portable_v2.6.1-win64.zip from the Download page. Both Google Drive links are private and email-authorized only; verify the published SHA-256 after download.',
            'This package is not Authenticode-signed yet, so Windows SmartScreen may prompt. Confirm the source and hash before continuing, or extract the portable zip and run KensaEye.exe directly.',
            'The installer supports per-user setup and does not require administrator rights. Silent setup uses /VERYSILENT /CURRENTUSER; add /NOICONS to skip shortcuts. Uninstall keeps data by default. After setup, start KensaEye from the system shortcut; for the portable package, run KensaEye.exe directly. Optionally begin the built-in 30-day Pro trial.',
            'Open the local operator UI in a browser and complete the first-run wizard for language, password, license, and self-test.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '首次啟動時，系統會隨機產生管理員初始密碼，並寫入 data/initial_admin_password.txt。請立即讀取該檔登入，登入後儘速變更密碼，並妥善保管或刪除該檔。系統沒有公開的固定預設密碼。',
          ja: '初回起動時に管理者の初期パスワードがランダム生成され、data/initial_admin_password.txt に書き出されます。同ファイルを読んでログインし、速やかにパスワードを変更したうえで、ファイルを安全に保管または削除してください。公開の固定初期パスワードはありません。',
          en: 'On first run the administrator password is generated at random and written to data/initial_admin_password.txt. Read that file to sign in, change the password immediately, then store or delete the file securely. There is no published fixed default password.',
        },
      },
      {
        type: 'p',
        text: {
          'zh-TW': '右上角可隨時切換繁中、日本語、English。建議在正式上線前完成密碼變更與授權金鑰啟用。',
          ja: '右上から繁体中文、日本語、English をいつでも切り替えられます。本番前にパスワード変更とライセンスキーの有効化を済ませてください。',
          en: 'Use the top-right control to switch Traditional Chinese, Japanese, or English at any time. Change the password and activate the license key before production use.',
        },
      },
    ],
  },
  {
    id: 'inspect',
    title: { 'zh-TW': '分頁一：開始檢查', ja: 'タブ1：検査実行', en: 'Tab 1: Inspect' },
    summary: {
      'zh-TW': '單次／連續檢查、OK/NG、可開關熱力圖與透明度、多工位合成判定、USB HID 條碼與序號。',
      ja: '単発／連続検査、OK/NG、切替可能なヒートマップと透明度、複数ステーション合成判定、USB HID バーコードとシリアル。',
      en: 'Single/continuous inspect, OK/NG, toggleable heatmap and opacity, combined multi-station verdict, USB HID barcode and serial.',
    },
    tags: {
      'zh-TW': ['檢查', 'OK', 'NG', '熱力圖', '多工位', '條碼', '序號'],
      ja: ['検査', 'OK', 'NG', 'ヒートマップ', '複数ステーション', 'バーコード', 'シリアル'],
      en: ['inspect', 'OK', 'NG', 'heatmap', 'multi-station', 'barcode', 'serial'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '單次檢查：按綠色「執行檢查」，或按鍵盤空白鍵 Space。',
            '連續檢查：按「開始連續檢查」，系統持續判定並播放 OK / NG 提示音。',
            '綠色大字 OK 代表良品；紅色大字 NG 代表不良。異常熱力圖可開關，並以透明度滑桿調整疊加強度，標示刮傷、缺件、燒焦或髒污位置。',
            '若授權包含自動對位，工件歪斜約 ±15° 或位置偏移時，系統會先轉正再檢查。',
            '檢查頁可接收 USB HID 條碼槍。掃描或輸入批號、序號或工單後按 Enter 即可記錄；可選擇「掃描後自動檢查」。具對應授權時亦可依工單條碼切換品種。',
            '啟用多工位時，同一工件會同步檢查各站畫面。任一工位 NG 或 Fail-Safe，工件即判定為 NG／FAIL-SAFE。',
          ],
          ja: [
            '単発検査：緑の「検査実行」、またはキーボードの Space。',
            '連続検査：「連続検査開始」で自動判定し、OK / NG 音を出力します。',
            '緑の大きな OK は良品、赤の大きな NG は不良です。異常ヒートマップは切り替えでき、透明度スライダーで重ね具合を調整してキズ、欠品、焼け、汚れの位置を示します。',
            '自動位置補正がライセンスに含まれる場合、約 ±15° の傾きや位置ずれを補正してから検査します。',
            '検査画面は USB HID バーコードスキャナに対応します。ロット、シリアル、作業指示を読み取るか入力して Enter すると記録します。「スキャン後に自動検査」も選べます。対応ライセンスでは作業バーコードで品種切替もできます。',
            '複数ステーションを有効にすると、同一ワークの各ステーション画面を同期検査します。いずれかが NG または Fail-Safe なら、ワークは NG／FAIL-SAFE と判定されます。',
          ],
          en: [
            'Single shot: press the green Inspect button or the Space bar.',
            'Continuous: Start continuous inspection to judge repeatedly and play OK / NG tones.',
            'Large green OK means accept; large red NG means reject. The anomaly heatmap can be toggled, and an opacity slider adjusts overlay strength while marking scratches, missing parts, burns, or dirt.',
            'When alignment is licensed, parts skewed about ±15° or shifted in position are rectified before inspection.',
            'The Inspect page accepts a USB HID barcode scanner. Scan or type a lot, serial, or work order and press Enter to record it; optional Scan & Auto-Inspect is available. Licensed editions can also switch recipes from a work-order barcode.',
            'When multi-station inspection is enabled, each station view of the same workpiece is inspected in sync. If any station is NG or Fail-Safe, the workpiece is judged NG / FAIL-SAFE.',
          ],
        },
      },
    ],
  },
  {
    id: 'recipes',
    title: {
      'zh-TW': '分頁二：品種與 AI 學習',
      ja: 'タブ2：品種・AI学習',
      en: 'Tab 2: Recipes and AI training',
    },
    summary: {
      'zh-TW': '四步驟精靈、光學健康條、ROI、學習、嚴格度，以及自動版本快照。',
      ja: '4 ステップ、光学ヘルスバー、ROI、学習、厳格度、自動バージョンスナップショット。',
      en: 'Four-step wizard, optical health bar, ROI, training, strictness, and automatic version snapshots.',
    },
    tags: {
      'zh-TW': ['品種', '學習', 'ROI', '嚴格度', '版本'],
      ja: ['品種', '学習', 'ROI', '厳格度', 'バージョン'],
      en: ['recipe', 'training', 'ROI', 'strictness', 'version'],
    },
    blocks: [
      {
        type: 'h',
        text: { 'zh-TW': 'Step 1｜拍攝良品', ja: 'Step 1｜良品撮影', en: 'Step 1 · Capture OK samples' },
      },
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '按「+ 新增品種」，輸入產品名稱後建立。',
            '開啟電腦 USB 攝影機，畫面底部會出現光學健康條：亮度、反光過曝、對焦清晰度。',
            '亮度呈綠色「適中」即可；反光過曝若高於 8%，請調整燈角或加上柔光。對焦需呈綠色「清晰」。',
            '連續拍攝 8–15 張良品，每張可微移 2–3 mm。學習至少需要 3 張良品；少於 10 張或出現離群樣本時，系統會提出警告。',
          ],
          ja: [
            '「+ 新規品種」で品名を入力して作成します。',
            'PC USB カメラを起動すると、画面下に光学ヘルスバー（明るさ、ハレーション、ピント）が出ます。',
            '明るさは緑の「適正」、ハレーションが 8% 超なら照明角度か拡散を調整、ピントは緑の「鮮明」にします。',
            '良品を 8〜15 枚撮影し、1 枚ごとに 2〜3 mm ずらします。学習には良品が最低 3 枚必要で、10 枚未満または外れ値サンプルがある場合は警告します。',
          ],
          en: [
            'Choose + New recipe and enter the product name.',
            'Start the USB camera; the optical health bar shows brightness, glare, and focus.',
            'Keep brightness in the green “OK” band. If glare exceeds 8%, change the light angle or add diffusion. Focus should read green “sharp”.',
            'Capture 8–15 OK images, shifting the part 2–3 mm between shots. Training needs at least 3 OK samples, and warns when there are fewer than 10 samples or when outlier samples are present.',
          ],
        },
      },
      {
        type: 'h',
        text: {
          'zh-TW': 'Step 2｜檢查範圍與類型',
          ja: 'Step 2｜検査範囲・種類',
          en: 'Step 2 · ROI and inspection type',
        },
      },
      {
        type: 'p',
        text: {
          'zh-TW':
            '以滑鼠拖曳綠色方框，只框住真正要檢查的部位。需要毫米量測或廣角畸變修正時，請接續 A4 校正流程。',
          ja: '緑枠をドラッグし、本当に検査したい部位だけを囲みます。mm 測定や広角歪み補正が必要な場合は A4 校正へ進みます。',
          en: 'Drag the green box around only the region that must be inspected. Continue to A4 calibration when you need millimetre measurement or wide-angle undistortion.',
        },
      },
      {
        type: 'h',
        text: { 'zh-TW': 'Step 3｜直覺式 AI 學習', ja: 'Step 3｜直感AI学習', en: 'Step 3 · Intuitive AI training' },
      },
      {
        type: 'p',
        text: {
          'zh-TW':
            '保留預設「標準（9 倍自動擴增）」，按開始學習。公開 MVTec AD 實機基準（每類 30 張良品、Intel Core Ultra 9 185H、僅 CPU）顯示，僅良品學習約 7.9–10.7 秒，並自動建議嚴格度。',
          ja: '初期値の「標準（9 倍自動水増し）」のまま学習を開始します。公開 MVTec AD 実機ベンチマーク（カテゴリあたり良品 30 枚、Intel Core Ultra 9 185H、CPU のみ）では、良品のみ学習は約 7.9–10.7 秒で、厳格度も自動推奨されます。',
          en: 'Leave the default “Standard (9× automatic augmentation)” setting and start training. Public MVTec AD real-hardware benchmarks (30 OK training samples per category, Intel Core Ultra 9 185H, CPU-only) show OK-only learning in about 7.9–10.7 seconds, with automatic strictness recommendation.',
        },
      },
      {
        type: 'h',
        text: {
          'zh-TW': 'Step 4｜嚴格度與試測',
          ja: 'Step 4｜厳格度と試検',
          en: 'Step 4 · Strictness and trial inspection',
        },
      },
      {
        type: 'p',
        text: {
          'zh-TW':
            '放入不良品或載入電腦照片，左右拖曳嚴格度：往左較寬鬆以減少誤報，往右較嚴格以抓出細微刮傷。可先用預設 50；若客戶要求 0% 漏檢，請用 kensaeye-bench 掃描。公開基準的 0% 漏檢點為 bottle 40、metal_nut 70、transistor 80。確認後儲存。',
          ja: 'NG 品を置くか写真を読み込み、スライダーを動かします。左は緩め（過検出減）、右は厳しめ（微細キズ検出）。まず初期値 50 を使い、顧客が見逃し 0% を求める場合は kensaeye-bench でスイープします。公開基準の見逃し 0% 点は bottle 40、metal_nut 70、transistor 80 です。確認後に保存します。',
          en: 'Place an NG part or load a photo, then move the strictness slider: left is looser to reduce false calls, right is stricter for fine scratches. Start at default 50; if the customer requires 0% miss, sweep with kensaeye-bench. On the public benchmark the 0% miss points are bottle 40, metal_nut 70, and transistor 80. Save when satisfied.',
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '建立或編輯品種、調整門檻／ROI／嚴格度，或重新學習後，系統會自動留下不可竄改的版本快照。詳細差異比對與一鍵回滾請見「品種版本、差異比對與一鍵回滾」。',
          ja: '品種の作成または編集、しきい値／ROI／厳格度の変更、再学習のあと、システムは改ざんできないバージョンスナップショットを自動保存します。差分とワンクリックロールバックは「品種バージョン、差分、ワンクリックロールバック」を参照してください。',
          en: 'After recipe creation or edit, a threshold / ROI / strictness change, or a retrain, the system automatically stores an immutable version snapshot. See “Recipe versioning, diff, and one-click rollback” for the diff view and rollback steps.',
        },
      },
    ],
  },
  {
    id: 'engine-model',
    title: {
      'zh-TW': 'Engine v2.6.0 與模型',
      ja: 'Engine v2.6.0 とモデル',
      en: 'Engine v2.6.0 and model',
    },
    summary: {
      'zh-TW': 'OpenVINO ResNet18 單一骨幹、約 8–11 秒僅良品學習，以及用 kensaeye-bench 選定每產品嚴格度。',
      ja: 'OpenVINO ResNet18 単一バックボーン、約 8–11 秒の良品のみ学習、kensaeye-bench による品種ごとの厳格度選定。',
      en: 'OpenVINO ResNet18 single backbone, about 8–11 second OK-only training, and kensaeye-bench for per-product strictness.',
    },
    tags: {
      'zh-TW': ['Engine v2.6.0', 'OpenVINO', '學習', '嚴格度', 'kensaeye-bench'],
      ja: ['Engine v2.6.0', 'OpenVINO', '学習', '厳格度', 'kensaeye-bench'],
      en: ['Engine v2.6.0', 'OpenVINO', 'training', 'strictness', 'kensaeye-bench'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            'KensaEye Engine v2.6.0 以 OpenVINO ResNet18 單一骨幹在 CPU 上檢查。Powered by BSeq™ 加快 CPU 前處理並提升細微缺陷敏感度。自由旋轉 0°–360° 的工件會先轉回標準姿態再檢查，且不做鏡像翻轉。無需獨立顯示卡。',
          ja: 'KensaEye Engine v2.6.0 は OpenVINO ResNet18 単一バックボーンで CPU 検査します。Powered by BSeq™ が CPU 前処理を高速化し、微細欠陥の感度を高めます。0°–360° で自由回転したワークは、鏡像反転せずに基準姿勢へ戻してから検査します。専用 GPU は不要です。',
          en: 'KensaEye Engine v2.6.0 inspects on CPU with an OpenVINO ResNet18 single backbone. Powered by BSeq™ speeds CPU pre-processing and keeps fine-defect sensitivity. Freely rotated 0°–360° parts are derotated to a canonical pose before inspection, without mirror-flipping. No discrete GPU is required.',
        },
      },
      {
        type: 'h',
        text: {
          'zh-TW': '內建 OpenVINO 特徵骨幹',
          ja: '内蔵 OpenVINO 特徴バックボーン',
          en: 'Bundled OpenVINO feature backbone',
        },
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '安裝包內建特徵骨幹 models\\kensaeye_backbone.onnx，約 11 MB。',
            '系統會自動使用 CPU 或 Intel GPU 加速；若 OpenVINO 無法啟用，則改走純 Go 備援路徑。',
            '產線工控機不必安裝 NVIDIA 獨立顯示卡。公開參考基準在 Intel Core Ultra 9 185H、僅 CPU 上完成。',
          ],
          ja: [
            'インストール一式に特徴バックボーン models\\kensaeye_backbone.onnx（約 11 MB）が含まれます。',
            'CPU または Intel GPU 加速を自動選択します。OpenVINO を使えない場合は純 Go のフォールバックへ切り替わります。',
            'ライン PC に NVIDIA 専用 GPU は不要です。公開参照ベンチマークは Intel Core Ultra 9 185H の CPU のみで実施しました。',
          ],
          en: [
            'The package bundles the feature backbone models\\kensaeye_backbone.onnx, about 11 MB.',
            'The runtime automatically uses CPU or Intel GPU acceleration. If OpenVINO cannot start, it falls back to the pure-Go path.',
            'Line PCs do not need an NVIDIA discrete GPU. The public reference benchmarks ran on an Intel Core Ultra 9 185H, CPU-only.',
          ],
        },
      },
      {
        type: 'h',
        text: {
          'zh-TW': '約 8–11 秒僅良品學習',
          ja: '約 8–11 秒の良品のみ学習',
          en: 'About 8–11 second OK-only training',
        },
      },
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '只拍攝良品。現場建議 8–15 張，並微移工件。',
            '保留標準 9 倍自動擴增後開始學習。',
            '公開 MVTec AD 實機基準（每類 30 張良品、Intel Core Ultra 9 185H、僅 CPU）顯示，品種學習約 7.9–10.7 秒，無需 GPU，並自動建議嚴格度。',
            '學習完成後，用獨立 OK／NG 樣品試測，再進入嚴格度校正。',
          ],
          ja: [
            '良品だけを撮影します。現場では 8〜15 枚を目安に、ワークを少しずらします。',
            '標準の 9 倍自動水増しのまま学習を開始します。',
            '公開 MVTec AD 実機ベンチマーク（カテゴリあたり良品 30 枚、Intel Core Ultra 9 185H、CPU のみ）では、品種学習は約 7.9–10.7 秒で、GPU は不要です。厳格度も自動推奨されます。',
            '学習後は独立した OK／NG 見本で試検し、その後に厳格度を校正します。',
          ],
          en: [
            'Photograph OK parts only. On the floor, 8–15 shots with a small part shift are typical.',
            'Keep standard 9× automatic augmentation and start training.',
            'Public MVTec AD real-hardware benchmarks (30 OK training samples per category, Intel Core Ultra 9 185H, CPU-only) show recipe learning in about 7.9–10.7 seconds, with no GPU required and automatic strictness recommendation.',
            'After training, trial independent OK / NG samples, then calibrate strictness.',
          ],
        },
      },
      {
        type: 'h',
        text: {
          'zh-TW': '用 kensaeye-bench 選定每產品嚴格度',
          ja: 'kensaeye-bench で品種ごとの厳格度を選ぶ',
          en: 'Pick per-product strictness with kensaeye-bench',
        },
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '可先用預設嚴格度 50。公開實機基準（Powered by BSeq™）在此設定下：bottle 96.0%（漏檢 0%，誤殺 10%）、transistor 89.58%（漏檢 10.71%，誤殺 10%）、metal_nut 88.0%（漏檢 13.33%，誤殺 10%）。',
            '若客戶要求 0% 漏檢，公開最佳嚴格度掃描為：bottle s=40 達 98.0%（誤殺 5%）、transistor s=80 達 91.67%（誤殺 20%）、metal_nut s=70 達 96.0%（誤殺 10%）。',
            '請用獨立 OK／NG 測試集跑 kensaeye-bench 嚴格度掃描，先滿足客戶漏檢上限，再在可接受誤殺範圍內選定門檻。',
            '實際量產準確率取決於打光、光學與每產品嚴格度校正，不能直接套用公開資料集數字。',
          ],
          ja: [
            'まず初期厳格度 50 を使えます。公開実機ベンチマーク（Powered by BSeq™）では、bottle 96.0%（見逃し 0%、過検出 10%）、transistor 89.58%（見逃し 10.71%、過検出 10%）、metal_nut 88.0%（見逃し 13.33%、過検出 10%）です。',
            '顧客が見逃し 0% を求める場合、公開の最適厳格度スイープは bottle s=40 で 98.0%（過検出 5%）、transistor s=80 で 91.67%（過検出 20%）、metal_nut s=70 で 96.0%（過検出 10%）です。',
            '独立した OK／NG テストセットで kensaeye-bench の厳格度スイープを行い、まず顧客の見逃し上限を満たし、許容できる過検出の範囲でしきい値を選びます。',
            '実際の量産精度は照明、光学、品種ごとの厳格度校正に依存し、公開データセットの数字をそのまま当てはめてはいけません。',
          ],
          en: [
            'Start at default strictness 50. On the public real-hardware benchmark (Powered by BSeq™) this setting is bottle 96.0% (0% miss, 10% FRR), transistor 89.58% (10.71% miss, 10% FRR), and metal_nut 88.0% (13.33% miss, 10% FRR).',
            'If the customer requires 0% miss, the public optimal sweep is bottle s=40 at 98.0% (5% FRR), transistor s=80 at 91.67% (20% FRR), and metal_nut s=70 at 96.0% (10% FRR).',
            'Run a kensaeye-bench strictness sweep on independent OK / NG sets. First meet the customer miss-rate limit, then pick a threshold inside the allowed false-reject band.',
            'Actual production accuracy depends on lighting, optics, and per-product strictness calibration. Do not copy public-dataset numbers onto a customer line.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '公開 MVTec AD 參考基準僅供對照。上線前請用內建 kensaeye-bench 驗收工具，依實際光學與客戶允收標準完成每產品校正。',
          ja: '公開 MVTec AD 参照ベンチマークは対照用です。本番前に内蔵の kensaeye-bench 受入ツールで、実際の光学と顧客受入基準に合わせて品種ごとの校正を完了してください。',
          en: 'Public MVTec AD reference benchmarks are for comparison only. Before go-live, use the built-in kensaeye-bench acceptance tool to calibrate each product against the real optics and customer acceptance criteria.',
        },
      },
    ],
  },
  {
    id: 'history',
    title: {
      'zh-TW': '分頁三：檢查紀錄與成績書',
      ja: 'タブ3：検査履歴と成績書',
      en: 'Tab 3: History and reports',
    },
    summary: {
      'zh-TW': '依批號／序號／工單篩選、熱力圖回看、缺陷分類、Pareto、一鍵補學、CSV、PDF 成績書與三班交接。',
      ja: 'ロット／シリアル／作業指示での絞り込み、ヒートマップ再確認、欠陥分類、Pareto、ワンクリック補習、CSV、PDF 成績書、3 交代引き継ぎ。',
      en: 'Lot / serial / work-order filters, heatmap review, defect classification, Pareto, one-click re-learn, CSV, PDF reports, and 3-shift handover.',
    },
    tags: {
      'zh-TW': ['紀錄', '補學', 'CSV', 'PDF', '序號', '工單', '交接', 'Pareto', '熱力圖'],
      ja: ['履歴', '補習', 'CSV', 'PDF', 'シリアル', '作業指示', '引き継ぎ', 'Pareto', 'ヒートマップ'],
      en: ['history', 'relearn', 'CSV', 'PDF', 'serial', 'work order', 'handover', 'Pareto', 'heatmap'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '可用品種、只看 NG、批號、序號或工單快速篩選。',
            '誤判修正：點選該筆紀錄，選擇正確標籤（例如將誤判 NG 的良品改為 OK），再按「加入這張照片並立刻重新學習」。',
            '匯出 CSV 內建 UTF-8 BOM，並帶出批號、序號與工單欄，以中文或日文 Excel 開啟不易亂碼。',
            '出貨檢驗成績書可產生含 NG 實拍照、缺陷分類、Pareto 前段原因、條碼／序號與「檢驗／覆核／承認」蓋章欄的 A4 報告，以瀏覽器列印成 PDF。',
            '三班交接報告可依早班／中班／晚班彙整當班件數、良率、主要 NG、Pareto 前段缺陷、停線與 SPC 事件，並列印 A4 交接單或匯出 UTF-8 BOM CSV。',
            '檢查紀錄畫面同樣可開關異常熱力圖並調整透明度，方便覆核缺陷位置。',
          ],
          ja: [
            '品種、NG のみ、ロット、シリアル、作業指示で絞り込めます。',
            '誤判定の修正：該当行を開き、正しいラベル（誤って NG になった良品なら OK）を選び、「この画像を再学習に追加して更新」を押します。',
            'CSV は UTF-8 BOM 付きで、ロット、シリアル、作業指示の列を含み、中国語／日本語 Excel でも文字化けしにくい形式です。',
            '出荷検査成績書は NG 実写、欠陥分類、Pareto 上位原因、バーコード／シリアル、検印欄（検査／照査／承認）付き A4 帳票を生成し、ブラウザ印刷で PDF 化できます。',
            '3 交代の引き継ぎ帳票は朝番／中番／夜番ごとに件数、歩留まり、主な NG、Pareto 上位欠陥、停止と SPC イベントをまとめ、A4 票の印刷または UTF-8 BOM CSV の書き出しができます。',
            '検査履歴画面でも異常ヒートマップを切り替え、透明度を調整して欠陥位置を再確認できます。',
          ],
          en: [
            'Filter by recipe, NG only, lot, serial, or work order.',
            'To correct a miss: open the record, choose the true label (for example OK for a false NG), then add the image and re-learn immediately.',
            'CSV export includes a UTF-8 BOM plus lot, serial, and work-order columns so Chinese and Japanese Excel open it cleanly.',
            'The shipping inspection report builds an A4 sheet with NG photos, defect classes, leading Pareto causes, barcode / serial values, and inspection / review / approval stamp fields; print to PDF from the browser.',
            '3-shift handover reports summarize Morning / Swing / Night totals, yield, top NG causes, leading Pareto defects, and stop-line plus SPC events, then print an A4 sheet or export a UTF-8 BOM CSV.',
            'History can also toggle the anomaly heatmap and adjust opacity so reviewers can re-check defect location.',
          ],
        },
      },
    ],
  },
  {
    id: 'settings',
    title: { 'zh-TW': '分頁四：設備設定', ja: 'タブ4：機器設定', en: 'Tab 4: Device settings' },
    summary: {
      'zh-TW': '相機、授權金鑰、自我檢測、通知。',
      ja: 'カメラ、ライセンスキー、セルフテスト、通知。',
      en: 'Camera, license key, self-test, notifications.',
    },
    tags: {
      'zh-TW': ['設定', '授權', '相機'],
      ja: ['設定', 'ライセンス', 'カメラ'],
      en: ['settings', 'license', 'camera'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '設定 USB / 工業相機來源、解析度與觸發方式。多工位導入時，請依授權上限連接對應數量的相機或工位：標準版 1 站、KensaEye+／TEXT 最多 2 站、Pro 最多 4 站。',
            '產品方案（KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro）以授權金鑰解鎖，請在授權欄位輸入有效金鑰後啟用對應功能。',
            '可執行系統自我檢測，在不寫入正式檢查紀錄的前提下驗證示範流程、校正、備份與成績書。',
            '設定 LINE WORKS 等通知通道，以及產線輸出對應。KensaEye Pro 的 PLC / Modbus TCP、OPC-UA 與 MES 寫入設定僅限管理員；工程師可執行連線測試。',
          ],
          ja: [
            'USB / 産業カメラの入力、解像度、トリガ方式を設定します。複数ステーション導入では、ライセンス上限に合わせてカメラまたはステーション数を接続します：標準 1、KensaEye+／TEXT は最大 2、Pro は最大 4。',
            '製品グレード（KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro）はライセンスキーで解除します。有効なキーを入力して機能を有効化してください。',
            'システムセルフテストは、正式な検査履歴を汚さずにデモ、校正、バックアップ、成績書を確認できます。',
            'LINE WORKS などの通知と、ライン出力の対応を設定します。KensaEye Pro の PLC / Modbus TCP、OPC-UA、MES の書き込み設定は管理者のみで、エンジニアは接続試験を実行できます。',
          ],
          en: [
            'Configure USB / industrial camera source, resolution, and trigger mode. For multi-station rollout, connect cameras or stations up to the licensed limit: 1 on Standard, up to 2 on KensaEye+ / TEXT, and up to 4 on Pro.',
            'Editions (KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro) unlock with a license key. Enter a valid key to enable the purchased features.',
            'Run the system self-test to exercise demo flows, calibration, backup, and reports without writing production history.',
            'Configure LINE WORKS or other notifications and line outputs. On KensaEye Pro, PLC / Modbus TCP, OPC-UA, and MES write settings are Admin-only; Engineers can run connection tests.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW': '請勿將未購買的方案視為可在設定中任意切換的展示開關。功能可用性以授權金鑰為準。',
          ja: '未購入グレードを設定画面の自由切替スイッチとして扱わないでください。利用可能な機能はライセンスキーに従います。',
          en: 'Do not treat unpurchased editions as free toggles in settings. Feature availability follows the license key.',
        },
      },
    ],
  },
  {
    id: 'calibration',
    title: { 'zh-TW': 'A4 校正流程', ja: 'A4 校正手順', en: 'A4 calibration workflow' },
    summary: {
      'zh-TW': '100% 列印、實寸比例、畸變診斷、一鍵套用。',
      ja: '100% 印刷、実寸スケール、歪み診断、ワンクリック適用。',
      en: '100% print, scale, distortion diagnosis, one-click apply.',
    },
    tags: {
      'zh-TW': ['A4', '校正', '畸變', 'px/mm'],
      ja: ['A4', '校正', '歪み', 'px/mm'],
      en: ['A4', 'calibration', 'distortion', 'px/mm'],
    },
    blocks: [
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '從下載頁取得 A4 校正底紙，以印表機「實際大小 / 100%」列印，關閉「符合頁面」。',
            '將校正紙平鋪於鏡頭下方，取代或墊在工件治具位置。',
            '在品種學習步驟中拍攝並分析校正紙。即使中央被零件遮住一部分，仍可由周圍基準點估算。',
            '確認四張診斷卡：實寸比例 (px/mm)、鏡頭視野 (mm)、鏡頭畸變（桶狀／枕狀／低畸變）、鏡頭垂直度。',
            '按一鍵套用實寸比例與去畸變。之後每次拍照會先修正變形，再量測與檢查。',
          ],
          ja: [
            'ダウンロードページの A4 校正シートを「実際のサイズ / 100%」で印刷し、「用紙に合わせる」はオフにします。',
            'シートをレンズ下に平らに敷きます。',
            '品種学習ステップで撮影・解析します。中央が部品で隠れても、周囲の基準点から推定できます。',
            '4 枚の診断カード（実寸スケール px/mm、視野 mm、タル型／糸巻き型／低歪み、カメラ垂直度）を確認します。',
            'スケールと歪み補正を適用します。以降の撮影は補正後に測定・検査します。',
          ],
          en: [
            'Download the A4 calibration sheet and print at Actual size / 100%. Turn off “fit to page”.',
            'Lay the sheet flat under the lens in the fixture plane.',
            'Capture and analyse the sheet in the recipe wizard. Surrounding fiducials still estimate scale if a part covers the centre.',
            'Review the four cards: scale (px/mm), field of view (mm), distortion (barrel / pincushion / low), and camera tilt.',
            'Apply scale and undistortion. Subsequent captures are corrected before measurement and inspection.',
          ],
        },
      },
    ],
  },
  {
    id: 'backup',
    title: {
      'zh-TW': '品種備份與還原（.kensaeye.zip）',
      ja: '品種バックアップと復元（.kensaeye.zip）',
      en: 'Recipe backup and restore (.kensaeye.zip)',
    },
    summary: {
      'zh-TW': '單一檔案移機：設定、模型、對位基準、訓練樣本。',
      ja: '1 ファイルで移設：設定、モデル、位置基準、学習サンプル。',
      en: 'One-file move: settings, model, alignment, training samples.',
    },
    tags: {
      'zh-TW': ['備份', '移機', 'zip'],
      ja: ['バックアップ', '移設', 'zip'],
      en: ['backup', 'migrate', 'zip'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            '在「品種與 AI 學習」按匯出備份，系統會把品種設定、已學習模型、對位基準與訓練樣本打包成單一 .kensaeye.zip。到另一台電腦使用匯入即可還原上線。請將備份檔存放於受控的品管或工程目錄，勿放在公開分享位置。',
          ja: '「品種・AI学習」でバックアップを書き出すと、品種設定、学習済みモデル、位置補正テンプレート、学習サンプルが 1 つの .kensaeye.zip にまとまります。別 PC で読み込めば復元できます。バックアップは管理された品質／技術フォルダに保管し、公開共有場所へ置かないでください。',
          en: 'In Recipes & AI Training, export a backup to pack recipe settings, the trained model, alignment templates, and sample images into one .kensaeye.zip. Import it on another PC to restore. Keep backups in a controlled QA or engineering folder, not on a public share.',
        },
      },
    ],
  },
  {
    id: 'plc',
    title: {
      'zh-TW': 'PLC、Modbus TCP 與 HTTP API 整合',
      ja: 'PLC、Modbus TCP、HTTP API 連携',
      en: 'PLC, Modbus TCP, and HTTP API integration',
    },
    summary: {
      'zh-TW': '驗證觸發、SLMP / FINS、Modbus TCP 雙模式暫存器、連線測試與模擬觸發。',
      ja: '認証付きトリガ、SLMP / FINS、Modbus TCP デュアルモード、接続試験と模擬トリガ。',
      en: 'Authenticated trigger, SLMP / FINS, Modbus TCP dual-mode registers, live test, and simulate trigger.',
    },
    tags: {
      'zh-TW': ['PLC', 'Modbus TCP', 'MBAP', '觸發', '權杖'],
      ja: ['PLC', 'Modbus TCP', 'MBAP', 'トリガ', 'トークン'],
      en: ['PLC', 'Modbus TCP', 'MBAP', 'trigger', 'token'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            '外部光電感測器、腳踏開關或上位系統可透過本機 HTTP API 觸發目前啟用的品種。此端點需要已驗證的操作員或 API 權杖，不可匿名呼叫。KensaEye Pro 另提供純 Go 的 Modbus TCP Client 與 Server 雙模式 MBAP。',
          ja: '光電センサ、フットスイッチ、上位システムは、ローカル HTTP API で現在有効な品種の検査を起動できます。このエンドポイントは認証済みオペレータまたは API トークンが必要で、匿名呼び出しはできません。KensaEye Pro は純 Go の Modbus TCP Client / Server デュアルモード MBAP も提供します。',
          en: 'Photoelectric sensors, foot switches, or host systems can trigger the active recipe through the local HTTP API. The endpoint requires an authenticated operator or API token and cannot be called anonymously. KensaEye Pro also provides pure-Go Modbus TCP Client and Server dual-mode MBAP.',
        },
      },
      {
        type: 'code',
        text: 'POST http://127.0.0.1:8480/api/v2/aoi/trigger\nAuthorization: Bearer <operator-or-api-token>',
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '請在設備設定建立或複製 API 權杖，並只存放於 PLC 閘道或產線 PC 的受保護設定中。',
            'KensaEye Pro 可將 OK/NG 結果送往三菱 SLMP、Omron FINS、Modbus TCP，以及 LINE WORKS 通知。',
            'Modbus TCP 支援 FC01、FC02、FC03、FC04、FC05、FC06、FC15、FC16。Client 模式由 KensaEye 連向 PLC；Server 模式由 PLC 或閘道連入 KensaEye。',
            '可設定暫存器對應：Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連續 NG 停線位元、Heartbeat。',
            '工程師可執行即時連線測試；無 PLC 硬體時可用模擬觸發驗證握手，再交電控上線。',
            'NG 與 Fail-Safe NG 都應剔除。請由電控人員依現場安全回路設計乾接點。系統可在無網際網路的工廠內網離線運行。',
          ],
          ja: [
            '機器設定で API トークンを発行／複製し、PLC ゲートウェイやライン PC の保護された設定にのみ保存します。',
            'KensaEye Pro は OK/NG を三菱 SLMP、オムロン FINS、Modbus TCP、LINE WORKS へ送れます。',
            'Modbus TCP は FC01、FC02、FC03、FC04、FC05、FC06、FC15、FC16 に対応します。Client モードでは KensaEye が PLC へ接続し、Server モードでは PLC やゲートウェイが KensaEye へ接続します。',
            'レジスタ対応は Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連続 NG 停止ビット、Heartbeat を設定できます。',
            'エンジニアはライブ接続試験を実行できます。PLC ハードがない場合は模擬トリガでハンドシェイクを確認してから電装へ渡します。',
            'NG と Fail-Safe NG はどちらも排出します。ドライ接点は現場の安全回路に合わせて設計してください。インターネットのない工場 LAN でもオフライン稼働できます。',
          ],
          en: [
            'Create or copy an API token in Device Settings and store it only in protected PLC-gateway or line-PC configuration.',
            'KensaEye Pro can send OK/NG results to Mitsubishi SLMP, Omron FINS, Modbus TCP, and LINE WORKS.',
            'Modbus TCP supports FC01, FC02, FC03, FC04, FC05, FC06, FC15, and FC16. In Client mode KensaEye connects to the PLC; in Server mode the PLC or gateway connects to KensaEye.',
            'The configurable register map covers Trigger, Ready, Busy, OK/NG, Result Code, Fail-Safe (result_code=3), the consecutive-NG stop-line bit, and Heartbeat.',
            'An Engineer can run a live connection test. When no PLC hardware is present, use the simulate trigger to prove the handshake before controls go live.',
            'Treat both NG and Fail-Safe NG as reject. Have controls staff design dry contacts to the site safety circuit. The system can run offline on a factory LAN.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            'Modbus TCP 寫入設定僅限管理員。工程師可測試連線與模擬觸發，但不可變更正式暫存器對應。Fail-Safe 時 Result Code 為 3，PLC 不可把它當成 OK。',
          ja: 'Modbus TCP の書き込み設定は管理者のみです。エンジニアは接続試験と模擬トリガを実行できますが、本番レジスタ対応は変更できません。Fail-Safe 時の Result Code は 3 であり、PLC はこれを OK として扱ってはいけません。',
          en: 'Modbus TCP write settings are Admin-only. An Engineer can test the connection and simulate a trigger, but cannot change the production register map. Fail-Safe sets Result Code to 3; the PLC must not treat that value as OK.',
        },
      },
    ],
  },
  {
    id: 'onboarding',
    title: {
      'zh-TW': '首次上手精靈（約 5 分鐘）',
      ja: '初回オンボーディング（約 5 分）',
      en: 'First-run onboarding wizard (about 5 minutes)',
    },
    summary: {
      'zh-TW': '語言、變更初始管理員密碼、授權／30 天試用、一鍵自我檢測。',
      ja: '言語、初期管理者パスワード変更、ライセンス／30 日試用、ワンクリック自己診断。',
      en: 'Language, initial admin password change, license / 30-day trial, one-click self-test.',
    },
    tags: {
      'zh-TW': ['上手', '精靈', '密碼', '試用'],
      ja: ['導入', 'ウィザード', 'パスワード', '試用'],
      en: ['onboarding', 'wizard', 'password', 'trial'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            '首次啟動後，瀏覽器會開啟約 5 分鐘的上手精靈。請依序完成四個步驟，再進入日常檢查畫面。',
          ja: '初回起動後、ブラウザに約 5 分のオンボーディングウィザードが開きます。4 ステップを順に完了してから日常検査画面へ進みます。',
          en: 'After first launch, the browser opens a roughly 5-minute onboarding wizard. Complete the four steps in order before daily inspection.',
        },
      },
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '選擇介面語言：繁體中文、日本語或 English。之後仍可在右上角切換。',
            '讀取 data/initial_admin_password.txt 中的隨機初始密碼，以 admin 登入，並立即變更管理員密碼。完成後請妥善保管或刪除該檔。',
            '輸入正式授權金鑰，或啟用 30 天 KensaEye Pro 試用。方案以硬體綁定的 Ed25519 授權為準。',
            '執行一鍵自我檢測，確認相機、示範流程、校正與報告路徑可用後，再建立第一個品種。',
          ],
          ja: [
            '画面言語を繁体中文、日本語、English から選びます。後から右上でも切り替えできます。',
            'data/initial_admin_password.txt のランダム初期パスワードを読み、admin でログインして直ちに管理者パスワードを変更します。完了後はファイルを安全に保管または削除します。',
            '正式ライセンスキーを入力するか、30 日間の KensaEye Pro 試用を開始します。グレードはハードウェア紐付けの Ed25519 ライセンスに従います。',
            'ワンクリック自己診断でカメラ、デモ手順、校正、帳票経路を確認してから、最初の品種を作成します。',
          ],
          en: [
            'Choose the UI language: Traditional Chinese, Japanese, or English. You can still switch later from the top-right control.',
            'Read the random initial password in data/initial_admin_password.txt, sign in as admin, and change the administrator password immediately. Then store or delete the file securely.',
            'Enter a purchased license key, or start the 30-day KensaEye Pro trial. Edition access follows hardware-bound Ed25519 licensing.',
            'Run the one-click self-test to confirm camera, demo flow, calibration, and report paths before creating the first recipe.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '系統沒有公開的固定預設密碼。請勿把 initial_admin_password.txt、授權金鑰或 API 權杖放到公開分享位置。',
          ja: '公開の固定初期パスワードはありません。initial_admin_password.txt、ライセンスキー、API トークンを公開共有場所へ置かないでください。',
          en: 'There is no published fixed default password. Do not place initial_admin_password.txt, license keys, or API tokens on a public share.',
        },
      },
    ],
  },
  {
    id: 'rbac-audit',
    title: {
      'zh-TW': '角色權限與 ISO 稽核軌跡',
      ja: '役割権限と ISO 監査証跡',
      en: 'Role permissions and ISO audit trail',
    },
    summary: {
      'zh-TW': '操作員／工程師／檢視者／管理員分工，並匯出作業稽核 CSV。',
      ja: 'オペレーター／エンジニア／閲覧者／管理者の分担と、作業監査 CSV の書き出し。',
      en: 'Operator / Engineer / Viewer / Admin duties, plus operational audit CSV export.',
    },
    tags: {
      'zh-TW': ['RBAC', '權限', '稽核', 'ISO'],
      ja: ['RBAC', '権限', '監査', 'ISO'],
      en: ['RBAC', 'roles', 'audit', 'ISO'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '操作員：執行檢查、查看當班結果與必要的批號輸入。不可變更品種模型、授權或系統備份。',
            '檢視者：可查看檢查結果、紀錄與報告，不可變更品種、授權、帳號或工廠整合設定。',
            '工程師：建立與調整品種、嚴格度、驗收測試、相機與產線參數。可查看 SPC、標記 Verified Golden、執行一鍵回滾，以及 PLC / OPC-UA / MES 連線測試與模擬觸發，但不可寫入這些整合設定。',
            '管理員：帳號與角色、授權、全系統備份還原、稽核匯出、支援包、品種一鍵回滾、自訂缺陷標籤，以及 PLC / OPC-UA / MES 寫入設定。',
            'ISO 9001 / IATF 16949 作業可匯出稽核軌跡 CSV，記錄誰在何時變更設定、品種、授權、工廠整合參數，或執行 recipe_rollback 等關鍵操作。',
          ],
          ja: [
            'オペレーター：検査実行、当番結果の確認、必要なロット入力。品種モデル、ライセンス、システムバックアップは変更できません。',
            '閲覧者：検査結果、履歴、帳票を確認できます。品種、ライセンス、アカウント、工場連携設定は変更できません。',
            'エンジニア：品種作成と調整、厳格度、受入試験、カメラとラインパラメータ。SPC の確認、Verified Golden の指定、ワンクリックロールバック、PLC / OPC-UA / MES の接続試験と模擬トリガは実行できますが、書き込み設定はできません。',
            '管理者：アカウントと役割、ライセンス、システム全体のバックアップ／復元、監査書き出し、サポートバンドル、品種のワンクリックロールバック、カスタム欠陥タグ、および PLC / OPC-UA / MES の書き込み設定。',
            'ISO 9001 / IATF 16949 運用では監査証跡 CSV を書き出し、誰がいつ設定・品種・ライセンス・工場連携パラメータを変更したか、recipe_rollback などの重要操作を実行したかを残せます。',
          ],
          en: [
            'Operator: run inspections, review the shift result, and enter required lot codes. Operators cannot change recipe models, licenses, or system backups.',
            'Viewer: review inspection results, history, and reports. Viewers cannot change recipes, licenses, accounts, or factory-integration settings.',
            'Engineer: create and tune recipes, strictness, acceptance tests, camera, and line parameters. Engineers can review SPC, tag a Verified Golden, run one-click rollback, and run PLC / OPC-UA / MES connection tests and simulate triggers, but cannot write those integration settings.',
            'Admin: accounts and roles, licensing, full-system backup and restore, audit export, the support bundle, recipe one-click rollback, custom defect tags, and PLC / OPC-UA / MES write settings.',
            'ISO 9001 / IATF 16949 operations can export an audit-trail CSV showing who changed settings, recipes, licenses, or factory-integration parameters, and when key actions such as recipe_rollback ran.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW': '請為每位現場人員建立獨立帳號，避免共用 admin。離職或調站後立即停用帳號。',
          ja: '現場担当者ごとに個別アカウントを作成し、admin の共用を避けてください。退職や配置換えのあとは直ちに無効化します。',
          en: 'Create a named account for each shop-floor user instead of sharing admin. Disable accounts immediately after a role change or departure.',
        },
      },
    ],
  },
  {
    id: 'acceptance',
    title: {
      'zh-TW': '工廠驗收基準流程',
      ja: '工場受入ベンチマーク手順',
      en: 'Factory acceptance benchmark workflow',
    },
    summary: {
      'zh-TW': '準備 OK/NG 測試集，產出漏檢率與誤殺率報告。',
      ja: 'OK/NG テストセットを用意し、見逃し率と過検出率の帳票を出します。',
      en: 'Prepare OK/NG test sets and produce a miss-rate / false-reject report.',
    },
    tags: {
      'zh-TW': ['驗收', '漏檢率', '誤殺率', 'kensaeye-bench'],
      ja: ['受入', '見逃し率', '過検出率', 'kensaeye-bench'],
      en: ['acceptance', 'miss rate', 'false reject', 'kensaeye-bench'],
    },
    blocks: [
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '由工程師準備獨立的 OK 與 NG 測試集，勿與訓練用良品照片混用。NG 應涵蓋客戶允收要抓的典型缺陷。',
            '在 Web UI 或執行 kensaeye-bench，載入測試集與目前品種、嚴格度。',
            '檢視漏檢率、誤殺率、混淆矩陣、嚴格度掃描，以及 CPU P50 / P95 / P99 延遲。',
            '依客戶允收標準選定每產品嚴格度：高對比缺陷可從預設 50 起算，細微結構或旋轉金屬件再評估 70–80。匯出可列印的 HTML / PDF 驗收報告，交品保與客戶簽核。',
            '商用交付時，請把此量化驗收結果一併填入雙語 FAT／SAT 清單。工廠驗收（FAT）確認系統與測試集；現場驗收（SAT）確認實際工位、相機、PLC／MES 與停線回路。',
          ],
          ja: [
            'エンジニアが独立した OK と NG のテストセットを用意し、学習用の良品写真と混ぜないでください。NG は顧客受入で拾うべき代表欠陥を含めます。',
            'Web UI または kensaeye-bench で、テストセットと現行品種・厳格度を読み込みます。',
            '見逃し率、過検出率、混同行列、厳格度スイープ、CPU P50 / P95 / P99 遅延を確認します。',
            '顧客の受入基準に合わせて品種ごとの厳格度を決めます。高コントラスト欠陥は初期値 50 から始め、微細な構造や回転する金属部品は 70–80 を評価します。印刷可能な HTML / PDF 受入帳票を書き出し、品質と顧客の承認に使います。',
            '商用納入では、この定量受入結果を二言語の FAT／SAT チェックリストへ転記します。工場受入（FAT）はシステムとテストセットを確認し、現地受入（SAT）は実ステーション、カメラ、PLC／MES、停止回路を確認します。',
          ],
          en: [
            'Have an engineer prepare independent OK and NG test sets, kept separate from training OK photos. NG samples should cover the defect types the customer acceptance plan must catch.',
            'In the Web UI or with kensaeye-bench, load the test sets plus the current recipe and strictness.',
            'Review miss rate, false reject rate, confusion matrix, strictness sweep, and CPU P50 / P95 / P99 latency.',
            'Pick per-product strictness against the customer acceptance criteria: start at default 50 for high-contrast defects, and evaluate 70–80 for fine structural or rotated metal parts. Then export a printable HTML / PDF acceptance report for QA and customer sign-off.',
            'For commercial delivery, copy this quantitative result into the bilingual FAT / SAT checklist. FAT confirms the system and test sets; SAT confirms the live stations, cameras, PLC / MES, and stop-line circuit.',
          ],
        },
      },
    ],
  },
  {
    id: 'failsafe',
    title: {
      'zh-TW': 'Fail-Safe NG 與連續 NG 停線警報',
      ja: 'Fail-Safe NG と連続 NG 停止アラーム',
      en: 'Fail-Safe NG and consecutive-NG stop-line alerts',
    },
    summary: {
      'zh-TW': '相機斷線或逾時改判安全 NG；連續不良可停線並通知。',
      ja: 'カメラ切断やタイムアウトは安全側の NG。連続不良で停止と通知ができます。',
      en: 'Camera drop or timeout becomes a safe NG; consecutive defects can stop the line and notify.',
    },
    tags: {
      'zh-TW': ['Fail-Safe', '停線', '看門狗', '警報'],
      ja: ['Fail-Safe', '停止', 'ウォッチドッグ', 'アラーム'],
      en: ['Fail-Safe', 'stop-line', 'watchdog', 'alert'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '相機看門狗會監看擷取狀態；斷線後自動重連。重連期間與判定逾時 5000 ms 時，系統輸出 Fail-Safe NG，避免把未完成檢查的工件當成 OK 放行。',
            '連續 NG 停線預設為連續 3 件 NG。工程師可依製程調整次數，但上線前應與品保確認。',
            '停線或連續 NG 可送出 HTTP Webhook、LINE WORKS、Slack 或 Teams 通知。請把通知通道設在受控的內網或核准的對外服務。',
            'PLC 剔除回路應把 Fail-Safe NG 與一般 NG 同樣視為剔除，不可因畫面逾時而放行。',
            '多工位檢查時，任一工位 NG 或 Fail-Safe 都會合成工件 NG／FAIL-SAFE，並自動送到停線警報、PLC 與 MES。不可只看單一工位 OK 就放行。',
          ],
          ja: [
            'カメラ・ウォッチドッグが取り込み状態を監視し、切断後は自動再接続します。再接続中および判定タイムアウト 5000 ms では Fail-Safe NG を出し、未完了検査のワークを OK として流しません。',
            '連続 NG 停止の初期値は連続 3 件です。エンジニアが工程に合わせて回数を変えられますが、本番前に品質と確認してください。',
            '停止や連続 NG は HTTP Webhook、LINE WORKS、Slack、Teams へ通知できます。通知先は管理された社内 LAN か承認済みサービスに限定します。',
            'PLC の排出回路は Fail-Safe NG を通常 NG と同じく排出とし、画面タイムアウトを理由に通過させないでください。',
            '複数ステーション検査では、いずれかのステーションが NG または Fail-Safe になるとワーク NG／FAIL-SAFE へ合成され、停止アラーム、PLC、MES へ自動伝達されます。1 ステーションの OK だけを見て通過させないでください。',
          ],
          en: [
            'Camera watchdog monitors capture and auto-reconnects after a drop. During reconnect, and when judgment exceeds the 5000 ms timeout, the system emits Fail-Safe NG so an unfinished part is not passed as OK.',
            'Consecutive-NG stop-line defaults to 3 NG results in a row. An engineer may change the count for the process, but QA should confirm it before go-live.',
            'Stop-line or consecutive NG can notify HTTP Webhook, LINE WORKS, Slack, or Teams. Keep those channels on a controlled LAN or an approved outbound service.',
            'The PLC reject circuit should treat Fail-Safe NG the same as a normal NG. Do not pass a part because the screen timed out.',
            'In multi-station inspection, any station NG or Fail-Safe becomes a combined workpiece NG / FAIL-SAFE verdict and is propagated automatically to stop-line alerts, PLC, and MES. Do not pass a part because one station looked OK.',
          ],
        },
      },
    ],
  },
  {
    id: 'system-backup',
    title: {
      'zh-TW': '全系統備份還原與影像保存政策',
      ja: 'システム全体バックアップと画像保存方針',
      en: 'Full-system backup, restore, and image retention',
    },
    summary: {
      'zh-TW': 'kensaeye-system.zip、SHA-256 驗證、紀錄與影像保存期限。',
      ja: 'kensaeye-system.zip、SHA-256 検証、履歴と画像の保存期限。',
      en: 'kensaeye-system.zip, SHA-256 verification, and history / image retention.',
    },
    tags: {
      'zh-TW': ['備份', '還原', 'SHA-256', '保存'],
      ja: ['バックアップ', '復元', 'SHA-256', '保存'],
      en: ['backup', 'restore', 'SHA-256', 'retention'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '管理員可匯出全系統備份 kensaeye-system.zip，涵蓋品種、設定、帳號與必要作業資料。單一品種移機仍可使用 .kensaeye.zip。',
            '還原前請核對備份檔 SHA-256。驗證失敗時不要覆寫正式系統。Engine v2.6.0 的全系統還原不必重新啟動，且可在背景服務執行期間安全完成。',
            '檢查紀錄與影像依現場保存政策定期清理。請先確認客戶或 ISO 要求的最短保存天數，再設定自動保留。',
            '備份檔含生產資料，請存放於受控的品管或工程目錄，並限制複製到個人隨身碟。',
          ],
          ja: [
            '管理者はシステム全体バックアップ kensaeye-system.zip を書き出せます。品種、設定、アカウント、必要な運用データを含みます。単一品種の移設は引き続き .kensaeye.zip を使います。',
            '復元前にバックアップの SHA-256 を照合します。検証に失敗した場合は本番システムを上書きしないでください。Engine v2.6.0 のシステム全体復元は再起動不要で、バックグラウンドサービス稼働中でも安全に実行できます。',
            '検査履歴と画像は現場の保存方針に従って定期削除します。顧客や ISO が求める最短保存日数を確認してから自動保持を設定します。',
            'バックアップには生産データが含まれるため、管理された品質／技術フォルダに保管し、個人 USB への複製を制限します。',
          ],
          en: [
            'An admin can export a full-system backup as kensaeye-system.zip, covering recipes, settings, accounts, and required operational data. Single-recipe moves still use .kensaeye.zip.',
            'Verify the backup SHA-256 before restore. Do not overwrite the production system if verification fails. In Engine v2.6.0, full-system restore does not require a restart and is safe while background services are running.',
            'Purge inspection history and images on the site retention schedule. Confirm the minimum days required by the customer or ISO plan before enabling automatic retention.',
            'Backups contain production data. Store them in a controlled QA or engineering folder and limit copies onto personal USB drives.',
          ],
        },
      },
    ],
  },
  {
    id: 'lot-certificate',
    title: {
      'zh-TW': '批號 A4 檢驗成績書與每日品保 CSV',
      ja: 'ロット A4 検査成績書と日次品質 CSV',
      en: 'Lot A4 certificate of inspection and daily QA CSV',
    },
    summary: {
      'zh-TW': 'NG 縮圖、擔當／確認／承認蓋章，以及每日／批號良率匯出。',
      ja: 'NG サムネイル、担当／確認／承認の押印、日次／ロット歩留まり書き出し。',
      en: 'NG thumbnails, 擔當／確認／承認 stamps, and daily / lot yield export.',
    },
    tags: {
      'zh-TW': ['成績書', 'A4', '良率', 'CSV'],
      ja: ['成績書', 'A4', '歩留まり', 'CSV'],
      en: ['certificate', 'A4', 'yield', 'CSV'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '在檢查紀錄依批號、序號或工單篩選後，產生 A4 批號檢驗成績書。報告含 NG 縮圖、缺陷分類、Pareto 前段原因、條碼／序號，以及擔當／確認／承認簽核蓋章欄。',
            '每日或每批可匯出品保 CSV，查看良率、缺陷分類與 Pareto 80/20 前段不良，並帶出批號、序號與工單，供班會與客戶追溯。',
            'CSV 維持 UTF-8 BOM，方便繁中或日文 Excel 開啟。',
            '成績書與 CSV 屬品質紀錄，請依文件管制流程歸檔，不要只留在操作電腦桌面。',
          ],
          ja: [
            '検査履歴をロット、シリアル、作業指示で絞り込み、A4 ロット検査成績書を作成します。NG サムネイル、欠陥分類、Pareto 上位原因、バーコード／シリアル、担当／確認／承認の押印欄があります。',
            '日次またはロット単位で品質 CSV を書き出し、歩留まり、欠陥分類、Pareto 80/20 の上位不良、ロット、シリアル、作業指示を朝会や顧客トレーサビリティに使います。',
            'CSV は UTF-8 BOM 付きで、繁体中文／日本語 Excel でも開きやすい形式です。',
            '成績書と CSV は品質記録です。文書管理手順で保管し、操作 PC のデスクトップだけに残さないでください。',
          ],
          en: [
            'Filter History by lot, serial, or work order, then generate the A4 lot certificate of inspection. The sheet includes NG thumbnails, defect classes, leading Pareto causes, barcode / serial values, and 擔當／確認／承認 sign-off stamp fields.',
            'Export a daily or lot QA CSV for yield, defect classes, and leading Pareto 80/20 defects, including lot, serial, and work-order columns, for shift meetings and customer traceability.',
            'CSV files keep a UTF-8 BOM so Traditional Chinese and Japanese Excel open them cleanly.',
            'Certificates and CSV files are quality records. File them under document control instead of leaving them only on the operator desktop.',
          ],
        },
      },
    ],
  },
  {
    id: 'opcua',
    title: {
      'zh-TW': 'OPC-UA 工業遙測',
      ja: 'OPC-UA 産業テレメトリ',
      en: 'OPC-UA industrial telemetry',
    },
    summary: {
      'zh-TW': '可設定端點、即時工業節點（含 spcStatus），以及內建即時節點檢視器。',
      ja: '設定可能なエンドポイント、リアルタイム産業ノード（spcStatus を含む）、内蔵ライブノードビューア。',
      en: 'Configurable endpoint, real-time industrial nodes including spcStatus, and a built-in live node viewer.',
    },
    tags: {
      'zh-TW': ['OPC-UA', '遙測', '節點', 'Heartbeat', 'spcStatus'],
      ja: ['OPC-UA', 'テレメトリ', 'ノード', 'Heartbeat', 'spcStatus'],
      en: ['OPC-UA', 'telemetry', 'nodes', 'Heartbeat', 'spcStatus'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            'KensaEye Pro／試用提供標準 OPC-UA 伺服器（IEC 62541），端點為 opc.tcp://<host>:4840/kensaeye。支援 Security None 與 Basic256Sha256 SignAndEncrypt、匿名或使用者名稱登入，並自動產生自簽憑證。可與 UaExpert、SCADA 或 asyncua 搭配。公開節點維持產品層級，不含內部演算法細節。',
          ja: 'KensaEye Pro／試用は標準 OPC-UA サーバー（IEC 62541）を提供し、エンドポイントは opc.tcp://<host>:4840/kensaeye です。Security None と Basic256Sha256 SignAndEncrypt、匿名またはユーザー名ログインに対応し、自己署名証明書を自動生成します。UaExpert、SCADA、asyncua と組み合わせできます。公開ノードは製品レベルに留め、内部アルゴリズムの詳細は含みません。',
          en: 'KensaEye Pro / trial provides a standard OPC-UA server (IEC 62541) at opc.tcp://<host>:4840/kensaeye. It supports Security None and Basic256Sha256 SignAndEncrypt, anonymous or username login, and an auto-generated self-signed certificate, and works with UaExpert, SCADA, and asyncua. The public nodes stay at the product level and omit internal algorithm detail.',
        },
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '即時工業節點涵蓋：系統 Ready、Busy、Heartbeat、相機狀態；目前品種、批號、序號；最近結果與分數；檢查計數與良率；停線與連續 NG；以及 SPC 狀態 spcStatus。',
            '內建即時節點檢視器可在設備設定中對點，確認 Ready／Busy 與 Heartbeat 是否隨檢查更新，以及 spcStatus 是否反映目前製程管制狀態。',
            'OPC-UA 寫入設定僅限管理員；工程師可開啟檢視器與連線測試。',
            '請把 OPC-UA 端點放在工廠內網，不要對網際網路開放。通訊中斷時，產線仍應依 Fail-Safe 與 PLC 剔除邏輯處理。',
          ],
          ja: [
            'リアルタイム産業ノードは、システム Ready、Busy、Heartbeat、カメラ状態、現行品種、ロット、シリアル、直近結果とスコア、検査カウントと歩留まり、停止と連続 NG、および SPC 状態 spcStatus をカバーします。',
            '内蔵ライブノードビューアで機器設定から照合し、Ready／Busy と Heartbeat が検査に合わせて更新されるか、spcStatus が現行の工程管理状態を示すかを確認します。',
            'OPC-UA の書き込み設定は管理者のみ。エンジニアはビューアと接続試験を使えます。',
            'OPC-UA エンドポイントは工場 LAN に置き、インターネットへ公開しないでください。通信断でもラインは Fail-Safe と PLC 排出論理で処理します。',
          ],
          en: [
            'The real-time industrial nodes cover System Ready, Busy, Heartbeat, and Camera status; Active Recipe, Lot, and Serial; Last Result and Score; inspection Counts and Yield; Stop-Line and Consecutive NG; plus SPC status spcStatus.',
            'The built-in live node viewer lets you check out the endpoint in Device Settings and confirm that Ready/Busy and Heartbeat update with each inspection, and that spcStatus reflects the current process-control state.',
            'OPC-UA write settings are Admin-only; Engineers can open the viewer and run a connection test.',
            'Keep the OPC-UA endpoint on the factory LAN and do not expose it to the internet. If communications drop, the line should still follow Fail-Safe and PLC reject logic.',
          ],
        },
      },
    ],
  },
  {
    id: 'mes',
    title: {
      'zh-TW': 'MES 回報與離線暫存轉送',
      ja: 'MES 報告とオフライン蓄積転送',
      en: 'MES reporting and offline store-and-forward',
    },
    summary: {
      'zh-TW': 'REST JSON、Watch-Folder 原子投放，以及 SQLite 待送佇列的指數退避重送。',
      ja: 'REST JSON、Watch-Folder の原子的投下、SQLite 送信待ちキューの指数バックオフ再送。',
      en: 'REST JSON, atomic Watch-Folder drop, and SQLite outbox replay with exponential backoff.',
    },
    tags: {
      'zh-TW': ['MES', 'REST', 'Watch-Folder', '暫存轉送', 'SQLite'],
      ja: ['MES', 'REST', 'Watch-Folder', '蓄積転送', 'SQLite'],
      en: ['MES', 'REST', 'Watch-Folder', 'store-and-forward', 'SQLite'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            'KensaEye Pro 可以 REST JSON 把檢查結果推送到工廠內網 MES。此路徑適合工廠 LAN，並阻擋雲端中繼資料外送。',
            '氣隙 ERP／MES 可改用 Watch-Folder：系統以原子寫入投放 CSV 或 JSON 檔，避免對方讀到半寫入檔案。',
            '每筆待送紀錄先寫入本機 SQLite 待送佇列。網路中斷時自動以指數退避重送，恢復連線後補送，檢查紀錄不因短暫斷線而遺失。',
            'MES 寫入設定僅限管理員。讀取設定畫面時，MES 權杖會自動遮蔽；請勿把權杖寫進公開文件或截圖。',
          ],
          ja: [
            'KensaEye Pro は REST JSON で検査結果を工場 LAN の MES へプッシュできます。工場 LAN 向けで、クラウドのメタデータ送信は遮断します。',
            'エアギャップの ERP／MES では Watch-Folder を使います。CSV または JSON を原子的に書き出し、相手が書き込み途中のファイルを読まないようにします。',
            '未送信記録はまずローカルの SQLite 送信待ちキューへ入ります。ネットワーク切断時は指数バックオフで自動再送し、復旧後に追いつくため、短い切断でも検査記録を失いません。',
            'MES の書き込み設定は管理者のみです。設定画面の読み取りでは MES トークンが自動秘匿されます。トークンを公開文書やスクリーンショットへ書かないでください。',
          ],
          en: [
            'KensaEye Pro can push inspection results as REST JSON to a factory-LAN MES. The path is intended for the plant LAN and blocks cloud metadata egress.',
            'Air-gapped ERP/MES can use a Watch-Folder instead: the system drops CSV or JSON files with an atomic write so the consumer never reads a half-written file.',
            'Each pending record is written first to a local SQLite outbox. During a network outage the queue retries with automatic exponential backoff and catches up after restore, so inspection records are not lost to a short disconnect.',
            'MES write settings are Admin-only. Settings reads automatically redact the MES token; do not paste the token into public documents or screenshots.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '上線前請用模擬檢查確認：成功推送、斷線暫存、恢復後補送，以及 Watch-Folder 檔案可被 MES 完整讀取。',
          ja: '本番前に模擬検査で、送信成功、切断時の蓄積、復旧後の再送、Watch-Folder ファイルを MES が完全に読めることを確認してください。',
          en: 'Before go-live, use trial inspections to confirm a successful push, offline queueing, replay after restore, and that the MES can read a complete Watch-Folder file.',
        },
      },
    ],
  },
  {
    id: 'barcode-trace',
    title: {
      'zh-TW': '條碼、序號與工單追溯',
      ja: 'バーコード、シリアル、作業指示の追跡',
      en: 'Barcode, serial, and work-order traceability',
    },
    summary: {
      'zh-TW': 'USB HID 掃描、可選掃描後自動檢查，並帶入紀錄、CSV 與 A4 成績書。',
      ja: 'USB HID スキャン、任意のスキャン後自動検査、履歴・CSV・A4 成績書への引き継ぎ。',
      en: 'USB HID scanning, optional Scan & Auto-Inspect, carried into history, CSV, and the A4 certificate.',
    },
    tags: {
      'zh-TW': ['條碼', '序號', '工單', 'HID', '追溯'],
      ja: ['バーコード', 'シリアル', '作業指示', 'HID', '追跡'],
      en: ['barcode', 'serial', 'work order', 'HID', 'traceability'],
    },
    blocks: [
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '將 USB HID 條碼槍接到檢查站。多數掃描槍會模擬鍵盤輸入，掃描後自動送出 Enter。',
            '在檢查頁的批號／序號／工單欄掃描。需要時開啟「掃描後自動檢查」，讓掃描完成後立即執行單次檢查。',
            '檢查紀錄可依批號、序號或工單篩選；CSV 匯出會帶出這些欄位。',
            '產出 A4 批號檢驗成績書時，條碼與序號會一併列入，方便對帳與客訴追溯。',
            '具 KensaEye Pro 授權時，工單條碼亦可切換對應品種。切換後請先用一件實物確認品種與光學條件。',
          ],
          ja: [
            'USB HID バーコードスキャナを検査ステーションへ接続します。多くのスキャナはキーボード入力を模擬し、読取後に Enter を送ります。',
            '検査画面のロット／シリアル／作業指示欄で読み取ります。必要なら「スキャン後に自動検査」を有効にし、読取完了後すぐ単発検査します。',
            '検査履歴はロット、シリアル、作業指示で絞り込めます。CSV 書き出しにもこれらの列が含まれます。',
            'A4 ロット検査成績書にもバーコードとシリアルが載り、照合とクレーム追跡に使えます。',
            'KensaEye Pro ライセンスでは、作業バーコードで対応品種へ切り替えられます。切替後は実物 1 個で品種と光学条件を確認してください。',
          ],
          en: [
            'Connect a USB HID barcode scanner to the inspection station. Most scanners emulate keyboard input and send Enter after a scan.',
            'Scan into the lot / serial / work-order field on the Inspect page. Enable Scan & Auto-Inspect when a completed scan should immediately run a single inspection.',
            'History can filter by lot, serial, or work order, and CSV export includes those columns.',
            'The A4 lot certificate of inspection also lists barcode and serial values for reconciliation and complaint tracing.',
            'With a KensaEye Pro license, a work-order barcode can also switch the matching recipe. After a switch, confirm recipe and optics with one real part.',
          ],
        },
      },
    ],
  },
  {
    id: 'integration-security',
    title: {
      'zh-TW': '工廠整合的安全、權限與密鑰遮蔽',
      ja: '工場連携の安全、権限、秘密情報の秘匿',
      en: 'Factory-integration security, roles, and secret redaction',
    },
    summary: {
      'zh-TW': '管理員寫入、工程師測試、ISO 稽核，以及 MES 權杖自動遮蔽。',
      ja: '管理者の書き込み、エンジニアの試験、ISO 監査、MES トークンの自動秘匿。',
      en: 'Admin-only writes, Engineer tests, ISO audit logging, and automatic MES token redaction.',
    },
    tags: {
      'zh-TW': ['RBAC', 'MES 權杖', '稽核', '支援包'],
      ja: ['RBAC', 'MES トークン', '監査', 'サポート'],
      en: ['RBAC', 'MES token', 'audit', 'support bundle'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            'PLC / Modbus TCP、OPC-UA 與 MES 的寫入設定僅限管理員。工程師可執行連線測試、模擬觸發與節點檢視，操作員只執行檢查與掃描。',
            'ISO 9001 / IATF 16949 作業會把工廠整合設定變更寫入稽核軌跡，便於追查誰改過暫存器對應、OPC-UA 端點或 MES 目的地。',
            '讀取設備設定時，MES 權杖會自動遮蔽，畫面與 API 讀取都不回傳完整密鑰。',
            '一鍵匯出的 kensaeye-support.zip 同樣會遮蔽 MES 權杖，並持續排除密碼、授權金鑰、API 權杖與客戶產品影像。',
          ],
          ja: [
            'PLC / Modbus TCP、OPC-UA、MES の書き込み設定は管理者のみです。エンジニアは接続試験、模擬トリガ、ノード表示を実行でき、オペレータは検査とスキャンだけを行います。',
            'ISO 9001 / IATF 16949 運用では工場連携設定の変更を監査証跡へ残し、誰がレジスタ対応、OPC-UA エンドポイント、MES 宛先を変えたかを追跡できます。',
            '機器設定の読み取りでは MES トークンが自動秘匿され、画面も API 読み取りも完全な秘密値を返しません。',
            'ワンクリックの kensaeye-support.zip も MES トークンを秘匿し、パスワード、ライセンスキー、API トークン、顧客製品画像を引き続き除外します。',
          ],
          en: [
            'PLC / Modbus TCP, OPC-UA, and MES write settings are Admin-only. Engineers can run connection tests, simulate triggers, and open the node viewer; Operators only inspect and scan.',
            'ISO 9001 / IATF 16949 operations write factory-integration setting changes to the audit trail so you can see who changed the register map, OPC-UA endpoint, or MES destination.',
            'Device Settings reads automatically redact the MES token; neither the screen nor a settings read returns the full secret.',
            'The one-click kensaeye-support.zip export also redacts MES tokens and continues to exclude passwords, license keys, API tokens, and customer product images.',
          ],
        },
      },
    ],
  },
  {
    id: 'spc',
    title: {
      'zh-TW': 'SPC 統計製程管制與漂移預警',
      ja: 'SPC 統計的工程管理とドリフト早期警報',
      en: 'SPC statistical process control and drift early warning',
    },
    summary: {
      'zh-TW': '依品種與可選批號查看平均值、管制限、Cp／Cpk／Ppk，並在連續 NG 停線前預警。',
      ja: '品種と任意ロットで平均、管理限界、Cp／Cpk／Ppk を確認し、連続 NG 停止の前に警報します。',
      en: 'Review mean, control limits, and Cp / Cpk / Ppk by recipe and optional lot, and warn before a consecutive-NG stop-line.',
    },
    tags: {
      'zh-TW': ['SPC', 'Cpk', 'UCL', '漂移', '預警'],
      ja: ['SPC', 'Cpk', 'UCL', 'ドリフト', '早期警報'],
      en: ['SPC', 'Cpk', 'UCL', 'drift', 'early warning'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            'SPC 畫面依目前品種計算統計製程指標，必要時可再依批號篩選。公開說明只列產品層級指標名稱，不含內部計算實作。',
          ja: 'SPC 画面は現行品種の統計的工程指標を計算し、必要ならロットで絞り込めます。公開説明は製品レベルの指標名に留め、内部の計算実装は含みません。',
          en: 'The SPC view computes statistical process metrics for the active recipe, and can optionally filter by lot. Public notes list the product-level metric names only and omit internal calculation detail.',
        },
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '可查看平均值、標準差（sigma）、移動全距、UCL／LCL、警告限，以及分數分布直方圖。',
            '可依品種查看 Cp、Cpk、Ppk；需要時再切到特定批號，確認該批是否偏離既有基準。',
            '預警條件包含：分數朝門檻持續上升、重複落入警告區，或光學亮度／清晰度出現漂移。目標是在連續 NG 停線發生前通知工程師。',
            'SPC 預警會連動既有警報規則、健康狀態，以及 KensaEye Pro 的 OPC-UA 節點 spcStatus，方便 SCADA 或 MES 監看。',
            '出現預警時，先核對光源、對焦、治具與 ROI，再決定是否調整嚴格度、補學或回滾品種版本。不要只把連續 NG 停線次數調高來掩蓋漂移。',
          ],
          ja: [
            '平均、標準偏差（sigma）、移動範囲、UCL／LCL、警告限界、スコア分布ヒストグラムを確認できます。',
            '品種ごとに Cp、Cpk、Ppk を見られ、必要なら特定ロットへ切り替えて、そのロットが既存基準から外れていないか確認します。',
            '早期警報の条件は、スコアがしきい値へ継続上昇すること、警告帯への反復進入、光学の明るさ／鮮明さのドリフトです。連続 NG 停止が起きる前にエンジニアへ知らせることが目的です。',
            'SPC 警報は既存のアラーム規則、ヘルス状態、KensaEye Pro の OPC-UA ノード spcStatus と連携し、SCADA や MES から監視できます。',
            '警報が出たら、まず照明、ピント、治具、ROI を確認し、その後に厳格度変更、補習、品種バージョンのロールバックを判断します。連続 NG 停止回数を上げてドリフトを隠さないでください。',
          ],
          en: [
            'Review mean, sigma, moving range, UCL/LCL, warning limits, and the score-distribution histogram.',
            'Review Cp, Cpk, and Ppk per recipe; switch to a specific lot when you need to confirm that lot against the established baseline.',
            'Early-warning conditions include a rising score trend toward the threshold, repeated warning-zone hits, or optical brightness / sharpness drift. The goal is to alert engineers before a consecutive-NG stop-line happens.',
            'SPC alerts integrate with existing alert rules, Health status, and the KensaEye Pro OPC-UA node spcStatus so SCADA or MES can watch the same state.',
            'When a warning appears, check lighting, focus, fixture, and ROI first, then decide whether to retune strictness, re-learn, or roll back a recipe version. Do not raise the consecutive-NG stop count just to hide drift.',
          ],
        },
      },
    ],
  },
  {
    id: 'recipe-versions',
    title: {
      'zh-TW': '品種版本、差異比對與一鍵回滾',
      ja: '品種バージョン、差分、ワンクリックロールバック',
      en: 'Recipe versioning, diff, and one-click rollback',
    },
    summary: {
      'zh-TW': '自動快照、欄位級差異、Verified Golden，以及工程師／管理員一鍵回滾。',
      ja: '自動スナップショット、項目単位の差分、Verified Golden、エンジニア／管理者のワンクリックロールバック。',
      en: 'Automatic snapshots, field-level diff, Verified Golden tags, and Engineer / Admin one-click rollback.',
    },
    tags: {
      'zh-TW': ['版本', '差異', '回滾', 'Golden', 'recipe_rollback'],
      ja: ['バージョン', '差分', 'ロールバック', 'Golden', 'recipe_rollback'],
      en: ['version', 'diff', 'rollback', 'Golden', 'recipe_rollback'],
    },
    blocks: [
      {
        type: 'ol',
        items: {
          'zh-TW': [
            '每次建立或編輯品種（含名稱等基本欄位）、修改門檻／ROI／嚴格度，或重新執行 AI 學習，系統都會自動留下不可竄改的版本快照。',
            '開啟版本紀錄可比對欄位級差異，確認這次變更動到哪些門檻、範圍或嚴格度。',
            '驗收通過或客戶簽核後，可由工程師或管理員將該版本標記為 Verified Golden，作為後續回滾基準。',
            '若新版本造成誤報上升或漏檢，工程師或管理員可一鍵回滾到先前版本或 Verified Golden。操作員不可執行回滾。',
            '回滾會寫入 ISO 9001／IATF 16949 稽核軌跡，事件名稱為 recipe_rollback。回滾後請用原 NG 樣品與實物再跑一輪，確認判定恢復。',
          ],
          ja: [
            '品種の作成または編集（名称などの基本項目を含む）、しきい値／ROI／厳格度の変更、AI 再学習のたびに、システムは改ざんできないバージョンスナップショットを自動保存します。',
            'バージョン履歴を開くと項目単位の差分を比較でき、今回の変更がどのしきい値、範囲、厳格度に触れたかを確認できます。',
            '受入合格や顧客承認のあと、エンジニアまたは管理者がその版を Verified Golden に指定し、以後のロールバック基準にできます。',
            '新しい版で過検出が増えたり見逃しが出たりした場合、エンジニアまたは管理者は以前の版または Verified Golden へワンクリックで戻せます。オペレータはロールバックできません。',
            'ロールバックは ISO 9001／IATF 16949 の監査証跡へ recipe_rollback として残ります。戻したあとは元の NG 見本と実物でもう一度流し、判定が戻ったことを確認します。',
          ],
          en: [
            'Every recipe creation or edit, including basic fields such as the name, plus a threshold / ROI / strictness change or AI retrain, automatically stores an immutable version snapshot.',
            'Open the version history to compare a field-level diff and see which thresholds, regions, or strictness values changed.',
            'After acceptance or customer sign-off, an Engineer or Admin can tag that version as Verified Golden for later rollback.',
            'If a new version raises false calls or misses, an Engineer or Admin can one-click rollback to a previous version or the Verified Golden. Operators cannot roll back.',
            'Rollback writes an ISO 9001 / IATF 16949 audit event named recipe_rollback. After rollback, rerun the original NG samples and real parts to confirm judgment recovered.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '版本快照用於追溯與回滾，不能取代 kensaeye-system.zip 全系統備份。重大換線前仍請先做整機備份。',
          ja: 'バージョンスナップショットは追跡とロールバック用であり、kensaeye-system.zip の全体バックアップの代わりにはなりません。大きな段取り替えの前には装置全体のバックアップを取ってください。',
          en: 'Version snapshots support traceability and rollback; they do not replace a kensaeye-system.zip full-system backup. Still take a full backup before a major changeover.',
        },
      },
    ],
  },
  {
    id: 'shift-handover',
    title: {
      'zh-TW': '三班交接報告',
      ja: '3 交代の引き継ぎ帳票',
      en: '3-shift handover reports',
    },
    summary: {
      'zh-TW': '自訂早班／中班／晚班，彙整件數、良率、NG、停線與 SPC，並列印 A4 交接單。',
      ja: '朝番／中番／夜番を設定し、件数、歩留まり、NG、停止、SPC をまとめ、A4 票を印刷します。',
      en: 'Configure Morning / Swing / Night, summarize counts, yield, NG, stop-line, and SPC, then print the A4 sheet.',
    },
    tags: {
      'zh-TW': ['交接', '三班', 'A4', '良率', 'CSV'],
      ja: ['引き継ぎ', '3 交代', 'A4', '歩留まり', 'CSV'],
      en: ['handover', '3-shift', 'A4', 'yield', 'CSV'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '可自訂早班、中班、晚班的起迄時間，讓報告依現場班表切換，而不是固定日曆日。',
            '每班報告彙整檢查總件數、良率、主要 NG 原因、Pareto 前段缺陷，以及當班發生的停線與 SPC 事件。',
            '可列印 A4 交接單，含班長與品保簽核欄，方便紙本交接與歸檔。',
            '可匯出 UTF-8 BOM CSV，以繁中或日文 Excel 開啟不易亂碼。',
            '交接單與 CSV 屬品質紀錄，請依文件管制流程歸檔，並把未結的 SPC 預警或停線原因寫進下一班注意事項。',
          ],
          ja: [
            '朝番、中番、夜番の開始／終了時刻を設定でき、暦日固定ではなく現場の勤務表に合わせて帳票を切り替えます。',
            '各番の帳票は検査総数、歩留まり、主な NG 原因、Pareto 上位欠陥、当番中の停止と SPC イベントをまとめます。',
            '班長と品質の押印欄付き A4 引き継ぎ票を印刷でき、紙での引き継ぎと保管に使えます。',
            'UTF-8 BOM 付き CSV を書き出せるため、繁体中文や日本語の Excel でも文字化けしにくいです。',
            '引き継ぎ票と CSV は品質記録です。文書管理手順で保管し、未完了の SPC 警報や停止理由を次番の注意事項へ書いてください。',
          ],
          en: [
            'Configure Morning, Swing, and Night start and end times so reports follow the shop-floor roster instead of a fixed calendar day.',
            'Each shift report summarizes inspection totals, yield %, top NG causes, leading Pareto defects, and the stop-line plus SPC events that occurred on that shift.',
            'Print an A4 Shift Handover Sheet with shift-lead and QA sign-off boxes for paper handover and filing.',
            'Export a UTF-8 BOM CSV so Traditional Chinese and Japanese Excel open it cleanly.',
            'Handover sheets and CSV files are quality records. File them under document control, and write any open SPC warning or stop-line cause into the next shift’s notes.',
          ],
        },
      },
    ],
  },
  {
    id: 'multi-station',
    title: {
      'zh-TW': '多工位／多相機同步檢查',
      ja: '複数ステーション／複数カメラの同期検査',
      en: 'Multi-station / multi-camera synchronized inspection',
    },
    summary: {
      'zh-TW': '同一台工控機同步檢查多角度／多工位；任一站 NG 或 Fail-Safe 即合成工件判定。',
      ja: '1 台の産業 PC で複数角度／複数ステーションを同期検査し、いずれかの NG または Fail-Safe でワーク判定を合成します。',
      en: 'One industrial PC inspects multiple angles or stations in sync; any station NG or Fail-Safe becomes the combined workpiece verdict.',
    },
    tags: {
      'zh-TW': ['多工位', '多相機', '同步', 'Fail-Safe', '授權'],
      ja: ['複数ステーション', '複数カメラ', '同期', 'Fail-Safe', 'ライセンス'],
      en: ['multi-station', 'multi-camera', 'sync', 'Fail-Safe', 'license'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            '多工位檢查讓同一台工控機同時看多個角度或工位。公開說明只列授權上限與合成判定規則，不含內部排程或演算法細節。',
          ja: '複数ステーション検査では、1 台の産業 PC が複数の角度やステーションを同時に見ます。公開説明はライセンス上限と合成判定の規則に留め、内部のスケジューリングやアルゴリズム詳細は含みません。',
          en: 'Multi-station inspection lets one industrial PC watch multiple angles or stations at once. Public notes list the license limits and combined-verdict rule only, and omit internal scheduling or algorithm detail.',
        },
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '授權上限：標準版 1 站、KensaEye+ 與 KensaEye TEXT 最多 2 站、KensaEye Pro 最多 4 站。超過上限的工位不會因切換畫面選項而開啟。',
            '各工位可對應不同相機或角度。請先確認各站光學健康條、ROI 與觸發時機一致，再開始連續檢查。',
            '同一工件的各站結果會合成一筆工件判定。任一工位 NG，工件即為 NG；任一工位 Fail-Safe，工件即為 FAIL-SAFE。',
            '合成後的 NG／FAIL-SAFE 會自動傳送到停線警報、PLC 與 MES。電控回路應以合成判定為準，不可只採用單一工位 OK。',
            '上線前用實物跑過：全站 OK、單站 NG、單站相機斷線或逾時，確認停線、剔除與紀錄都跟著合成判定走。',
          ],
          ja: [
            'ライセンス上限は標準 1 ステーション、KensaEye+ と KensaEye TEXT は最大 2 ステーション、KensaEye Pro は最大 4 ステーションです。上限を超えるステーションは画面オプションの切替だけでは開きません。',
            '各ステーションは異なるカメラや角度に対応できます。連続検査の前に、各ステーションの光学ヘルスバー、ROI、トリガタイミングが揃っていることを確認します。',
            '同一ワークの各ステーション結果は 1 件のワーク判定へ合成されます。いずれかが NG ならワークは NG、いずれかが Fail-Safe ならワークは FAIL-SAFE です。',
            '合成後の NG／FAIL-SAFE は停止アラーム、PLC、MES へ自動伝達されます。電装回路は合成判定に従い、1 ステーションの OK だけを採用しないでください。',
            '本番前に実物で、全ステーション OK、1 ステーション NG、1 ステーションのカメラ切断またはタイムアウトを流し、停止、排出、履歴が合成判定に従うことを確認します。',
          ],
          en: [
            'License limits are 1 station on Standard, up to 2 stations on KensaEye+ and KensaEye TEXT, and up to 4 stations on KensaEye Pro. Stations above the limit do not open by switching a UI option.',
            'Each station can map to a different camera or angle. Confirm that optical health, ROI, and trigger timing match across stations before continuous inspection.',
            'Station results for the same workpiece combine into one workpiece verdict. Any station NG makes the workpiece NG; any station Fail-Safe makes the workpiece FAIL-SAFE.',
            'The combined NG / FAIL-SAFE verdict is propagated automatically to stop-line alerts, PLC, and MES. Controls logic should follow the combined verdict, not a single-station OK.',
            'Before go-live, run real parts through all-stations OK, one-station NG, and one-station camera drop or timeout, and confirm stop-line, reject, and history follow the combined verdict.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            '工位數量以授權金鑰為準。升級到更多工位時更換金鑰即可，既有品種與檢查紀錄可保留；升級後請再跑一輪多工位實物確認。',
          ja: 'ステーション数はライセンスキーに従います。ステーション数を増やす場合はキーを更新すれば、既存の品種と検査履歴を残せます。更新後は複数ステーションの実物確認をもう一度行ってください。',
          en: 'Station count follows the license key. To add stations, refresh the key; existing recipes and history can remain. After the upgrade, rerun a multi-station check with real parts.',
        },
      },
    ],
  },
  {
    id: 'defect-pareto',
    title: {
      'zh-TW': 'NG 缺陷分類與 Pareto 80/20 分析',
      ja: 'NG 欠陥分類と Pareto 80/20 分析',
      en: 'NG defect classification and Pareto 80/20 analytics',
    },
    summary: {
      'zh-TW': '三語內建缺陷類別、管理員自訂標籤，以及帶入交接報告與 A4 成績書的 Pareto 圖。',
      ja: '三言語の内蔵欠陥分類、管理者カスタムタグ、引き継ぎ帳票と A4 成績書へ反映する Pareto 図。',
      en: 'Trilingual built-in defect categories, admin-customizable tags, and a Pareto chart that feeds handover reports and A4 certificates.',
    },
    tags: {
      'zh-TW': ['缺陷分類', 'Pareto', '80/20', '刮傷', '自訂標籤'],
      ja: ['欠陥分類', 'Pareto', '80/20', 'キズ', 'カスタムタグ'],
      en: ['defect class', 'Pareto', '80/20', 'scratch', 'custom tag'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '內建三語缺陷類別：刮傷 Scratch、污漬 Stain、缺料 Missing、變形 Deform、異物 Foreign Matter、其他 Other。介面語言切換後，類別名稱會跟著顯示。',
            '管理員可新增現場專用標籤，例如特定製程的毛邊或組裝偏移。請先統一命名，避免同一缺陷出現多個近義標籤。',
            'Pareto 畫面以長條圖顯示各缺陷件數，並疊加累積百分比，方便看出約 80% 不良集中在哪些前段原因。',
            'Pareto 前段缺陷會帶入三班交接報告與 A4 批號檢驗成績書，班會與客訴追溯不必再手工重算。',
            '分類用於品質分析與報告，不改變 OK／NG 判定本身。若熱力圖位置與所選類別不符，先覆核影像再更正標籤。',
          ],
          ja: [
            '内蔵の三言語欠陥分類は、キズ Scratch、汚れ Stain、欠品 Missing、変形 Deform、異物 Foreign Matter、その他 Other です。画面言語を切り替えると分類名も合わせて表示されます。',
            '管理者は現場専用タグ（特定工程のバリや組立ずれなど）を追加できます。同じ欠陥に近い名前が複数できないよう、先に命名を揃えてください。',
            'Pareto 画面は欠陥件数を棒グラフで示し、累積％を重ねて、不良の約 80% がどの上位原因に集中しているかを見やすくします。',
            'Pareto 上位欠陥は 3 交代引き継ぎ帳票と A4 ロット検査成績書へ反映され、朝会やクレーム追跡で手計算し直す必要がありません。',
            '分類は品質分析と帳票用であり、OK／NG 判定そのものは変えません。ヒートマップ位置と選んだ分類が合わない場合は、画像を再確認してからラベルを直します。',
          ],
          en: [
            'Built-in trilingual defect categories are Scratch 刮傷, Stain 污漬, Missing 缺料, Deform 變形, Foreign Matter 異物, and Other 其他. Category names follow the UI language.',
            'An Admin can add shop-specific tags such as a process burr or assembly shift. Agree the names first so the same defect does not collect several near-synonym tags.',
            'The Pareto view shows defect counts as bars and overlays cumulative %, so teams can see which leading causes account for about 80% of defects.',
            'Leading Pareto defects feed into 3-shift handover reports and A4 lot certificates, so shift meetings and complaint tracing do not need a manual recount.',
            'Classification supports QA analysis and reports; it does not change the OK / NG judgment itself. If the heatmap location does not match the chosen class, review the image before correcting the tag.',
          ],
        },
      },
    ],
  },
  {
    id: 'heatmap-overlay',
    title: {
      'zh-TW': '異常熱力圖疊加',
      ja: '異常ヒートマップ重ね表示',
      en: 'Anomaly heatmap overlay',
    },
    summary: {
      'zh-TW': '即時檢查與檢查紀錄都可開關熱力圖，並以透明度滑桿調整疊加。',
      ja: 'ライブ検査と検査履歴の両方でヒートマップを切り替え、透明度スライダーで重ね具合を調整します。',
      en: 'Live inspection and History can both toggle the heatmap and adjust overlay with an opacity slider.',
    },
    tags: {
      'zh-TW': ['熱力圖', '透明度', '疊加', '即時檢查', '紀錄'],
      ja: ['ヒートマップ', '透明度', '重ね表示', 'ライブ検査', '履歴'],
      en: ['heatmap', 'opacity', 'overlay', 'live inspect', 'history'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '在即時檢查畫面可開關異常熱力圖。開啟後，缺陷位置會疊在工件影像上，方便操作員立刻對位。',
            '透明度滑桿可調整疊加強弱。熱力圖太濃會遮住原圖細節；太淡則不易看出刮傷或污漬。請依現場光線調到能同時看清輪廓與熱區。',
            '檢查紀錄畫面使用同一組開關與滑桿，覆核舊件時不必只靠縮圖猜測位置。',
            '熱力圖用於定位，不取代 OK／NG 判定。若熱區落在反光、治具邊緣或背景，先修光學與 ROI，再考慮嚴格度或補學。',
            '多工位檢查時，請逐站查看熱力圖，確認是哪一個角度先出現異常，再寫入缺陷分類。',
          ],
          ja: [
            'ライブ検査画面で異常ヒートマップを切り替えられます。オンにすると欠陥位置がワーク画像へ重なり、オペレータがすぐ位置を合わせられます。',
            '透明度スライダーで重ね具合を調整します。濃すぎると原画像の細部が隠れ、薄すぎるとキズや汚れが見えにくくなります。輪郭とホットスポットが同時に見える明るさへ合わせてください。',
            '検査履歴画面でも同じ切替とスライダーを使い、過去ワークの位置をサムネイルだけで推測しないようにします。',
            'ヒートマップは位置特定用であり、OK／NG 判定の代わりにはなりません。ホットスポットが反射、治具エッジ、背景に乗る場合は、厳格度や補習より先に光学と ROI を直します。',
            '複数ステーション検査では、ステーションごとにヒートマップを見て、どの角度で先に異常が出たかを確認してから欠陥分類を付けます。',
          ],
          en: [
            'On the live Inspect view, the anomaly heatmap can be toggled. When it is on, defect locations overlay the part image so the operator can align immediately.',
            'The opacity slider sets overlay strength. Too much opacity hides original detail; too little makes scratches or stains hard to see. Tune it to the station lighting so both the outline and the hotspots stay readable.',
            'History uses the same toggle and slider, so a later review does not have to guess location from a thumbnail alone.',
            'The heatmap is for localization and does not replace the OK / NG judgment. If hotspots sit on glare, fixture edges, or background, fix optics and ROI before changing strictness or re-learning.',
            'In multi-station inspection, review the heatmap on each station and note which angle showed the anomaly first before assigning a defect class.',
          ],
        },
      },
    ],
  },
  {
    id: 'localization-preview',
    title: {
      'zh-TW': 'Preview：固定相機自動工件定位',
      ja: 'Preview：固定カメラの自動ワーク位置合わせ',
      en: 'Preview: fixed-camera automatic part localization',
    },
    summary: {
      'zh-TW': '預設關閉的 Preview。找出固定相機畫面中的工件，並正規化位置、旋轉與縮放。',
      ja: '初期値オフの Preview。固定カメラ画面内のワークを見つけ、位置・回転・スケールを正規化します。',
      en: 'Preview feature, off by default. Finds the part in a fixed camera frame and normalizes position, rotation, and scale.',
    },
    tags: {
      'zh-TW': ['Preview', '定位', '固定相機', '失焦'],
      ja: ['Preview', '位置合わせ', '固定カメラ', 'ピンぼけ'],
      en: ['Preview', 'localization', 'fixed camera', 'out of focus'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            'Engine v2.6.0 新增 Preview 功能：固定相機自動工件定位，預設關閉。開啟後可在固定相機畫面中找出工件，並正規化位置、旋轉與縮放。預設縮放容許 ±5%，最高可調至 ±15%。',
          ja: 'Engine v2.6.0 の Preview 機能として、固定カメラの自動ワーク位置合わせがあります。初期値はオフです。オンにすると固定カメラ画面内のワークを見つけ、位置・回転・スケールを正規化します。既定のスケール許容は ±5% で、最大 ±15% まで広げられます。',
          en: 'Engine v2.6.0 adds a Preview feature: fixed-camera automatic part localization, off by default. When enabled, it finds the part anywhere in a fixed camera frame and normalizes position, rotation, and scale. Default scale tolerance is ±5%, and it can be raised up to ±15%.',
        },
      },
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '缺件或工件被裁切不完整時，系統採安全側處理，不會把未完成畫面當成 OK 放行。',
            '畫面失焦時會提示失焦，而不是誤判為缺陷 NG。',
            '工件尺寸改變時，系統會警告毫米／像素校正無效，請重新做 A4 校正後再量測。',
            '此功能標示為 Preview。開啟定位後，旋轉的良品（15°／45°／90°）仍可能被判為 NG；圓形反光工件在小幅位移後可能被判定為尺寸改變，偶發良品也可能被標為失焦。這類情況請維持定位關閉，或將工件放在一致的角度。',
            "Engine v2.6.1：新增品種設定：允許轉正角度 maxRotationDeg（預設 10°，0–180°）與允許平移距離 maxShiftPct（預設為檢查框的 10%）。超出範圍或對位信心不足時，改用與關閉定位相同的判定；小幅修正不會清除原本已判定的缺陷。",
            "Engine v2.6.1 已知限制：開啟定位時，Windows 正式版每張影像約增加 0.5–0.8 秒。尚未妥善處理：metal_nut 上下平移 ±30 像素，以及 bottle 旋轉 90°，這些良品仍可能被判為不良。接近對稱的工件若將允許角度調大，刮傷可能導致方向判斷錯誤。",
          ],
          ja: [
            '欠品や欠けたワークでは安全側で扱い、未完了の画面を OK として流しません。',
            'ピンぼけの画面は欠陥 NG ではなく、ピンぼけとして知らせます。',
            'ワークサイズが変わると mm/pixel 校正が無効になると警告します。測定の前に A4 校正をやり直してください。',
            'この機能は Preview です。位置合わせをオンにすると、回転した良品（15°／45°／90°）が NG になる場合があり、円形で光沢のあるワークはわずかなずれのあとサイズ変化と判定されることや、まれに良品がピンぼけと判定されることがあります。その場合は位置合わせをオフにするか、ワークを一定の角度で置いてください。',
            "Engine v2.6.1：品種設定を追加：許容回転角度 maxRotationDeg（初期値 10°、0–180°）と許容平行移動量 maxShiftPct（初期値は検査領域の 10%）。範囲外または位置合わせの信頼度が低い場合は、位置合わせオフと同じ方法で判定します。小さな補正で、すでに検出された欠陥が消えることはありません。",
            "Engine v2.6.1 の既知の制限：位置合わせをオンにすると、Windows 商用版では画像 1 枚あたり約 0.5–0.8 秒増加します。未対応の状況：metal_nut の上下 ±30 ピクセルの移動、および bottle の 90° 回転では、良品が不良と判定される場合があります。対称に近いワークで許容角度を広げると、傷によって向きを誤って推定することがあります。",
          ],
          en: [
            'Missing or cut-off parts fail safe and are not passed as OK.',
            'Out-of-focus frames are reported as out of focus instead of a false defect NG.',
            'When part size changes, the system warns that mm-per-pixel calibration is invalid; rerun A4 calibration before measuring.',
            'This feature is labeled Preview. With localization ON, rotated OK parts (15°/45°/90°) may still be judged NG; round shiny parts may be rejected as size-changed after small shifts, and an occasional OK image may be flagged out of focus. In those cases keep localization off, or place parts at a consistent angle.',
            "Engine v2.6.1: New recipe settings: allowed rotation maxRotationDeg (default 10°, range 0–180°) and allowed shift maxShiftPct (default 10% of the inspection region). Outside this range, or when pose confidence is low, the image is judged as with localization off. A small correction does not clear a defect that was already detected.",
            "Known limits in Engine v2.6.1: Enabling localization adds about 0.5–0.8 seconds per image on the Windows commercial build. Not yet handled: metal_nut shifted vertically by ±30 pixels and bottle rotated 90°; these OK parts may still be judged defective. On nearly symmetric parts, widening the allowed angle can let a scratch cause the orientation to be estimated incorrectly.",
          ],
        },
      },
    ],
  },
  {
    id: 'pilot-fat-sat',
    title: {
      'zh-TW': '商用 Pilot SOP 與 FAT／SAT 交付',
      ja: '商用 Pilot SOP と FAT／SAT 納入',
      en: 'Commercial Pilot SOP and FAT / SAT delivery',
    },
    summary: {
      'zh-TW': '結構化試產步驟、雙語 FAT／SAT 清單，以及對齊四階授權的方案對照。',
      ja: '構造化した試作手順、二言語の FAT／SAT チェックリスト、4 グレードライセンスに合わせた対照。',
      en: 'Structured pilot steps, a bilingual FAT / SAT checklist, and an edition matrix aligned with the four licenses.',
    },
    tags: {
      'zh-TW': ['Pilot', 'SOP', 'FAT', 'SAT', '驗收', '授權'],
      ja: ['Pilot', 'SOP', 'FAT', 'SAT', '受入', 'ライセンス'],
      en: ['Pilot', 'SOP', 'FAT', 'SAT', 'acceptance', 'license'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            '商用導入依 Pilot → FAT → SAT 推進。公開清單只列現場應核對的項目，不含內部實作或未公開介面。',
          ja: '商用導入は Pilot → FAT → SAT の順で進めます。公開チェックリストは現場で照合すべき項目に留め、内部実装や非公開インターフェースは含みません。',
          en: 'Commercial rollout proceeds Pilot → FAT → SAT. The public checklist lists the shop-floor items to verify and omits internal implementation or unpublished interfaces.',
        },
      },
      {
        type: 'ol',
        items: {
          'zh-TW': [
            'Pilot SOP：確認授權方案與工位上限、安裝與首次登入、光學與 A4 校正、建立品種、嚴格度試測、Fail-Safe 與停線通知，以及熱力圖與缺陷分類是否可用。',
            'FAT（工廠驗收）：在出貨或上線前，以獨立 OK/NG 測試集跑量化驗收，核對漏檢率、誤殺率、報告簽核，以及授權對照表中的方案功能。多工位方案需覆蓋各站 OK、單站 NG 與單站 Fail-Safe。',
            'SAT（現場驗收）：在實際產線確認相機、治具、觸發、PLC／MES、停線回路、條碼追溯、Pareto 報告與三班交接。雙語清單供客戶與導入窗口共同勾選。',
            '四階方案對照以授權為準：標準版 1 站；KensaEye+／TEXT 最多 2 站；Pro 最多 4 站，並含 PLC、OPC-UA 與 MES。未購買功能不會因畫面切換而開啟。',
            'FAT 與 SAT 都通過後，凍結品種、嚴格度、光學與工位對應，並把簽核清單、驗收報告與成績書歸檔。',
          ],
          ja: [
            'Pilot SOP：ライセンスグレードとステーション上限、導入と初回ログイン、光学と A4 校正、品種作成、厳格度の試検、Fail-Safe と停止通知、ヒートマップと欠陥分類が使えることを確認します。',
            'FAT（工場受入）：出荷または本番前に、独立した OK/NG テストセットで定量受入を行い、見逃し率、過検出率、帳票承認、ライセンス対照表の機能を確認します。複数ステーションでは各ステーション OK、1 ステーション NG、1 ステーション Fail-Safe を含めます。',
            'SAT（現地受入）：実ラインでカメラ、治具、トリガ、PLC／MES、停止回路、バーコード追跡、Pareto 帳票、3 交代引き継ぎを確認します。二言語チェックリストを顧客と導入窓口が共同で確認します。',
            '4 グレード対照はライセンスに従います。標準は 1 ステーション、KensaEye+／TEXT は最大 2 ステーション、Pro は最大 4 ステーションで PLC、OPC-UA、MES を含みます。未購入機能は画面切替だけでは開きません。',
            'FAT と SAT の合格後、品種、厳格度、光学、ステーション対応を凍結し、承認済みチェックリスト、受入帳票、成績書を保管します。',
          ],
          en: [
            'Pilot SOP: confirm licensed edition and station limit, installation and first login, optics and A4 calibration, recipe creation, strictness trials, Fail-Safe and stop-line notify, and that heatmap plus defect classification are usable.',
            'FAT (factory acceptance): before shipment or go-live, run quantitative acceptance on independent OK/NG sets, then check miss rate, false reject rate, report sign-off, and the features on the license matrix. Multi-station editions should cover all-stations OK, one-station NG, and one-station Fail-Safe.',
            'SAT (site acceptance): on the live line, confirm cameras, fixtures, triggers, PLC / MES, the stop-line circuit, barcode tracing, Pareto reports, and 3-shift handover. The bilingual checklist is ticked jointly by the customer and the rollout desk.',
            'The 4-edition matrix follows licensing: Standard has 1 station; KensaEye+ / TEXT have up to 2 stations; Pro has up to 4 stations and includes PLC, OPC-UA, and MES. Unpurchased features do not open by switching a UI option.',
            'After FAT and SAT both pass, freeze recipe, strictness, optics, and station mapping, then file the signed checklist, acceptance report, and certificates.',
          ],
        },
      },
      {
        type: 'note',
        text: {
          'zh-TW':
            'FAT 證明系統在約定測試條件下達標；SAT 證明同一套標準在客戶現場仍成立。兩者都未完成前，不要把試產結果當成量產放行依據。',
          ja: 'FAT は合意した試験条件でシステムが基準を満たすことを示し、SAT は同じ基準が顧客現場でも成り立つことを示します。両方が終わる前に、試作結果を量産の通過根拠にしないでください。',
          en: 'FAT shows the system meets the agreed test conditions; SAT shows the same standard still holds on the customer line. Do not treat a pilot result as production release before both are complete.',
        },
      },
    ],
  },
]
