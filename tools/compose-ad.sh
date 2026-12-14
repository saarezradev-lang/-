#!/usr/bin/env bash
# שימוש: tools/compose-ad.sh <סרטון-קלט.mp4> [פלט.mp4]
# מוסיף לסרטון קריינית אמיתית: פס חדשות אדום, כתוביות בעברית ולוגו ג'סטה בסוף.
# דורש: ffmpeg ו-node עם playwright. הקלט מומלץ אנכי 9:16, כ-15 שניות.
set -euo pipefail
IN="${1:?נא לציין קובץ קלט}"; OUT="${2:-ads/jesta-real-ad.mp4}"
DIR="$(cd "$(dirname "$0")" && pwd)"; TMP="$(mktemp -d)"; mkdir -p "$TMP/ov" "$(dirname "$OUT")"
cat > "$TMP/r.js" <<JS
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1280}});
await p.goto('file://$DIR/overlay.html');const fps=15,N=15*fps;
for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/fps);await p.screenshot({path:'$TMP/ov/'+String(i).padStart(4,'0')+'.png',omitBackground:true});}
await b.close()})()
JS
node "$TMP/r.js"
ffmpeg -y -loglevel error -i "$IN" -framerate 15 -i "$TMP/ov/%04d.png" \
 -filter_complex "[0:v]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=15[v];[v][1:v]overlay=0:0:format=auto[o]" \
 -map "[o]" -map 0:a? -c:v libx264 -pix_fmt yuv420p -c:a aac -t 15 "$OUT"
echo "נוצר: $OUT"
