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
      '本文件依現場操作流程整理，涵蓋首次上手精靈、角色權限、工廠驗收、Fail-Safe 停線、全系統備份與批號成績書。內容提供繁中、日文與英文。',
    ja: '現場手順に沿って整理し、初回オンボーディング、役割権限、工場受入、Fail-Safe 停止、システム全体バックアップ、ロット成績書まで扱います。繁体中文・日本語・英語に対応します。',
    en: 'This guide follows the operator workflow and now covers the first-run wizard, role permissions, factory acceptance, Fail-Safe stop-line, full-system backup, and lot certificates. Content is available in Traditional Chinese, Japanese, and English.',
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
            '自下載頁取得 Windows 安裝程式、免安裝壓縮包，或 Linux .deb 套件。',
            'Windows 免安裝版請解壓到固定資料夾（例如 D:\\KensaEye），再啟動 KensaEye.exe。',
            'Linux 請以套件管理員安裝 .deb 後，從應用程式選單或服務方式啟動。',
            '瀏覽器開啟本機操作介面後，依首次上手精靈完成語言、密碼、授權與自我檢測。',
          ],
          ja: [
            'ダウンロードページから Windows インストーラ、ポータブル ZIP、または Linux .deb を入手します。',
            'Windows ポータブル版は固定フォルダ（例: D:\\KensaEye）へ展開し、KensaEye.exe を起動します。',
            'Linux は .deb をパッケージマネージャで導入し、アプリまたはサービスとして起動します。',
            'ブラウザでローカル操作画面を開き、初回オンボーディングで言語、パスワード、ライセンス、自己診断を完了します。',
          ],
          en: [
            'Obtain the Windows installer, portable zip, or Linux .deb from the Download page.',
            'For the Windows portable build, extract to a fixed folder such as D:\\KensaEye and start KensaEye.exe.',
            'On Linux, install the .deb with the package manager and start the app or service.',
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
      'zh-TW': '單次／連續檢查、OK/NG、熱力圖、條碼批號。',
      ja: '単発／連続検査、OK/NG、ヒートマップ、ロット。',
      en: 'Single/continuous inspect, OK/NG, heatmap, lot codes.',
    },
    tags: {
      'zh-TW': ['檢查', 'OK', 'NG', '熱力圖'],
      ja: ['検査', 'OK', 'NG', 'ヒートマップ'],
      en: ['inspect', 'OK', 'NG', 'heatmap'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '單次檢查：按綠色「執行檢查」，或按鍵盤空白鍵 Space。',
            '連續檢查：按「開始連續檢查」，系統持續判定並播放 OK / NG 提示音。',
            '綠色大字 OK 代表良品；紅色大字 NG 代表不良。紅色熱力圖標示刮傷、缺件、燒焦或髒污位置。',
            '若授權包含自動對位，工件歪斜約 ±15° 或位置偏移時，系統會先轉正再檢查。',
            '在批號／工單欄以條碼槍掃描或輸入後按 Enter，可記錄批號；具對應授權時亦可切換品種。',
          ],
          ja: [
            '単発検査：緑の「検査実行」、またはキーボードの Space。',
            '連続検査：「連続検査開始」で自動判定し、OK / NG 音を出力します。',
            '緑の大きな OK は良品、赤の大きな NG は不良です。赤色ヒートマップがキズ、欠品、焼け、汚れの位置を示します。',
            '自動位置補正がライセンスに含まれる場合、約 ±15° の傾きや位置ずれを補正してから検査します。',
            'ロット／作業欄にバーコードを読み取るか入力して Enter するとロットを記録します。対応ライセンスでは品種切替も可能です。',
          ],
          en: [
            'Single shot: press the green Inspect button or the Space bar.',
            'Continuous: Start continuous inspection to judge repeatedly and play OK / NG tones.',
            'Large green OK means accept; large red NG means reject. The red heatmap marks scratches, missing parts, burns, or dirt.',
            'When alignment is licensed, parts skewed about ±15° or shifted in position are rectified before inspection.',
            'Scan or type a lot / work order and press Enter to record it; licensed editions can also switch recipes.',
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
      'zh-TW': '四步驟精靈、光學健康條、ROI、學習與嚴格度。',
      ja: '4 ステップ、光学ヘルスバー、ROI、学習と厳格度。',
      en: 'Four-step wizard, optical health bar, ROI, training, strictness.',
    },
    tags: {
      'zh-TW': ['品種', '學習', 'ROI', '嚴格度'],
      ja: ['品種', '学習', 'ROI', '厳格度'],
      en: ['recipe', 'training', 'ROI', 'strictness'],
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
            '連續拍攝 8–15 張良品，每張可微移 2–3 mm。',
          ],
          ja: [
            '「+ 新規品種」で品名を入力して作成します。',
            'PC USB カメラを起動すると、画面下に光学ヘルスバー（明るさ、ハレーション、ピント）が出ます。',
            '明るさは緑の「適正」、ハレーションが 8% 超なら照明角度か拡散を調整、ピントは緑の「鮮明」にします。',
            '良品を 8〜15 枚撮影し、1 枚ごとに 2〜3 mm ずらします。',
          ],
          en: [
            'Choose + New recipe and enter the product name.',
            'Start the USB camera; the optical health bar shows brightness, glare, and focus.',
            'Keep brightness in the green “OK” band. If glare exceeds 8%, change the light angle or add diffusion. Focus should read green “sharp”.',
            'Capture 8–15 OK images, shifting the part 2–3 mm between shots.',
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
          'zh-TW': '保留預設「標準（9 倍自動擴增）」，按開始學習，約 2–5 秒出現完成報告。',
          ja: '初期値の「標準（9 倍自動水増し）」のまま学習を開始し、約 2〜5 秒で完了レポートを確認します。',
          en: 'Leave the default “Standard (9× automatic augmentation)” setting, start training, and wait about 2–5 seconds for the completion report.',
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
            '放入不良品或載入電腦照片，左右拖曳嚴格度：往左較寬鬆以減少誤報，往右較嚴格以抓出細微刮傷。確認後儲存。',
          ja: 'NG 品を置くか写真を読み込み、スライダーを動かします。左は緩め（過検出減）、右は厳しめ（微細キズ検出）。確認後に保存します。',
          en: 'Place an NG part or load a photo, then move the strictness slider: left is looser to reduce false calls, right is stricter for fine scratches. Save when satisfied.',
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
      'zh-TW': '篩選、一鍵補學、CSV、PDF 成績書。',
      ja: '絞り込み、ワンクリック補習、CSV、PDF 成績書。',
      en: 'Filters, one-click re-learn, CSV, PDF reports.',
    },
    tags: {
      'zh-TW': ['紀錄', '補學', 'CSV', 'PDF'],
      ja: ['履歴', '補習', 'CSV', 'PDF'],
      en: ['history', 'relearn', 'CSV', 'PDF'],
    },
    blocks: [
      {
        type: 'ul',
        items: {
          'zh-TW': [
            '可用品種、只看 NG、批號快速篩選。',
            '誤判修正：點選該筆紀錄，選擇正確標籤（例如將誤判 NG 的良品改為 OK），再按「加入這張照片並立刻重新學習」。',
            '匯出 CSV 內建 UTF-8 BOM，以中文或日文 Excel 開啟不易亂碼。',
            '出貨檢驗成績書可產生含 NG 實拍照與「檢驗／覆核／承認」蓋章欄的 A4 報告，以瀏覽器列印成 PDF。',
          ],
          ja: [
            '品種、NG のみ、ロットで絞り込めます。',
            '誤判定の修正：該当行を開き、正しいラベル（誤って NG になった良品なら OK）を選び、「この画像を再学習に追加して更新」を押します。',
            'CSV は UTF-8 BOM 付きで、中国語／日本語 Excel でも文字化けしにくい形式です。',
            '出荷検査成績書は NG 実写と検印欄（検査／照査／承認）付き A4 帳票を生成し、ブラウザ印刷で PDF 化できます。',
          ],
          en: [
            'Filter by recipe, NG only, or lot.',
            'To correct a miss: open the record, choose the true label (for example OK for a false NG), then add the image and re-learn immediately.',
            'CSV export includes a UTF-8 BOM so Chinese and Japanese Excel open it cleanly.',
            'The shipping inspection report builds an A4 sheet with NG photos and inspection / review / approval stamp fields; print to PDF from the browser.',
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
            '設定 USB / 工業相機來源、解析度與觸發方式。',
            '產品方案（KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro）以授權金鑰解鎖，請在授權欄位輸入有效金鑰後啟用對應功能。',
            '可執行系統自我檢測，在不寫入正式檢查紀錄的前提下驗證示範流程、校正、備份與成績書。',
            '設定 LINE WORKS 等通知通道，以及產線輸出對應。',
          ],
          ja: [
            'USB / 産業カメラの入力、解像度、トリガ方式を設定します。',
            '製品グレード（KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro）はライセンスキーで解除します。有効なキーを入力して機能を有効化してください。',
            'システムセルフテストは、正式な検査履歴を汚さずにデモ、校正、バックアップ、成績書を確認できます。',
            'LINE WORKS などの通知と、ライン出力の対応を設定します。',
          ],
          en: [
            'Configure USB / industrial camera source, resolution, and trigger mode.',
            'Editions (KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro) unlock with a license key. Enter a valid key to enable the purchased features.',
            'Run the system self-test to exercise demo flows, calibration, backup, and reports without writing production history.',
            'Configure LINE WORKS or other notifications and line outputs.',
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
      'zh-TW': 'PLC 與 HTTP API 整合',
      ja: 'PLC と HTTP API 連携',
      en: 'PLC and HTTP API integration',
    },
    summary: {
      'zh-TW': '驗證觸發、SLMP / FINS / Modbus、離線部署。',
      ja: '認証付きトリガ、SLMP / FINS / Modbus、オフライン導入。',
      en: 'Authenticated trigger, SLMP / FINS / Modbus, offline deploy.',
    },
    tags: {
      'zh-TW': ['PLC', 'API', '觸發', '權杖'],
      ja: ['PLC', 'API', 'トリガ', 'トークン'],
      en: ['PLC', 'API', 'trigger', 'token'],
    },
    blocks: [
      {
        type: 'p',
        text: {
          'zh-TW':
            '外部光電感測器、腳踏開關或上位系統可透過本機 HTTP API 觸發目前啟用的品種。此端點需要已驗證的操作員或 API 權杖，不可匿名呼叫。',
          ja: '光電センサ、フットスイッチ、上位システムは、ローカル HTTP API で現在有効な品種の検査を起動できます。このエンドポイントは認証済みオペレータまたは API トークンが必要で、匿名呼び出しはできません。',
          en: 'Photoelectric sensors, foot switches, or host systems can trigger the active recipe through the local HTTP API. The endpoint requires an authenticated operator or API token and cannot be called anonymously.',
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
            'NG 時可聯動剔除、燈塔與蜂鳴器；請由電控人員依現場安全回路設計乾接點。',
            '系統可在無網際網路的工廠內網離線運行；檢查紀錄保存在本機。',
          ],
          ja: [
            '機器設定で API トークンを発行／複製し、PLC ゲートウェイやライン PC の保護された設定にのみ保存します。',
            'KensaEye Pro は OK/NG を三菱 SLMP、オムロン FINS、Modbus TCP、LINE WORKS へ送れます。',
            'NG 時は排出、タワー灯、ブザーと連携できます。ドライ接点は現場の安全回路に合わせて設計してください。',
            'インターネットのない工場 LAN でもオフライン稼働でき、検査記録はローカルに保存されます。',
          ],
          en: [
            'Create or copy an API token in Device Settings and store it only in protected PLC-gateway or line-PC configuration.',
            'KensaEye Pro can send OK/NG results to Mitsubishi SLMP, Omron FINS, Modbus TCP, and LINE WORKS.',
            'NG can drive reject, tower lights, and buzzers; have controls staff design dry contacts to the site safety circuit.',
            'The system can run offline on a factory LAN; inspection history stays on the local machine.',
          ],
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
      'zh-TW': '操作員／工程師／管理員分工，並匯出作業稽核 CSV。',
      ja: 'オペレータ／エンジニア／管理者の分担と、作業監査 CSV の書き出し。',
      en: 'Operator / Engineer / Admin duties, plus operational audit CSV export.',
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
            '工程師：建立與調整品種、嚴格度、驗收測試、相機與產線參數。',
            '管理員：帳號與角色、授權、全系統備份還原、稽核匯出與支援包。',
            'ISO 9001 / IATF 16949 作業可匯出稽核軌跡 CSV，記錄誰在何時變更設定、品種、授權或執行關鍵操作。',
          ],
          ja: [
            'オペレータ：検査実行、当番結果の確認、必要なロット入力。品種モデル、ライセンス、システムバックアップは変更できません。',
            'エンジニア：品種作成と調整、厳格度、受入試験、カメラとラインパラメータ。',
            '管理者：アカウントと役割、ライセンス、システム全体のバックアップ／復元、監査書き出し、サポートバンドル。',
            'ISO 9001 / IATF 16949 運用では監査証跡 CSV を書き出し、誰がいつ設定・品種・ライセンスを変更したか、重要操作を実行したかを残せます。',
          ],
          en: [
            'Operator: run inspections, review the shift result, and enter required lot codes. Operators cannot change recipe models, licenses, or system backups.',
            'Engineer: create and tune recipes, strictness, acceptance tests, camera, and line parameters.',
            'Admin: accounts and roles, licensing, full-system backup and restore, audit export, and the support bundle.',
            'ISO 9001 / IATF 16949 operations can export an audit-trail CSV showing who changed settings, recipes, or licenses, and when key actions ran.',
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
            '依客戶允收標準選定嚴格度門檻，匯出可列印的 HTML / PDF 驗收報告，交品保與客戶簽核。',
          ],
          ja: [
            'エンジニアが独立した OK と NG のテストセットを用意し、学習用の良品写真と混ぜないでください。NG は顧客受入で拾うべき代表欠陥を含めます。',
            'Web UI または kensaeye-bench で、テストセットと現行品種・厳格度を読み込みます。',
            '見逃し率、過検出率、混同行列、厳格度スイープ、CPU P50 / P95 / P99 遅延を確認します。',
            '顧客の受入基準に合わせて厳格度しきい値を決め、印刷可能な HTML / PDF 受入帳票を書き出し、品質と顧客の承認に使います。',
          ],
          en: [
            'Have an engineer prepare independent OK and NG test sets, kept separate from training OK photos. NG samples should cover the defect types the customer acceptance plan must catch.',
            'In the Web UI or with kensaeye-bench, load the test sets plus the current recipe and strictness.',
            'Review miss rate, false reject rate, confusion matrix, strictness sweep, and CPU P50 / P95 / P99 latency.',
            'Pick the strictness threshold against the customer acceptance criteria, then export a printable HTML / PDF acceptance report for QA and customer sign-off.',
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
          ],
          ja: [
            'カメラ・ウォッチドッグが取り込み状態を監視し、切断後は自動再接続します。再接続中および判定タイムアウト 5000 ms では Fail-Safe NG を出し、未完了検査のワークを OK として流しません。',
            '連続 NG 停止の初期値は連続 3 件です。エンジニアが工程に合わせて回数を変えられますが、本番前に品質と確認してください。',
            '停止や連続 NG は HTTP Webhook、LINE WORKS、Slack、Teams へ通知できます。通知先は管理された社内 LAN か承認済みサービスに限定します。',
            'PLC の排出回路は Fail-Safe NG を通常 NG と同じく排出とし、画面タイムアウトを理由に通過させないでください。',
          ],
          en: [
            'Camera watchdog monitors capture and auto-reconnects after a drop. During reconnect, and when judgment exceeds the 5000 ms timeout, the system emits Fail-Safe NG so an unfinished part is not passed as OK.',
            'Consecutive-NG stop-line defaults to 3 NG results in a row. An engineer may change the count for the process, but QA should confirm it before go-live.',
            'Stop-line or consecutive NG can notify HTTP Webhook, LINE WORKS, Slack, or Teams. Keep those channels on a controlled LAN or an approved outbound service.',
            'The PLC reject circuit should treat Fail-Safe NG the same as a normal NG. Do not pass a part because the screen timed out.',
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
            '還原前請核對備份檔 SHA-256。驗證失敗時不要覆寫正式系統。',
            '檢查紀錄與影像依現場保存政策定期清理。請先確認客戶或 ISO 要求的最短保存天數，再設定自動保留。',
            '備份檔含生產資料，請存放於受控的品管或工程目錄，並限制複製到個人隨身碟。',
          ],
          ja: [
            '管理者はシステム全体バックアップ kensaeye-system.zip を書き出せます。品種、設定、アカウント、必要な運用データを含みます。単一品種の移設は引き続き .kensaeye.zip を使います。',
            '復元前にバックアップの SHA-256 を照合します。検証に失敗した場合は本番システムを上書きしないでください。',
            '検査履歴と画像は現場の保存方針に従って定期削除します。顧客や ISO が求める最短保存日数を確認してから自動保持を設定します。',
            'バックアップには生産データが含まれるため、管理された品質／技術フォルダに保管し、個人 USB への複製を制限します。',
          ],
          en: [
            'An admin can export a full-system backup as kensaeye-system.zip, covering recipes, settings, accounts, and required operational data. Single-recipe moves still use .kensaeye.zip.',
            'Verify the backup SHA-256 before restore. Do not overwrite the production system if verification fails.',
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
            '在檢查紀錄依批號篩選後，產生 A4 批號檢驗成績書。報告含 NG 縮圖，以及擔當／確認／承認簽核蓋章欄。',
            '每日或每批可匯出品保 CSV，查看良率與 Top-NG 不良類型，供班會與客戶追溯。',
            'CSV 維持 UTF-8 BOM，方便繁中或日文 Excel 開啟。',
            '成績書與 CSV 屬品質紀錄，請依文件管制流程歸檔，不要只留在操作電腦桌面。',
          ],
          ja: [
            '検査履歴をロットで絞り込み、A4 ロット検査成績書を作成します。NG サムネイルと担当／確認／承認の押印欄があります。',
            '日次またはロット単位で品質 CSV を書き出し、歩留まりと Top-NG 不良種別を朝会や顧客トレーサビリティに使います。',
            'CSV は UTF-8 BOM 付きで、繁体中文／日本語 Excel でも開きやすい形式です。',
            '成績書と CSV は品質記録です。文書管理手順で保管し、操作 PC のデスクトップだけに残さないでください。',
          ],
          en: [
            'Filter History by lot, then generate the A4 lot certificate of inspection. The sheet includes NG thumbnails and 擔當／確認／承認 sign-off stamp fields.',
            'Export a daily or lot QA CSV for yield and Top-NG defect types, for shift meetings and customer traceability.',
            'CSV files keep a UTF-8 BOM so Traditional Chinese and Japanese Excel open them cleanly.',
            'Certificates and CSV files are quality records. File them under document control instead of leaving them only on the operator desktop.',
          ],
        },
      },
    ],
  },
]
