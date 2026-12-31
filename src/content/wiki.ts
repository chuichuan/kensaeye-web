import type { Localized } from '../types'

export type WikiCategory =
  | 'lighting'
  | 'camera'
  | 'samples'
  | 'tuning'
  | 'plc'
  | 'integration'
  | 'acceptance'
  | 'reliability'
  | 'maintenance'
  | 'compliance'
  | 'process'
  | 'delivery'
  | 'faq'

export type WikiArticle = {
  id: string
  category: WikiCategory
  title: Localized
  summary: Localized
  tags: Localized<string[]>
  body: Localized<string[]>
}

export const wikiIntro = {
  title: { 'zh-TW': '工業外觀檢查知識庫', ja: '産業外観検査ナレッジ', en: 'Industrial visual inspection wiki' },
  lead: {
    'zh-TW':
      '給現場導入與日常維運使用的實務筆記，涵蓋光學、Engine v2.6.0 嚴格度校正、免獨立 GPU 的 OpenVINO 檢查、驗收、Fail-Safe、離線維運、ISO 追溯、PLC / Modbus TCP、OPC-UA、MES 暫存轉送、條碼序號追溯、SPC 漂移預警、品種版本回滾、三班交接，以及多工位同步檢查、缺陷 Pareto、熱力圖疊加與 Pilot SOP／FAT-SAT。可用關鍵字搜尋，並以分類標籤篩選。',
    ja: '導入と日常運用のための実務メモです。光学、Engine v2.6.0 の厳格度校正、専用 GPU 不要の OpenVINO 検査、受入、Fail-Safe、オフライン保守、ISO トレーサビリティ、PLC / Modbus TCP、OPC-UA、MES 蓄積転送、バーコード／シリアル追跡、SPC ドリフト早期警報、品種バージョンのロールバック、3 交代引き継ぎに加え、複数ステーション同期検査、欠陥 Pareto、ヒートマップ重ね表示、Pilot SOP／FAT-SAT を扱い、キーワード検索と分類タグで絞り込めます。',
    en: 'Practical notes for rollout and daily operation, including optics, Engine v2.6.0 strictness calibration, GPU-free OpenVINO inspection, acceptance, Fail-Safe, air-gapped maintenance, ISO traceability, PLC / Modbus TCP, OPC-UA, MES store-and-forward, barcode / serial tracing, SPC drift early warning, recipe rollback, 3-shift handover, plus multi-station synchronized inspection, defect Pareto, heatmap overlay, and Pilot SOP / FAT-SAT. Search by keyword and filter by category tags.',
  },
}

export const wikiCategories: Array<{ id: WikiCategory | 'all'; label: Localized }> = [
  { id: 'all', label: { 'zh-TW': '全部', ja: 'すべて', en: 'All' } },
  { id: 'lighting', label: { 'zh-TW': '光源與反光', ja: '照明と反射', en: 'Lighting and glare' } },
  { id: 'camera', label: { 'zh-TW': '相機與鏡頭', ja: 'カメラとレンズ', en: 'Camera and lens' } },
  { id: 'samples', label: { 'zh-TW': '樣本與擴增', ja: 'サンプルと水増し', en: 'Samples and augmentation' } },
  { id: 'tuning', label: { 'zh-TW': '嚴格度與補學', ja: '厳格度と補習', en: 'Strictness and re-learn' } },
  { id: 'plc', label: { 'zh-TW': 'PLC 與離線部署', ja: 'PLC とオフライン', en: 'PLC and offline deploy' } },
  { id: 'integration', label: { 'zh-TW': '工廠系統整合', ja: '工場システム連携', en: 'Factory system integration' } },
  { id: 'acceptance', label: { 'zh-TW': '工廠驗收', ja: '工場受入', en: 'Factory acceptance' } },
  { id: 'reliability', label: { 'zh-TW': '產線可靠度', ja: 'ライン信頼性', en: 'Line reliability' } },
  { id: 'maintenance', label: { 'zh-TW': '離線維運', ja: 'オフライン保守', en: 'Air-gapped maintenance' } },
  { id: 'compliance', label: { 'zh-TW': 'ISO 追溯', ja: 'ISO トレーサビリティ', en: 'ISO traceability' } },
  { id: 'process', label: { 'zh-TW': '製程管制與交接', ja: '工程管理と引き継ぎ', en: 'Process control and handover' } },
  { id: 'delivery', label: { 'zh-TW': '商用導入與交付', ja: '商用導入と納入', en: 'Commercial rollout and delivery' } },
  { id: 'faq', label: { 'zh-TW': '疑難排解', ja: 'トラブルシュート', en: 'Troubleshooting' } },
]

