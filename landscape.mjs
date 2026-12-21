// Rebuild with node landscape.mjs. No dependencies, remote fonts or tracking.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const round = v => Math.round(v * 10) / 10;
const gaussian = x => Math.exp(-x * x);
const routes = [
  { x: 699, y: 137, label: "BOKI AI" },
  { x: 961, y: 91, label: "Apex" }
];

function panorama(dark) {
  const paper = dark ? '#101c29' : '#f1f6fa';
  const ink = dark ? '#f2fbff' : '#122842';
  const blue = dark ? '#71c1ff' : '#1867ae';
  const mute = dark ? '#a6c5dc' : '#395c76';
  const sun = dark ? '#ff9b62' : '#ff7944';
  const s = [`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="330" viewBox="0 0 1200 330" role="img" aria-labelledby="title desc">
<title id="title">你好，我是小布</title>
<desc id="desc">AI 产品与交互设计。两座山峰分别标记 BOKI AI 与 Apex。</desc>
<style>
text{font-family:"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif;fill:${ink}}
.mono{font-family:ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:2px;fill:${blue}}
@media (prefers-reduced-motion:no-preference){
.pulse{transform-box:fill-box;transform-origin:center;animation:ring 4.5s ease-out infinite}
.delay{animation-delay:-2.25s}
@keyframes ring{0%,16%{opacity:.95;transform:scale(.8)}75%,100%{opacity:0;transform:scale(2.7)}}
.birds{animation:drift 13s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate(28px,-7px)}}
}
</style>
<defs>
<pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.05" fill="${blue}" opacity=".18"/></pattern>
<linearGradient id="fog"><stop offset="0" stop-color="${paper}"/><stop offset=".33" stop-color="${paper}" stop-opacity=".94"/><stop offset=".52" stop-color="${paper}" stop-opacity="0"/></linearGradient>
</defs>
<rect width="1200" height="330" fill="${paper}"/>
<rect width="1200" height="330" fill="url(#dots)"/>
<circle cx="1102" cy="102" r="48" fill="${sun}"/>
<g stroke="${paper}" stroke-width="2" opacity=".8">${[114,122,130,138,146].map((y,i)=>`<path d="M1052 ${y}h100" stroke-width="${i+1}"/>`).join('')}</g>
<g class="birds" fill="none" stroke="${mute}" stroke-width="2.3" stroke-linecap="round"><path d="M541 90q9 -1 14 6q3 -8 12 -10M579 72q7 0 10 4q3 -6 9 -7M585 101q5 -1 9 4q2 -5 8 -7"/></g>`];
  // Sample a family of shifted ridgelines, back to front.
  for(let row=0; row<44; row++) {
    const t=row/43;
    const points=[];
    for(let x=260;x<=1200;x+=5) {
      const a=x-50*t+16*Math.sin(t*5);
      const b=x+135*t-20*Math.sin(t*4);
      const peak=105*gaussian((a-699)/(92+36*t)) + 157*gaussian((b-961)/(115+35*t));
      const ripple=8*Math.sin(x*.024+6*t)+3*Math.cos(x*.072-3*t)+2*Math.sin(x*.14-2*t);
      const y=251 + 147*t - (1-t*.45)*peak - 68*gaussian((x-1230+120*t)/105) - ripple - 26*gaussian((x-515+110*t)/66);
      points.push(x+','+round(y));
    }
    s.push(`<path d="M${points.join(' ')}V440H260Z" fill="${paper}" stroke="${blue}" stroke-width="${row===0?2:1.25}" stroke-opacity="${round(.79-.37*t)}"/>`);
  }
  s.push(`<rect width="1200" height="330" fill="url(#fog)"/>`);
  for(const [i,{x,y,label}] of routes.entries()) {
    s.push(`<g transform="translate(${x} ${y})">
<path d="M0 10v-38" stroke="${ink}" stroke-width="1.3"/>
<text text-anchor="middle" y="-38" font-size="21" font-weight="620">${label}</text>
<circle class="pulse ${i?'delay':''}" cy="10" r="8" fill="none" stroke="${sun}" stroke-width="1.3"/>
<circle cy="10" r="6" stroke="${paper}" stroke-width="2.5" fill="${sun}"/></g>`);
  }
  s.push(`<path d="M53 87h33" stroke="${sun}" stroke-width="5"/>
<text class="mono" x="102" y="94" font-size="19" font-weight="600">AI / PRODUCT DESIGN</text>
<text x="50" y="186" font-size="69" font-weight="720" letter-spacing="-2">你好，我是小布</text>
<text x="54" y="248" font-size="28" style="fill:${mute}">画原型，写代码，做产品。</text>
</svg>`);
  return s.join('\n');
}
for (const theme of ['light','dark']) {
  writeFileSync(fileURLToPath(new URL('./assets/map-'+theme+'.svg',import.meta.url)),panorama(theme==='dark'));
}
