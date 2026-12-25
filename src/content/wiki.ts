import type { Localized } from '../types'

export type WikiCategory =
  | 'lighting'
  | 'camera'
  | 'samples'
  | 'tuning'
  | 'plc'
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
      '給現場導入與日常維運使用的實務筆記。可用關鍵字搜尋，並以分類標籤篩選。',
    ja: '導入と日常運用のための実務メモです。キーワード検索と分類タグで絞り込めます。',
    en: 'Practical notes for rollout and daily operation. Search by keyword and filter by category tags.',
  },
}

export const wikiCategories: Array<{ id: WikiCategory | 'all'; label: Localized }> = [
  { id: 'all', label: { 'zh-TW': '全部', ja: 'すべて', en: 'All' } },
  { id: 'lighting', label: { 'zh-TW': '光源與反光', ja: '照明と反射', en: 'Lighting and glare' } },
  { id: 'camera', label: { 'zh-TW': '相機與鏡頭', ja: 'カメラとレンズ', en: 'Camera and lens' } },
  { id: 'samples', label: { 'zh-TW': '樣本與擴增', ja: 'サンプルと水増し', en: 'Samples and augmentation' } },
  { id: 'tuning', label: { 'zh-TW': '嚴格度與補學', ja: '厳格度と補習', en: 'Strictness and re-learn' } },
  { id: 'plc', label: { 'zh-TW': 'PLC 與離線部署', ja: 'PLC とオフライン', en: 'PLC and offline deploy' } },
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
        'KensaEye Pro 可將結果寫入三菱 SLMP、Omron FINS 或 Modbus。NG 剔除、燈塔與蜂鳴器應走獨立安全回路，避免只靠畫面顏色。',
        '工廠若無外網，將軟體、授權、品種備份與校正紙一併離線攜入。檢查與學習都在本機完成，不依賴雲端推論。',
        '上線前用自我檢測與少量實物跑通：觸發 → 拍照 → OK/NG → PLC 或通知 → 紀錄可追溯。',
      ],
      ja: [
        '人手ステーションはフットスイッチ、コンベヤは光電センサが使えます。ハードでも HTTP でも、ワークが安定したタイミングで撮像します。',
        'POST /api/v2/aoi/trigger には Authorization: Bearer トークンが必須です。漏えいは第三者が検査を起動できることを意味するため、定期的に更新します。',
        'KensaEye Pro は結果を三菱 SLMP、オムロン FINS、Modbus へ書けます。NG 排出、タワー灯、ブザーは画面色だけに頼らず、独立した安全回路で扱います。',
        '外部ネットがない工場では、ソフト、ライセンス、品種バックアップ、校正紙をオフラインで持ち込みます。検査も学習もローカルで完結し、クラウド推論は不要です。',
        '本番前にセルフテストと少数の実物で、トリガ → 撮像 → OK/NG → PLC または通知 → 履歴追跡まで通します。',
      ],
      en: [
        'Manual stations can use a foot switch; conveyors can use a photoelectric sensor. Whether the trigger is hardware or HTTP, capture when the part is settled or the shutter timing is correct.',
        'POST /api/v2/aoi/trigger must include an Authorization: Bearer token. A leaked token lets others fire inspections, so rotate it on a schedule.',
        'KensaEye Pro can write results to Mitsubishi SLMP, Omron FINS, or Modbus. NG reject, tower lights, and buzzers should follow an independent safety circuit, not screen colour alone.',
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
]
