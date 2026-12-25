import type { Localized } from '../types'

export const productCopy = {
  kicker: {
    'zh-TW': '獨立產品 · 山宏有限公司 / AI-TigerSTOR',
    ja: '独立製品 · 山宏有限公司 / AI-TigerSTOR',
    en: 'Independent product · 山宏有限公司 / AI-TigerSTOR',
  } satisfies Localized,
  title: {
    'zh-TW': '拍一下就會用，免 GPU 直覺式工業外觀 AI 檢查',
    ja: '撮るだけ、直感AI',
    en: 'Snap, inspect, done. GPU-free intuitive industrial visual AI.',
  } satisfies Localized,
  subtitle: {
    'zh-TW':
      'KensaEye 讓現場品管不必寫程式、不必準備獨立顯卡。用良品照片就能在約 30 秒內建立第一個檢查品種，並在 Intel CPU 上完成高速判定。',
    ja: 'KensaEye は、プログラミングも専用 GPU も不要です。良品写真だけで約 30 秒で最初の品種を立ち上げ、Intel CPU 上で高速判定します。',
    en: 'KensaEye lets shop-floor QC start without code or a discrete GPU. Teach a recipe from OK photos in about 30 seconds, then inspect at high speed on an Intel CPU.',
  } satisfies Localized,
  ctaDocs: { 'zh-TW': '閱讀快速上手', ja: 'クイックスタート', en: 'Read the quickstart' },
  ctaDl: { 'zh-TW': '前往下載', ja: 'ダウンロードへ', en: 'Go to downloads' },
  ctaWiki: { 'zh-TW': '現場知識庫', ja: '現場 Wiki', en: 'Shop-floor wiki' },
  bseqBadge: {
    'zh-TW': 'Powered by BSeq™',
    ja: 'Powered by BSeq™',
    en: 'Powered by BSeq™',
  } satisfies Localized,
  bseqLine: {
    'zh-TW':
      '高速 CPU 檢查管線採用 BSeq™ 多尺度邊緣前處理：精確變異、零振鈴，在 CPU 上保留銳利瑕疵邊緣。',
    ja: '高速 CPU 検査パイプラインは BSeq™ のマルチスケール・エッジ前処理を採用。正確な分散とリンギングなしで、CPU 上でも欠陥エッジを鮮明に保持します。',
    en: 'The high-speed CPU inspection pipeline is Powered by BSeq™: exact-variance, zero-ringing multi-scale edge pre-processing that keeps defect edges sharp on CPU.',
  } satisfies Localized,
  advantagesTitle: {
    'zh-TW': '為什麼選擇 KensaEye',
    ja: 'KensaEye が選ばれる理由',
    en: 'Why KensaEye',
  } satisfies Localized,
  editionsTitle: {
    'zh-TW': '四階授權方案',
    ja: '4 グレードのライセンス',
    en: 'Four licensed editions',
  } satisfies Localized,
  editionsLead: {
    'zh-TW':
      '同一套主程式，以授權金鑰解鎖對應功能。請向授權窗口取得金鑰後，於設備設定中啟用，無法在設定畫面任意切換未授權方案。',
    ja: '同一の本体プログラムを、ライセンスキーで機能解除します。キーを入手したうえで機器設定から有効化してください。未購入グレードを設定画面で自由に切り替えることはできません。',
    en: 'One application, unlocked by license key. Enter the key in Device Settings after purchase. Editions cannot be freely toggled without a valid license.',
  } satisfies Localized,
  workflowTitle: {
    'zh-TW': '現場四步驟上手',
    ja: '現場 4 ステップ',
    en: 'Four shop-floor steps',
  } satisfies Localized,
  stats: [
    {
      value: { 'zh-TW': '10–50 ms', ja: '10–50 ms', en: '10–50 ms' },
      label: {
        'zh-TW': 'CPU 推論（OpenVINO）',
        ja: 'CPU 推論（OpenVINO）',
        en: 'CPU inference (OpenVINO)',
      },
    },
    {
      value: { 'zh-TW': '10 張良品', ja: '良品 10 枚', en: '10 OK images' },
      label: {
        'zh-TW': '約 30 秒建立品種',
        ja: '約 30 秒で品種作成',
        en: 'Recipe ready in ~30s',
      },
    },
    {
      value: { 'zh-TW': '免 GPU', ja: 'GPU 不要', en: 'No GPU' },
      label: {
        'zh-TW': '純 Go + Intel OpenVINO',
        ja: '純 Go + Intel OpenVINO',
        en: 'Pure Go + Intel OpenVINO',
      },
    },
    {
      value: { 'zh-TW': 'A4 校正', ja: 'A4 校正', en: 'A4 calib.' },
      label: {
        'zh-TW': '實寸與鏡頭畸變修正',
        ja: '実寸とレンズ歪み補正',
        en: 'Scale and lens undistort',
      },
    },
  ],
  advantages: [
    {
      title: {
        'zh-TW': '純 Go + OpenVINO，CPU 即可高速檢查',
        ja: '純 Go + OpenVINO、CPU だけで高速検査',
        en: 'Pure Go + OpenVINO, high-speed CPU inspection',
      },
      body: {
        'zh-TW':
          '核心以純 Go 與 Intel OpenVINO 在 CPU 上推論，典型判定約 10–50 ms。無需 NVIDIA 獨立顯卡，工控機更省電、更耐現場長時間運轉。',
        ja: 'コアは純 Go と Intel OpenVINO による CPU 推論で、典型判定は約 10–50 ms。NVIDIA 専用 GPU は不要で、産業用 PC の消費電力と発熱を抑えられます。',
        en: 'The core runs pure Go with Intel OpenVINO on CPU, typically 10–50 ms per judgment. No NVIDIA discrete GPU is required, which keeps industrial PCs cooler and simpler to maintain.',
      },
    },
    {
      title: {
        'zh-TW': 'Powered by BSeq™ 多尺度前處理',
        ja: 'Powered by BSeq™ マルチスケール前処理',
        en: 'Powered by BSeq™ multi-scale pre-processing',
      },
      body: {
        'zh-TW':
          'BSeq™ 提供精確變異、零振鈴的多尺度邊緣前處理，讓刮傷、缺角與細微髒污在 CPU 管線中仍保有清楚輪廓，利於後續異常熱力圖定位。',
        ja: 'BSeq™ は正確な分散とリンギングのないマルチスケール・エッジ前処理により、キズ・欠け・微細な汚れの輪郭を CPU パイプライン上でも鮮明に保ち、異常ヒートマップの位置特定を助けます。',
        en: 'BSeq™ applies exact-variance, zero-ringing multi-scale edge pre-processing so scratches, chips, and fine contamination keep a clear outline on the CPU pipeline for heatmap localization.',
      },
    },
    {
      title: {
        'zh-TW': '10 張良品、約 30 秒開始檢查',
        ja: '良品 10 枚、約 30 秒で検査開始',
        en: '10 OK images, inspecting in about 30 seconds',
      },
      body: {
        'zh-TW':
          '只需拍攝良品。建議 8–15 張並微移工件，系統以標準 9 倍自動擴增模擬輕微位移與光線變化，現場人員不必準備大量不良品資料集。',
        ja: '撮影するのは良品だけで十分です。8〜15 枚を数 mm ずつずらして撮り、標準の 9 倍自動水増しでわずかな位置ずれと明るさ変化を学習します。大量の NG データセットは不要です。',
        en: 'Capture OK parts only. Eight to fifteen shots with a few millimetres of shift are typical; standard 9× augmentation covers small pose and lighting changes, so you do not need a large NG dataset to start.',
      },
    },
    {
      title: {
        'zh-TW': 'A4 光學校正與鏡頭畸變修正',
        ja: 'A4 光学校正とレンズ歪み補正',
        en: 'A4 optical calibration and lens undistortion',
      },
      body: {
        'zh-TW':
          '以 100% 列印的 A4 基準點底紙，自動取得 px/mm 實寸比例、視野尺寸、桶狀／枕狀畸變診斷與相機垂直度，並可一鍵套用去畸變後再量測與檢查。',
        ja: '100% 実寸で印刷した A4 基準シートから、px/mm スケール、視野サイズ、タル型／糸巻き型歪み、カメラ垂直度を自動測定し、歪み補正を品種へ適用できます。',
        en: 'Print the A4 fiducial sheet at 100% actual size to measure px/mm scale, field of view, barrel/pincushion distortion, and camera tilt, then apply undistortion before measurement and inspection.',
      },
    },
    {
      title: {
        'zh-TW': '現場四個分頁，操作單純',
        ja: '現場向け 4 タブのシンプル UI',
        en: 'A four-tab operator UI',
      },
      body: {
        'zh-TW':
          '檢查執行、品種與 AI 學習、檢查紀錄、設備設定。大字 OK／NG、紅色熱力圖、空白鍵單次檢查，適合非工程背景的品管人員。',
        ja: '検査実行、品種・AI学習、検査履歴、機器設定。大きな OK/NG 表示、赤色ヒートマップ、Space キーでの単発検査に対応し、非エンジニアの現場担当者でも扱えます。',
        en: 'Inspect, Recipes & AI Training, History & Reports, and Device Settings. Large OK/NG type, red heatmaps, and Space-bar single shots are designed for QC staff without an engineering background.',
      },
    },
    {
      title: {
        'zh-TW': '正式檢驗成績書與 PLC 連動',
        ja: '正式な検査成績書と PLC 連携',
        en: 'Formal inspection reports and PLC I/O',
      },
      body: {
        'zh-TW':
          '可產出含 NG 實拍照與檢驗／覆核／承認蓋章欄的 A4 PDF。產線可整合三菱 SLMP、Omron FINS、Modbus 與 LINE WORKS；外部 HTTP 觸發需通過操作員或 API 權杖驗證。',
        ja: 'NG 実写と検印欄（検査／照査／承認）付きの A4 PDF を出力できます。三菱 SLMP、オムロン FINS、Modbus、LINE WORKS に対応。外部 HTTP トリガはオペレータまたは API トークン認証が必要です。',
        en: 'Export an A4 PDF with NG photos and inspection / review / approval stamp fields. Line integration covers Mitsubishi SLMP, Omron FINS, Modbus, and LINE WORKS. External HTTP triggers require an authenticated operator or API token.',
      },
    },
  ],
  steps: [
    {
      n: '01',
      title: { 'zh-TW': '拍攝良品', ja: '良品を撮影', en: 'Capture OK parts' },
      body: {
        'zh-TW': '開啟 USB 攝影機，確認光學健康條後拍攝 8–15 張良品。',
        ja: 'USB カメラを起動し、光学ヘルスバーを確認して良品を 8〜15 枚撮影します。',
        en: 'Start the USB camera, confirm the optical health bar, then capture 8–15 OK samples.',
      },
    },
    {
      n: '02',
      title: { 'zh-TW': '框選範圍', ja: '検査範囲を指定', en: 'Set the ROI' },
      body: {
        'zh-TW': '拖曳檢查框；需要毫米量測時再執行 A4 校正。',
        ja: '検査枠を指定し、mm 測定が必要なら A4 校正を行います。',
        en: 'Drag the inspection region; run A4 calibration when millimetre measurement is required.',
      },
    },
    {
      n: '03',
      title: { 'zh-TW': '一鍵學習', ja: 'ワンクリック学習', en: 'One-click train' },
      body: {
        'zh-TW': '保留標準 9 倍擴增，約 2–5 秒完成直覺式 AI 學習。',
        ja: '標準の 9 倍水増しのまま、約 2〜5 秒で直感 AI 学習が完了します。',
        en: 'Keep standard 9× augmentation; intuitive AI training finishes in about 2–5 seconds.',
      },
    },
    {
      n: '04',
      title: { 'zh-TW': '調整嚴格度', ja: '厳格度を調整', en: 'Tune strictness' },
      body: {
        'zh-TW': '以滑桿在誤報與漏檢之間取捨，儲存後即可上線。',
        ja: 'スライダーで過検出と見逃しのバランスを取り、保存して運用開始します。',
        en: 'Use the slider to balance false calls and misses, then save and go live.',
      },
    },
  ],
  tableHeaders: {
    feature: { 'zh-TW': '功能', ja: '機能', en: 'Capability' },
    standard: { 'zh-TW': 'KensaEye', ja: 'KensaEye', en: 'KensaEye' },
    plus: { 'zh-TW': 'KensaEye+', ja: 'KensaEye+', en: 'KensaEye+' },
    text: { 'zh-TW': 'KensaEye TEXT', ja: 'KensaEye TEXT', en: 'KensaEye TEXT' },
    pro: { 'zh-TW': 'KensaEye Pro', ja: 'KensaEye Pro', en: 'KensaEye Pro' },
  },
  editionBlurbs: [
    {
      name: 'KensaEye',
      role: {
        'zh-TW': '標準版 · 外觀與防呆',
        ja: '標準版 · 外観とポカヨケ',
        en: 'Standard · appearance and poka-yoke',
      },
    },
    {
      name: 'KensaEye+',
      role: {
        'zh-TW': '形狀尺寸版 · 對位與實寸',
        ja: '形状寸法版 · 位置補正と実寸',
        en: 'Metrology · alignment and millimetres',
      },
    },
    {
      name: 'KensaEye TEXT',
      role: {
        'zh-TW': '文字版 · 印字與效期',
        ja: '文字版 · 印字と賞味期限',
        en: 'Text · print and date codes',
      },
    },
    {
      name: 'KensaEye Pro',
      role: {
        'zh-TW': '產線旗艦 · 複合判定與 PLC',
        ja: 'ライン旗艦 · 複合判定と PLC',
        en: 'Line flagship · multi-stage AI and PLC',
      },
    },
  ],
  rows: [
    {
      feature: {
        'zh-TW': '直感 AI 外觀異常熱力圖',
        ja: '直感 AI 外観異常ヒートマップ',
        en: 'Intuitive AI anomaly heatmap',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '異品／組裝防呆分類',
        ja: '異品・組立ポカヨケ分類',
        en: 'Wrong-part / assembly classification',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '一鍵補學與顏色／燈號檢查',
        ja: 'ワンクリック補習と色／ランプ検査',
        en: 'One-click re-learn, colour / lamp checks',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '自動對位補正（放歪／旋轉轉正）',
        ja: '自動位置補正（ずれ・回転の正規化）',
        en: 'Auto alignment (shift / rotation)',
      },
      standard: false,
      plus: true,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '360° 輪廓比對與實寸 mm 量測',
        ja: '360° 輪郭照合と実寸 mm 測定',
        en: '360° contour compare and mm measurement',
      },
      standard: false,
      plus: true,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '零件計數與 A4 實寸／畸變校正',
        ja: '部品カウントと A4 実寸／歪み校正',
        en: 'Part counting and A4 scale / undistort',
      },
      standard: false,
      plus: true,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '印字品質（糊字／缺墨／低對比）',
        ja: '印字品質（かすれ／欠け／低コントラスト）',
        en: 'Print quality (smear, missing ink, low contrast)',
      },
      standard: false,
      plus: false,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '刻印增強、曲面拉平、賞味期限與條碼',
        ja: '刻印強調、曲面平坦化、賞味期限とバーコード',
        en: 'Emboss enhance, curved-surface flatten, dates, barcodes',
      },
      standard: false,
      plus: false,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '單張畫面多段 AI 串聯複合判定',
        ja: '1 画面での多段 AI 複合判定',
        en: 'Multi-stage AI on a single frame',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '工單條碼切換品種',
        ja: '作業バーコードによる品種切替',
        en: 'Work-order barcode recipe switch',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '三菱 SLMP／Omron FINS／Modbus',
        ja: '三菱 SLMP／オムロン FINS／Modbus',
        en: 'Mitsubishi SLMP / Omron FINS / Modbus',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '出荷檢驗成績書 PDF／Excel',
        ja: '出荷検査成績書 PDF／Excel',
        en: 'Shipping inspection report PDF / Excel',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
  ],
  yes: { 'zh-TW': '●', ja: '●', en: '●' },
  no: { 'zh-TW': '—', ja: '—', en: '—' },
}
