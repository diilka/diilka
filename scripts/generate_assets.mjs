import {writeFileSync} from 'node:fs'
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const white='#eff6ff',muted='#a3b6cb',mint='#62efc6',blue='#83caff'
const rect=(x,y,w,h,r,c,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`
const dot=(x,y,r,c,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`
const line=(d,c,w=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
const txt=(x,y,str,size=15,c=white,weight=400,mono=true,anchor='start')=>`<text x="${x}" y="${y}" font-family="${mono?'Menlo,Consolas,monospace':'Arial,Helvetica,sans-serif'}" font-size="${size}" font-weight="${weight}" fill="${c}" text-anchor="${anchor}">${str}</text>`
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`
const label=(s)=>txt(24,36,s,14,muted,700)
const glow=(x,y,r)=>dot(x,y,r,'url(#aura)')
const beacon=(x,y)=>glow(x,y,24)+dot(x,y,9,mint,.14)+dot(x,y,4,mint)+dot(x,y,2,white)
const grad='url(#signal)'
function save(name,w,h,body){
writeFileSync('assets/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
<linearGradient id="base" x2="1" y2="1"><stop stop-color="#192635"/><stop offset="1" stop-color="#101721"/></linearGradient>
<linearGradient id="signal"><stop stop-color="#50f2ca"/><stop offset=".48" stop-color="#54dce9"/><stop offset="1" stop-color="#938aff"/></linearGradient>
<radialGradient id="aura"><stop stop-color="#20e4d3" stop-opacity=".36"/><stop offset="1" stop-color="#20e4d3" stop-opacity="0"/></radialGradient>
<linearGradient id="area" x2="0" y2="1"><stop stop-color="#649ffe" stop-opacity=".35"/><stop offset="1" stop-color="#649ffe" stop-opacity="0"/></linearGradient>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#90d5ff" opacity=".14" fill="none"/></pattern>
<style>@media(prefers-reduced-motion:no-preference){.scan{animation:rotate 10s linear infinite}.cursor{animation:blink 1.3s steps(2) infinite}.flow{animation:flow 6s linear infinite}}@keyframes rotate{to{transform:rotate(360deg)}}@keyframes blink{50%{opacity:.15}}@keyframes flow{to{stroke-dashoffset:-180}}</style>
</defs>
${body}</svg>\n`)
}
function panel(w,h,inner){
return rect(1,1,w-2,h-2,16,'url(#base)','#36485a')+`<svg x="1" y="1" width="${w-2}" height="${h-2}" style="overflow:hidden;border-radius:16px"><clipPath id="p${w}">${rect(0,0,w-2,h-2,16,'white')}</clipPath><g clip-path="url(#p${w})">${inner}</g></svg>`
}
function radar(x,y){
return at(x,y,glow(0,0,248)+rect(-240,-180,480,360,0,'url(#grid)')+
seq(5,i=>`<circle r="${26+i*26}" fill="none" stroke="#66e5e9" opacity=".32"/>`)+
seq(120,i=>`<path transform="rotate(${i*3})" d="M0 -135v${i%5?4:10}" stroke="#81def5" opacity=".5"/>`)+
line('M-148 0H148M0 -148V148','#396279')+
`<g class="scan">${seq(60,i=>`<path transform="rotate(${i-105})" d="M0 0L130 0L130 2.6Z" fill="#52ffe8" opacity="${(i/165).toFixed(3)}"/>`)}${line('M0 0L92 -92','#76fff2',2)}</g>`+
line('M-210 85C-165 85 -172 14 -124 41S-72 83 -44 38S-15 10 0 0','#65dcf4',2)+beacon(-62,-42)+beacon(66,39)+beacon(0,0)+dot(49,-76,3,'#aea0ff'))
}
for(const mobile of [false,true]){
const w=mobile?480:1000,h=mobile?248:208
save(mobile?'hero-small':'hero',w,h,panel(w,h,
radar(mobile?435:860,mobile?52:103)+
(mobile?rect(0,0,w,h,0,'#101a28aa'):'')+
beacon(36,35)+txt(54,40,'THREAT INTEL  /  AI SYSTEMS',15,'#afc6db',500)+
txt(27,107,'DIILKA',68,grad,900,false)+
txt(31,143,'Lead Threat Intelligence Specialist',mobile?21:23,white,600,false)+
txt(31,172,'Building autonomous AI workbenches',19,'#c7d7e9',400,false)+
(mobile?txt(31,217,'OSINT  /  DDoS telemetry  /  MCP',16,mint):
txt(467,142,'OSINT  /  DDoS telemetry',15,mint)+txt(467,171,'IOC pipelines  /  MCP',15,mint)+line('M442 125v51','#416474'))))
}
const terminal=panel(534,278,
rect(0,0,534,42,0,'#ffffff08')+line('M0 42H534','#354557')+
['#ff756e','#ffca62','#52da91'].map((c,i)=>dot(24+i*20,21,6,c)).join('')+txt(94,26,'diilka@ops  —  zsh',14,muted)+
txt(22,76,'❯ whoami',16,mint)+txt(39,102,'Threat intelligence lead · Moscow / Remote',16)+
txt(22,142,'❯ cat current_focus.yml',16,mint)+
['intel','data','tools'].map((k,i)=>txt(39,170+i*27,k+':',16,blue)+txt(111,170+i*27,['IOC enrichment, KATA / TIP','OSINT feeds, DDoS telemetry','MCP servers, local LLMs, AI agents'][i],16)).join('')+
txt(22,256,'❯',16,mint)+'<g class="cursor">'+rect(41,242,9,17,1,mint)+'</g>')
function tags(y,items){
let x=23
return items.map(([s,w])=>{const tag=rect(x,y,w,29,7,'#182937','#3c5267')+txt(x+w/2,y+20,s,15,'#d7e7f8',500,false,'middle');x+=w+8;return tag}).join('')
}
const wave='M-5 258 C55 258 72 220 121 234 S178 257 222 230 S290 202 331 220 S400 232 456 198'
const project=panel(450,278,glow(363,-110,262)+label('FLAGSHIP BUILD')+
rect(307,15,116,29,15,'#183b3d','#347269')+txt(365,35,'WIP · macOS',14,mint,500,true,'middle')+
txt(22,83,'PerKilo',36,white,700,false)+line('M163 79l17 -17m-14 0h14v14',mint,2)+
txt(24,115,'An isolated AI coding workbench for macOS.',18,'#d0dfed',400,false)+
txt(24,140,'Three processes keep tools and secrets apart.',17,muted,400,false)+
tags(160,[['Electron',82],['Node.js',80],['Keychain',91],['File broker',102]])+
`<path d="${wave}V278H-5Z" fill="url(#area)"/>`+line(wave,grad,3)+beacon(121,234)+dot(331,220,5,'#938aff'))
const stack=panel(492,236,label('THREAT INTEL  /  SECOPS')+
tags(57,[['IOC enrichment',130],['Threat hunting',125],['KATA / TIP',100],['OSINT',68]])+
tags(96,[['Python',77],['FastAPI',81],['ClickHouse',106],['Postgres',90],['MCP',60]])+
seq(3,i=>at(85+121*i,170,line('M0 0h77m-6 -6l6 6 -6 6','#4a899b',1.5)+'<g class="flow" stroke-dasharray="6 39">'+line('M0 0h74',mint,2)+'</g>'))+
seq(4,i=>at(62+121*i,170,glow(0,0,39)+line(['M-14 -7l14 -7 14 7 -14 7ZM-14 0l14 7 14 -7M-14 7l14 7 14 -7','M-14 -11h28L4 1v10l-8 3V1Z','M-10 0L8 -10M-10 0L8 10','M-13 0a13 13 0 0 1 24 -7l-1 -8M11 -7H3M13 0A13 13 0 0 1 -11 7l1 8M-11 7h8'][i],i%2?mint:blue,2)+(i===2?dot(-10,0,4,blue)+dot(8,-10,4,blue)+dot(8,10,4,blue):'')+txt(0,42,['Collect','Filter','Enrich','Sync'][i],15,muted,400,true,'middle'))))
// Stylized coverage illustration. No locations or incident data are collected.
const land=['0,29 30,12 75,14 91,24 128,18 106,44 79,52 64,72 74,81 48,68 30,38','69,76 93,78 123,93 103,110 87,137 82,106 67,94','123,9 166,4 138,34','173,48 188,30 206,17 218,34 251,16 371,16 420,30 373,46 343,73 324,87 302,64 284,84 265,60 225,52 213,42 196,54','179,53 211,55 242,77 222,97 208,124 193,107 191,85 169,76','342,106 371,88 387,114 372,126 359,116 342,120','318,88 352,90 370,99 337,98','409,119 419,110 413,127'].map(s=>s.split(' ').map(p=>p.split(',').map(Number)))
function inside(x,y,poly){
let hit=false
poly.forEach(([a,b],i)=>{const [c,d]=poly[(i+1)%poly.length];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit})
return hit
}
const world=panel(492,236,label('TELEMETRY  /  SIGNAL FLOW')+
at(32,45,seq(28,j=>seq(85,i=>land.some(p=>inside(i*5,j*5,p))?dot(i*5,j*5,1.85,'#68c4dc',.32+.25*Math.sin(i*.1+j*.15)**2):''))+
['M49 49Q118 -15 202 43','M96 95Q133 30 202 43','M202 43Q287 -16 329 67','M202 43Q281 35 369 109'].map(d=>line(d,'#53849d')+'<g class="flow" stroke-dasharray="16 74">'+line(d,mint,1.8)+'</g>').join('')+
beacon(49,49)+beacon(96,95)+beacon(202,43)+beacon(329,67)+beacon(369,109))+
line('M24 190H466','#324255')+txt(24,217,'OSINT feeds  ×  DDoS telemetry  ×  IOC data',15,mint))
for(const [name,left,right,w,h] of [['workbench',terminal,project,534,278],['systems',stack,world,492,236]]){
save(name,1000,h,left+at(w+16,0,right))
const scale=w/(984-w)
save(name+'-small',w,Math.ceil(h*(1+scale))+14,left+at(0,h+14,`<g transform="scale(${scale})">${right}</g>`))
}
