const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/user/-/ad/ad.html');await p.evaluate(()=>document.fonts.ready);
const fs=require('fs');fs.mkdirSync('f',{recursive:true});
for(let i=0;i<450;i++){await p.evaluate(t=>render(t),i/30);await p.screenshot({path:`f/${String(i).padStart(4,'0')}.png`});}
await b.close()})();
