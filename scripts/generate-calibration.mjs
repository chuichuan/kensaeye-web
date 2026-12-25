import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'calibration')
mkdirSync(outDir, { recursive: true })

const dots = []
for (let y = 28; y <= 268; y += 20) {
  for (let x = 25; x <= 185; x += 20) {
    dots.push(`<circle cx="${x}" cy="${y}" r="2.1" fill="#111827"/>`)
  }
}

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297">
  <rect width="210" height="297" fill="#ffffff"/>
  <rect x="8" y="8" width="194" height="281" fill="none" stroke="#0b1f33" stroke-width="0.4"/>
  <text x="105" y="18" text-anchor="middle" font-family="Arial, sans-serif" font-size="4.2" fill="#0b1f33">KensaEye A4 Calibration Sheet · 100% actual size</text>
  <text x="105" y="23.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="3.1" fill="#334155">Print at 100% / Actual size. Do not fit to page. 20 mm fiducial pitch.</text>
  ${dots.join('\n  ')}
  <path d="M12 12h10M12 12v10M198 12h-10M198 12v10M12 285h10M12 285v-10M198 285h-10M198 285v-10" stroke="#0e7490" stroke-width="0.7"/>
  <line x1="55" y1="286" x2="155" y2="286" stroke="#0b1f33" stroke-width="0.5"/>
  <line x1="55" y1="284.5" x2="55" y2="287.5" stroke="#0b1f33" stroke-width="0.5"/>
  <line x1="155" y1="284.5" x2="155" y2="287.5" stroke="#0b1f33" stroke-width="0.5"/>
  <text x="105" y="283.2" text-anchor="middle" font-family="Arial, sans-serif" font-size="3" fill="#0b1f33">100 mm scale bar</text>
</svg>
`

writeFileSync(join(outDir, 'kensaeye-a4-calibration.svg'), svg)

const html = `<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>KensaEye A4 Calibration Sheet</title>
    <style>
      @page { size: A4; margin: 0; }
      html, body { margin: 0; padding: 0; background: #e5e7eb; }
      .toolbar {
        font-family: "IBM Plex Sans", "Noto Sans TC", sans-serif;
        padding: 12px 16px;
        background: #0b1f33;
        color: white;
        display: flex;
        gap: 12px;
        align-items: center;
        flex-wrap: wrap;
      }
      .toolbar button {
        background: white;
        border: 0;
        border-radius: 999px;
        padding: 8px 14px;
        font-weight: 700;
        cursor: pointer;
      }
      .sheet {
        width: 210mm;
        height: 297mm;
        margin: 16px auto;
        background: white;
        box-shadow: 0 10px 30px rgba(0,0,0,.15);
      }
      .sheet img, .sheet object { width: 210mm; height: 297mm; display: block; }
      @media print {
        body { background: white; }
        .toolbar { display: none; }
        .sheet { margin: 0; box-shadow: none; }
      }
    </style>
  </head>
  <body>
    <div class="toolbar">
      <strong>KensaEye A4 校正底紙 / 校正シート</strong>
      <span>請以 100% 實際大小列印，勿使用「符合頁面」。</span>
      <button type="button" onclick="window.print()">Print / 列印</button>
    </div>
    <div class="sheet">
      <img src="./kensaeye-a4-calibration.svg" alt="KensaEye A4 calibration sheet with 20 mm fiducial dots" />
    </div>
  </body>
</html>
`

writeFileSync(join(outDir, 'kensaeye-a4-calibration.html'), html)
console.log('Wrote A4 calibration assets')
