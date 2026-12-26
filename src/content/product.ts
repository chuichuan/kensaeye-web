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
      'KensaEye 讓現場品管不必寫程式、不必準備獨立顯卡。用良品照片就能在約 30 秒內建立第一個檢查品種，並在 Intel CPU 上完成高速判定。現已內建工廠驗收、24/7 產線可靠度、ISO 追溯、離線災備、PLC / Modbus TCP、OPC-UA、MES 暫存轉送與條碼序號追溯、SPC 製程漂移預警、品種版本與一鍵回滾、三班交接報告，以及多工位／多相機同步檢查、NG 缺陷分類與 Pareto 80/20 分析、異常熱力圖疊加，並提供商用 Pilot SOP 與 FAT／SAT 交付。',
    ja: 'KensaEye は、プログラミングも専用 GPU も不要です。良品写真だけで約 30 秒で最初の品種を立ち上げ、Intel CPU 上で高速判定します。工場受入、24/7 ライン信頼性、ISO トレーサビリティ、オフライン災害復旧、PLC / Modbus TCP、OPC-UA、MES 蓄積転送、バーコード／シリアル追跡、SPC 工程ドリフト早期警報、品種バージョンとワンクリックロールバック、3 交代引き継ぎ帳票に加え、複数ステーション／複数カメラの同期検査、NG 欠陥分類と Pareto 80/20 分析、異常ヒートマップ重ね表示、商用 Pilot SOP と FAT／SAT 納入まで備えています。',
    en: 'KensaEye lets shop-floor QC start without code or a discrete GPU. Teach a recipe from OK photos in about 30 seconds, then inspect at high speed on an Intel CPU. Commercial line features now include factory acceptance, 24/7 reliability, ISO traceability, air-gapped recovery, PLC / Modbus TCP, OPC-UA, MES store-and-forward, barcode / serial traceability, SPC process-drift early warning, recipe versioning with one-click rollback, 3-shift handover reports, plus multi-station / multi-camera synchronized inspection, NG defect classification with Pareto 80/20 analytics, anomaly heatmap overlay, and commercial Pilot SOP / FAT-SAT delivery.',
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
      'Powered by BSeq™：精確變異、零振鈴的多尺度 CPU 前處理，在無需昂貴 GPU 的前提下保留銳利微瑕邊緣。',
    ja: 'Powered by BSeq™：正確な分散とリンギングなしのマルチスケール CPU 前処理で、高価な GPU なしに微細欠陥のエッジを鮮明に保持します。',
    en: 'Powered by BSeq™: exact-variance, zero-ringing multi-scale CPU pre-processing that preserves sharp micro-defect edges without an expensive GPU.',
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
      '同一套主程式，以硬體綁定的 Ed25519 授權金鑰解鎖對應功能。可先啟用 30 天 KensaEye Pro 試用；正式金鑰請向授權窗口取得後，於設備設定中啟用。無法在設定畫面任意切換未授權方案。',
    ja: '同一の本体プログラムを、ハードウェア紐付けの Ed25519 ライセンスキーで機能解除します。まず 30 日間の KensaEye Pro 試用を開始でき、正式キーは窓口で入手して機器設定から有効化します。未購入グレードを設定画面で自由に切り替えることはできません。',
    en: 'One application, unlocked by a hardware-bound Ed25519 license key. Start with a 30-day KensaEye Pro trial, then enter the purchased key in Device Settings. Editions cannot be freely toggled without a valid license.',
  } satisfies Localized,
  workflowTitle: {
    'zh-TW': '現場四步驟上手',
    ja: '現場 4 ステップ',
    en: 'Four shop-floor steps',
  } satisfies Localized,
  factoryTitle: {
    'zh-TW': '商用產線完整能力',
    ja: '商用ラインの標準機能',
    en: 'Commercial factory capabilities',
  } satisfies Localized,
  factoryLead: {
    'zh-TW':
      'KensaEye 已從快速建品種，擴充為可驗收、可追溯、可離線維運，能與 PLC、OPC-UA、MES 及條碼工單整合，並以 SPC 預警、品種版本回滾、三班交接、多工位同步檢查、缺陷 Pareto 分析、熱力圖疊加，以及 Pilot SOP／FAT-SAT 支援日常品保與商用交付。以下能力以公開產品層級說明，不含內部實作細節。',
    ja: 'KensaEye は品種の素早い立ち上げに加え、受入・トレーサビリティ・オフライン保守、PLC、OPC-UA、MES、バーコード作業指示との連携、さらに SPC 早期警報、品種バージョンのロールバック、3 交代引き継ぎ、複数ステーション同期検査、欠陥 Pareto 分析、ヒートマップ重ね表示、Pilot SOP／FAT-SAT まで担う工場向け検査システムです。以下は公開製品レベルの説明であり、内部実装の詳細は含みません。',
    en: 'KensaEye now covers more than fast recipe setup: factory acceptance, traceability, air-gapped maintenance, integration with PLC, OPC-UA, MES, and barcode work orders, plus SPC early warning, recipe rollback, 3-shift handover, multi-station synchronized inspection, defect Pareto analytics, heatmap overlay, and Pilot SOP / FAT-SAT for daily QA and commercial delivery. The notes below stay at the public product level and omit internal implementation detail.',
  } satisfies Localized,
  factory: [
    {
      title: {
        'zh-TW': 'Powered by BSeq™ CPU 精密前處理',
        ja: 'Powered by BSeq™ CPU 精密前処理',
        en: 'Powered by BSeq™ CPU pre-processing',
      },
      body: {
        'zh-TW':
          'BSeq™ 在 CPU 上執行精確變異、零振鈴的多尺度前處理，保留刮傷、缺角與細微髒污的銳利邊緣。產線工控機不必加裝昂貴獨立 GPU。',
        ja: 'BSeq™ は CPU 上で正確な分散・リンギングなしのマルチスケール前処理を行い、キズ、欠け、微細な汚れのエッジを鮮明に保ちます。ライン PC に高価な専用 GPU は不要です。',
        en: 'BSeq™ runs exact-variance, zero-ringing multi-scale pre-processing on CPU so scratches, chips, and fine contamination keep sharp edges. Line PCs do not need an expensive discrete GPU.',
      },
    },
    {
      title: {
        'zh-TW': '四階授權方案與 30 天 Pro 試用',
        ja: '4 グレードと 30 日 Pro 試用',
        en: 'Four editions and a 30-day Pro trial',
      },
      body: {
        'zh-TW':
          'KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro 以硬體綁定的 Ed25519 授權解鎖。首次導入可啟用 30 天 Pro 試用，再依採購方案更換正式金鑰。',
        ja: 'KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro はハードウェア紐付けの Ed25519 ライセンスで解除します。導入時は 30 日間の Pro 試用を開始し、購入後に正式キーへ切り替えます。',
        en: 'KensaEye / KensaEye+ / KensaEye TEXT / KensaEye Pro unlock with hardware-bound Ed25519 licensing. Rollout can start on a 30-day Pro trial, then switch to the purchased key.',
      },
    },
    {
      title: {
        'zh-TW': '工廠驗收基準套件',
        ja: '工場受入ベンチマーク',
        en: 'Factory acceptance benchmark suite',
      },
      body: {
        'zh-TW':
          '以 kensaeye-bench 與 Web UI 對 OK/NG 測試集產出漏檢率、誤殺率、混淆矩陣、嚴格度掃描與 CPU P50 / P95 / P99，並可列印 HTML / PDF 驗收報告。',
        ja: 'kensaeye-bench と Web UI で OK/NG テストセットを評価し、見逃し率、過検出率、混同行列、厳格度スイープ、CPU P50 / P95 / P99 を出力。HTML / PDF の受入帳票を印刷できます。',
        en: 'kensaeye-bench and the Web UI score OK/NG test sets for miss rate, false reject rate, confusion matrix, strictness sweep, and CPU P50 / P95 / P99, then print an HTML / PDF acceptance report.',
      },
    },
    {
      title: {
        'zh-TW': '24/7 產線可靠度與 Fail-Safe NG',
        ja: '24/7 ライン信頼性と Fail-Safe NG',
        en: '24/7 line reliability and Fail-Safe NG',
      },
      body: {
        'zh-TW':
          '相機看門狗會自動重連。逾時 5000 ms 或相機斷線時，系統以 Fail-Safe NG 剔除，避免不良品被當成 OK 放行。連續 NG（預設 3 件）可停線，並以 HTTP Webhook、LINE WORKS、Slack 或 Teams 通知。',
        ja: 'カメラ・ウォッチドッグが自動再接続します。5000 ms のタイムアウトやカメラ切断時は Fail-Safe NG で排出し、不良を OK として流しません。連続 NG（初期値 3 件）でライン停止でき、HTTP Webhook、LINE WORKS、Slack、Teams へ通知します。',
        en: 'Camera watchdog auto-reconnects. A 5000 ms timeout or camera drop triggers Fail-Safe NG so defective parts are rejected instead of passed. Consecutive NG (default 3) can stop the line and alert via HTTP Webhook, LINE WORKS, Slack, or Teams.',
      },
    },
    {
      title: {
        'zh-TW': '工廠品保、權限與 ISO 追溯',
        ja: '工場品質、権限、ISO トレーサビリティ',
        en: 'Factory QA, roles, and ISO traceability',
      },
      body: {
        'zh-TW':
          '角色權限分為操作員／工程師／管理員。ISO 9001 / IATF 16949 作業可匯出稽核軌跡 CSV。每日／批號良率、NG 缺陷分類與 Pareto 80/20 分析，以及含 NG 縮圖、前段缺陷與擔當／確認／承認蓋章欄的 A4 批號檢驗成績書，支援現場簽核。',
        ja: '役割はオペレータ／エンジニア／管理者。ISO 9001 / IATF 16949 運用向けに監査証跡 CSV を書き出せます。日次／ロット歩留まり、NG 欠陥分類と Pareto 80/20 分析、NG サムネイル、上位欠陥、担当／確認／承認の押印欄付き A4 ロット検査成績書で現場承認を残せます。',
        en: 'Roles are Operator / Engineer / Admin. ISO 9001 / IATF 16949 operations can export an audit-trail CSV. Daily and lot yield analytics, NG defect classification with Pareto 80/20, and an A4 lot certificate with NG thumbnails, leading defects, and 擔當／確認／承認 sign-off stamps support shop-floor approval.',
      },
    },
    {
      title: {
        'zh-TW': '災備還原與離線工廠維運',
        ja: '災害復旧とオフライン工場保守',
        en: 'Disaster recovery and air-gapped operations',
      },
      body: {
        'zh-TW':
          '全系統備份還原使用 kensaeye-system.zip，並以 SHA-256 驗證。一鍵匯出已去識別的 kensaeye-support.zip 支援包。離線更新先做 SHA-256 預檢。首次啟動提供約 5 分鐘上手精靈。',
        ja: 'システム全体のバックアップ／復元は kensaeye-system.zip を使い、SHA-256 で検証します。ワンクリックで秘匿化した kensaeye-support.zip を書き出せます。オフライン更新は SHA-256 事前確認を行い、初回起動は約 5 分のオンボーディングウィザードです。',
        en: 'Full-system backup and restore uses kensaeye-system.zip with SHA-256 verification. One click exports a sanitized kensaeye-support.zip diagnostics bundle. Offline updates run a SHA-256 pre-flight check, and first run opens a 5-minute onboarding wizard.',
      },
    },
    {
      title: {
        'zh-TW': 'PLC / Modbus TCP 雙模式',
        ja: 'PLC / Modbus TCP デュアルモード',
        en: 'PLC / Modbus TCP dual mode',
      },
      body: {
        'zh-TW':
          'KensaEye Pro 以純 Go 提供 Client 與 Server 雙模式 MBAP，支援 FC01–06／15／16。可設定 Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連續 NG 停線位元與 Heartbeat，並提供即時連線測試與無硬體模擬觸發。',
        ja: 'KensaEye Pro は純 Go で Client / Server の MBAP デュアルモードを提供し、FC01–06／15／16 に対応します。Trigger、Ready、Busy、OK/NG、Result Code、Fail-Safe（result_code=3）、連続 NG 停止ビット、Heartbeat を設定でき、ライブ接続試験とハードなし模擬トリガも使えます。',
        en: 'KensaEye Pro provides pure-Go Client and Server dual-mode MBAP with FC01–06/15/16. The register map covers Trigger, Ready, Busy, OK/NG, Result Code, Fail-Safe (result_code=3), the consecutive-NG stop-line bit, and Heartbeat, plus a live connection test and no-hardware simulate trigger.',
      },
    },
    {
      title: {
        'zh-TW': 'OPC-UA 工業遙測',
        ja: 'OPC-UA 産業テレメトリ',
        en: 'OPC-UA industrial telemetry',
      },
      body: {
        'zh-TW':
          'KensaEye Pro 可設定 OPC-UA 端點，對外提供即時工業節點：系統 Ready／Busy／Heartbeat／相機、目前品種／批號／序號、最近結果／分數、計數／良率、停線／連續 NG，以及 SPC 狀態 spcStatus。內建即時節點檢視器，方便電控與 MES 對點。',
        ja: 'KensaEye Pro は OPC-UA エンドポイントを設定でき、リアルタイム産業ノードを公開します。システム Ready／Busy／Heartbeat／カメラ、現行品種／ロット／シリアル、直近結果／スコア、カウント／歩留まり、停止／連続 NG、および SPC 状態 spcStatus。内蔵のライブノードビューアで電装と MES の照合ができます。',
        en: 'KensaEye Pro exposes a configurable OPC-UA endpoint with real-time industrial nodes covering System Ready/Busy/Heartbeat/Camera, Active Recipe/Lot/Serial, Last Result/Score, Counts/Yield, Stop-Line/Consecutive NG, and SPC status spcStatus, plus a built-in live node viewer for controls and MES checkout.',
      },
    },
    {
      title: {
        'zh-TW': 'MES 回報與離線暫存轉送',
        ja: 'MES 報告とオフライン蓄積転送',
        en: 'MES reporting and offline store-and-forward',
      },
      body: {
        'zh-TW':
          'KensaEye Pro 可以 REST JSON 推送到工廠內網 MES（阻擋雲端中繼資料），或以原子寫入的 Watch-Folder 投放 CSV／JSON，供氣隙 ERP／MES 取檔。紀錄先寫入 SQLite 待送佇列，斷線時自動指數退避重送，檢查紀錄不因網路中斷而遺失。',
        ja: 'KensaEye Pro は工場 LAN 向け REST JSON プッシュ（クラウドのメタデータ送信を遮断）と、エアギャップ ERP／MES 向けの原子的 Watch-Folder CSV／JSON 投下に対応します。記録は SQLite 送信待ちキューへ入り、切断時は指数バックオフで自動再送するため、ネットワーク障害でも検査記録を失いません。',
        en: 'KensaEye Pro can push REST JSON to a factory-LAN MES (cloud metadata blocked) or drop CSV/JSON files atomically into a Watch-Folder for air-gapped ERP/MES. Records enter a SQLite outbox and replay with automatic exponential backoff, so inspection records are not lost during network outages.',
      },
    },
    {
      title: {
        'zh-TW': '條碼、序號與工單追溯',
        ja: 'バーコード、シリアル、作業指示の追跡',
        en: 'Barcode, serial, and work-order traceability',
      },
      body: {
        'zh-TW':
          '檢查頁可接收 USB HID 條碼槍輸入，並可選擇掃描後自動檢查。批號、序號與工單會帶入檢查紀錄篩選、CSV 匯出與 A4 批號檢驗成績書，方便現場對帳與客訴追溯。',
        ja: '検査画面は USB HID バーコードスキャナ入力に対応し、スキャン後の自動検査も選べます。ロット、シリアル、作業指示は履歴の絞り込み、CSV 書き出し、A4 ロット検査成績書まで引き継がれ、現場照合とクレーム追跡に使えます。',
        en: 'The Inspect page accepts USB HID barcode scanner input, with optional Scan & Auto-Inspect. Lot, serial, and work-order values carry through History filters, CSV exports, and A4 lot inspection certificates for shop-floor reconciliation and complaint tracing.',
      },
    },
    {
      title: {
        'zh-TW': '工廠整合的權限、稽核與密鑰遮蔽',
        ja: '工場連携の権限、監査、秘密情報の秘匿',
        en: 'Factory-integration roles, audit, and secret redaction',
      },
      body: {
        'zh-TW':
          'PLC、OPC-UA 與 MES 寫入設定僅限管理員；工程師可執行連線測試與模擬觸發。ISO 9001／IATF 16949 作業會記錄整合設定變更。讀取設定與匯出 kensaeye-support.zip 時，MES 權杖會自動遮蔽。',
        ja: 'PLC、OPC-UA、MES の書き込み設定は管理者のみ。エンジニアは接続試験と模擬トリガを実行できます。ISO 9001／IATF 16949 運用では連携設定の変更を記録します。設定の読み取りと kensaeye-support.zip 書き出しでは MES トークンを自動で秘匿します。',
        en: 'PLC, OPC-UA, and MES write settings are Admin-only; Engineers can run connection tests and simulate triggers. ISO 9001 / IATF 16949 operations log integration setting changes. MES tokens are automatically redacted from settings reads and from kensaeye-support.zip.',
      },
    },
    {
      title: {
        'zh-TW': 'SPC 統計製程管制與漂移預警',
        ja: 'SPC 統計的工程管理とドリフト早期警報',
        en: 'SPC statistical process control and drift early warning',
      },
      body: {
        'zh-TW':
          '依品種（可選批號）計算平均值、標準差、移動全距、UCL／LCL、警告限、分數分布直方圖，以及 Cp／Cpk／Ppk。分數朝門檻上升、重複落入警告區，或光學亮度／清晰度漂移時，可在連續 NG 停線前通知工程師，並連動警報規則、健康狀態與 OPC-UA spcStatus。',
        ja: '品種（任意でロット）ごとに平均、標準偏差、移動範囲、UCL／LCL、警告限界、スコア分布ヒストグラム、Cp／Cpk／Ppk を算出します。スコアがしきい値へ上昇、警告帯への反復進入、または光学の明るさ／鮮明さドリフトを、連続 NG 停止の前にエンジニアへ知らせ、アラーム規則、ヘルス状態、OPC-UA の spcStatus と連携します。',
        en: 'Per recipe, and optionally per lot, KensaEye computes mean, sigma, moving range, UCL/LCL, warning limits, a score-distribution histogram, and Cp / Cpk / Ppk. A rising trend toward the threshold, repeated warning-zone hits, or optical brightness / sharpness drift alerts engineers before a consecutive-NG stop-line, and ties into alert rules, Health status, and OPC-UA spcStatus.',
      },
    },
    {
      title: {
        'zh-TW': '品種版本、差異比對與一鍵回滾',
        ja: '品種バージョン、差分、ワンクリックロールバック',
        en: 'Recipe versioning, diff, and one-click rollback',
      },
      body: {
        'zh-TW':
          '每次建立品種、調整門檻／ROI／嚴格度，或重新執行 AI 學習，都會自動留下不可竄改的版本快照與欄位級差異。可標記 Verified Golden，工程師與管理員可一鍵回滾，ISO 9001／IATF 16949 稽核會記錄 recipe_rollback。',
        ja: '品種作成、しきい値／ROI／厳格度の変更、AI 再学習のたびに、改ざんできないバージョンスナップショットと項目単位の差分を自動保存します。Verified Golden を付けられ、エンジニアと管理者はワンクリックでロールバックでき、ISO 9001／IATF 16949 監査は recipe_rollback を記録します。',
        en: 'Every recipe creation, threshold / ROI / strictness edit, or AI retrain automatically stores an immutable version snapshot with a field-level diff. Teams can tag a Verified Golden, Engineers and Admins can one-click rollback, and ISO 9001 / IATF 16949 audit logging records recipe_rollback.',
      },
    },
    {
      title: {
        'zh-TW': '三班交接報告',
        ja: '3 交代の引き継ぎ帳票',
        en: '3-shift handover reports',
      },
      body: {
        'zh-TW':
          '可自訂早班／中班／晚班時段，彙整當班檢查件數、良率、主要 NG 原因、Pareto 前段缺陷，以及停線與 SPC 事件。可列印含班長／品保簽核欄的 A4 交接單，並匯出 UTF-8 BOM CSV。',
        ja: '朝番／中番／夜番の時間帯を設定でき、当番の検査件数、歩留まり、主な NG 原因、Pareto 上位欠陥、停止と SPC イベントをまとめます。班長／品質の押印欄付き A4 引き継ぎ票を印刷でき、UTF-8 BOM 付き CSV も書き出せます。',
        en: 'Configure Morning / Swing / Night windows to summarize shift inspection totals, yield %, top NG causes, leading Pareto defects, and stop-line plus SPC events. Print an A4 Shift Handover Sheet with shift-lead / QA sign-off boxes, and export a UTF-8 BOM CSV.',
      },
    },
    {
      title: {
        'zh-TW': '多工位／多相機同步檢查',
        ja: '複数ステーション／複数カメラの同期検査',
        en: 'Multi-station / multi-camera synchronized inspection',
      },
      body: {
        'zh-TW':
          '同一台工控機可同時檢查多個角度或工位。授權上限為：標準版 1 站、KensaEye+／KensaEye TEXT 最多 2 站、KensaEye Pro 最多 4 站。任一工位 NG 或 Fail-Safe，會合成工件 NG／FAIL-SAFE 判定，並自動傳送到停線警報、PLC 與 MES。',
        ja: '1 台の産業 PC で複数の角度やステーションを同時に検査できます。ライセンス上限は標準 1 ステーション、KensaEye+／KensaEye TEXT は最大 2 ステーション、KensaEye Pro は最大 4 ステーションです。いずれかのステーションが NG または Fail-Safe になると、ワークの NG／FAIL-SAFE 判定へ合成され、停止アラーム、PLC、MES へ自動伝達されます。',
        en: 'One industrial PC can inspect multiple angles or stations at the same time. License limits are 1 station on Standard, up to 2 stations on KensaEye+ / KensaEye TEXT, and up to 4 stations on KensaEye Pro. Any station NG or Fail-Safe becomes a combined workpiece NG / FAIL-SAFE verdict and is propagated automatically to stop-line alerts, PLC, and MES.',
      },
    },
    {
      title: {
        'zh-TW': 'NG 缺陷分類與 Pareto 80/20 分析',
        ja: 'NG 欠陥分類と Pareto 80/20 分析',
        en: 'NG defect classification and Pareto 80/20 analytics',
      },
      body: {
        'zh-TW':
          '內建三語缺陷類別：刮傷 Scratch、污漬 Stain、缺料 Missing、變形 Deform、異物 Foreign Matter、其他 Other，並可由管理員新增自訂標籤。Pareto 長條圖與累積百分比標出前段缺陷，並直接帶入三班交接報告與 A4 批號檢驗成績書。',
        ja: '三言語の欠陥分類を内蔵します：キズ Scratch、汚れ Stain、欠品 Missing、変形 Deform、異物 Foreign Matter、その他 Other。管理者は独自タグを追加できます。Pareto 棒グラフと累積％が上位欠陥を示し、3 交代引き継ぎ帳票と A4 ロット検査成績書へ直接反映されます。',
        en: 'Built-in trilingual defect categories are Scratch 刮傷, Stain 污漬, Missing 缺料, Deform 變形, Foreign Matter 異物, and Other 其他, plus admin-customizable tags. A Pareto bar chart with cumulative % highlights the leading defects and feeds directly into 3-shift handover reports and A4 lot certificates.',
      },
    },
    {
      title: {
        'zh-TW': '異常熱力圖疊加',
        ja: '異常ヒートマップ重ね表示',
        en: 'Anomaly heatmap overlay',
      },
      body: {
        'zh-TW':
          '即時檢查與檢查紀錄畫面都可開關異常熱力圖，並以透明度滑桿調整疊加強度，方便現場立刻定位刮傷、污漬、缺料或其他缺陷位置。',
        ja: 'ライブ検査画面と履歴画面の両方で異常ヒートマップを切り替え、透明度スライダーで重ね具合を調整できます。キズ、汚れ、欠品などの位置を現場ですぐ特定できます。',
        en: 'Live inspection and History views can toggle the anomaly heatmap and adjust overlay strength with an opacity slider, so operators can locate scratches, stains, missing features, or other defects at a glance.',
      },
    },
    {
      title: {
        'zh-TW': '商用現場交付：Pilot SOP 與 FAT／SAT',
        ja: '商用現場納入：Pilot SOP と FAT／SAT',
        en: 'Commercial field delivery: Pilot SOP and FAT / SAT',
      },
      body: {
        'zh-TW':
          '導入流程提供結構化 Pilot SOP、雙語 FAT／SAT 驗收清單，以及與 KensaEye 授權對齊的四階方案對照，方便試產、工廠驗收與現場驗收依同一套標準簽核。',
        ja: '導入手順として、構造化した Pilot SOP、二言語の FAT／SAT 受入チェックリスト、KensaEye ライセンスに合わせた 4 グレード対照を用意し、試作、工場受入、現地受入を同じ基準で承認できます。',
        en: 'Rollout includes a structured Pilot SOP, a bilingual FAT / SAT acceptance checklist, and a 4-edition matrix aligned with KensaEye licensing, so pilot, factory acceptance, and site acceptance can sign off against the same standard.',
      },
    },
  ],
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
          'BSeq™ 提供精確變異、零振鈴的多尺度 CPU 前處理，讓刮傷、缺角與細微髒污在無需昂貴 GPU 的管線中仍保有清楚輪廓，利於後續異常熱力圖定位。',
        ja: 'BSeq™ は正確な分散とリンギングのないマルチスケール CPU 前処理により、高価な GPU なしでもキズ・欠け・微細な汚れの輪郭を鮮明に保ち、異常ヒートマップの位置特定を助けます。',
        en: 'BSeq™ applies exact-variance, zero-ringing multi-scale CPU pre-processing so scratches, chips, and fine contamination keep a clear outline without an expensive GPU, aiding heatmap localization.',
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
          '檢查執行、品種與 AI 學習、檢查紀錄、設備設定。大字 OK／NG、可開關並調整透明度的異常熱力圖、空白鍵單次檢查，適合非工程背景的品管人員。',
        ja: '検査実行、品種・AI学習、検査履歴、機器設定。大きな OK/NG 表示、切替と透明度調整ができる異常ヒートマップ、Space キーでの単発検査に対応し、非エンジニアの現場担当者でも扱えます。',
        en: 'Inspect, Recipes & AI Training, History & Reports, and Device Settings. Large OK/NG type, a toggleable anomaly heatmap with opacity control, and Space-bar single shots are designed for QC staff without an engineering background.',
      },
    },
    {
      title: {
        'zh-TW': '正式檢驗成績書與工廠系統連動',
        ja: '正式な検査成績書と工場システム連携',
        en: 'Formal inspection reports and factory system I/O',
      },
      body: {
        'zh-TW':
          '可產出含 NG 實拍照、缺陷分類、Pareto 前段原因、條碼／序號與檢驗／覆核／承認蓋章欄的 A4 PDF，以及三班 A4 交接單。KensaEye Pro 可整合三菱 SLMP、Omron FINS、Modbus TCP 雙模式、OPC-UA 遙測（含 spcStatus）、MES 暫存轉送與 LINE WORKS；多工位合成 NG／FAIL-SAFE 會一併送到停線警報、PLC 與 MES。外部 HTTP 觸發需通過操作員或 API 權杖驗證。',
        ja: 'NG 実写、欠陥分類、Pareto 上位原因、バーコード／シリアル、検印欄（検査／照査／承認）付きの A4 PDF と、3 交代の A4 引き継ぎ票を出力できます。KensaEye Pro は三菱 SLMP、オムロン FINS、Modbus TCP デュアルモード、OPC-UA テレメトリ（spcStatus を含む）、MES 蓄積転送、LINE WORKS に対応。複数ステーションの合成 NG／FAIL-SAFE は停止アラーム、PLC、MES へも送られます。外部 HTTP トリガはオペレータまたは API トークン認証が必要です。',
        en: 'Export an A4 PDF with NG photos, defect classes, leading Pareto causes, barcode / serial values, and inspection / review / approval stamp fields, plus a 3-shift A4 handover sheet. KensaEye Pro integrates Mitsubishi SLMP, Omron FINS, Modbus TCP dual mode, OPC-UA telemetry including spcStatus, MES store-and-forward, and LINE WORKS. A combined multi-station NG / FAIL-SAFE verdict is also sent to stop-line alerts, PLC, and MES. External HTTP triggers require an authenticated operator or API token.',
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
        'zh-TW': '標準版 · 外觀、防呆與 1 站檢查',
        ja: '標準版 · 外観、ポカヨケ、1 ステーション検査',
        en: 'Standard · appearance, poka-yoke, and 1-station inspection',
      },
    },
    {
      name: 'KensaEye+',
      role: {
        'zh-TW': '形狀尺寸版 · 對位、實寸與最多 2 站',
        ja: '形状寸法版 · 位置補正、実寸、最大 2 ステーション',
        en: 'Metrology · alignment, millimetres, and up to 2 stations',
      },
    },
    {
      name: 'KensaEye TEXT',
      role: {
        'zh-TW': '文字版 · 印字、效期與最多 2 站',
        ja: '文字版 · 印字、賞味期限、最大 2 ステーション',
        en: 'Text · print, date codes, and up to 2 stations',
      },
    },
    {
      name: 'KensaEye Pro',
      role: {
        'zh-TW': '產線旗艦 · 最多 4 站同步、複合判定、PLC、OPC-UA、MES 與 SPC 狀態',
        ja: 'ライン旗艦 · 最大 4 ステーション同期、複合判定、PLC、OPC-UA、MES、SPC 状態',
        en: 'Line flagship · up to 4-station sync, multi-stage AI, PLC, OPC-UA, MES, and SPC status',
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
        'zh-TW': '三菱 SLMP／Omron FINS／Modbus TCP 雙模式',
        ja: '三菱 SLMP／オムロン FINS／Modbus TCP デュアルモード',
        en: 'Mitsubishi SLMP / Omron FINS / Modbus TCP dual mode',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': 'OPC-UA 工業遙測、spcStatus 與即時檢視',
        ja: 'OPC-UA 産業テレメトリ、spcStatus、ライブ表示',
        en: 'OPC-UA industrial telemetry, spcStatus, and live viewer',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': 'MES REST／Watch-Folder 與離線暫存轉送',
        ja: 'MES REST／Watch-Folder とオフライン蓄積転送',
        en: 'MES REST / Watch-Folder with offline store-and-forward',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': 'USB HID 條碼／序號追溯與掃描後自動檢查',
        ja: 'USB HID バーコード／シリアル追跡とスキャン後自動検査',
        en: 'USB HID barcode / serial traceability and Scan & Auto-Inspect',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': 'SPC 統計製程管制、Cp／Cpk／Ppk 與漂移預警',
        ja: 'SPC 統計的工程管理、Cp／Cpk／Ppk、ドリフト早期警報',
        en: 'SPC process control, Cp / Cpk / Ppk, and drift early warning',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '品種版本快照、差異比對與一鍵回滾',
        ja: '品種バージョンスナップショット、差分、ワンクリックロールバック',
        en: 'Recipe version snapshots, field-level diff, and one-click rollback',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '三班交接報告、A4 交接單與 UTF-8 BOM CSV',
        ja: '3 交代引き継ぎ帳票、A4 票、UTF-8 BOM CSV',
        en: '3-shift handover reports, A4 sheet, and UTF-8 BOM CSV',
      },
      standard: true,
      plus: true,
      text: true,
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
    {
      feature: {
        'zh-TW': '多工位／多相機同步檢查（標準 1 站）',
        ja: '複数ステーション／複数カメラ同期検査（標準 1 ステーション）',
        en: 'Multi-station / multi-camera synchronized inspection (Standard: 1 station)',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '最多 2 站同步檢查',
        ja: '最大 2 ステーションの同期検査',
        en: 'Synchronized inspection on up to 2 stations',
      },
      standard: false,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '最多 4 站同步檢查',
        ja: '最大 4 ステーションの同期検査',
        en: 'Synchronized inspection on up to 4 stations',
      },
      standard: false,
      plus: false,
      text: false,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '任一工位 NG／Fail-Safe 合成工件判定，並傳送停線、PLC 與 MES',
        ja: 'いずれかのステーション NG／Fail-Safe をワーク判定へ合成し、停止・PLC・MES へ伝達',
        en: 'Any-station NG / Fail-Safe combined into the workpiece verdict and sent to stop-line, PLC, and MES',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': 'NG 缺陷分類（三語內建類別與管理員自訂標籤）',
        ja: 'NG 欠陥分類（三言語の内蔵分類と管理者カスタムタグ）',
        en: 'NG defect classification (trilingual built-in categories and admin tags)',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': 'Pareto 80/20 長條圖與累積百分比，帶入交接報告與 A4 成績書',
        ja: 'Pareto 80/20 棒グラフと累積％、引き継ぎ帳票と A4 成績書へ反映',
        en: 'Pareto 80/20 bar + cumulative % chart, fed into handover reports and A4 certificates',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '即時檢查與紀錄畫面可開關熱力圖並調整透明度',
        ja: 'ライブ検査と履歴画面でヒートマップ切替と透明度調整',
        en: 'Toggleable heatmap with opacity slider on live inspection and History',
      },
      standard: true,
      plus: true,
      text: true,
      pro: true,
    },
    {
      feature: {
        'zh-TW': '商用 Pilot SOP 與雙語 FAT／SAT 驗收清單',
        ja: '商用 Pilot SOP と二言語 FAT／SAT 受入チェックリスト',
        en: 'Commercial Pilot SOP and bilingual FAT / SAT acceptance checklist',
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
