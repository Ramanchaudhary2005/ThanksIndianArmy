const fs=require('fs'),path=require('path');
const root='dist/assets/portraits';
const allowed=JSON.parse(fs.readFileSync(root+'/credits.json','utf8')).filter(x=>!/(not independently reviewed|third-party exclusion)/i.test(x.license));
const official=JSON.parse(fs.readFileSync(root+'/pib-credits.json','utf8'));
const map=Object.fromEntries([...allowed,...official].filter(x=>fs.existsSync(root+'/'+x.filename)).map(x=>[x.id,{...x,file:'assets/portraits/'+x.filename,type:x.type||'Photograph'}]));
fs.writeFileSync('dist/photo-data.js','const portraitImages='+JSON.stringify(map,null,2)+';\n');
console.log('Approved portrait assets',Object.keys(map).length);