export const wikiArticles: WikiArticle[] = [
  {
    id: 'lighting-glare',
    category: 'lighting',
    title: {
      'zh-TW': '製造零件的打光與反光抑制',
      ja: '製造部品の照明と反射抑制',
      en: 'Lighting and glare control for manufactured parts',
    },
    summary: {
      'zh-TW': '現場誤判多半來自反光、陰影與日光燈頻閃，而不是 AI 本身。',
      ja: '現場の誤判定の多くは AI そのものではなく、反射・影・蛍光灯フリッカが原因です。',
      en: 'Most shop-floor misses come from glare, shadows, and fluorescent flicker, not from the model itself.',
    },
    tags: {
      'zh-TW': ['環形光', '圓頂光', '同軸光', '頻閃'],
      ja: ['リング照明', 'ドーム', '同軸', 'フリッカ'],
      en: ['ring light', 'dome', 'coaxial', 'flicker'],
    },
    body: {
      'zh-TW': [
        '一般 PCB、塑膠射出件與包裝印字，可先用高演色白光環形 LED（建議 CRI > 90、附擴散片）均勻照亮視野中央。',
        '亮面金屬、電鍍件、鋁箔袋與弧面瓶身容易出現鏡面亮斑。改用無影圓頂漫射光，讓刮傷與印字從反白中浮現。',
        '平面刮傷、毛邊與凹凸鋼印適合低角度掠射光：平整處偏暗，缺陷邊緣發亮。鏡面玻璃或深孔特徵可評估同軸光。',
        '請使用 24V 定電流光源，避免 AC 日光燈 50/60 Hz 造成畫面忽明忽暗。窗邊工位建議加遮光罩，讓日夜班亮度一致。',
        '光學健康條若顯示反光過曝高於 8%，先調燈角或加柔光，再考慮提高嚴格度。先把光學做穩，再談演算法。',
      ],
      ja: [
        '一般的な PCB、樹脂成形品、包装印字は、高演色の白色リング LED（CRI > 90、拡散板付き）で視野中央を均一に照らすところから始めます。',
        '光沢金属、メッキ、アルミ袋、曲面ボトルは鏡面ハイライトが出やすいです。無影ドーム拡散光に替えると、キズや印字が白飛びから現れます。',
        '平面キズ、バリ、凹凸刻印には低角度の斜光が有効です。平坦部は暗く、欠陥エッジが光ります。鏡面ガラスや深穴は同軸光を検討します。',
        '24V 定電流照明を使い、AC 蛍光灯の 50/60 Hz による明滅を避けます。窓際は遮光カバーで昼夜の明るさを揃えます。',
        '光学ヘルスバーのハレーションが 8% を超えたら、まず照明角度か拡散を直し、その後に厳格度を触ります。光学を安定させてからアルゴリズムです。',
      ],
      en: [
        'For typical PCBs, moulded plastics, and pack print, start with a high-CRI white ring LED (CRI > 90, with a diffuser) that lights the centre of the field evenly.',
        'Polished metal, plated parts, foil pouches, and curved bottles create specular hotspots. A shadowless dome brings scratches and print back out of the glare.',
        'Low-angle light suits flat scratches, burrs, and raised stamps: flats go dark and defect edges glint. Consider coaxial light for mirror glass or deep holes.',
        'Use 24 V constant-current lighting so 50/60 Hz fluorescent flicker does not pulse the image. Add a shroud at window stations so day and night shifts match.',
        'If the optical health bar shows glare above 8%, fix angle or diffusion before raising strictness. Stabilise optics first, then tune the model.',
      ],
    },
  },
  {
    id: 'camera-health',
    category: 'camera',
    title: {
      'zh-TW': '相機與鏡頭選型，以及光學健康條判讀',
      ja: 'カメラ・レンズ選定と光学ヘルスバーの読み方',
      en: 'Camera and lens selection, and reading the optical health bar',
    },
    summary: {
      'zh-TW': '4K USB 或 RTSP 都能起步；產線移動工件優先全域快門。',
      ja: '4K USB でも RTSP でも開始できます。移動ワークのラインはグローバルシャッタを優先します。',
      en: 'You can start with 4K USB or RTSP; moving line parts should prefer a global shutter.',
    },
    tags: {
      'zh-TW': ['4K', 'USB', 'RTSP', '健康條'],
      ja: ['4K', 'USB', 'RTSP', 'ヘルスバー'],
      en: ['4K', 'USB', 'RTSP', 'health bar'],
    },
    body: {
      'zh-TW': [
        '桌上型試做可用一般 USB 攝影機。正式產線建議 USB 3.0 4K 全域快門工業相機，避免輸送帶移動造成果凍變形與拖影。',
        '需要同時看清微小條碼與細小效期字時，解析度不足會讓後續 TEXT 檢查先天吃虧。RTSP 網路攝影機可用於固定工位，但要注意壓縮失真與延遲。',
        '鏡頭優先低畸變 C-mount。對焦完成後鎖定焦距，避免人員靠近時自動對焦重新拉風箱。',
        '光學健康條三欄：亮度應為綠色適中；反光過曝宜低於 8%；對焦清晰度應為綠色清晰。任一欄異常時先修光學，不要先改 AI 嚴格度。',
        '工作距離改變、換鏡頭或移動機架後，請重跑 A4 校正，確認 px/mm、畸變與垂直度仍在可接受範圍。',
      ],
      ja: [
        '卓上検証は一般的な USB カメラでも始められます。本番ラインでは USB 3.0 4K グローバルシャッタ産業カメラを推奨し、搬送中のローリングシャッタ歪みとブレを避けます。',
        '微細バーコードと小さな賞味期限を同時に見る場合、解像度不足は TEXT 検査の前提を崩します。固定ステーションでは RTSP も使えますが、圧縮劣化と遅延に注意します。',
        'レンズは低歪み C マウントを優先します。ピント合わせ後は固定し、人が近づいたときに AF が再動作しないようにします。',
        '光学ヘルスバーは 3 項目です。明るさは緑の適正、ハレーションは 8% 未満、ピントは緑の鮮明。どれかが外れたら AI 厳格度より先に光学を直します。',
        '作動距離の変更、レンズ交換、架台移動のあとは A4 校正を再実行し、px/mm、歪み、垂直度が許容範囲か確認します。',
      ],
      en: [
        'A regular USB webcam is enough for a bench trial. Production lines should prefer a USB 3.0 4K global-shutter industrial camera so moving belts do not smear or skew the frame.',
        'If you must read tiny barcodes and date codes in the same view, low resolution handicaps TEXT inspection from the start. RTSP cameras can serve fixed stations, but watch compression and latency.',
        'Prefer a low-distortion C-mount lens. Lock focus after setup so autofocus does not hunt when an operator reaches in.',
        'The optical health bar has three fields: brightness should be green/OK, glare should stay under 8%, and focus should be green/sharp. Fix optics before touching AI strictness.',
        'After changing working distance, lens, or stand position, rerun A4 calibration and confirm px/mm, distortion, and tilt are still acceptable.',
      ],
    },
  },
  {
    id: 'ok-samples',
    category: 'samples',
    title: {
      'zh-TW': 'OK/NG 樣本收集與資料擴增實務',
      ja: 'OK/NG サンプル収集と水増しの実務',
      en: 'OK/NG sample collection and augmentation practice',
    },
    summary: {
      'zh-TW': '起步只需要良品；擴增用來包容合理的現場變異，不是取代打光。',
      ja: '開始に必要なのは良品だけです。水増しは妥当な現場ばらつきを許容するためのもので、照明の代わりにはなりません。',
      en: 'You only need OK parts to start. Augmentation covers reasonable shop variation; it does not replace lighting.',
    },
    tags: {
      'zh-TW': ['良品', '不良品', '擴增', '9倍'],
      ja: ['良品', '不良', '水増し', '9倍'],
      en: ['OK', 'NG', 'augmentation', '9x'],
    },
    body: {
      'zh-TW': [
        '建立新品種時只拍良品。建議 8–15 張，涵蓋允許的輕微位移、旋轉與批次色差，但不要把真正不良品混進良品集。',
        '每拍一張可將工件平移 2–3 mm。若治具定位很穩，仍保留少量自然變異，避免模型只記得單一姿勢。',
        '標準 9 倍自動擴增會模擬輕微位移與明暗變化。它不能挽救嚴重過曝、失焦或背景雜物入鏡。',
        'NG 樣本主要用於 Step 4 試測與嚴格度確認，以及後續一鍵補學。請把典型刮傷、缺件、髒污、混料各留幾張，作為驗收依據。',
        '換模、換料或換供應商後，若良品外觀基準改變，應重新收集 OK 樣本並再學習，而不是只把嚴格度一路放寬。',
      ],
      ja: [
        '新品種では良品だけを撮影します。8〜15 枚を目安に、許容されるわずかな位置ずれ、回転、ロット色差を含めますが、本物の不良を良品セットへ混ぜないでください。',
        '1 枚ごとに 2〜3 mm ずらします。治具位置が安定していても、単一姿勢だけを覚えないよう少量の自然ばらつきを残します。',
        '標準 9 倍の自動水増しは、わずかな位置と明るさの変化を模擬します。強い白飛び、ピンぼけ、背景の異物までは救えません。',
        'NG サンプルは Step 4 の試検と厳格度確認、その後のワンクリック補習に使います。代表的なキズ、欠品、汚れ、混入を数枚ずつ残し、受入基準にします。',
        '金型、材料、サプライヤが変わり良品外観の基準が変わったら、厳格度を緩めるだけでなく OK を取り直して再学習します。',
      ],
      en: [
        'When creating a recipe, photograph OK parts only. Aim for 8–15 images covering allowed shift, rotation, and lot colour, and never mix true defects into the OK set.',
        'Shift the part 2–3 mm between shots. Even with a stable fixture, keep a little natural variation so the model does not memorise one pose.',
        'Standard 9× augmentation simulates small pose and brightness changes. It cannot rescue heavy glare, defocus, or clutter in the background.',
        'Keep NG samples for Step 4 trials, strictness sign-off, and later one-click re-learn. Save a few typical scratches, missing features, dirt, and mix-ups as acceptance evidence.',
        'If a tool, material, or supplier change alters the OK appearance, recapture OK samples and retrain instead of only loosening strictness.',
      ],
    },
  },
  {
    id: 'strictness-relearn',
    category: 'tuning',
    title: {
      'zh-TW': '嚴格度調整與一鍵補學',
      ja: '厳格度の調整とワンクリック補習',
      en: 'Strictness tuning and one-click re-learn',
    },
    summary: {
      'zh-TW': '滑桿處理整體寬嚴；補學處理「這一張被看錯」的個案。',
      ja: 'スライダーは全体の厳しさ、補習は「この 1 枚の見誤り」を扱います。',
      en: 'The slider sets overall strictness; re-learn fixes a specific mis-seen image.',
    },
    tags: {
      'zh-TW': ['嚴格度', '補學', '誤報', '漏檢'],
      ja: ['厳格度', '補習', '過検出', '見逃し'],
      en: ['strictness', 'relearn', 'false call', 'escape'],
    },
    body: {
      'zh-TW': [
        '嚴格度往左較寬鬆，誤報下降，但極細刮傷可能漏檢；往右較嚴格，細微缺陷較容易被標成 NG。請用真實 OK 與 NG 來回試測後再儲存。',
        '若只有少數良品因油漬反光或擺放差異被誤判，優先用檢查紀錄中的一鍵補學：選正確標籤，加入該照片並立刻重新學習。',
        '補學適合修正個案，不適合掩蓋系統性光學問題。若同一位置每天都誤報，先檢查燈、治具與 ROI 是否框到背景。',
        '調整嚴格度或補學後，用原先的 NG 樣品再跑一輪，確認沒有把該抓的缺陷一起放掉。',
        '重大製程變更後，建議重新學習品種，而不是在舊模型上無限補學。',
      ],
      ja: [
        '厳格度を左へ動かすと過検出は減りますが、微細キズを見逃しやすくなります。右へ動かすと細かな欠陥が NG になりやすくなります。実物の OK と NG で往復確認してから保存します。',
        '油膜の反射や置き方の差で少数の良品だけが誤判定される場合は、検査履歴のワンクリック補習を優先します。正しいラベルを選び、その画像を追加してすぐ再学習します。',
        '補習は個別修正向けで、系統的な光学問題を隠す用途ではありません。同じ場所が毎日誤報するなら、照明、治具、ROI が背景を含んでいないかを先に見ます。',
        '厳格度変更や補習のあとは、元の NG 見本をもう一度流し、拾うべき欠陥まで見逃していないか確認します。',
        '大きな工程変更のあとは、古いモデルへ補習を重ねるより品種を学習し直すことを推奨します。',
      ],
      en: [
        'Moving strictness left reduces false calls but may miss fine scratches; moving right makes small defects more likely to NG. Trial real OK and NG parts before saving.',
        'If only a few OK parts fail because of oil glare or placement, use one-click re-learn from History: choose the true label, add that photo, and retrain immediately.',
        'Re-learn is for specific cases, not for hiding a systematic optical problem. If the same spot false-calls every day, inspect lighting, fixture, and whether the ROI includes background.',
        'After a strictness change or re-learn, rerun the original NG samples and confirm required defects are still caught.',
        'After a major process change, retrain the recipe instead of endlessly patching an old model.',
      ],
    },
  },
  {
    id: 'kensaeye-bench-strictness',
    category: 'tuning',
    title: {
      'zh-TW': '用 kensaeye-bench 選定每產品嚴格度',
      ja: 'kensaeye-bench で品種ごとの厳格度を選ぶ',
      en: 'Choosing per-product strictness with kensaeye-bench',
    },
    summary: {
      'zh-TW': '預設 50 可先上線；若要 0% 漏檢，公開掃描點為 bottle 40、metal_nut 70、transistor 80。',
      ja: '初期値 50 から開始できます。見逃し 0% が必要な場合、公開スイープ点は bottle 40、metal_nut 70、transistor 80 です。',
      en: 'Default 50 is a starting point; for 0% miss, the public sweep points are bottle 40, metal_nut 70, and transistor 80.',
    },
    tags: {
      'zh-TW': ['嚴格度', 'kensaeye-bench', 'Engine v2.6.0', '驗收', 'MVTec AD'],
      ja: ['厳格度', 'kensaeye-bench', 'Engine v2.6.0', '受入', 'MVTec AD'],
      en: ['strictness', 'kensaeye-bench', 'Engine v2.6.0', 'acceptance', 'MVTec AD'],
    },
    body: {
      'zh-TW': [
        '嚴格度是每產品設定，不是全廠共用一個數字。先用獨立 OK／NG 測試集跑 kensaeye-bench，檢視漏檢率、誤殺率與嚴格度掃描，再儲存該品種門檻。',
        '可從預設嚴格度 50 開始。公開 MVTec AD 實機基準（Powered by BSeq™）在此設定下：bottle（900×900）96.0%（漏檢 0%，誤殺 10%）、transistor（1024×1024）89.58%（漏檢 10.71%，誤殺 10%）、metal_nut（700×700，自由旋轉）88.0%（漏檢 13.33%，誤殺 10%）。',
        '若要三類皆 0% 漏檢，公開最佳嚴格度掃描為：bottle s=40 達 98.0%（誤殺 5%）、transistor s=80 達 91.67%（誤殺 20%）、metal_nut s=70 達 96.0%（誤殺 10%）。',
        '這些數字是公開工業資料集參考值，每類 30 張良品訓練，測試機為 Intel Core Ultra 9 185H、僅 CPU、OpenVINO ResNet18 單一骨幹、kensaeye-bench -compare-bseq。實際量產準確率取決於打光、光學與每產品嚴格度校正。',
        '選定門檻時先滿足客戶漏檢上限，再把誤殺控制在可接受範圍。光學或材料變更後重跑同一套測試，不要只憑目視抽樣。',
      ],
      ja: [
        '厳格度は品種ごとの設定であり、工場全体で一つの数字を使い回しません。まず独立した OK／NG テストセットで kensaeye-bench を実行し、見逃し率、過検出率、厳格度スイープを確認してから、その品種のしきい値を保存します。',
        '初期厳格度 50 から始められます。公開 MVTec AD 実機ベンチマーク（Powered by BSeq™）では、bottle（900×900）96.0%（見逃し 0%、過検出 10%）、transistor（1024×1024）89.58%（見逃し 10.71%、過検出 10%）、metal_nut（700×700、自由回転）88.0%（見逃し 13.33%、過検出 10%）です。',
        '3 カテゴリとも見逃し 0% にする場合、公開の最適厳格度スイープは bottle s=40 で 98.0%（過検出 5%）、transistor s=80 で 91.67%（過検出 20%）、metal_nut s=70 で 96.0%（過検出 10%）です。',
        'これらの数字は公開産業データセットの参照値で、カテゴリあたり良品 30 枚で学習し、試験機は Intel Core Ultra 9 185H、CPU のみ、OpenVINO ResNet18 単一バックボーン、kensaeye-bench -compare-bseq です。実際の量産精度は照明、光学、品種ごとの厳格度校正に依存します。',
        'しきい値はまず顧客の見逃し上限を満たし、過検出を許容範囲に収めます。光学や材料が変わったら同じ試験を再実行し、目視抜き取りだけで判断しないでください。',
      ],
      en: [
        'Strictness is a per-product setting, not one number for the whole plant. Run kensaeye-bench on independent OK / NG sets, review miss rate, false reject rate, and the strictness sweep, then save that recipe threshold.',
        'Start at default strictness 50. On the public MVTec AD real-hardware benchmark (Powered by BSeq™) this setting is bottle (900×900) 96.0% (0% miss, 10% FRR), transistor (1024×1024) 89.58% (10.71% miss, 10% FRR), and metal_nut (700×700, freely rotated) 88.0% (13.33% miss, 10% FRR).',
        'For 0% miss on all three categories, the public optimal sweep is bottle s=40 at 98.0% (5% FRR), transistor s=80 at 91.67% (20% FRR), and metal_nut s=70 at 96.0% (10% FRR).',
        'These figures are public industrial dataset reference values, trained with 30 OK samples per category on an Intel Core Ultra 9 185H, CPU-only, OpenVINO ResNet18 single backbone, kensaeye-bench -compare-bseq. Actual production accuracy depends on lighting, optics, and per-product strictness calibration.',
        'When picking a threshold, first meet the customer miss-rate limit, then keep false rejects inside the allowed band. After an optics or material change, rerun the same sets instead of relying on a visual spot check.',
      ],
    },
  },
  {
    id: 'cpu-openvino-bseq',
    category: 'faq',
    title: {
      'zh-TW': '為什麼 KensaEye 不必獨立顯示卡也能跑得快',
      ja: 'KensaEye が専用 GPU なしでも速い理由',
      en: 'Why KensaEye runs fast without a discrete GPU',
    },
    summary: {
      'zh-TW': 'Engine v2.6.0 以 OpenVINO ResNet18 在 CPU 上檢查，並以 Powered by BSeq™ 加快前處理、提升細微缺陷敏感度。',
      ja: 'Engine v2.6.0 は OpenVINO ResNet18 で CPU 検査し、Powered by BSeq™ が前処理を高速化して微細欠陥の感度を高めます。',
      en: 'Engine v2.6.0 inspects on CPU with OpenVINO ResNet18, and Powered by BSeq™ speeds pre-processing while keeping fine-defect sensitivity.',
    },
    tags: {
      'zh-TW': ['OpenVINO', 'CPU', 'BSeq™', 'Engine v2.6.0', '免 GPU'],
      ja: ['OpenVINO', 'CPU', 'BSeq™', 'Engine v2.6.0', 'GPU 不要'],
      en: ['OpenVINO', 'CPU', 'BSeq™', 'Engine v2.6.0', 'no GPU'],
    },
    body: {
      'zh-TW': [
        'KensaEye Engine v2.6.0 使用 OpenVINO ResNet18 單一骨幹在 CPU 上檢查。推論可在現代 x64／Intel Core Ultra CPU 上完成，不必加裝 NVIDIA 獨立顯示卡。自由旋轉 0°–360° 的工件會先轉回標準姿態再檢查，且不做鏡像翻轉。',
        '安裝包內建 models\\kensaeye_backbone.onnx（約 11 MB）。系統會自動使用 CPU 或 Intel GPU 加速；若 OpenVINO 無法啟用，則改走純 Go 備援。',
        'Powered by BSeq™ 加快 CPU 前處理並提升細微缺陷敏感度。公開說明只描述這項商業價值，不含內部實作。',
        '公開 MVTec AD 實機基準（Intel Core Ultra 9 185H、僅 CPU、OpenVINO ResNet18 單一骨幹、kensaeye-bench -compare-bseq、每類 30 張良品）顯示：僅良品學習約 7.9–10.7 秒；Powered by BSeq™ 的中位延遲約 70–93 ms，準確率與 v2.5 相同，中位延遲相同或更快。',
        '若現場覺得變慢，先確認光學健康、相機解析度與是否誤開過多工位，再用 kensaeye-bench 查看該品種的 CPU P50／P95／P99。公開基準不能取代現場量測。',
      ],
      ja: [
        'KensaEye Engine v2.6.0 は OpenVINO ResNet18 単一バックボーンで CPU 検査します。推論は現行の x64／Intel Core Ultra CPU で完結し、NVIDIA 専用 GPU は不要です。0°–360° で自由回転したワークは、鏡像反転せずに基準姿勢へ戻してから検査します。',
        'インストール一式に models\\kensaeye_backbone.onnx（約 11 MB）が含まれます。CPU または Intel GPU 加速を自動選択し、OpenVINO を使えない場合は純 Go のフォールバックへ切り替わります。',
        'Powered by BSeq™ は CPU 前処理を高速化し、微細欠陥の感度を高めます。公開説明はこの商業価値に留め、内部実装は含みません。',
        '公開 MVTec AD 実機ベンチマーク（Intel Core Ultra 9 185H、CPU のみ、OpenVINO ResNet18 単一バックボーン、kensaeye-bench -compare-bseq、カテゴリあたり良品 30 枚）では、良品のみ学習は約 7.9–10.7 秒、Powered by BSeq™ の中央値レイテンシは約 70–93 ms で、精度は v2.5 と同じで、中央値レイテンシは同等またはより高速です。',
        '現場で遅く感じる場合は、まず光学ヘルス、カメラ解像度、ステーションの開き過ぎを確認し、kensaeye-bench でその品種の CPU P50／P95／P99 を見ます。公開ベンチマークは現場測定の代わりにはなりません。',
      ],
      en: [
        'KensaEye Engine v2.6.0 inspects on CPU with an OpenVINO ResNet18 single backbone. Inference completes on modern x64 / Intel Core Ultra CPUs, with no NVIDIA discrete GPU required. Freely rotated 0°–360° parts are derotated to a canonical pose before inspection, without mirror-flipping.',
        'The package bundles models\\kensaeye_backbone.onnx (about 11 MB). The runtime automatically uses CPU or Intel GPU acceleration, and falls back to the pure-Go path if OpenVINO cannot start.',
        'Powered by BSeq™ speeds CPU pre-processing and keeps fine-defect sensitivity. Public notes describe this commercial value only and omit internal implementation.',
        'Public MVTec AD real-hardware benchmarks (Intel Core Ultra 9 185H, CPU-only, OpenVINO ResNet18 single backbone, kensaeye-bench -compare-bseq, 30 OK training samples per category) show OK-only learning in about 7.9–10.7 seconds and Powered by BSeq™ median latency of about 70–93 ms, with accuracy unchanged versus v2.5 and median latency equal or faster.',
        'If the line feels slow, first check optical health, camera resolution, and whether too many stations are open, then use kensaeye-bench to read that recipe’s CPU P50 / P95 / P99. Public benchmarks do not replace a shop-floor measurement.',
      ],
    },
  },
  {
    id: 'plc-offline',
    category: 'plc',
    title: {
      'zh-TW': 'PLC 觸發、NG 剔除與工廠離線部署',
      ja: 'PLC トリガ、NG 排出、工場オフライン導入',
      en: 'PLC trigger, NG reject, and offline factory deployment',
    },
    summary: {
      'zh-TW': '外部觸發必須帶權杖；產線 I/O 屬 Pro 授權範圍。',
      ja: '外部トリガにはトークンが必須です。ライン I/O は Pro ライセンス範囲です。',
      en: 'External triggers must carry a token; line I/O belongs to the Pro license.',
    },
    tags: {
      'zh-TW': ['PLC', '觸發', '剔除', '離線'],
      ja: ['PLC', 'トリガ', '排出', 'オフライン'],
      en: ['PLC', 'trigger', 'reject', 'offline'],
    },
    body: {
      'zh-TW': [
        '人工站可用腳踏開關；輸送帶可用光電感測器。無論硬體觸發或 HTTP 觸發，都應在工件停穩或快門時機正確時拍照。',
        '呼叫 POST /api/v2/aoi/trigger 時必須附上 Authorization: Bearer 權杖。權杖外洩等同允許他人觸發檢查，請定期輪替。',
        'KensaEye Pro 可將結果寫入三菱 SLMP、Omron FINS 或 Modbus TCP。Modbus 可選 Client 或 Server，並對應 Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連續 NG 停線位元與 Heartbeat。NG 剔除、燈塔與蜂鳴器應走獨立安全回路，避免只靠畫面顏色。',
        '工廠若無外網，將軟體、授權、品種備份與校正紙一併離線攜入。檢查與學習都在本機完成，不依賴雲端推論。',
        '上線前用自我檢測與少量實物跑通：觸發 → 拍照 → OK/NG → PLC 或通知 → 紀錄可追溯。',
      ],
      ja: [
        '人手ステーションはフットスイッチ、コンベヤは光電センサが使えます。ハードでも HTTP でも、ワークが安定したタイミングで撮像します。',
        'POST /api/v2/aoi/trigger には Authorization: Bearer トークンが必須です。漏えいは第三者が検査を起動できることを意味するため、定期的に更新します。',
        'KensaEye Pro は結果を三菱 SLMP、オムロン FINS、Modbus TCP へ書けます。Modbus は Client または Server を選び、Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連続 NG 停止ビット、Heartbeat を対応付けます。NG 排出、タワー灯、ブザーは画面色だけに頼らず、独立した安全回路で扱います。',
        '外部ネットがない工場では、ソフト、ライセンス、品種バックアップ、校正紙をオフラインで持ち込みます。検査も学習もローカルで完結し、クラウド推論は不要です。',
        '本番前にセルフテストと少数の実物で、トリガ → 撮像 → OK/NG → PLC または通知 → 履歴追跡まで通します。',
      ],
      en: [
        'Manual stations can use a foot switch; conveyors can use a photoelectric sensor. Whether the trigger is hardware or HTTP, capture when the part is settled or the shutter timing is correct.',
        'POST /api/v2/aoi/trigger must include an Authorization: Bearer token. A leaked token lets others fire inspections, so rotate it on a schedule.',
        'KensaEye Pro can write results to Mitsubishi SLMP, Omron FINS, or Modbus TCP. Modbus can run as Client or Server and maps Trigger, Ready, Busy, OK/NG, Result Code, Fail-Safe (result_code=3), the consecutive-NG stop-line bit, and Heartbeat. NG reject, tower lights, and buzzers should follow an independent safety circuit, not screen colour alone.',
        'If the plant has no internet, carry software, license, recipe backups, and the calibration sheet in offline. Inspection and training stay local; cloud inference is not required.',
        'Before go-live, run self-test plus a few real parts through trigger → capture → OK/NG → PLC or notify → traceable history.',
      ],
    },
  },
  {
    id: 'faq-camera',
    category: 'faq',
    title: {
      'zh-TW': '攝影機打不開或畫面全黑',
      ja: 'カメラが開かない、画面が真っ黒',
      en: 'Camera will not open or the image is black',
    },
    summary: {
      'zh-TW': '先查占用、權限、線材與曝光，再重啟擷取。',
      ja: '占有、権限、ケーブル、露出を確認してから取り込みを再開します。',
      en: 'Check occupancy, permissions, cabling, and exposure before restarting capture.',
    },
    tags: {
      'zh-TW': ['FAQ', '相機', '黑畫面'],
      ja: ['FAQ', 'カメラ', '黒画面'],
      en: ['FAQ', 'camera', 'black frame'],
    },
    body: {
      'zh-TW': [
        '確認沒有其他會議軟體或舊的檢查程式占用同一支 USB 攝影機。',
        '更換 USB 3.0 埠與線材，避免經過無供電 HUB。工業相機請核對驅動與供電。',
        '若畫面全黑，檢查鏡頭蓋、光源是否開啟、曝光是否過低。健康條亮度若極低，先補光。',
        '仍失敗時重新啟動 KensaEye，並在設備設定重新選擇相機來源。',
      ],
      ja: [
        '会議ソフトや旧検査アプリが同じ USB カメラを占有していないか確認します。',
        'USB 3.0 ポートとケーブルを替え、バスパワー不足のハブを避けます。産業カメラはドライバと電源を確認します。',
        '画面が真っ黒なら、レンズキャップ、照明の点灯、露出不足を見ます。ヘルスバーの明るさが極端に低ければ先に補光します。',
        'それでも失敗する場合は KensaEye を再起動し、機器設定でカメラ入力を選び直します。',
      ],
      en: [
        'Make sure no meeting app or older inspection tool is holding the same USB camera.',
        'Try another USB 3.0 port and cable, and avoid unpowered hubs. For industrial cameras, verify driver and power.',
        'If the frame is black, check the lens cap, whether lights are on, and whether exposure is too low. If the health-bar brightness is extremely low, add light first.',
        'If it still fails, restart KensaEye and reselect the camera source in Device Settings.',
      ],
    },
  },
  {
    id: 'faq-login',
    category: 'faq',
    title: {
      'zh-TW': '找不到初始密碼或無法登入',
      ja: '初期パスワードが見つからない、ログインできない',
      en: 'Initial password missing or login fails',
    },
    summary: {
      'zh-TW': '初始密碼只在首次啟動時寫入本機檔案，不是固定字串。',
      ja: '初期パスワードは初回起動時にローカルファイルへ書かれるだけで、固定文字列ではありません。',
      en: 'The initial password is written to a local file on first run; it is not a fixed string.',
    },
    tags: {
      'zh-TW': ['FAQ', '登入', '密碼'],
      ja: ['FAQ', 'ログイン', 'パスワード'],
      en: ['FAQ', 'login', 'password'],
    },
    body: {
      'zh-TW': [
        '開啟安裝目錄下的 data/initial_admin_password.txt，使用其中的隨機密碼搭配帳號 admin。',
        '若檔案已被刪除且密碼已變更，請使用現行管理員密碼。不要嘗試任何文件中過期的固定密碼。',
        '連續失敗時確認鍵盤輸入法與大小寫。仍無法進入時，依支援頁程序由授權窗口協助重設，勿把資料目錄公開上傳。',
      ],
      ja: [
        'インストール先の data/initial_admin_password.txt を開き、記載されたランダムパスワードとユーザー名 admin を使います。',
        'ファイルが削除済みでパスワード変更後なら、現行の管理者パスワードを使います。文書に残る古い固定パスワードは使わないでください。',
        '連続失敗時は入力モードと大文字小文字を確認します。入れない場合はサポート手順に従い、データフォルダを公開アップロードしないでください。',
      ],
      en: [
        'Open data/initial_admin_password.txt in the install folder and sign in as admin with the random password stored there.',
        'If the file was removed after a password change, use the current administrator password. Do not try any outdated fixed password from older drafts.',
        'After repeated failures, check IME and caps lock. If you still cannot enter, follow the Support reset path and do not upload the data folder publicly.',
      ],
    },
  },
  {
    id: 'faq-false-ng',
    category: 'faq',
    title: {
      'zh-TW': '良品一直被判 NG',
      ja: '良品が繰り返し NG になる',
      en: 'OK parts keep failing as NG',
    },
    summary: {
      'zh-TW': '先看反光、ROI 與樣本是否含不良，再調嚴格度或補學。',
      ja: '反射、ROI、サンプル混入を先に見てから、厳格度や補習を触ります。',
      en: 'Check glare, ROI, and sample mix-ups before changing strictness or re-learning.',
    },
    tags: {
      'zh-TW': ['FAQ', '誤報', 'NG'],
      ja: ['FAQ', '過検出', 'NG'],
      en: ['FAQ', 'false NG', 'overkill'],
    },
    body: {
      'zh-TW': [
        '查看熱力圖是否集中在反光點、治具邊緣或背景文字。若是，先修光源與 ROI。',
        '確認訓練集沒有混入 NG，且拍攝時的亮度與上線時接近。',
        '光學穩定後，將嚴格度略向左調，或對誤判照片做一鍵補學。',
        '補學後用 NG 樣品複測，避免為了降低誤報而放走真不良。',
      ],
      ja: [
        'ヒートマップが反射点、治具エッジ、背景文字に集中していないか見ます。該当すれば照明と ROI を先に直します。',
        '学習セットに NG が混ざっていないか、撮像時の明るさが本番に近いかを確認します。',
        '光学が安定したら厳格度を少し左へ動かすか、誤判定画像をワンクリック補習します。',
        '補習後は NG 見本で再確認し、過検出低減のために真の不良まで逃さないようにします。',
      ],
      en: [
        'See whether the heatmap sits on glare, fixture edges, or background text. If so, fix lighting and ROI first.',
        'Confirm the training set contains no NG images and that capture brightness matches production.',
        'Once optics are stable, nudge strictness left or one-click re-learn the false-call photos.',
        'After re-learn, retest NG samples so reducing overkill does not let true defects escape.',
      ],
    },
  },
  {
    id: 'factory-acceptance',
    category: 'acceptance',
    title: {
      'zh-TW': '如何執行量化工廠驗收測試',
      ja: '定量的な工場受入試験の進め方',
      en: 'How to run a quantitative factory acceptance test',
    },
    summary: {
      'zh-TW': '規劃 OK/NG 樣本量、解讀漏檢率與誤殺率，並選定嚴格度門檻。',
      ja: 'OK/NG サンプル数を決め、見逃し率と過検出率を読み、厳格度しきい値を選びます。',
      en: 'Size the OK/NG sample sets, read miss rate versus false reject rate, and pick a strictness threshold.',
    },
    tags: {
      'zh-TW': ['驗收', '漏檢率', '誤殺率', '嚴格度', '樣本量'],
      ja: ['受入', '見逃し率', '過検出率', '厳格度', 'サンプル数'],
      en: ['acceptance', 'miss rate', 'false reject', 'strictness', 'sample size'],
    },
    body: {
      'zh-TW': [
        '驗收測試集要與訓練照片分開。OK 樣本應涵蓋允許的位移、色差與批次變異；NG 樣本應涵蓋客戶規格要攔截的缺陷類型，而不是只放極端不良。',
        '樣本量以風險決定：缺陷代價高、客訴成本高時，NG 樣本要更多且覆蓋更多缺陷型態。樣本太少時，漏檢率即使為 0 也不能代表量產穩定。',
        '漏檢率是 NG 被判成 OK 的比例，關係到流出風險；誤殺率是 OK 被判成 NG 的比例，關係到重工與產能。兩者通常互相牽制，不要只追求單一指標為零。',
        '用嚴格度掃描比較多個門檻。先滿足客戶漏檢上限，再在可接受的誤殺範圍內選擇較穩的門檻，並把結果寫進 HTML / PDF 驗收報告。',
        '驗收通過後凍結品種、嚴格度與光學條件。換燈、換鏡頭或換料後應重跑同一套 OK/NG 測試，而不是只憑目視抽樣。',
      ],
      ja: [
        '受入テストセットは学習写真と分けます。OK は許容される位置ずれ、色差、ロットばらつきを含め、NG は顧客仕様で止めるべき欠陥種別を含めます。極端な不良だけにしないでください。',
        'サンプル数はリスクで決めます。欠陥コストやクレーム費用が高いほど、NG を増やし欠陥型も広げます。数が少ないと、見逃し率 0 でも量産安定の証明にはなりません。',
        '見逃し率は NG を OK と判定した割合で流出リスク、過検出率は OK を NG と判定した割合で手直しと能力に関わります。片方だけをゼロにする運用は避けます。',
        '厳格度スイープで複数しきい値を比較します。まず顧客の見逃し上限を満たし、許容できる過検出の範囲で安定した値を選び、HTML / PDF 受入帳票へ残します。',
        '受入後は品種、厳格度、光学条件を凍結します。照明、レンズ、材料が変わったら、目視抜き取りだけでなく同じ OK/NG 試験を再実行します。',
      ],
      en: [
        'Keep the acceptance test sets separate from training photos. OK samples should cover allowed shift, colour, and lot variation; NG samples should cover the defect types the customer spec must catch, not only extreme failures.',
        'Sample size follows risk. Higher defect cost or complaint cost needs more NG images and more defect types. A tiny set can show a zero miss rate without proving production stability.',
        'Miss rate is the share of NG parts called OK and drives escape risk. False reject rate is the share of OK parts called NG and drives rework and throughput. The two usually trade off; do not chase a single zero in isolation.',
        'Use the strictness sweep to compare thresholds. First meet the customer miss-rate limit, then pick a stable threshold inside the allowed false-reject band, and record the result in the HTML / PDF acceptance report.',
        'After acceptance, freeze recipe, strictness, and optics. After a light, lens, or material change, rerun the same OK/NG sets instead of relying on a visual spot check.',
      ],
    },
  },
  {
    id: 'failsafe-line',
    category: 'reliability',
    title: {
      'zh-TW': '設計 Fail-Safe 產線：斷線、連續 NG 與 PLC 剔除',
      ja: 'Fail-Safe ライン設計：切断、連続 NG、PLC 排出',
      en: 'Designing a Fail-Safe production line: camera drop, consecutive NG, PLC reject',
    },
    summary: {
      'zh-TW': '未完成檢查的工件應被剔除；連續不良應停線並通知，而不是默默放行。',
      ja: '検査未完了のワークは排出し、連続不良は黙って流さず停止と通知を行います。',
      en: 'Unfinished parts should be rejected; consecutive defects should stop the line and notify, not pass quietly.',
    },
    tags: {
      'zh-TW': ['Fail-Safe', '相機斷線', '連續NG', 'PLC', '剔除'],
      ja: ['Fail-Safe', 'カメラ切断', '連続NG', 'PLC', '排出'],
      en: ['Fail-Safe', 'camera drop', 'consecutive NG', 'PLC', 'reject'],
    },
    body: {
      'zh-TW': [
        '相機斷線、取像失敗或判定超過 5000 ms 時，KensaEye 以 Fail-Safe NG 處理。產線邏輯必須把這類結果當成剔除，不可因為「沒看到畫面」就放行。',
        '看門狗會嘗試自動重連。重連完成前，輸送帶應維持剔除或停線，避免未檢查工件流入下工程。',
        '連續 NG 停線預設為連續 3 件。這通常代表光源偏移、治具跑位、混料或相機失焦，應通知工程師到場，而不是讓操作員一直按確認。',
        '警報可走 HTTP Webhook、LINE WORKS、Slack 或 Teams。離線工廠至少要有現場燈號／蜂鳴，對外通訊失敗時仍能停線。',
        'PLC 剔除配線請由電控人員依安全回路設計。OK 才能前進、NG 與 Fail-Safe NG 都剔除；通訊中斷時預設為安全側。',
      ],
      ja: [
        'カメラ切断、撮像失敗、判定 5000 ms 超過のとき、KensaEye は Fail-Safe NG とします。ライン論理はこの結果を排出とし、「画面が見えない」ことを理由に通過させないでください。',
        'ウォッチドッグは自動再接続を試みます。再接続が終わるまでコンベヤは排出または停止を維持し、未検査ワークを次工程へ流さないようにします。',
        '連続 NG 停止の初期値は連続 3 件です。照明ずれ、治具ずれ、混入、ピンぼけの兆候であることが多く、オペレータが確認を押し続けるのではなくエンジニアを呼びます。',
        'アラームは HTTP Webhook、LINE WORKS、Slack、Teams へ送れます。オフライン工場でも現場灯／ブザーを用意し、外部通知が失敗しても停止できるようにします。',
        'PLC 排出配線は電装担当が安全回路に合わせて設計します。OK のみ前進、NG と Fail-Safe NG は排出。通信断の既定は安全側です。',
      ],
      en: [
        'When the camera drops, capture fails, or judgment exceeds 5000 ms, KensaEye returns Fail-Safe NG. Line logic must reject that result; do not pass a part because the image was missing.',
        'Watchdog will try to auto-reconnect. Until reconnect succeeds, the conveyor should keep rejecting or stay stopped so unchecked parts do not enter the next process.',
        'Consecutive-NG stop-line defaults to 3 in a row. That pattern often means lighting drift, fixture shift, mix-up, or lost focus, so call an engineer instead of having the operator keep acknowledging.',
        'Alerts can go to HTTP Webhook, LINE WORKS, Slack, or Teams. Air-gapped plants still need a local lamp or buzzer so the line can stop if outbound notify fails.',
        'Have controls staff wire PLC reject to the safety circuit. Only OK advances; NG and Fail-Safe NG both reject. On communication loss, default to the safe side.',
      ],
    },
  },
  {
    id: 'airgap-maintenance',
    category: 'maintenance',
    title: {
      'zh-TW': '離線工廠維運：備份節奏、SHA-256 更新與支援包',
      ja: 'オフライン工場保守：バックアップ周期、SHA-256 更新、サポートバンドル',
      en: 'Air-gapped factory maintenance: backup cadence, SHA-256 updates, support bundle',
    },
    summary: {
      'zh-TW': '定期全系統備份、離線核對更新檔，並在不外流影像的前提下匯出支援資料。',
      ja: '定期の全体バックアップ、更新ファイルのオフライン照合、画像を外へ出さないサポート書き出し。',
      en: 'Keep a full-system backup cadence, verify offline updates, and export support data without shipping product images.',
    },
    tags: {
      'zh-TW': ['離線', '備份', 'SHA-256', '支援包', 'kensaeye-system.zip'],
      ja: ['オフライン', 'バックアップ', 'SHA-256', 'サポート', 'kensaeye-system.zip'],
      en: ['air-gap', 'backup', 'SHA-256', 'support bundle', 'kensaeye-system.zip'],
    },
    body: {
      'zh-TW': [
        '建議至少每週由管理員匯出 kensaeye-system.zip，重大品種變更或軟體更新前再加做一次。備份後核對 SHA-256，並把雜湊值與檔案分開存放。',
        '單一品種移機用 .kensaeye.zip；整機重建或換工控機用 kensaeye-system.zip。還原前先在備援機驗證，再切換正式站。Engine v2.6.0 的全系統還原不必重新啟動，且可在背景服務執行期間安全完成。',
        '離線更新時，在管制電腦下載安裝程式或免安裝包，用公布的 SHA-256 做預檢。雜湊不符就停止安裝，重新取得套件。',
        '需要原廠協助時，由管理員一鍵匯出 kensaeye-support.zip。此支援包會自動遮蔽權杖與密碼，並排除金鑰與客戶產品影像，仍請透過受控管道傳送。',
        '檢查影像與紀錄依保存政策清理。清理前確認 ISO 或客戶要求的最短保存天數，並保留對應的成績書與稽核 CSV。',
      ],
      ja: [
        '少なくとも週 1 回、管理者が kensaeye-system.zip を書き出し、大きな品種変更やソフト更新の前にも追加取得します。取得後に SHA-256 を照合し、ハッシュ値とファイルは分けて保管します。',
        '単一品種の移設は .kensaeye.zip、装置再構築や産業 PC 交換は kensaeye-system.zip を使います。復元前に予備機で検証してから本番へ切り替えます。Engine v2.6.0 のシステム全体復元は再起動不要で、バックグラウンドサービス稼働中でも安全です。',
        'オフライン更新では管理 PC でインストーラまたはポータブルを取得し、公開 SHA-256 で事前確認します。不一致なら導入を止め、パッケージを取り直します。',
        'メーカー支援が必要なときは、管理者がワンクリックで kensaeye-support.zip を書き出します。トークンとパスワードは自動でマスクされ、キーと顧客製品画像は除外されますが、受け渡しは管理された経路で行います。',
        '検査画像と履歴は保存方針に従って削除します。削除前に ISO や顧客が求める最短保存日数を確認し、対応する成績書と監査 CSV を残します。',
      ],
      en: [
        'Have an admin export kensaeye-system.zip at least weekly, and again before a major recipe change or software update. After export, verify SHA-256 and store the hash separately from the file.',
        'Use .kensaeye.zip to move one recipe; use kensaeye-system.zip to rebuild a station or replace an industrial PC. Validate restore on a spare machine before switching production. In Engine v2.6.0, full-system restore does not require a restart and is safe while background services are running.',
        'For an offline update, download the package on a controlled PC and pre-flight the published SHA-256. If the hash does not match, stop and obtain the package again.',
        'When vendor help is needed, an admin can one-click export kensaeye-support.zip. The bundle automatically masks tokens and passwords, and excludes keys and customer product images; still send it through a controlled channel.',
        'Purge inspection images and history on the retention schedule. Before purge, confirm the minimum days required by ISO or the customer, and keep the matching certificates and audit CSV files.',
      ],
    },
  },
  {
    id: 'iso-traceability',
    category: 'compliance',
    title: {
      'zh-TW': 'ISO 9001 / IATF 16949 追溯檢查表',
      ja: 'ISO 9001 / IATF 16949 トレーサビリティ確認表',
      en: 'ISO 9001 / IATF 16949 traceability checklist',
    },
    summary: {
      'zh-TW': '用角色權限、稽核日誌、批號成績書與良率紀錄，把檢查結果留在可稽核的路徑上。',
      ja: '役割権限、監査ログ、ロット成績書、歩留まり記録で、検査結果を監査可能な経路に残します。',
      en: 'Use roles, audit logs, lot certificates, and yield records to keep inspection results on an auditable path.',
    },
    tags: {
      'zh-TW': ['ISO 9001', 'IATF 16949', 'RBAC', '稽核', '成績書'],
      ja: ['ISO 9001', 'IATF 16949', 'RBAC', '監査', '成績書'],
      en: ['ISO 9001', 'IATF 16949', 'RBAC', 'audit', 'certificate'],
    },
    body: {
      'zh-TW': [
        '為操作員、工程師、檢視者、管理員建立具名帳號，禁止共用密碼。權限變更本身也應出現在稽核軌跡中。',
        '每次換班或客訴追溯時，匯出 ISO 作業稽核 CSV，核對誰改過品種、嚴格度、授權、停線設定、PLC / OPC-UA / MES 整合參數，以及是否執行過 recipe_rollback。',
        '批號結束後產出 A4 檢驗成績書，確認 NG 縮圖、條碼／序號與擔當／確認／承認欄已簽核，再歸入該批品質紀錄。換班時另存三班 A4 交接單。',
        '每日保存良率與 Top-NG CSV，對連續 NG 停線與 SPC 預警事件留下原因與處置。警報通知紀錄可作為矯正措施附件。',
        '對外提供資料時只給必要的成績書、CSV 與去識別支援包，不要交出完整系統備份或產品原圖，除非合約與客戶同意。',
      ],
      ja: [
        'オペレーター、エンジニア、閲覧者、管理者に記名アカウントを作り、パスワード共用を禁止します。権限変更そのものも監査証跡に残します。',
        '交代時やクレーム追跡では ISO 運用の監査 CSV を書き出し、誰が品種、厳格度、ライセンス、停止設定、PLC / OPC-UA / MES 連携パラメータを変えたか、recipe_rollback を実行したかを確認します。',
        'ロット終了後に A4 検査成績書を出し、NG サムネイル、バーコード／シリアル、担当／確認／承認欄の押印を確認してから、そのロットの品質記録へ綴じます。交代時は 3 交代の A4 引き継ぎ票も残します。',
        '毎日、歩留まりと Top-NG の CSV を保存し、連続 NG 停止と SPC 警報には原因と処置を残します。アラーム通知記録は是正処置の添付に使えます。',
        '外部へ出す資料は必要な成績書、CSV、秘匿化サポートバンドルに限定します。契約と顧客同意がない限り、システム全体バックアップや製品原画像は渡しません。',
      ],
      en: [
        'Create named accounts for Operator, Engineer, Viewer, and Admin, and forbid shared passwords. Role changes themselves should appear in the audit trail.',
        'At shift change or complaint review, export the ISO operational audit CSV and check who changed recipe, strictness, license, stop-line settings, or PLC / OPC-UA / MES integration parameters, and whether recipe_rollback ran.',
        'At lot close, generate the A4 certificate of inspection, confirm NG thumbnails, barcode / serial values, and 擔當／確認／承認 stamps, then file it with that lot’s quality records. At shift change, also keep the 3-shift A4 handover sheet.',
        'Keep daily yield and Top-NG CSV files, and record the cause and action for each consecutive-NG stop and SPC warning. Alert logs can attach to the corrective-action record.',
        'When sharing outside the plant, send only the needed certificates, CSV files, and sanitized support bundle. Do not hand over a full-system backup or original product images unless the contract and customer agree.',
      ],
    },
  },
  {
    id: 'modbus-tcp',
    category: 'integration',
    title: {
      'zh-TW': 'Modbus TCP 雙模式對點與無硬體模擬觸發',
      ja: 'Modbus TCP デュアルモードの照合とハードなし模擬トリガ',
      en: 'Modbus TCP dual-mode checkout and no-hardware simulate trigger',
    },
    summary: {
      'zh-TW': '先對暫存器與 Fail-Safe 代碼，再用連線測試或模擬觸發驗證握手。',
      ja: '先にレジスタと Fail-Safe コードを合わせ、接続試験または模擬トリガでハンドシェイクを確認します。',
      en: 'Agree the register map and Fail-Safe code first, then prove the handshake with a live test or simulate trigger.',
    },
    tags: {
      'zh-TW': ['Modbus TCP', 'MBAP', 'FC16', 'result_code=3', '模擬觸發'],
      ja: ['Modbus TCP', 'MBAP', 'FC16', 'result_code=3', '模擬トリガ'],
      en: ['Modbus TCP', 'MBAP', 'FC16', 'result_code=3', 'simulate trigger'],
    },
    body: {
      'zh-TW': [
        'KensaEye Pro 的 Modbus TCP 以純 Go 提供 Client 與 Server 雙模式 MBAP。PLC 當主站時用 Server；KensaEye 主動寫入 PLC 時用 Client。雙方需先約定 IP、埠與單元識別。',
        '支援 FC01–06 與 FC15／FC16。現場最常用的是線圈觸發與保持暫存器結果；請把功能碼與位址寫進電控對點表，不要只靠口頭約定。',
        '建議暫存器至少包含 Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連續 NG 停線位元與 Heartbeat。Heartbeat 停止跳動時，PLC 應視為通訊異常並走安全側。',
        'Fail-Safe 時 Result Code 為 3。PLC 程式必須把 3 與一般 NG 同樣剔除，不可只判斷 OK/NG 位元而忽略代碼。',
        '工程師可做即時連線測試。沒有 PLC 硬體時，用模擬觸發跑完 Trigger → Busy → Ready → 結果，再請管理員寫入正式對應。寫入設定僅限管理員。',
      ],
      ja: [
        'KensaEye Pro の Modbus TCP は純 Go で Client / Server の MBAP デュアルモードを提供します。PLC がマスタなら Server、KensaEye が PLC へ書くなら Client です。双方で IP、ポート、ユニット ID を先に合わせます。',
        'FC01–06 と FC15／FC16 に対応します。現場ではコイルトリガと保持レジスタ結果がよく使われます。機能コードとアドレスは電装の照合表へ書き、口頭だけにしないでください。',
        'レジスタは少なくとも Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連続 NG 停止ビット、Heartbeat を含めます。Heartbeat が止まったら PLC は通信異常として安全側へ倒します。',
        'Fail-Safe 時の Result Code は 3 です。PLC プログラムは 3 を通常 NG と同じく排出し、OK/NG ビットだけを見てコードを無視してはいけません。',
        'エンジニアはライブ接続試験ができます。PLC ハードがない場合は模擬トリガで Trigger → Busy → Ready → 結果まで通し、その後に管理者が本番対応を書き込みます。書き込み設定は管理者のみです。',
      ],
      en: [
        'KensaEye Pro Modbus TCP provides pure-Go Client and Server dual-mode MBAP. Use Server when the PLC is the master; use Client when KensaEye writes into the PLC. Agree IP, port, and unit ID on both sides first.',
        'FC01–06 and FC15/FC16 are supported. Coil triggers and holding-register results are the usual shop-floor pattern; put function codes and addresses on the controls checkout sheet instead of leaving them verbal.',
        'The register map should at least include Trigger, Ready, Busy, OK/NG, Result Code, Fail-Safe (result_code=3), the consecutive-NG stop-line bit, and Heartbeat. If Heartbeat stops, the PLC should treat that as a communications fault and go to the safe side.',
        'Fail-Safe sets Result Code to 3. PLC logic must reject 3 the same way as a normal NG; do not look only at the OK/NG bit and ignore the code.',
        'An Engineer can run a live connection test. With no PLC hardware, use the simulate trigger through Trigger → Busy → Ready → result, then have an Admin write the production map. Write settings are Admin-only.',
      ],
    },
  },
  {
    id: 'opcua-nodes',
    category: 'integration',
    title: {
      'zh-TW': '用 OPC-UA 節點監看檢查站狀態與 SPC',
      ja: 'OPC-UA ノードで検査ステーション状態と SPC を監視する',
      en: 'Watching station status and SPC with OPC-UA nodes',
    },
    summary: {
      'zh-TW': '把 Ready、Heartbeat、批號序號、良率、停線與 spcStatus 接到 SCADA 或 MES。',
      ja: 'Ready、Heartbeat、ロット／シリアル、歩留まり、停止、spcStatus を SCADA や MES へつなぎます。',
      en: 'Bring Ready, Heartbeat, lot/serial, yield, stop-line, and spcStatus into SCADA or MES.',
    },
    tags: {
      'zh-TW': ['OPC-UA', 'spcStatus', 'Heartbeat', '良率', '停線'],
      ja: ['OPC-UA', 'spcStatus', 'Heartbeat', '歩留まり', '停止'],
      en: ['OPC-UA', 'spcStatus', 'Heartbeat', 'yield', 'stop-line'],
    },
    body: {
      'zh-TW': [
        'KensaEye Pro／試用提供標準 OPC-UA 伺服器（IEC 62541），端點為 opc.tcp://<host>:4840/kensaeye。支援 Security None 與 Basic256Sha256 SignAndEncrypt、匿名或使用者名稱登入，並自動產生自簽憑證。可與 UaExpert、SCADA 或 asyncua 搭配。即時工業節點涵蓋系統 Ready／Busy／Heartbeat／相機、目前品種／批號／序號、最近結果／分數、計數／良率、停線／連續 NG，以及 SPC 狀態 spcStatus。',
        '上線前用內建即時節點檢視器對點：開始檢查時 Busy 應升起，完成後 Ready 恢復，Heartbeat 應持續更新。相機異常時應能在相機節點看到；SPC 預警時 spcStatus 應跟著變化。',
        'MES 或看板若要顯示目前工件，請讀取批號與序號節點，並與條碼掃描結果核對。不要把 OPC-UA 當成唯一剔除依據；剔除仍以 PLC 安全回路為準。',
        '端點只放在工廠內網。寫入設定僅限管理員；工程師可用檢視器與連線測試。通訊中斷時，產線仍依 Fail-Safe 處理未完成工件。',
      ],
      ja: [
        'KensaEye Pro／試用は標準 OPC-UA サーバー（IEC 62541）を提供し、エンドポイントは opc.tcp://<host>:4840/kensaeye です。Security None と Basic256Sha256 SignAndEncrypt、匿名またはユーザー名ログインに対応し、自己署名証明書を自動生成します。UaExpert、SCADA、asyncua と組み合わせできます。リアルタイム産業ノードは、システム Ready／Busy／Heartbeat／カメラ、現行品種／ロット／シリアル、直近結果／スコア、カウント／歩留まり、停止／連続 NG、および SPC 状態 spcStatus をカバーします。',
        '本番前に内蔵ライブノードビューアで照合します。検査開始で Busy が立ち、完了後に Ready が戻り、Heartbeat が更新され続けることを確認します。カメラ異常はカメラノードで見える必要があり、SPC 警報時は spcStatus が変わる必要があります。',
        'MES や看板で現行ワークを出すなら、ロットとシリアルのノードを読み、バーコード読取結果と照合します。OPC-UA だけを排出根拠にせず、排出は PLC の安全回路に従います。',
        'エンドポイントは工場 LAN に限定します。書き込み設定は管理者のみ。エンジニアはビューアと接続試験を使えます。通信断でも、未完了ワークは Fail-Safe で処理します。',
      ],
      en: [
        'KensaEye Pro / trial provides a standard OPC-UA server (IEC 62541) at opc.tcp://<host>:4840/kensaeye. It supports Security None and Basic256Sha256 SignAndEncrypt, anonymous or username login, and an auto-generated self-signed certificate, and works with UaExpert, SCADA, and asyncua. Real-time industrial nodes cover System Ready/Busy/Heartbeat/Camera, Active Recipe/Lot/Serial, Last Result/Score, Counts/Yield, Stop-Line/Consecutive NG, and SPC status spcStatus.',
        'Before go-live, check out the built-in live node viewer: Busy should rise when inspection starts, Ready should return when it finishes, and Heartbeat should keep updating. A camera fault should be visible on the camera node, and an SPC warning should change spcStatus.',
        'If MES or a board needs the current part, read the lot and serial nodes and reconcile them with the barcode scan. Do not use OPC-UA as the only reject authority; reject still follows the PLC safety circuit.',
        'Keep the endpoint on the factory LAN. Write settings are Admin-only; Engineers can use the viewer and connection test. If communications drop, unfinished parts still follow Fail-Safe handling.',
      ],
    },
  },
  {
    id: 'mes-store-forward',
    category: 'integration',
    title: {
      'zh-TW': 'MES 斷線時如何做到檢查紀錄零遺失',
      ja: 'MES 切断時に検査記録を失わない方法',
      en: 'Keeping inspection records intact when MES is offline',
    },
    summary: {
      'zh-TW': 'REST 或 Watch-Folder 都先入 SQLite 待送佇列，恢復後指數退避補送。',
      ja: 'REST でも Watch-Folder でも先に SQLite 送信待ちへ入れ、復旧後に指数バックオフで再送します。',
      en: 'REST and Watch-Folder both land in a SQLite outbox first, then replay with exponential backoff after restore.',
    },
    tags: {
      'zh-TW': ['MES', '暫存轉送', 'Watch-Folder', 'SQLite', '斷線'],
      ja: ['MES', '蓄積転送', 'Watch-Folder', 'SQLite', '切断'],
      en: ['MES', 'store-and-forward', 'Watch-Folder', 'SQLite', 'outage'],
    },
    body: {
      'zh-TW': [
        '工廠內網 MES 可用 REST JSON 推送。此路徑適合 LAN，並阻擋雲端中繼資料外送。請把目的地位址設在受控內網，不要指向公開雲端收集端。',
        '氣隙 ERP／MES 改用 Watch-Folder。系統以原子寫入投放 CSV 或 JSON，對方應在檔案完整出現後再讀取，不要掃描暫存檔名。',
        '無論哪一種出口，檢查紀錄都會先寫入本機 SQLite 待送佇列。MES 或共享資料夾中斷時，佇列保留紀錄並以指數退避自動重送，恢復後補齊，避免漏單。',
        '上線驗收應包含：正常推送、拔線或停用 MES、確認本機仍可檢查且佇列累積、恢復後紀錄出現在 MES 或 Watch-Folder。',
        'MES 權杖只由管理員寫入。設定讀取與 kensaeye-support.zip 都會自動遮蔽權杖；支援來信請勿附上完整權杖。',
      ],
      ja: [
        '工場 LAN の MES には REST JSON プッシュが使えます。LAN 向けで、クラウドのメタデータ送信は遮断します。宛先は管理された社内 LAN にし、公開クラウドの収集先へ向けないでください。',
        'エアギャップの ERP／MES では Watch-Folder を使います。CSV または JSON を原子的に書き出すので、相手はファイルが完全に現れてから読み、一時ファイル名を走査しないでください。',
        'どちらの出口でも、検査記録はまずローカルの SQLite 送信待ちキューへ入ります。MES や共有フォルダが止まると、キューが記録を保持し、指数バックオフで自動再送して復旧後に追いつくため、欠落を防ぎます。',
        '受入では、通常送信、MES の切断または停止、ローカル検査の継続とキュー蓄積、復旧後に MES または Watch-Folder へ記録が現れることを含めます。',
        'MES トークンは管理者だけが書き込みます。設定の読み取りと kensaeye-support.zip はトークンを自動秘匿します。サポート連絡に完全なトークンを付けないでください。',
      ],
      en: [
        'A factory-LAN MES can receive REST JSON pushes. The path is meant for the plant LAN and blocks cloud metadata egress. Point the destination at a controlled internal host, not a public cloud collector.',
        'Air-gapped ERP/MES should use a Watch-Folder. The system drops CSV or JSON with an atomic write; the consumer should read only after the complete file appears and should not scan temporary names.',
        'Whichever outlet you use, inspection records are written first to a local SQLite outbox. If MES or the share is down, the queue keeps the records and retries with automatic exponential backoff, then catches up after restore so tickets are not lost.',
        'Acceptance should include a normal push, unplugging or stopping MES, confirming local inspection continues while the queue grows, and confirming records appear in MES or the Watch-Folder after restore.',
        'Only an Admin writes the MES token. Settings reads and kensaeye-support.zip automatically redact it; do not attach the full token to a support ticket.',
      ],
    },
  },
  {
    id: 'barcode-serial',
    category: 'integration',
    title: {
      'zh-TW': '條碼槍、序號與工單如何跟著檢查紀錄走',
      ja: 'バーコード、シリアル、作業指示を検査履歴へ残す',
      en: 'Carrying barcode, serial, and work-order values with each inspection',
    },
    summary: {
      'zh-TW': 'USB HID 掃描後可自動檢查，並讓篩選、CSV 與 A4 成績書帶出同一組追溯欄。',
      ja: 'USB HID 読取後に自動検査でき、絞り込み、CSV、A4 成績書へ同じ追跡列を残します。',
      en: 'USB HID scans can auto-inspect, and filters, CSV, and the A4 certificate keep the same trace fields.',
    },
    tags: {
      'zh-TW': ['條碼', '序號', '工單', 'HID', '自動檢查'],
      ja: ['バーコード', 'シリアル', '作業指示', 'HID', '自動検査'],
      en: ['barcode', 'serial', 'work order', 'HID', 'auto-inspect'],
    },
    body: {
      'zh-TW': [
        '檢查站使用 USB HID 條碼槍即可，不必另裝驅動。掃描槍通常模擬鍵盤，請確認輸入法不會把條碼吃成中文注音或日文假名。',
        '若現場節奏是「掃一件、檢一件」，可開啟掃描後自動檢查。連續輸送帶仍應以光電或 PLC Trigger 為準，避免掃描與取像時機錯開。',
        '批號、序號與工單會進入檢查紀錄。班後請用這些欄位篩選，再匯出 CSV 與 A4 批號成績書，不要只靠紙本抄寫。',
        'KensaEye Pro 可用工單條碼切換品種。換線後先掃一件、看品種名稱與 ROI，再放行連續生產。',
        '客訴追溯時，用序號找回該筆 OK/NG、熱力圖與成績書。序號重複或空白時，先停下來核對掃描槍與工單，不要事後補鍵。',
      ],
      ja: [
        '検査ステーションは USB HID バーコードスキャナで足ります。多くのスキャナはキーボードを模擬するため、入力モードがバーコードをかなや注音に変換しないことを確認します。',
        '「1 個読んで 1 個検査」なら、スキャン後の自動検査を有効にできます。連続コンベヤでは光電または PLC Trigger を優先し、読取と撮像のタイミングずれを避けます。',
        'ロット、シリアル、作業指示は検査履歴へ入ります。交代後はこれらの列で絞り込み、CSV と A4 ロット成績書を書き出し、紙への転記だけに頼らないでください。',
        'KensaEye Pro では作業バーコードで品種を切り替えられます。段取り替え後は 1 個読み、品種名と ROI を確認してから連続生産へ進みます。',
        'クレーム追跡ではシリアルからその OK/NG、ヒートマップ、成績書を探します。シリアルの重複や空白があれば、後から手入力せず、スキャナと作業指示を先に照合します。',
      ],
      en: [
        'A USB HID barcode scanner is enough at the station; a separate driver is usually unnecessary. Most scanners emulate a keyboard, so confirm the IME will not turn the scan into phonetic Chinese or Japanese kana.',
        'If the rhythm is scan one, inspect one, enable Scan & Auto-Inspect. Continuous conveyors should still trigger from a photoelectric sensor or PLC Trigger so scan and capture timing do not drift apart.',
        'Lot, serial, and work-order values enter History. After the shift, filter on those fields, then export CSV and the A4 lot certificate instead of relying on handwritten notes.',
        'KensaEye Pro can switch recipes from a work-order barcode. After a changeover, scan one part, confirm recipe name and ROI, then release continuous production.',
        'For a complaint, use the serial to find that OK/NG result, heatmap, and certificate. If serials are duplicated or blank, stop and check the scanner and work order instead of typing values in later.',
      ],
    },
  },
  {
    id: 'spc-drift',
    category: 'process',
    title: {
      'zh-TW': '用 SPC 在連續 NG 停線前抓住製程漂移',
      ja: '連続 NG 停止の前に SPC で工程ドリフトを捉える',
      en: 'Using SPC to catch process drift before a consecutive-NG stop-line',
    },
    summary: {
      'zh-TW': '先看平均值、警告限與 Cpk，再處理光學漂移；不要等停線才找原因。',
      ja: 'まず平均、警告限界、Cpk を見て光学ドリフトを直し、停止してから原因を探さないようにします。',
      en: 'Read mean, warning limits, and Cpk first, then fix optical drift instead of waiting for a stop-line.',
    },
    tags: {
      'zh-TW': ['SPC', 'Cpk', 'Ppk', '漂移', '警告限', 'spcStatus'],
      ja: ['SPC', 'Cpk', 'Ppk', 'ドリフト', '警告限界', 'spcStatus'],
      en: ['SPC', 'Cpk', 'Ppk', 'drift', 'warning limit', 'spcStatus'],
    },
    body: {
      'zh-TW': [
        'SPC 依品種計算平均值、標準差、移動全距、UCL／LCL、警告限、分數分布直方圖，以及 Cp／Cpk／Ppk。需要時可再依批號切開，確認是整條線漂移，還是單一原料批異常。',
        '連續 NG 停線通常已經太晚。若分數朝門檻持續上升、同一品種反覆落入警告區，或光學健康條的亮度／清晰度開始漂移，應先通知工程師到場。',
        '預警出現時，優先檢查燈角、柔光、焦距鎖定、治具定位與 ROI 是否框到背景。光學不穩時，不要先放寬嚴格度。',
        'SPC 狀態會反映在健康狀態與警報規則；KensaEye Pro 另以 OPC-UA 節點 spcStatus 提供給 SCADA 或 MES。看板可以顯示預警，但剔除仍以 PLC 安全回路為準。',
        '班後把當班 SPC 事件寫進三班交接報告，讓下一班知道哪些品種仍在警告區，而不是只交接良率數字。',
      ],
      ja: [
        'SPC は品種ごとに平均、標準偏差、移動範囲、UCL／LCL、警告限界、スコア分布ヒストグラム、Cp／Cpk／Ppk を算出します。必要ならロットで分け、ライン全体のドリフトか、特定材料ロットの異常かを切り分けます。',
        '連続 NG 停止は多くの場合すでに遅いです。スコアがしきい値へ上がり続ける、同じ品種が警告帯へ繰り返し入る、光学ヘルスバーの明るさ／鮮明さが動き始めたら、先にエンジニアを呼びます。',
        '警報が出たら、照明角度、拡散、ピント固定、治具位置、ROI が背景を含んでいないかを優先して見ます。光学が不安定なうちは厳格度を緩めないでください。',
        'SPC 状態はヘルス状態とアラーム規則に反映されます。KensaEye Pro はさらに OPC-UA ノード spcStatus を SCADA や MES へ出します。看板に警報を出せますが、排出は PLC の安全回路に従います。',
        '交代後は当番の SPC イベントを 3 交代引き継ぎ帳票へ残し、次番が歩留まり数字だけでなく、どの品種がまだ警告帯にいるかを把握できるようにします。',
      ],
      en: [
        'SPC computes mean, sigma, moving range, UCL/LCL, warning limits, a score-distribution histogram, and Cp / Cpk / Ppk per recipe. Split by lot when you need to tell a line-wide drift from a single material-lot problem.',
        'A consecutive-NG stop-line is usually already late. If scores keep rising toward the threshold, the same recipe repeatedly enters the warning zone, or optical-health brightness / sharpness starts to drift, call an engineer first.',
        'When a warning appears, check light angle, diffusion, locked focus, fixture location, and whether the ROI includes background. Do not loosen strictness while optics are unstable.',
        'SPC state is reflected in Health status and alert rules; KensaEye Pro also publishes OPC-UA node spcStatus for SCADA or MES. A board may show the warning, but reject still follows the PLC safety circuit.',
        'After the shift, write SPC events into the 3-shift handover report so the next crew knows which recipes are still in the warning zone, not only the yield number.',
      ],
    },
  },
  {
    id: 'recipe-rollback',
    category: 'process',
    title: {
      'zh-TW': '品種改壞了怎麼一鍵回到 Verified Golden',
      ja: '品種を崩したときに Verified Golden へワンクリックで戻す',
      en: 'Rolling a recipe back to Verified Golden after a bad edit',
    },
    summary: {
      'zh-TW': '每次門檻、ROI、嚴格度或再學習都會留下快照；回滾前先看欄位差異。',
      ja: 'しきい値、ROI、厳格度、再学習のたびにスナップショットが残り、戻す前に項目差分を見ます。',
      en: 'Every threshold, ROI, strictness, or retrain change leaves a snapshot; read the field diff before rolling back.',
    },
    tags: {
      'zh-TW': ['版本', '回滾', 'Golden', '差異', 'recipe_rollback'],
      ja: ['バージョン', 'ロールバック', 'Golden', '差分', 'recipe_rollback'],
      en: ['version', 'rollback', 'Golden', 'diff', 'recipe_rollback'],
    },
    body: {
      'zh-TW': [
        '建立品種、調整門檻／ROI／嚴格度，或重新學習後，系統會自動留下不可竄改的版本快照。不要靠口頭記錄「昨天比較嚴」。',
        '回滾前先打開欄位級差異，確認是 ROI 被拖大、嚴格度被放寬，還是再學習改了模型。對症處理比整包退回更清楚。',
        '驗收或客戶簽核通過的版本，請標記 Verified Golden。之後現場若因趕貨改參數，工程師或管理員可以一鍵回到這個基準。',
        '操作員不可回滾。回滾會留下 recipe_rollback 稽核事件，方便 ISO 追查是誰在何時恢復了哪個版本。',
        '回滾後用原本的 NG 樣品與一件良品複測，並把結果寫進交接報告。版本快照不能取代全系統備份。',
      ],
      ja: [
        '品種作成、しきい値／ROI／厳格度の変更、再学習のあと、システムは改ざんできないバージョンスナップショットを自動保存します。「昨日の方が厳しかった」といった口頭記録に頼らないでください。',
        '戻す前に項目単位の差分を開き、ROI が広がったのか、厳格度が緩んだのか、再学習でモデルが変わったのかを確認します。原因に合わせた処置の方が、一括で戻すより明確です。',
        '受入や顧客承認を通った版は Verified Golden に指定します。その後、納期のために現場がパラメータを変えても、エンジニアまたは管理者がこの基準へワンクリックで戻せます。',
        'オペレータはロールバックできません。ロールバックは recipe_rollback の監査イベントを残し、ISO で誰がいつどの版へ戻したかを追えます。',
        '戻したあとは元の NG 見本と良品 1 個で再確認し、結果を引き継ぎ帳票へ書きます。バージョンスナップショットは全体バックアップの代わりにはなりません。',
      ],
      en: [
        'After recipe creation, a threshold / ROI / strictness edit, or a retrain, the system automatically stores an immutable version snapshot. Do not rely on a verbal note that “yesterday was stricter.”',
        'Before rollback, open the field-level diff and see whether the ROI grew, strictness loosened, or a retrain changed the model. A targeted fix is clearer than rolling everything back blindly.',
        'Tag the version that passed acceptance or customer sign-off as Verified Golden. If the floor later changes parameters to chase output, an Engineer or Admin can one-click back to that baseline.',
        'Operators cannot roll back. Rollback writes a recipe_rollback audit event so ISO review can see who restored which version, and when.',
        'After rollback, retest the original NG samples and one OK part, then write the result into the handover report. Version snapshots do not replace a full-system backup.',
      ],
    },
  },
  {
    id: 'shift-handover',
    category: 'process',
    title: {
      'zh-TW': '三班交接時要留下哪些檢查與 SPC 紀錄',
      ja: '3 交代の引き継ぎで残すべき検査と SPC 記録',
      en: 'Which inspection and SPC records to leave at 3-shift handover',
    },
    summary: {
      'zh-TW': '依班表產出件數、良率、Top-NG、停線與 SPC，並完成 A4 簽核。',
      ja: '勤務表に合わせて件数、歩留まり、Top-NG、停止、SPC を出し、A4 の押印を完了します。',
      en: 'Produce counts, yield, Top-NG, stop-line, and SPC against the roster, then complete the A4 sign-off.',
    },
    tags: {
      'zh-TW': ['交接', '早班', '中班', '晚班', 'A4', '簽核'],
      ja: ['引き継ぎ', '朝番', '中番', '夜番', 'A4', '押印'],
      en: ['handover', 'morning', 'swing', 'night', 'A4', 'sign-off'],
    },
    body: {
      'zh-TW': [
        '先把早班、中班、晚班的起迄時間設成現場班表。跨午夜的晚班應落在同一班次，不要被切成兩個日曆日。',
        '交接時核對當班檢查件數、良率、主要 NG 原因、Pareto 前段缺陷，以及停線與 SPC 事件。良率突然下降時，先看是單一品種還是光學漂移。',
        '列印 A4 交接單，由班長與品保在簽核欄確認。未結的 SPC 預警、待回滾品種或未排除的停線原因，要寫進下一班注意事項。',
        '同步匯出 UTF-8 BOM CSV，方便品保用 Excel 彙整。紙本與 CSV 都要依文件管制歸檔。',
        '交接報告不能取代批號成績書。批號結束仍要另出 A4 檢驗成績書；交接單負責班與班之間的狀態傳遞。交接時一併核對 Pareto 前段缺陷，讓下一班知道該先盯哪幾類不良。',
      ],
      ja: [
        'まず朝番、中番、夜番の開始／終了を現場の勤務表に合わせます。日付をまたぐ夜番は同じ番に残し、暦日で二つに割らないでください。',
        '引き継ぎでは当番の検査件数、歩留まり、主な NG 原因、Pareto 上位欠陥、停止と SPC イベントを照合します。歩留まりが急に落ちたら、単一品種か光学ドリフトかを先に見ます。',
        'A4 引き継ぎ票を印刷し、班長と品質が押印欄で確認します。未完了の SPC 警報、ロールバック待ちの品種、未解消の停止理由は次番の注意事項へ書きます。',
        '同時に UTF-8 BOM 付き CSV を書き出し、品質が Excel で集計できるようにします。紙も CSV も文書管理で保管します。',
        '引き継ぎ帳票はロット成績書の代わりにはなりません。ロット終了時は別途 A4 検査成績書を出し、引き継ぎ票は番と番の状態受け渡しに使います。引き継ぎでは Pareto 上位欠陥も照合し、次番がどの不良を先に見るべきか分かるようにします。',
      ],
      en: [
        'First set Morning, Swing, and Night start and end times to the shop-floor roster. A night shift that crosses midnight should stay one shift, not split across two calendar days.',
        'At handover, check shift inspection totals, yield %, top NG causes, leading Pareto defects, and stop-line plus SPC events. If yield drops suddenly, first tell a single-recipe issue from optical drift.',
        'Print the A4 handover sheet and have the shift lead and QA confirm the sign-off boxes. Write any open SPC warning, recipe waiting for rollback, or unresolved stop-line cause into the next shift’s notes.',
        'Export the UTF-8 BOM CSV at the same time so QA can total it in Excel. File both the paper sheet and the CSV under document control.',
        'A handover report does not replace the lot certificate. Still issue the A4 certificate of inspection at lot close; the handover sheet carries state from one shift to the next. Also check leading Pareto defects so the next crew knows which defect classes to watch first.',
      ],
    },
  },
  {
    id: 'multi-station-sync',
    category: 'reliability',
    title: {
      'zh-TW': '多工位同步檢查時，任一站 NG 為什麼要整件剔除',
      ja: '複数ステーション同期検査で、1 ステーション NG ならワーク全体を排出する理由',
      en: 'Why any station NG must reject the whole workpiece in multi-station inspection',
    },
    summary: {
      'zh-TW': '合成判定保護的是整件工件；單站 OK 不能蓋過另一站的 NG 或 Fail-Safe。',
      ja: '合成判定が守るのはワーク全体です。1 ステーションの OK が、別ステーションの NG や Fail-Safe を打ち消すことはできません。',
      en: 'The combined verdict protects the whole workpiece; one station OK cannot override another station’s NG or Fail-Safe.',
    },
    tags: {
      'zh-TW': ['多工位', '多相機', '同步', 'Fail-Safe', '剔除', '授權'],
      ja: ['複数ステーション', '複数カメラ', '同期', 'Fail-Safe', '排出', 'ライセンス'],
      en: ['multi-station', 'multi-camera', 'sync', 'Fail-Safe', 'reject', 'license'],
    },
    body: {
      'zh-TW': [
        '同一台工控機可同步檢查多個角度或工位。授權上限是標準版 1 站、KensaEye+／TEXT 最多 2 站、Pro 最多 4 站。現場不要為了趕產能，把未授權工位當成可任意加開的相機。',
        '各站看的是同一工件的不同面。正面 OK、背面刮傷，整件仍是不良。因此任一工位 NG，合成判定就是工件 NG。',
        '任一工位相機斷線、取像失敗或逾時，該站會出 Fail-Safe。合成後工件為 FAIL-SAFE，必須剔除或停線，不可因為其他站畫面正常就放行。',
        '合成 NG／FAIL-SAFE 會自動送到停線警報、PLC 與 MES。電控對點時請以合成判定為準，並實測單站 NG 與單站斷線。',
        '上線後若只有某一站常 NG，先查該站光源、焦距與治具，不要先放寬其他站的嚴格度來「平衡」良率。',
      ],
      ja: [
        '1 台の産業 PC で複数の角度やステーションを同期検査できます。ライセンス上限は標準 1 ステーション、KensaEye+／TEXT は最大 2、Pro は最大 4 です。能力を上げるために、未ライセンスのステーションを自由に増やせるカメラとして扱わないでください。',
        '各ステーションは同じワークの異なる面を見ます。表面が OK でも裏面にキズがあれば、ワーク全体は不良です。そのため、いずれかのステーションが NG なら合成判定はワーク NG です。',
        'いずれかのステーションでカメラ切断、撮像失敗、タイムアウトが起きると、そのステーションは Fail-Safe になります。合成後のワークは FAIL-SAFE であり、他ステーションの画面が正常でも通過させず、排出または停止します。',
        '合成 NG／FAIL-SAFE は停止アラーム、PLC、MES へ自動伝達されます。電装照合では合成判定を基準にし、1 ステーション NG と 1 ステーション切断を実測します。',
        '本番後に特定ステーションだけ NG が多い場合は、まずそのステーションの照明、ピント、治具を見ます。歩留まりを均すために他ステーションの厳格度を緩めないでください。',
      ],
      en: [
        'One industrial PC can inspect multiple angles or stations in sync. License limits are 1 station on Standard, up to 2 on KensaEye+ / TEXT, and up to 4 on Pro. Do not treat unlicensed stations as cameras that can be opened freely to chase throughput.',
        'Each station sees a different face of the same workpiece. A clean front with a scratched back is still a defective part. That is why any station NG makes the combined verdict a workpiece NG.',
        'If any station has a camera drop, capture failure, or timeout, that station returns Fail-Safe. The combined workpiece result is FAIL-SAFE and must reject or stop; do not pass it because the other stations still show a live image.',
        'The combined NG / FAIL-SAFE verdict is sent automatically to stop-line alerts, PLC, and MES. During controls checkout, use the combined verdict as the authority and physically test one-station NG plus one-station camera drop.',
        'After go-live, if only one station keeps failing, check that station’s lighting, focus, and fixture first. Do not loosen the other stations’ strictness just to “balance” yield.',
      ],
    },
  },
  {
    id: 'pareto-defects',
    category: 'process',
    title: {
      'zh-TW': '用缺陷分類與 Pareto 80/20 找出真正該先改的不良',
      ja: '欠陥分類と Pareto 80/20 で、先に直すべき不良を見つける',
      en: 'Using defect classes and Pareto 80/20 to find the defects worth fixing first',
    },
    summary: {
      'zh-TW': '先統一三語類別與自訂標籤，再看長條與累積百分比，並把前段原因寫進交接與成績書。',
      ja: 'まず三言語分類とカスタムタグを揃え、棒グラフと累積％を見て、上位原因を引き継ぎと成績書へ残します。',
      en: 'Align the trilingual classes and custom tags first, then read bars plus cumulative %, and write the leading causes into handover and certificates.',
    },
    tags: {
      'zh-TW': ['Pareto', '80/20', '缺陷分類', '刮傷', '污漬', '缺料', '變形', '異物'],
      ja: ['Pareto', '80/20', '欠陥分類', 'キズ', '汚れ', '欠品', '変形', '異物'],
      en: ['Pareto', '80/20', 'defect class', 'scratch', 'stain', 'missing', 'deform', 'foreign matter'],
    },
    body: {
      'zh-TW': [
        '內建類別為刮傷 Scratch、污漬 Stain、缺料 Missing、變形 Deform、異物 Foreign Matter、其他 Other。班會討論時請用同一套名稱，不要同一刮傷有人寫刮痕、有人寫擦傷。',
        '現場若有製程專用缺陷，由管理員新增自訂標籤。標籤宜少而穩，避免每天新增近義詞，否則 Pareto 會被拆散。',
        'Pareto 長條圖看件數高低，累積百分比看前幾類是否已涵蓋約八成不良。先處理前段原因，通常比同時追所有零星缺陷有效。',
        '前段缺陷會進入三班交接報告與 A4 批號成績書。交接時寫下當班第一名缺陷與已做處置，下一班才接得上。',
        '分類錯誤會讓 Pareto 失真。覆核時打開熱力圖，確認熱區位置與所選類別一致；不一致就更正標籤，不要改判定結果來遷就報表。',
      ],
      ja: [
        '内蔵分類はキズ Scratch、汚れ Stain、欠品 Missing、変形 Deform、異物 Foreign Matter、その他 Other です。朝会では同じ名称を使い、同じキズを人によって別名で書かないでください。',
        '工程固有の欠陥がある場合は、管理者がカスタムタグを追加します。タグは少なく安定させ、毎日近い言い換えを増やさないでください。増やすと Pareto が分散します。',
        'Pareto の棒グラフは件数の高低、累積％は上位何分類で不良の約 8 割を占めるかを見ます。上位原因から直す方が、細かな不良を同時に追うより効果的です。',
        '上位欠陥は 3 交代引き継ぎ帳票と A4 ロット成績書へ入ります。引き継ぎでは当番の第 1 位欠陥と実施した処置を書き、次番が続けられるようにします。',
        '分類ミスは Pareto を歪めます。再確認ではヒートマップを開き、ホットスポット位置と選んだ分類が一致するか見ます。不一致ならラベルを直し、帳票合わせのために判定結果を変えないでください。',
      ],
      en: [
        'The built-in classes are Scratch 刮傷, Stain 污漬, Missing 缺料, Deform 變形, Foreign Matter 異物, and Other 其他. Use the same names in shift meetings so one scratch is not written three different ways.',
        'If the process has a unique defect, an Admin can add a custom tag. Keep the tag list small and stable; adding near-synonyms every day splits the Pareto bars.',
        'Pareto bars show which classes are largest; cumulative % shows whether the first few classes already cover about 80% of defects. Fixing the leading causes is usually more effective than chasing every rare defect at once.',
        'Leading defects flow into 3-shift handover reports and A4 lot certificates. At handover, write the shift’s top defect and the action already taken so the next crew can continue.',
        'Wrong classes distort Pareto. During review, open the heatmap and confirm the hotspot matches the chosen class. If it does not, correct the tag; do not change the judgment just to tidy the report.',
      ],
    },
  },
  {
    id: 'heatmap-opacity',
    category: 'tuning',
    title: {
      'zh-TW': '熱力圖開關與透明度：怎樣才看得清缺陷又不遮住原圖',
      ja: 'ヒートマップの切替と透明度：欠陥を見やすくし、原画像を隠さない',
      en: 'Heatmap toggle and opacity: seeing the defect without hiding the original image',
    },
    summary: {
      'zh-TW': '即時檢查與紀錄都能開關疊加；透明度依光線調整，熱區落在反光時先修光學。',
      ja: 'ライブ検査と履歴の両方で重ね表示を切り替え、照明に合わせて透明度を調整し、反射に乗る場合は先に光学を直します。',
      en: 'Live inspection and History can both toggle the overlay; set opacity to the lighting, and fix optics first if hotspots sit on glare.',
    },
    tags: {
      'zh-TW': ['熱力圖', '透明度', '疊加', '反光', 'ROI'],
      ja: ['ヒートマップ', '透明度', '重ね表示', '反射', 'ROI'],
      en: ['heatmap', 'opacity', 'overlay', 'glare', 'ROI'],
    },
    body: {
      'zh-TW': [
        '即時檢查與檢查紀錄都可以開關異常熱力圖。需要看原圖紋理時關掉；需要立刻指出刮傷或污漬位置時再開。',
        '透明度滑桿用來避免兩種極端：太濃會把工件輪廓蓋掉，太淡則現場看不出熱區。請在該站實際燈光下調一次，並寫進作業指導。',
        '若熱區總是落在反光點、治具邊緣或背景字，問題多半在光學或 ROI，不是透明度。先調燈、遮光與檢查框。',
        '多工位時逐站看熱力圖，找出最先出現異常的角度，再選缺陷分類。不要只看合成 NG 而不回看各站畫面。',
        '熱力圖協助定位與覆核，最終剔除仍以 OK／NG 與 Fail-Safe 合成判定為準。',
      ],
      ja: [
        'ライブ検査と検査履歴の両方で異常ヒートマップを切り替えられます。原画像の質感を見たいときはオフ、キズや汚れの位置をすぐ示したいときはオンにします。',
        '透明度スライダーは両極端を避けるためのものです。濃すぎると輪郭が隠れ、薄すぎるとホットスポットが見えません。そのステーションの実照明で一度合わせ、作業指導へ書いてください。',
        'ホットスポットがいつも反射点、治具エッジ、背景文字に乗るなら、原因は透明度ではなく光学か ROI であることが多いです。先に照明、遮光、検査枠を直します。',
        '複数ステーションではステーションごとにヒートマップを見て、最初に異常が出た角度を特定してから欠陥分類を選びます。合成 NG だけを見て各ステーション画面を戻さない運用は避けます。',
        'ヒートマップは位置特定と再確認を助けますが、最終排出は OK／NG と Fail-Safe の合成判定に従います。',
      ],
      en: [
        'Live inspection and History can both toggle the anomaly heatmap. Turn it off when you need the original texture; turn it on when you need to point at a scratch or stain immediately.',
        'The opacity slider avoids two extremes: too strong hides the part outline, too weak hides the hotspot. Set it once under that station’s real lighting and write the value into the work instruction.',
        'If hotspots always sit on glare, fixture edges, or background text, the problem is usually optics or ROI, not opacity. Fix lighting, shrouding, and the inspection box first.',
        'On a multi-station job, review the heatmap station by station, find the angle that showed the anomaly first, then choose the defect class. Do not stop at the combined NG without looking back at each station view.',
        'The heatmap helps localization and review; final reject still follows the combined OK / NG and Fail-Safe verdict.',
      ],
    },
  },
  {
    id: 'pilot-fat-sat',
    category: 'delivery',
    title: {
      'zh-TW': 'Pilot SOP、FAT 與 SAT 要分開簽，不要一次混在試產裡',
      ja: 'Pilot SOP、FAT、SAT は分けて承認し、試作に混ぜない',
      en: 'Sign Pilot SOP, FAT, and SAT separately instead of mixing them into one trial',
    },
    summary: {
      'zh-TW': '試產確認能跑；FAT 用量測報告證明；SAT 在客戶現場把同一套標準再走一次。',
      ja: '試作は動くことの確認、FAT は測定帳票での証明、SAT は顧客現場で同じ基準をもう一度通すことです。',
      en: 'Pilot proves the line can run; FAT proves it with measured reports; SAT repeats the same standard on the customer site.',
    },
    tags: {
      'zh-TW': ['Pilot', 'SOP', 'FAT', 'SAT', '雙語清單', '授權對照'],
      ja: ['Pilot', 'SOP', 'FAT', 'SAT', '二言語リスト', 'ライセンス対照'],
      en: ['Pilot', 'SOP', 'FAT', 'SAT', 'bilingual checklist', 'license matrix'],
    },
    body: {
      'zh-TW': [
        'Pilot SOP 用來把系統跑起來：授權與工位上限、首次登入、光學、品種、嚴格度、Fail-Safe、熱力圖與缺陷分類。這一步證明流程走得通，還不是量產放行。',
        'FAT 在工廠或約定測試環境執行。用獨立 OK/NG 測試集產出漏檢率、誤殺率與可列印報告。多工位方案要加測各站 OK、單站 NG、單站 Fail-Safe，以及合成判定是否送到停線、PLC 與 MES。',
        'SAT 在客戶現場執行。核對實際相機、治具、觸發、網路、PLC／MES、條碼、Pareto 報告與三班交接。雙語清單讓雙方用同一套勾選項目。',
        '四階方案對照以授權為準：標準 1 站、Plus／TEXT 最多 2 站、Pro 最多 4 站且含工廠整合。SAT 時不要驗收未購買的工位或介面。',
        'FAT 與 SAT 都簽核後才凍結品種與光學。只完成試產、沒有量化報告或現場回路測試，不應當成交付完成。',
      ],
      ja: [
        'Pilot SOP はシステムを立ち上げるための手順です。ライセンスとステーション上限、初回ログイン、光学、品種、厳格度、Fail-Safe、ヒートマップ、欠陥分類を確認します。この段階は手順が通ることの確認であり、量産の通過ではありません。',
        'FAT は工場または合意した試験環境で行います。独立した OK/NG テストセットで見逃し率、過検出率、印刷可能な帳票を出します。複数ステーションでは各ステーション OK、1 ステーション NG、1 ステーション Fail-Safe、および合成判定が停止、PLC、MES へ届くことも追加します。',
        'SAT は顧客現場で行います。実カメラ、治具、トリガ、ネットワーク、PLC／MES、バーコード、Pareto 帳票、3 交代引き継ぎを確認します。二言語チェックリストで双方が同じ項目を確認します。',
        '4 グレード対照はライセンスに従います。標準 1 ステーション、Plus／TEXT は最大 2、Pro は最大 4 で工場連携を含みます。SAT で未購入のステーションやインターフェースを受入対象にしないでください。',
        'FAT と SAT の両方に承認が出てから品種と光学を凍結します。試作だけ終わり、定量帳票や現場回路試験がない状態を納入完了としないでください。',
      ],
      en: [
        'The Pilot SOP is how the system is brought up: license and station limit, first login, optics, recipe, strictness, Fail-Safe, heatmap, and defect classification. This step proves the flow can run; it is not production release.',
        'FAT runs in the factory or an agreed test environment. Independent OK/NG sets produce miss rate, false reject rate, and a printable report. Multi-station editions should add all-stations OK, one-station NG, one-station Fail-Safe, and a check that the combined verdict reaches stop-line, PLC, and MES.',
        'SAT runs on the customer line. Check the real cameras, fixtures, triggers, network, PLC / MES, barcodes, Pareto reports, and 3-shift handover. The bilingual checklist lets both sides tick the same items.',
        'The 4-edition matrix follows licensing: Standard has 1 station, Plus / TEXT have up to 2, and Pro has up to 4 plus factory integration. Do not accept unpurchased stations or interfaces during SAT.',
        'Freeze recipe and optics only after both FAT and SAT are signed. A finished pilot without a quantitative report or a live-circuit test is not a completed delivery.',
      ],
    },
  },
]
