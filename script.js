const COLS=5,ROWS=3,LINES=10,START=10000,BETS=[10,20,50,100,250,500,1000,5000,10000,25000,50000,100000,250000,500000,1000000,2500000,5000000,10000000],BIG=20,MEGA=50,EPIC=100,FSM=2;
const SYMS=["cherry","lemon","grape","melon","clover","bell","bar","seven","diamond","crown","wild","scatter"];
// Custom SVG symbols
const svg=(b,d)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${b}${d}</svg>`;
const ICON={
 cherry:svg('<defs><radialGradient id="gCh" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffb0ac"/><stop offset=".48" stop-color="#f04459"/><stop offset="1" stop-color="#8f1025"/></radialGradient><linearGradient id="gSt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9e877"/><stop offset="1" stop-color="#4d7c2f"/></linearGradient></defs>','<path d="M41 14c4-7 12-10 18-7-2 6-8 9-14 8" fill="url(#gSt)" stroke="#d5ed9b" stroke-width=".8"/><path d="M41 14C34 23 28 28 22 31M41 14c3 10 8 15 13 18" fill="none" stroke="#83a949" stroke-width="3.2" stroke-linecap="round"/><circle cx="22" cy="41" r="12.5" fill="url(#gCh)" stroke="#ffb8a4" stroke-opacity=".65" stroke-width="1"/><circle cx="42" cy="43" r="12.5" fill="url(#gCh)" stroke="#ffb8a4" stroke-opacity=".65" stroke-width="1"/><ellipse cx="18" cy="36.5" rx="4.2" ry="2.6" fill="#fff" opacity=".38" transform="rotate(-20 18 36.5)"/><ellipse cx="38" cy="38.5" rx="4.2" ry="2.6" fill="#fff" opacity=".38" transform="rotate(-20 38 38.5)"/><circle cx="25" cy="46" r="1.2" fill="#ffd2a9" opacity=".7"/>'),
 lemon:svg('<defs><linearGradient id="gLe" x1=".15" y1=".12" x2=".83" y2=".94"><stop offset="0" stop-color="#fff7bd"/><stop offset=".38" stop-color="#ffe34e"/><stop offset=".76" stop-color="#f6b91e"/><stop offset="1" stop-color="#b9760a"/></linearGradient><linearGradient id="gLeLeaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#b5e76e"/><stop offset="1" stop-color="#458842"/></linearGradient></defs>','<path d="M17 38c7-13 18-22 33-25 3 15-1 29-14 40-8 7-18 5-21-3-2-4-1-8 2-12Z" fill="url(#gLe)" stroke="#ffe89a" stroke-width="1.1"/><path d="M15 39c-5 2-7 1-9-2 5-3 9-2 12 1M49 13c1-5 4-7 9-7-1 5-4 8-9 9" fill="url(#gLeLeaf)" stroke="#dcf49a" stroke-width=".8"/><path d="M22 37c5-8 13-15 22-18" fill="none" stroke="#fffbdc" stroke-width="3" stroke-linecap="round" opacity=".65"/><path d="M25 43c5-6 11-11 17-14" fill="none" stroke="#e49a14" stroke-width="1.2" stroke-linecap="round" opacity=".34"/>'),
 grape:svg('<defs><radialGradient id="gGr" cx="30%" cy="22%" r="82%"><stop offset="0" stop-color="#f2d3ff"/><stop offset=".28" stop-color="#bd72eb"/><stop offset=".68" stop-color="#812dbd"/><stop offset="1" stop-color="#42136f"/></radialGradient><linearGradient id="gGrLeaf" x1=".1" y1=".1" x2=".9" y2="1"><stop stop-color="#d5f17e"/><stop offset="1" stop-color="#4f9d42"/></linearGradient><filter id="gGrShadow" x="-25%" y="-20%" width="150%" height="155%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feOffset dy="2" result="o"/><feComponentTransfer><feFuncA type="linear" slope=".34"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>','<path d="M31 15c2-5 7-7 13-6" fill="none" stroke="#8eaf48" stroke-width="3.2" stroke-linecap="round"/><path d="M34 14c-1-4-5-6-10-5 1 5 4 8 9 8M38 12c3-4 8-5 13-3-2 5-6 7-12 6" fill="url(#gGrLeaf)" stroke="#e0f6a0" stroke-width=".9" stroke-linejoin="round"/><path d="M34 15c0 3 0 5-1 7" fill="none" stroke="#91b84b" stroke-width="2.2" stroke-linecap="round"/><g filter="url(#gGrShadow)" fill="url(#gGr)" stroke="#eac7ff" stroke-opacity=".7" stroke-width=".9"><circle cx="32" cy="23" r="7.7"/><circle cx="23" cy="31" r="7.8"/><circle cx="41" cy="31" r="7.8"/><circle cx="19" cy="41" r="7.5"/><circle cx="32" cy="40" r="7.8"/><circle cx="45" cy="41" r="7.5"/><circle cx="26" cy="50" r="7.2"/><circle cx="38" cy="50" r="7.2"/><circle cx="32" cy="57" r="5.2"/></g><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M28 19.5c1.2-1.6 3.2-2.2 4.8-1.9" stroke-width="1.8" opacity=".72"/><path d="M19.5 28c1.2-1.6 3.2-2.2 4.8-1.9M37.5 28c1.2-1.6 3.2-2.2 4.8-1.9M15.5 38c1.1-1.5 2.8-2 4.2-1.7M28.5 36.5c1.2-1.5 3.1-2 4.6-1.7M41 38c1.1-1.5 2.8-2 4.2-1.7M22.5 47c1.1-1.4 2.7-1.9 4-1.6M35 47c1.1-1.4 2.7-1.9 4-1.6" stroke-width="1.6" opacity=".48"/></g>'),
 melon:svg('<defs><linearGradient id="gMe" x1=".2" y1=".1" x2=".8" y2="1"><stop offset="0" stop-color="#a0f18a"/><stop offset=".45" stop-color="#42bf67"/><stop offset="1" stop-color="#12613c"/></linearGradient><linearGradient id="gMe2" x1=".2" y1=".2" x2=".8" y2=".9"><stop offset="0" stop-color="#ffb0a7"/><stop offset=".55" stop-color="#f04f55"/><stop offset="1" stop-color="#b91f39"/></linearGradient></defs>','<path d="M12 19c4.5-6.5 12-10 20-10s15.5 3.5 20 10l-6 25c-2 5.2-7.3 8.5-14 8.5S20 49.2 18 44Z" fill="url(#gMe)" stroke="#f2d896" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 21.5c3.5-4.8 9.3-7.5 16-7.5s12.5 2.7 16 7.5l-5 20.5c-1.7 4.2-6 6.8-11 6.8s-9.3-2.6-11-6.8Z" fill="#fff3d6" stroke="#fffdf2" stroke-width=".8"/><path d="M19 24c3-3.4 7.7-5.5 13-5.5s10 2.1 13 5.5l-4.1 16.5c-1.3 3.3-4.8 5.2-8.9 5.2s-7.6-1.9-8.9-5.2Z" fill="url(#gMe2)"/><g fill="#672330" stroke="#ffc3a0" stroke-width=".45"><ellipse cx="26" cy="32" rx="1.35" ry="1.9"/><ellipse cx="38" cy="32" rx="1.35" ry="1.9"/><ellipse cx="32" cy="38.5" rx="1.35" ry="1.9"/></g><path d="M20 23c3-3.2 7.6-5.2 12-5.2" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>'),
 clover:svg('<defs><linearGradient id="gCl" x1=".18" y1=".08" x2=".82" y2=".96"><stop offset="0" stop-color="#dcffb2"/><stop offset=".35" stop-color="#91df49"/><stop offset=".72" stop-color="#42a82d"/><stop offset="1" stop-color="#176b35"/></linearGradient><linearGradient id="gClStem" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d0ff83"/><stop offset="1" stop-color="#328b3e"/></linearGradient><filter id="gClShadow" x="-25%" y="-25%" width="150%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feOffset dy="2" result="o"/><feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>','<g filter="url(#gClShadow)" fill="url(#gCl)" stroke="#e2ffac" stroke-opacity=".82" stroke-width="1.3" stroke-linejoin="round"><path d="M32 33C24 28 17 22 19 14c2-8 12-8 13-1 1-7 11-7 13 1 2 8-5 14-13 19Z"/><path d="M31 32C26 24 20 17 12 19c-8 2-8 12-1 13-7 1-7 11 1 13 8 2 14-5 19-13Z"/><path d="M33 32c5-8 11-15 19-13 8 2 8 12 1 13 7 1 7 11-1 13-8 2-14-5-19-13Z"/><path d="M32 31c8 5 15 11 13 19-2 8-12 8-13 1-1 7-11 7-13-1-2-8 5-14 13-19Z"/></g><path d="M32 34c-1 8-3 15-8 21-1 1-2 2-4 3" fill="none" stroke="url(#gClStem)" stroke-width="4.2" stroke-linecap="round"/><path d="M31 16c1.8 4.6 2 9.2 1 13.4M16 30c4.4-.2 8.2 1 11.3 3.7M48 30c-4.4-.2-8.2 1-11.3 3.7" fill="none" stroke="#f4ffd8" stroke-width="1.5" stroke-linecap="round" opacity=".58"/>'),
 bell:svg('<defs><linearGradient id="gBe" x1=".25" y1=".05" x2=".75" y2="1"><stop offset="0" stop-color="#fff9ce"/><stop offset=".36" stop-color="#ffe27a"/><stop offset=".7" stop-color="#efb936"/><stop offset="1" stop-color="#9e5c12"/></linearGradient></defs>','<path d="M32 7c4 0 7 3 7 7v2.5c8 2.8 13 9.4 13 17.5v8l4.5 5.5V51H7.5v-3.5L12 42v-8c0-8.1 5-14.7 13-17.5V14c0-4 3-7 7-7Z" fill="url(#gBe)" stroke="#fff0ad" stroke-width="1.2" stroke-linejoin="round"/><path d="M22 22c2.2-3.1 5.7-4.8 10-4.8" fill="none" stroke="#fffce0" stroke-width="2.7" stroke-linecap="round" opacity=".75"/><path d="M13 44h38" stroke="#fff1b1" stroke-width="2" stroke-linecap="round"/><path d="M25 51c.6 4.5 3 7 7 7s6.4-2.5 7-7" fill="url(#gBe)" stroke="#e9b64e" stroke-width="1.2"/>'),
 bar:svg('<defs><linearGradient id="gBa" x1="0" y1="0" x2=".15" y2="1"><stop offset="0" stop-color="#fff1bb"/><stop offset=".38" stop-color="#f3cf76"/><stop offset="1" stop-color="#b7822d"/></linearGradient><filter id="gBaShadow" x="-20%" y="-30%" width="140%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/><feOffset dy="2"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>','<text x="32" y="45" text-anchor="middle" textLength="56" lengthAdjust="spacingAndGlyphs" font-size="25" font-weight="900" font-style="italic" font-family="Arial Black,Impact,sans-serif" fill="url(#gBa)" stroke="#573d18" stroke-width="1.8" paint-order="stroke" filter="url(#gBaShadow)">BAR</text><path d="M10 51h44" fill="none" stroke="#f5d894" stroke-width="1.4" stroke-linecap="round" opacity=".72"/>'),
 seven:svg('<defs><linearGradient id="gSe" x1=".2" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#ffaaa0"/><stop offset=".3" stop-color="#f24c5b"/><stop offset="1" stop-color="#a51432"/></linearGradient><filter id="gSeShadow" x="-25%" y="-20%" width="150%" height="155%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.8" result="blur"/><feOffset dy="2"/><feComponentTransfer><feFuncA type="linear" slope=".65"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>','<path d="M8 11h49l-4.2 11.6L31.5 55H18L38.5 24H8Z" fill="url(#gSe)" stroke="#f5d18a" stroke-width="2.2" stroke-linejoin="round" filter="url(#gSeShadow)"/><path d="M14 15h34" stroke="#ffe0b0" stroke-width="2" stroke-linecap="round" opacity=".72"/><path d="M33 48 47 27" stroke="#ffb2a1" stroke-width="1.6" stroke-linecap="round" opacity=".42"/>'),
 diamond:svg('<defs><linearGradient id="gDi" x1=".15" y1=".1" x2=".85" y2="1"><stop offset="0" stop-color="#e5ffff"/><stop offset=".35" stop-color="#80ecff"/><stop offset=".7" stop-color="#43aaf2"/><stop offset="1" stop-color="#2448b7"/></linearGradient></defs>','<path d="M20 13h24l11 13-23 27L9 26Z" fill="url(#gDi)" stroke="#d7fbff" stroke-width="1.3" stroke-linejoin="round"/><path d="M20 13l6 13h12l6-13M9 26h46M26 26l6 27 6-27" fill="none" stroke="#f2ffff" stroke-opacity=".55" stroke-width="1.8" stroke-linejoin="round"/><path d="M22 16h8l-3.5 7H15Z" fill="#fff" opacity=".42"/><path d="m50 10 1.7 4.1L56 16l-4.3 1.8L50 22l-1.7-4.2L44 16l4.3-1.9Z" fill="#fff" opacity=".9"/>'),
 crown:svg('<defs><linearGradient id="gCr" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff5c3"/><stop offset=".38" stop-color="#ffdc71"/><stop offset=".72" stop-color="#e9ad32"/><stop offset="1" stop-color="#9c5e17"/></linearGradient></defs>','<path d="M13 46h38v7H13z" fill="url(#gCr)" stroke="#ffe6a0" stroke-width="1"/><path d="M14 46 9 21l13 11 10-19 10 19 13-11-5 25Z" fill="url(#gCr)" stroke="#fff0b0" stroke-width="1.5" stroke-linejoin="round"/><path d="M18 42h28M17 27l8 7m21-7-8 7M32 20v17" fill="none" stroke="#fff5d2" stroke-opacity=".48" stroke-width="1.4" stroke-linecap="round"/><circle cx="9" cy="20" r="3.3" fill="#fff0b0" stroke="#c7892a" stroke-width=".7"/><circle cx="32" cy="12" r="3.8" fill="#fff0b0" stroke="#c7892a" stroke-width=".7"/><circle cx="55" cy="20" r="3.3" fill="#fff0b0" stroke="#c7892a" stroke-width=".7"/><path d="M24 37 28 34l4 4 4-4 4 3-3 6H27Z" fill="#a66de0" stroke="#e9d8ff" stroke-width=".8"/><path d="M17 48h30" stroke="#fff8dc" stroke-width="1" opacity=".6"/>'),
 wild:svg('<defs><radialGradient id="gWi" cx="50%" cy="42%" r="60%"><stop offset="0" stop-color="#d7baff"/><stop offset=".48" stop-color="#a77bea"/><stop offset="1" stop-color="#563398"/></radialGradient><filter id="gWiGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>','<path d="M32 5 38 20 53 12 47 28 61 34 46 39 53 55 38 48 31 62 26 47 10 54 17 38 4 31 20 26 13 11 28 19Z" fill="url(#gWi)" opacity=".92" filter="url(#gWiGlow)"/><path d="M32 13 36 25 48 20 42 31 53 35 41 39 46 49 35 44 31 54 28 43 17 47 22 37 13 32 24 28 20 18 29 24Z" fill="none" stroke="#e9d8ff" stroke-width="1.2" opacity=".55"/><text x="32" y="37.5" text-anchor="middle" textLength="43" lengthAdjust="spacingAndGlyphs" font-size="14" font-weight="900" font-family="Arial Black,Impact,sans-serif" fill="#fff3d4" stroke="#4f307e" stroke-width="2.4" paint-order="stroke" letter-spacing="-.3">WILD</text>'),
 scatter:svg('<defs><radialGradient id="gSc" cx="35%" cy="25%" r="75%"><stop offset="0" stop-color="#fff9ca"/><stop offset=".38" stop-color="#ffe27a"/><stop offset=".72" stop-color="#f4aa2b"/><stop offset="1" stop-color="#a95012"/></radialGradient></defs>','<path d="M32 4 37 20 51 9 47 25 62 22 51 34 61 43 45 42 48 59 35 49 27 62 25 46 9 53 17 39 3 33 19 29 11 15 26 21Z" fill="url(#gSc)" stroke="#ffe8a0" stroke-width="1.3" stroke-linejoin="round"/><path d="m32 16 4.2 10.1 10.6-2-6.1 8.8 8.1 6.7-10.6.1-1.7 10.3-6.2-8.5-9 5.4 3.5-10-9.5-4.8 10.2-2.6-1.1-10.3 7.6 6.9Z" fill="#fff2bd" opacity=".34"/><path d="M32 7v5M57 25l-4 2M47 54l-3-4M13 49l5-3" fill="none" stroke="#fff9dd" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>')
};
const NAME={cherry:"Kirsche",lemon:"Zitrone",grape:"Traube",melon:"Melone",clover:"Kleeblatt",bell:"Glocke",bar:"BAR",seven:"Sieben",diamond:"Diamant",crown:"Krone",wild:"WILD",scatter:"Scatter"};
const PAY={cherry:{2:2,3:7,4:22,5:80},lemon:{3:7,4:22,5:80},grape:{3:11,4:38,5:135},melon:{3:11,4:38,5:135},clover:{3:18,4:68,5:225},bell:{3:28,4:110,5:450},bar:{3:45,4:175,5:700},seven:{3:90,4:350,5:1750},diamond:{3:135,4:550,5:2750},crown:{3:225,4:1100,5:5500},wild:{3:225,4:1100,5:5500}};
const COUNTS={cherry:7,lemon:7,grape:6,melon:6,clover:5,bell:4,bar:3,seven:2,diamond:2,crown:1,wild:2,scatter:2};
const SPAY={3:2,4:10,5:50},FSA={3:10,4:15,5:25};
const LN=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[1,0,1,2,1]];
const $=id=>document.getElementById(id),fmt=n=>Math.floor(n).toLocaleString("de-DE"),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ri=n=>Math.floor(Math.random()*n);
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function buildStrips(){return[...Array(COLS)].map((_,c)=>{const rnd=mul(7919*(c+1)),cnt={...COUNTS};if(c<1||c>3){cnt.cherry+=cnt.wild>>1;cnt.lemon+=cnt.wild-(cnt.wild>>1);cnt.wild=0}
 let pool=SYMS.flatMap(s=>Array(cnt[s]).fill(s));for(let k=0;k<5000;k++){for(let i=pool.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}if(pool.every((s,i)=>s!==pool[(i+pool.length-1)%pool.length]))break}return pool})}
const strips=buildStrips();
const roll=()=>strips.map(s=>{const i=ri(s.length);return[...Array(ROWS)].map((_,r)=>s[(i+r)%s.length])});
function evaluate(g,bet,m=1){const lb=Math.floor(bet/LINES),wins=[];
 LN.forEach((line,li)=>{const syms=line.map((r,c)=>g[c][r]),first=syms.find(s=>s!=="wild"),cands=[];if(syms[0]==="wild")cands.push("wild");if(first&&first!=="scatter")cands.push(first);let best=null;
  for(const cd of cands){let n=0;for(const s of syms){if(s===cd||(s==="wild"&&cd!=="wild"))n++;else break}const x=PAY[cd][n]||0;if(x&&(!best||x>best[0]))best=[x,cd,n]}
  if(best)wins.push({line:li,sym:best[1],n:best[2],amount:best[0]*lb*m,cells:line.slice(0,best[2]).map((r,c)=>[c,r])})});
 const cells=[];g.forEach((col,c)=>col.forEach((s,r)=>{if(s==="scatter")cells.push([c,r])}));let sc=null;
 if(cells.length>=3){const n=Math.min(cells.length,5);sc={n,amount:SPAY[n]*bet*m,cells,fs:FSA[n]}}
 return{wins,scatter:sc,total:wins.reduce((a,w)=>a+w.amount,0)+(sc?sc.amount:0)}}
// ---- Zustand ----
const SDEF={balance:START,bet_i:3,xp:0,level:1,daily:null,hist:[],ach:{},stats:{spins:0,wagered:0,won:0,best:0,playtimeMs:0},settings:{animations:true,confetti:true,shake:true,sound:true,vibration:true,bigWinFx:true,design:"new"},inv:{effects:["none"],boosts:{xp:0,luck:0},title:null,cosmetics:[],activeEffect:"none"}};
let S=JSON.parse(JSON.stringify(SDEF));
try{const o=JSON.parse(localStorage.getItem("golden_spin_save")||"{}");S={...SDEF,...o,stats:{...SDEF.stats,...(o.stats||{})},ach:{...SDEF.ach,...(o.ach||{})},hist:Array.isArray(o.hist)?o.hist.slice(0,500):[],settings:{...SDEF.settings,...(o.settings||{})},inv:{...SDEF.inv,...(o.inv||{}),boosts:{...SDEF.inv.boosts,...((o.inv||{}).boosts||{})},effects:Array.isArray((o.inv||{}).effects)?o.inv.effects:["none"],cosmetics:Array.isArray((o.inv||{}).cosmetics)?o.inv.cosmetics:[],activeEffect:(o.inv||{}).activeEffect||"none",title:(o.inv||{}).title??null}}; if(!S.inv.effects.includes("none")) S.inv.effects.unshift("none");}catch(e){}
let _syncTimer=null,_syncInFlight=false,_syncPending=false;
const save=()=>{try{localStorage.setItem("golden_spin_save",JSON.stringify(S))}catch(e){} scheduleSync();};
function scheduleSync(ms=1500){ if(!currentUser||!sbReady()) return; clearTimeout(_syncTimer); _syncTimer=setTimeout(()=>syncProfileSilent(), ms); }
async function _syncStatsRpc(st){
  const payload = {
    p_level: Number(st.level)||1,
    p_xp: Math.max(0, Math.floor(Number(st.xp)||0)),
    p_balance: Math.max(0, Math.floor(Number(st.balance)||0)),
    p_invested: Math.max(0, Math.floor(Number(st.invested)||0)),
    p_revenue: Math.max(0, Math.floor(Number(st.revenue)||0)),
    p_best_win: Math.max(0, Math.floor(Number(st.best_win)||0)),
    p_spins: Math.max(0, Math.floor(Number(st.spins)||0)),
    p_playtime_ms: Math.max(0, Math.floor(Number(st.playtime_ms)||0))
  };
  const {error} = await sb.rpc('sync_my_game_stats', payload);
  if(!error) return {error:null};
  // Fallback for rollout before SQL migration is applied.
  const msg = String(error?.message||error?.details||'').toLowerCase();
  const missing = error?.code==='404' || error?.code==='PGRST202' || msg.includes('not found') || msg.includes('could not find');
  if(missing){
    console.warn('sync_my_game_stats RPC missing, falling back to legacy profile update. Apply supabase-setup.sql.');
    return await sb.from('profiles').update({ ...st, updated_at:new Date().toISOString() }).eq('id', currentUser.id);
  }
  return {error};
}
async function syncProfileSilent(){ if(!sbReady()||!currentUser) return; if(_syncInFlight){ _syncPending=true; return; } _syncInFlight=true; try{
  const st=profileStats();
  const {error}=await _syncStatsRpc(st);
  if(!error && profile) profile={...profile, ...st, updated_at:new Date().toISOString()};
} catch(e){} finally { _syncInFlight=false; if(_syncPending){ _syncPending=false; scheduleSync(500); } } }
const xpNeed=l=>l*120+80;
const LEVEL_MILESTONES=[
  {level:3,title:'Goldener Name',detail:'Namenseffekt „Gold“'},
  {level:5,title:'Pro Spinner',detail:'Neuer Rang im Profil'},
  {level:7,title:'Neon-Name',detail:'Namenseffekt „Neon“'},
  {level:10,title:'High Roller',detail:'Neuer Rang im Profil'},
  {level:12,title:'Feuer-Name',detail:'Namenseffekt „Feuer“'},
  {level:20,title:'Legend',detail:'Legendärer Profilrang'}
];
function renderLevelJourney(){
  const box=$('levelJourneyBox'); if(!box)return;
  const level=Math.max(1,Number(S.level)||1), need=xpNeed(level), xp=Math.max(0,Number(S.xp)||0);
  const next=LEVEL_MILESTONES.find(m=>m.level>level);
  box.innerHTML=`<div class="level-journey-hero"><div class="level-orb">${level}</div><div><div class="level-rank">${esc(levelTitle(level))}</div><div class="muted">Jedes Level bringt ${fmtNum((level+1)*250)} Coins beim Aufstieg.</div></div></div>
    <div class="level-progress-copy"><span>Level ${level}</span><b>${fmtNum(xp)} / ${fmtNum(need)} XP</b></div><div class="level-progress-track"><i style="width:${Math.min(100,100*xp/need)}%"></i></div>
    <div class="level-milestones">${LEVEL_MILESTONES.map(m=>`<div class="level-milestone ${level>=m.level?'unlocked':''}"><span class="level-milestone-check">${level>=m.level?'✓':'🔒'}</span><span><b>Level ${m.level} · ${esc(m.title)}</b><small>${esc(m.detail)}</small></span></div>`).join('')}</div>
    ${next?`<p class="level-next-hint">Nächster Meilenstein: <b>Level ${next.level} — ${esc(next.title)}</b></p>`:'<p class="level-next-hint">Du hast alle aktuellen Meilensteine erreicht. Weiter so!</p>'}`;
}
function openLevelJourney(){renderLevelJourney();$('dlgLevelJourney')?.showModal();}
document.querySelector('#lvlLbl')?.closest('.stat')?.addEventListener('click',openLevelJourney);
document.querySelector('#lvlLbl')?.closest('.stat')?.setAttribute('role','button');
document.querySelector('#lvlLbl')?.closest('.stat')?.setAttribute('tabindex','0');
document.querySelector('#lvlLbl')?.closest('.stat')?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLevelJourney();}});
function addXP(n){const mult=(S.inv?.boosts?.xp>0)?3:1;S.xp+=Math.max(0,Math.floor(n*mult));let up=0,reward=0;while(S.xp>=xpNeed(S.level)){S.xp-=xpNeed(S.level);S.level++;up++;const coins=S.level*250;reward+=coins;S.balance=Math.min(1e13,S.balance+coins)}
 if(up){say(`Level ${S.level}! Rang: ${levelTitle(S.level)} · +${fmt(reward)} Coins`);SND.coin();achieve("lvl5","Level 5 erreicht",S.level>=5);achieve("lvl10","Level 10 erreicht",S.level>=10)}
}
function achieve(id,name,cond=true){if(!cond||S.ach[id])return;S.ach[id]={name,at:Date.now()};clog(`Achievement freigeschaltet: ${name}`,"ok");say(`Achievement freigeschaltet: ${name}`)}
function dailyBonus(){const today=new Date().toDateString();if(S.daily===today){clog("Tagesbonus wurde heute schon geholt.","warn");return false}S.daily=today;const bonus=1000+S.level*250;S.balance=Math.min(1e13,S.balance+bonus);addXP(25);achieve("daily","Tagesbonus geholt");clog(`Tagesbonus: +${fmt(bonus)} Coins`,"ok");SND.coin();save();ui();return true}
function pushHist(total,m){if(!(Number(total)>0))return;S.hist.unshift({t:Date.now(),total:Number(total),m:Number(m)||0,bet:bet()});if(S.hist.length>500)S.hist.length=500}
let busy=false,auto=false,turbo=false,god=false,force=null,luck=0,inFs=false,fsLeft=0,fsTotal=0,admin=false,muted=!S.settings.sound,skip=false,lastWin=0,lastRound=null,_spinLockHeld=false;
// Admin access is granted only via DB role (profiles.is_admin). No client-side password.
try{localStorage.removeItem("gs_admin_pw")}catch(e){}
const bet=()=>BETS[Math.max(0,Math.min(BETS.length-1,S.bet_i))];
// ---- Sound ----
let ac,noiseBuf;
let master;
function actx(){if(muted)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();if(!master){master=ac.createGain();master.gain.value=.9;const comp=ac.createDynamicsCompressor();comp.threshold.value=-24;comp.knee.value=20;comp.ratio.value=3;comp.attack.value=.003;comp.release.value=.2;master.connect(comp).connect(ac.destination)}return ac}catch(e){return null}}
function out(c){return master||c.destination}
function tone({f=440,f2,d=.12,t="sine",g=.08,at=.006,rl=d,dt=0,lp,hp,pan=0,det=0}){const c=actx();if(!c)return;const o=c.createOscillator(),v=c.createGain();let n=o;o.type=t;o.detune.value=det;o.frequency.setValueAtTime(Math.max(30,f),c.currentTime+dt);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),c.currentTime+dt+d);
 v.gain.setValueAtTime(0.0001,c.currentTime+dt);v.gain.linearRampToValueAtTime(g,c.currentTime+dt+at);v.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+dt+Math.max(at+.02,rl));
 if(hp){const f1=c.createBiquadFilter();f1.type="highpass";f1.frequency.value=hp;n.connect(f1);n=f1}
 if(lp){const f2f=c.createBiquadFilter();f2f.type="lowpass";f2f.frequency.value=lp;n.connect(f2f);n=f2f}
 if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));n.connect(p);n=p}
 n.connect(v).connect(out(c));o.start(c.currentTime+dt);o.stop(c.currentTime+dt+d+.08)}
function noise({d=.08,g=.03,dt=0,hp=500,lp=6000,pan=0}){const c=actx();if(!c)return;if(!noiseBuf){noiseBuf=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const data=noiseBuf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1}
 const s=c.createBufferSource();s.buffer=noiseBuf;const v=c.createGain(),h=c.createBiquadFilter(),l=c.createBiquadFilter();h.type="highpass";h.frequency.value=hp;l.type="lowpass";l.frequency.value=lp;
 v.gain.setValueAtTime(0.0001,c.currentTime+dt);v.gain.linearRampToValueAtTime(g,c.currentTime+dt+.006);v.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+dt+d);
 let n=s.connect(h).connect(l);if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;n.connect(p);n=p}n.connect(v).connect(out(c));s.start(c.currentTime+dt);s.stop(c.currentTime+dt+d+.05)}
function echo(f,d=.12,g=.03,dt=0,t="sine",lp=3200){[0,.09,.18].forEach((e,i)=>tone({f,d:d*.9,t,g:g/(i+1),dt:dt+e,rl:d,lp}))}
const SND={
 _lastHover:0,
 hover(){const n=Date.now(); if(n-this._lastHover<60) return; this._lastHover=n; tone({f:1800,f2:1400,d:.02,t:"sine",g:.008,rl:.02,lp:6000})},
 click(){tone({f:1500,f2:900,d:.03,t:"triangle",g:.022,rl:.03,lp:5200});vib(8)},
 press(){tone({f:720,f2:420,d:.055,t:"sine",g:.024,rl:.05,lp:4200});tone({f:1200,d:.02,t:"triangle",g:.008,rl:.02,lp:6000});vib(6)},
 toggle(on=true){tone({f:on?880:520,f2:on?1320:360,d:.07,t:"triangle",g:.02,rl:.07,lp:5000});tone({f:on?1760:260,d:.04,t:"sine",g:.008,dt:.01,rl:.04,lp:7000});vib(10)},
 open(){tone({f:520,f2:980,d:.09,t:"sine",g:.02,rl:.09,lp:5000});tone({f:1040,d:.05,t:"triangle",g:.008,dt:.02,rl:.05,lp:7000})},
 close(){tone({f:700,f2:380,d:.08,t:"sine",g:.018,rl:.08,lp:4500})},
 success(){[880,1108,1320].forEach((f,i)=>tone({f,d:.12,t:"sine",g:.018,dt:i*.05,rl:.12,lp:6500}));vib([8,20,12])},
 start(){noise({d:.22,g:.018,hp:700,lp:3200});tone({f:110,f2:420,d:.34,t:"sawtooth",g:.028,lp:1600,rl:.34});tone({f:220,f2:660,d:.28,t:"triangle",g:.02,dt:.02,lp:2200,rl:.28});tone({f:55,d:.3,t:"sine",g:.03,rl:.3,lp:220});vib([10,20,12])},
 stop(){tone({f:220,f2:90,d:.12,t:"sine",g:.065,rl:.12,lp:1200});tone({f:520,f2:180,d:.06,t:"triangle",g:.015,rl:.06,lp:2200});noise({d:.045,g:.022,hp:250,lp:1400});vib(12)},
 coin(){[987,1318,1661,2093].forEach((f,i)=>{const dt=i*.055;tone({f,d:.22,t:"sine",g:.038,dt,rl:.22,lp:7000});tone({f:f*2,d:.12,t:"triangle",g:.008,dt,rl:.12,lp:8000})});echo(2637,.18,.012,.18,"sine",6000);vib([12,30,18])},
 win(){const notes=[523.25,659.25,783.99,1046.5,1318.5];notes.forEach((f,i)=>{const dt=i*.075;tone({f,d:.32,t:"triangle",g:.04,dt,rl:.32,lp:6000,pan:(i-2)*.08});tone({f:f*2,d:.2,t:"sine",g:.012,dt,rl:.2,lp:7000});tone({f:f/2,d:.35,t:"sine",g:.01,dt,rl:.35,lp:900})});echo(1568,.25,.01,.35);vib([15,40,15,40,25])},
 big(){const notes=[261.63,329.63,392,523.25,659.25,783.99,1046.5,1318.5,1568].forEach((f,i)=>{const dt=i*.085;tone({f,d:.55,t:"triangle",g:.036,dt,rl:.55,lp:6500,pan:(i%3-1)*.18});tone({f:f*2,d:.28,t:"sine",g:.01,dt,rl:.28,lp:8000});if(i%2===0)tone({f:f/2,d:.6,t:"sawtooth",g:.009,dt,rl:.6,lp:900})});[0,.18,.36].forEach((dt,i)=>noise({d:.25,g:.012/(i+1),dt,hp:1200,lp:5000}));tone({f:65.41,d:1.2,t:"sine",g:.05,rl:1.2,lp:180});vib([20,50,20,50,30,60,40])},
 err(){tone({f:220,f2:110,d:.22,t:"square",g:.028,lp:900,rl:.22});tone({f:165,f2:82,d:.25,t:"sawtooth",g:.016,dt:.03,lp:700,rl:.25});vib([40,30,40]);shakeEl($("msg"));shakeEl($("reels"))}
};
const vib=p=>{try{if(S.settings.vibration&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
const shakeEl=el=>{if(!el||!S.settings.shake)return;el.classList.remove("shake","pop");void el.offsetWidth;el.classList.add("shake");setTimeout(()=>el.classList.remove("shake"),320)};
const popEl=el=>{if(!el||!S.settings.animations)return;el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop");setTimeout(()=>el.classList.remove("pop"),240)};
document.addEventListener("pointerdown",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;popEl(b);SND.press()},{passive:true});
document.addEventListener("pointerenter",e=>{const b=e.target.closest?.("button");if(b&&!b.disabled)SND.hover()},{passive:true,capture:true});
// ---- Walzen ----
const reelsEl=$("reels"),R=[];
const cellHTML=s=>{const u=Math.random().toString(36).slice(2,6);return `<div class="cell t-${s}" data-s="${s}">${ICON[s].replace(/\bg([A-Z][a-z][A-Za-z0-9]*)\b/g,(m)=>m+u)}</div>`};
for(let c=0;c<COLS;c++){const d=document.createElement("div");d.className="reel";d.innerHTML='<div class="strip"></div>';reelsEl.appendChild(d);const st=d.firstChild;R.push({el:d,st,col:c});setReel(c,roll()[c])}
function setReel(c,syms){R[c].st.innerHTML=syms.map(cellHTML).join("");R[c].st.style.transform="none"}
async function spinReel(c,final,delay,dur){const{el,st}=R[c];const ch=st.parentElement.clientHeight/3,n=20+c*4;
  const spinMs=S.settings.animations&&!matchMedia('(prefers-reduced-motion: reduce)').matches?dur:0;
  const seq=[...final, ...Array(n)].map((v)=>v||strips[c][ri(strips[c].length)]);st.innerHTML=seq.map(cellHTML).join("");
  el.classList.remove('landed'); el.classList.add('spinning');
  st.style.transition="none";st.style.transform=`translate3d(0,${-(seq.length-3)*ch}px,0)`;st.getBoundingClientRect();
  st.style.transition=spinMs?`transform ${spinMs}ms cubic-bezier(.08,.72,.08,1.02)`:"none";st.style.transform="translate3d(0,0,0)";
  await sleep(spinMs);el.classList.remove('spinning');
  if(spinMs){ el.classList.add('landed'); setTimeout(()=>el.classList.remove('landed'),220); await sleep(90); }}
const WIN_COLORS=['#f59e0b','#a855f7','#22d3ee','#fb7185','#4ade80','#60a5fa','#f97316','#e879f9','#facc15','#38bdf8'];
function mark(cells,wins=[]){document.querySelectorAll(".cell.win").forEach(e=>e.classList.remove("win"));reelsEl.classList.toggle("dim",!!cells&&cells.length>0);
 (cells||[]).forEach(([c,r])=>{const e=R[c].st.children[r];if(e)e.classList.add("win")});
 reelsEl.querySelectorAll('.win-marker,.win-line-svg').forEach(e=>e.remove());
 if(wins&&wins.length && S.settings.design!=="classic"){
  const box=reelsEl.getBoundingClientRect();
  const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');
  overlay.setAttribute('class','win-line-svg'); overlay.setAttribute('viewBox',`0 0 ${box.width} ${box.height}`);
  overlay.setAttribute('preserveAspectRatio','none');
  Object.assign(overlay.style,{position:'absolute',inset:'0',width:'100%',height:'100%',overflow:'visible',pointerEvents:'none',zIndex:'5'});
  wins.forEach(w=>{
   const col=WIN_COLORS[w.line%WIN_COLORS.length];
   const points=w.cells.map(([c,r])=>{const cell=R[c].st.children[r];const cr=cell.getBoundingClientRect();return `${cr.left-box.left+cr.width/2},${cr.top-box.top+cr.height/2}`}).join(' ');
   const line=document.createElementNS('http://www.w3.org/2000/svg','polyline');
   line.setAttribute('points',points); line.setAttribute('fill','none'); line.setAttribute('stroke',col);
   line.setAttribute('stroke-width','3'); line.setAttribute('stroke-linecap','round'); line.setAttribute('stroke-linejoin','round'); line.setAttribute('opacity','.9'); line.setAttribute('pathLength','1');
   line.style.filter=`drop-shadow(0 0 5px ${col})`; overlay.appendChild(line);
   w.cells.forEach(([c,r])=>{const cr=R[c].st.children[r].getBoundingClientRect(),dot=document.createElementNS('http://www.w3.org/2000/svg','circle');dot.setAttribute('cx',cr.left-box.left+cr.width/2);dot.setAttribute('cy',cr.top-box.top+cr.height/2);dot.setAttribute('r','4');dot.setAttribute('fill',col);dot.setAttribute('stroke','#fff');dot.setAttribute('stroke-width','1.5');overlay.appendChild(dot)});
  });
  reelsEl.appendChild(overlay);
 }
}
const say=t=>{const m=$("msg"); m.textContent=t; const win=/gewinn|freispiel|big|mega|epic|jackpot/i.test(t||""); m.classList.toggle("win-pill", !!win && S.settings.design!=="classic" && !!t);};
let _uiNums={bal:S.balance,last:0};
function tweenNum(key,el,to,dur=500){
  if(S.settings.design==="classic"||!S.settings.animations){ _uiNums[key]=to; el.textContent=fmt(to); return; }
  const from=Number(_uiNums[key+"_current"]??_uiNums[key]??to); if(from===to){ _uiNums[key]=to; _uiNums[key+"_current"]=to; el.textContent=fmt(to); return; }
  const t0=performance.now(); const prev=_uiNums[key+"_raf"]; if(prev) cancelAnimationFrame(prev);
  const step=now=>{ const p=Math.min(1,(now-t0)/dur); const e=1-Math.pow(1-p,3); const v=from+(to-from)*e; el.textContent=fmt(v); _uiNums[key+"_current"]=v; if(p<1){ _uiNums[key+"_raf"]=requestAnimationFrame(step); } else { _uiNums[key]=to; _uiNums[key+"_current"]=to; el.textContent=fmt(to); _uiNums[key+"_raf"]=null; } };
  _uiNums[key+"_raf"]=requestAnimationFrame(step);
}
function ui(){$("bet").textContent=fmt(bet());$("fsl").textContent=inFs?"Freispiele \u00fcbrig":"Einsatz";$("betv").textContent=inFs?fsLeft:fmt(bet());
 tweenNum('bal',$("bal"),S.balance,450); tweenNum('last',$("last"),lastWin,450);
 const _bAuto=$("bAuto"), _bTurbo=$("bTurbo");
 _bAuto.classList.toggle("on",auto); _bAuto.textContent=auto?"Auto: AN":"Auto"; _bAuto.setAttribute("aria-pressed", auto?"true":"false");
 _bTurbo.classList.toggle("on",turbo); _bTurbo.textContent=turbo?"Turbo: AN":"Turbo"; _bTurbo.setAttribute("aria-pressed", turbo?"true":"false");
 $("bSpin").textContent=busy?"STOPP":"SPIN";["bm","bp","bMax"].forEach(i=>$(i).disabled=busy||inFs);
 const need=xpNeed(S.level);$("lvlLbl").textContent="Level "+S.level;$("xpTxt").textContent=fmt(S.xp)+" / "+fmt(need)+" XP";$("xpFill").style.width=Math.min(100,100*S.xp/need)+"%";
 const claimed=S.daily===new Date().toDateString();$("bBonus").textContent=claimed?"Bonus \u2713":"Bonus";$("bBonus").disabled=claimed;
  if(typeof conSync==="function")conSync()}
function countUp(el,to,ms){return new Promise(res=>{const t0=performance.now();const f=now=>{const p=skip?1:Math.min(1,(now-t0)/ms);const e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(f);else{el.textContent=fmt(to);res()}};requestAnimationFrame(f)})}
const FX={c:null,x:null,p:[],r:0,run:false,coinsOnly:false,bigRain:false,rainRate:0,last:0,scale:1,
 resize(){if(!this.c)return;const dpr=Math.min(2,devicePixelRatio||1);this.c.width=this.c.clientWidth*dpr;this.c.height=this.c.clientHeight*dpr;this.x=this.c.getContext("2d");this.x.setTransform(dpr,0,0,dpr,0,0)},
 coin(x,y,spread,up){return{coin:true,seconds:true,x:x+Math.random()*40-20,y,vx:(Math.random()*2-1)*spread,vy:-up[0]-Math.random()*(up[1]-up[0]),g:1700*this.scale,s:18*this.scale,flip:Math.random()*16,spin:10+Math.random()*10,life:1.7,a:1}},
 start(tier,coinsOnly=false,withConfetti=true){
  if(this.coinsOnly&&!coinsOnly&&$("big").classList.contains("coins-only"))$("big").className="big";
  this.c=$("fx");this.resize();this.p=[];this.run=true;this.coinsOnly=coinsOnly;this.bigRain=!coinsOnly;this.rainRate=tier==="epic"?40:tier==="mega"?30:20;this.last=0;
  this.scale=Math.min(innerWidth/1280,innerHeight/720);const w=this.c.clientWidth,h=this.c.clientHeight,n=coinsOnly||!withConfetti?0:tier==="epic"?90:tier==="mega"?60:34;
  const cols=tier==="epic"?["#fde68a","#f59e0b","#ef4444","#fff","#fb7185"]:tier==="mega"?["#e9d5ff","#a855f7","#fde68a","#fff","#c084fc"]:["#fde68a","#f59e0b","#fff","#fcd34d","#fb923c"];
  for(let i=0;i<n;i++){
   this.p.push({coin:false,x:w/2+(Math.random()-.5)*130,y:h*.34+(Math.random()-.5)*50,vx:(Math.random()-.5)*(tier==="epic"?12:9),vy:-Math.random()*(tier==="epic"?14:11)-6,g:.22+Math.random()*.12,s:4+Math.random()*7,r:Math.random()*Math.PI,a:1,vr:(Math.random()-.5)*.25,col:cols[i%cols.length],life:180+Math.random()*120});
  }
  cancelAnimationFrame(this.r);const step=now=>{if(!this.run||!this.x)return;const ms=this.last?Math.min(34,now-this.last):16.67,dt=ms/16.67,dtS=ms/1000;this.last=now;const w=this.c.clientWidth,h=this.c.clientHeight;this.x.clearRect(0,0,w,h);
   if(this.bigRain&&Math.random()<dtS*this.rainRate)this.p.push(this.coin(w/2+(Math.random()-.5)*640*this.scale,h+12,160*this.scale,[900*this.scale,1500*this.scale]));
   this.p=this.p.filter(p=>p.life>0&&p.y<h+45);
   for(const p of this.p){if(p.seconds){p.vy+=p.g*dtS;p.x+=p.vx*dtS;p.y+=p.vy*dtS;p.flip+=p.spin*dtS;p.life-=dtS;p.a=Math.min(1,p.life*2.5)}else{p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.995,dt);p.r+=p.vr*dt;p.life-=dt;p.a=Math.min(1,p.life/28)}this.x.save();this.x.globalAlpha=p.a;this.x.translate(p.x,p.y);
    if(p.coin){const rx=p.s;this.x.scale(Math.max(.12,Math.abs(Math.cos(p.flip))),1);this.x.shadowColor="rgba(255,185,48,.65)";this.x.shadowBlur=4*this.scale;this.x.beginPath();this.x.ellipse(0,0,rx,rx*.94,0,0,Math.PI*2);this.x.fillStyle="#92580f";this.x.fill();this.x.shadowBlur=0;this.x.beginPath();this.x.ellipse(0,0,rx*.9,rx*.87,0,0,Math.PI*2);this.x.fillStyle="#f3ad27";this.x.fill();this.x.strokeStyle="#ffe27a";this.x.lineWidth=1.5*this.scale;this.x.stroke();this.x.beginPath();this.x.ellipse(0,0,rx*.66,rx*.64,0,0,Math.PI*2);this.x.strokeStyle="#fff0a0";this.x.lineWidth=1.6*this.scale;this.x.stroke()}
    else{this.x.rotate(p.r);this.x.fillStyle=p.col;this.x.fillRect(-p.s/2,-p.s/2,p.s,p.s*1.6)}this.x.restore()
   }
   if(this.p.length||this.bigRain)this.r=requestAnimationFrame(step);else{this.run=false;if(this.coinsOnly&&$("big").classList.contains("coins-only"))$("big").className="big";this.coinsOnly=false;this.last=0}
  };this.r=requestAnimationFrame(step)
 },
 fountain(cells,mult){this.start("small",true,false);this.burst(cells,mult)},
 burst(cells,mult){const rect=this.c.getBoundingClientRect(),sources=(cells||[]).map(([c,row])=>{const el=R[c]?.st.children[row];if(!el)return null;const r=el.getBoundingClientRect();return{x:r.left-rect.left+r.width/2,y:r.top-rect.top+r.height/2}}).filter(Boolean);if(!sources.length)return;const count=Math.min(36,Math.max(4,Math.floor(4+mult*1.5)));for(let i=0;i<count;i++){const p=sources[Math.floor(Math.random()*sources.length)];this.p.push(this.coin(p.x,p.y,220*this.scale,[500*this.scale,950*this.scale]))}},
 stop(){this.run=false;this.bigRain=false;cancelAnimationFrame(this.r);if(this.x&&this.c)this.x.clearRect(0,0,this.c.clientWidth,this.c.clientHeight);if(this.coinsOnly&&$("big").classList.contains("coins-only"))$("big").className="big";this.coinsOnly=false;this.last=0;this.p=[]}
};
addEventListener("resize",()=>FX.run&&FX.resize());
async function bigShow(amount,title,m,winCells=[]){const tier=m>=EPIC?"epic":m>=MEGA?"mega":"big";const lvl=title||(m>=EPIC?"EPIC WIN":m>=MEGA?"MEGA WIN":"BIG WIN");const b=$("big");
 b.className="big show "+(tier!=="big"?tier:"");$("bigB").textContent=tier==="epic"?"LEGENDÄRER GEWINN":tier==="mega"?"RIESEN GEWINN":"GROSSER GEWINN";$("bigT").textContent=lvl;$("bigA").textContent="0";
 const bigMult=(amount/Math.max(1,bet())).toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});$("bigM").textContent=`x${bigMult} Einsatz`;
 SND.big();skip=false;if(S.settings.animations){FX.start(tier,false,S.settings.bigWinFx&&S.settings.confetti);FX.burst(winCells,m)}shakeEl($(".app"));if(tier!=="big")setTimeout(()=>{if(b.classList.contains("show"))SND.coin()},350);
 await countUp($("bigA"),amount,(m>=EPIC?5600:m>=MEGA?4600:3400)*(turbo?.55:(S.settings.animations?1:.2)));
 await sleep(skip?150:(turbo||auto||inFs)?1100:2600);FX.stop();b.className="big";skip=false}
$("big").onclick=(e)=>{if(e.target.closest("button"))return;skip=true;FX.stop()};

// ---- Win feedback ----
let _winBannerT=null;
function showWinBanner(amount,m,tier){
  if(S.settings.design==="classic" || !S.settings.animations) return;
  const old=document.getElementById('winBanner'); if(old) old.remove();
  clearTimeout(_winBannerT);
  const el=document.createElement('div');
  el.id='winBanner';
  el.className='win-banner win-banner-'+tier;
  const label=tier==='great'?'GROSSER GEWINN!':tier==='good'?'STARKER GEWINN!':tier==='nice'?'SCHÖNER GEWINN!':'GEWINN!';
  const multTxt=(m||amount/Math.max(1,bet())).toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:1})+'x';
  el.innerHTML=`<div class="win-banner-inner"><div class="win-banner-label">${label}</div><div class="win-banner-amt">+${fmt(amount)}</div><div class="win-banner-mult">${multTxt} Einsatz</div></div>`;
  document.body.appendChild(el);
  requestAnimationFrame(()=>el.classList.add('show'));
  const dur=tier==='great'?3200:tier==='good'?2600:tier==='nice'?2000:1600;
  const cap = (turbo||inFs) ? Math.max(1400, Math.min(dur, 1800)) : (auto ? Math.max(1600, Math.min(dur, 2200)) : dur);
  _winBannerT=setTimeout(()=>{ el.classList.remove('show'); el.classList.add('hide'); setTimeout(()=>el.remove(),350); }, cap);
}
function pulseWinStats(){
  if(S.settings.design==="classic" || !S.settings.animations) return;
  const bal=document.querySelector('#bal')?.closest('.stat');
  const last=document.querySelector('#last')?.closest('.stat');
  [bal,last].forEach(el=>{ if(!el) return; el.classList.remove('win-pulse'); void el.offsetWidth; el.classList.add('win-pulse'); setTimeout(()=>el.classList.remove('win-pulse'),900); });
  const reels=$('reels'); if(reels){ reels.classList.remove('win-glow'); void reels.offsetWidth; reels.classList.add('win-glow'); setTimeout(()=>reels.classList.remove('win-glow'),1200); }
}
// ---- Spin ----
function makeGrid(){const g=roll();let f=force;force=null;let n=5;
 if(!f&&luck&&Math.random()*100<luck){const w=[10,10,8,8,6,5,4,3,2,1],tot=w.reduce((a,b)=>a+b);let x=Math.random()*tot,i=0;while(x>w[i]){x-=w[i];i++}f=SYMS[i];n=[3,3,4,5][ri(4)]}
 if(f==="scatter"){[0,2,4].forEach(c=>g[c][ri(ROWS)]="scatter")}else if(f){for(let c=0;c<n;c++)g[c][1]=f}return g}
async function spin(){if(!currentUser){updateGate();return}if(busy){skip=true;return}
 const lockName='gs-spin-'+(currentUser.id||'anon');
 const run=async()=>{
 const free=inFs&&fsLeft>0;let b=bet();
 if(free){fsLeft--}else{if(!god&&S.balance<b){const ok=BETS.map((x,i)=>x<=S.balance?i:-1).filter(i=>i>=0);if(!ok.length){say("Nicht genug Coins! Öffne das Admin-Panel über das Menü.");SND.err();auto=false;ui();return}S.bet_i=ok[ok.length-1];b=bet();say("Einsatz auf "+fmt(b)+" gesenkt")}
  if(!god)S.balance-=b;S.stats.spins++;S.stats.wagered+=b;if(S.inv?.boosts?.xp>0)S.inv.boosts.xp--;if(S.inv?.boosts?.luck>0)S.inv.boosts.luck--;addXP(5+Math.floor(b/500));achieve("s10","10 Spins gespielt",S.stats.spins>=10);achieve("s100","100 Spins gespielt",S.stats.spins>=100)}
 busy=true;skip=false;mark(null,[]);lastWin=0;let g=makeGrid(),res=evaluate(g,b,free?FSM:1);if(!res.total && (S.inv?.boosts?.luck||0)>0 && Math.random()<0.25){const g2=makeGrid(),r2=evaluate(g2,b,free?FSM:1);if(r2.total>=res.total){g=g2;res=r2;}}lastRound={grid:g.map(c=>c.slice()),wins:res.wins,scatter:res.scatter,total:res.total,bet:b,mult:b?res.total/b:0,ts:Date.now()};ui();SND.start();say(free?"Freispiel\u2026":"Dreht\u2026 (Klick/Space = Schnellstopp)");
  const k=turbo?.48:1;await Promise.all(g.map((col,c)=>sleep(c*(turbo?70:155)).then(()=>spinReel(c,col,0,(820+c*180)*k*(skip?.28:1)))));
 SND.stop();
 const total=res.total;let cells=[];res.wins.forEach(w=>cells.push(...w.cells));if(res.scatter)cells.push(...res.scatter.cells);
 if(total){S.balance+=total;S.stats.won+=total;S.stats.best=Math.max(S.stats.best,total);if(free)fsTotal+=total;lastWin=total;mark(cells,res.wins);SND.win();addXP(10+Math.floor(total/200));pushHist(total,total/b);
  achieve("first","Erster Gewinn");achieve("big","Big Win",total/b>=BIG);achieve("mega","Mega Win",total/b>=MEGA);achieve("epic","Epic Win",total/b>=EPIC);
   const m=total/b;
   const winTier=m>=BIG?"big":m>=10?"great":m>=5?"good":m>=2?"nice":"small";
   const winLabel=m>=10?"GROSSER GEWINN!":m>=5?"Starker Gewinn!":m>=2?"Schöner Gewinn!":"Gewinn!";
   say(winLabel+" +"+fmt(total)+(res.wins[0]?` • Linie ${res.wins[0].line+1}: ${res.wins[0].n}x ${NAME[res.wins[0].sym]}`:"")+(res.wins.length>1?` (+${res.wins.length-1})`:""));
   ui();
   if(m>=BIG){ /* saveLastRound(true); */ await bigShow(total,null,m,cells); }
   else {
     showWinBanner(total,m,winTier);
     if(S.settings.animations){ FX.fountain(cells,Math.max(m,3)); if(m>=5) SND.coin(); }
     pulseWinStats();
     const winPause = (turbo||inFs) ? (m>=10?1500:m>=5?1300:1100) : (auto ? (m>=10?1900:m>=5?1600:m>=2?1300:1100) : (m>=10?2400:m>=5?1900:m>=2?1400:1100));
     await sleep(winPause);
   }
 } else if(!res.scatter) {
   say("Kein Gewinn \u2013 neuer Versuch!");
 }
 if(res.scatter){if(!inFs){inFs=true;fsTotal=0}fsLeft+=res.scatter.fs;say(res.scatter.fs+" Freispiele! (Gewinne x"+FSM+")");SND.big();await sleep(1800)}
 if(inFs&&fsLeft===0){inFs=false;say(`Freispiele beendet – Gesamtgewinn: ${fmt(fsTotal)}`);if(fsTotal>0)await bigShow(fsTotal,"GESAMTGEWINN",fsTotal/b)}
 save();busy=false;ui();const _keepMarks = lastWin>0 && !inFs; if(!_keepMarks) mark(null,[]); await sleep(turbo?160:(_keepMarks?520:420)); if(!conOpen&&((inFs&&fsLeft>0)||auto))spin()};
 if(_spinLockHeld){ await run(); return; }
 if(navigator.locks?.request){
  let got=false;
  await navigator.locks.request(lockName,{ifAvailable:true},async lock=>{ if(!lock) return; got=true; _spinLockHeld=true; try{ await run(); } finally { _spinLockHeld=false; } });
  if(!got){ say("Spin l\u00e4uft bereits in einem anderen Tab/Fenster."); SND.err(); auto=false; ui(); }
 } else { _spinLockHeld=true; try{ await run(); } finally { _spinLockHeld=false; } }
}
// ---- Bedienung ----
const chBet=d=>{if(!busy&&!inFs){S.bet_i=Math.max(0,Math.min(BETS.length-1,S.bet_i+d));ui()}};
$("bm").onclick=()=>chBet(-1);$("bp").onclick=()=>chBet(1);$("bSpin").onclick=spin;
$("bMax").onclick=()=>{if(busy||inFs)return;const ok=BETS.map((x,i)=>x<=S.balance||god?i:-1).filter(i=>i>=0);S.bet_i=ok.length?ok[ok.length-1]:0;ui()};
const tAuto=()=>{auto=!auto;ui();if(auto&&!busy)spin()},tTurbo=()=>{turbo=!turbo;ui()},tSnd=()=>{muted=!muted;S.settings.sound=!muted;$("bSnd").textContent=muted?"Ton aus":"Ton an";save()};
$("bAuto").onclick=tAuto;$("bTurbo").onclick=tTurbo;$("bSnd").onclick=tSnd;
const info=$("info");$("bInfo").onclick=()=>info.showModal();$("bBonus").onclick=()=>{dailyBonus()};
function renderWinHistory(){
  const box=$("winHistoryList"); if(!box)return;
  const history=Array.isArray(S.hist)?S.hist:[];
  if(!history.length){ box.innerHTML='<div class="win-history-empty">Noch keine Spin-Gewinne. Deine ausgezahlten Gewinne erscheinen hier.</div>'; return; }
  box.innerHTML=history.map(h=>{
    const date=new Date(Number(h.t)||0);
    const stamp=Number.isFinite(date.getTime())?date.toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'}):'';
    return `<article class="win-history-row"><div class="win-history-mark">↗</div><div class="win-history-info"><b>+${fmtNum(h.total)} Coins</b><small>${esc(stamp)} · Einsatz ${fmtNum(h.bet)}</small></div><strong class="win-history-mult">×${Number(h.m||0).toFixed(1)}</strong></article>`;
  }).join('');
}
$("bWinHistory")?.addEventListener('click',()=>{renderWinHistory();$("dlgWinHistory")?.showModal();});
const icon=s=>{const map={}; return ICON[s].replace(/\bg([A-Z][a-z][A-Za-z0-9]*)\b/g,m=>map[m]||(map[m]=m+Math.random().toString(36).slice(2,6)));};
$("pt").innerHTML=`<thead><tr><th>Symbol</th><th>2×</th><th>3×</th><th>4×</th><th>5×</th></tr></thead><tbody>`+
  SYMS.filter(s=>PAY[s]).slice().reverse().map(s=>`<tr><td><div class="pt-sym">${icon(s)} <span>${NAME[s]}</span></div></td>${[2,3,4,5].map(n=>{const v=PAY[s][n]; return `<td class="${n===5&&v?'pt-best':''}">${v?('x'+v):'<span class="pt-dash">–</span>'}</td>`;}).join("")}</tr>`).join("")+
  `<tr class="pt-special"><td><div class="pt-sym">${icon("scatter")} <span>Scatter</span></div></td><td><span class="pt-dash">–</span></td><td>x${SPAY[3]}</td><td>x${SPAY[4]}</td><td class="pt-best">x${SPAY[5]}</td></tr>`+
  `<tr class="pt-special"><td><div class="pt-sym">${icon("wild")} <span>Wild</span></div></td><td colspan="4" class="pt-note">Ersetzt alle außer Scatter</td></tr>`+
  `</tbody>`;
// ---- Admin-Konsole ----
let conOpen=false;const con=$("con"),cin=$("cin"),logEl=$("log"),hist=[];let hi=0;
const clog=(t,type="info")=>{const d=document.createElement("div");d.className="l "+type;d.textContent=t;logEl.appendChild(d);while(logEl.childNodes.length>250)logEl.firstChild.remove();logEl.scrollTop=1e9};
function conSync(){const set=(id,on,cls="on",txt)=>{const e=$(id);e.classList.toggle(cls,on);if(txt)e.textContent=txt};
 set("abLock",admin,"on",admin?"ENTSPERRT":"GESPERRT");$("abLock").classList.toggle("err",!admin);
 set("abGod",god);$("abGod").textContent=god?"GOD AN":"GOD";
 const f=force?NAME[force]||force.toUpperCase():"";set("abForce",!!force,"warn","FORCE"+(f?": "+f:""));
 set("abLuck",luck>0,"warn","LUCK: "+luck+"%");

  const ls=$("adminLockSection"); if(ls) ls.style.display=admin?"none":"";
 }
clog("GOLDEN SPIN Admin-Konsole bereit. /help für Befehle, Tab für Autocomplete.","ok");
if(!admin)clog("Gesperrt. Admin-Zugriff nur per DB-Rolle (is_admin). Zum Prüfen: /login","warn");
function pnum(s){s=String(s).toLowerCase().replace(/[_,]/g,"");let m=1;const x={k:1e3,m:1e6,b:1e9,t:1e12}[s.slice(-1)];if(x){m=x;s=s.slice(0,-1)}if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,"");const v=parseFloat(s)*m;return isFinite(v)?Math.floor(v):null}
const CMDS=[
 {c:"help [cmd]",d:"Hilfe anzeigen",run:(a)=>{if(a[0]){const h=CMDS.find(x=>x.c.split(/[\s\[]/)[0]===a[0].replace(/^\//,""));return clog(h?`${h.c} – ${h.d}`:"Kein Befehl: "+a[0],h?"info":"err")}clog("Befehle:","info");CMDS.forEach(x=>clog(`  /${x.c.padEnd(18)} ${x.d}`,"info"));clog("Tipp: Admin-Panel jederzeit über Menü/Admin-Button öffnen (auch am Handy). Shortcuts: F1/^/` Konsole · Esc schließen · Tab Autocomplete · ↑↓ Verlauf · Strg+L Clear","info")}},
  {c:"login",d:"Admin-Status aus der Datenbank neu prüfen",run:async()=>{ if(!currentUser){ admin=false; clog("Nicht eingeloggt. Admin ist nur per DB-Rolle möglich.","err"); save(); ui(); conSync(); return; } await loadProfile(); if(profile?.is_admin){ admin=true; clog("Admin aktiv (DB-Rolle).","ok"); SND.success(); } else { admin=false; clog("Kein Admin-Zugriff. Setze is_admin in der Datenbank für dieses Konto.","warn"); } save(); ui(); conSync(); }},
  {c:"logout",d:"Admin-Modus deaktivieren",run:async()=>{ admin=false; try{localStorage.removeItem("gs_admin_pw")}catch(e){} if(currentUser) await loadProfile(); if(profile?.is_admin){ admin=true; clog("Admin bleibt aktiv (DB-Rolle). Zum Entziehen: is_admin in DB auf false setzen.","warn"); } else { clog("Admin-Modus deaktiviert.","warn"); } save(); ui(); conSync(); }},
 {c:"give <n>",d:"Coins geben (5k, 2m, ...)",auth:1,run:(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt. Beispiel: /give 50000","err");S.balance=Math.min(1e13,S.balance+n);clog(`+${fmt(n)} Coins → ${fmt(S.balance)}`,"ok");SND.coin()}},
 {c:"grantcoins <n>",d:"Coins manuell gutschreiben (z.B. nach PayPal-Bestätigung)",auth:1,run:(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt. Beispiel: /grantcoins 100000","err");S.balance=Math.min(1e13,S.balance+n);save();ui();clog(`+${fmt(n)} Coins manuell gutgeschrieben → ${fmt(S.balance)}`,"ok");SND.coin()}},
 {c:"take <n>",d:"Coins abziehen",auth:1,run:(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt.","err");S.balance=Math.max(0,S.balance-n);clog(`-${fmt(n)} Coins → ${fmt(S.balance)}`,"ok")}},
 {c:"set <n>",d:"Kontostand setzen (auch negativ möglich)",auth:1,run:(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt.","err");S.balance=Math.max(-1e13,Math.min(1e13,Math.floor(n)));clog("Kontostand = "+fmt(S.balance),"ok")}},
 {c:"god",d:"Unendlich Coins an/aus",auth:1,run:()=>{god=!god;clog("GOD-MODE "+(god?"AN":"AUS"),god?"ok":"warn")}},
 {c:"bet <n>",d:"Einsatz setzen",auth:1,run:(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt.","err");S.bet_i=BETS.reduce((bi,x,i)=>Math.abs(x-n)<Math.abs(BETS[bi]-n)?i:bi,0);clog("Einsatz = "+fmt(bet()),"ok")}},
 {c:"fs <n>",d:"Freispiele starten/addieren",auth:1,run:async(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt.","err");if(busy)return clog("Erst warten bis die Walzen stehen.","warn");if(!inFs){inFs=true;fsTotal=0}fsLeft+=Math.max(1,n);clog(Math.max(1,n)+" Freispiele aktiv.","ok");SND.big();toggleCon(false);spin()}},
 {c:"force <sym>",d:"Nächster Spin: Symbol erzwingen",auth:1,run:(a)=>{const s=(a[0]||"").toLowerCase();if(!SYMS.includes(s))return clog("Symbol fehlt/ungültig. /symbols","err");force=s;clog("Nächster Spin: "+NAME[force],"ok")}},
 {c:"unforce",d:"Erzwungenes Symbol entfernen",auth:1,run:()=>{force=null;clog("Force entfernt.","info")}},
 {c:"jackpot",d:"Nächster Spin: 5 Kronen",auth:1,run:()=>{force="crown";clog("Nächster Spin: 5 Kronen","ok")}},
 {c:"luck <0-100>",d:"Glücks-Boost in Prozent",auth:1,run:(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt (0-100).","err");luck=Math.max(0,Math.min(100,n));clog("Glücks-Boost "+luck+"%","ok")}},
 {c:"win <n>",d:"Gewinn auszahlen (Big-Win-Show)",auth:1,run:async(a)=>{const n=pnum(a[0]);if(n==null)return clog("Zahl fehlt.","err");if(busy)return clog("Erst warten bis die Walzen stehen.","warn");S.balance+=n;lastWin=n;ui();toggleCon(false);busy=true;await bigShow(n,null,n/Math.max(1,bet()));busy=false}},
 {c:"symbols",d:"Alle Symbol-IDs anzeigen",auth:1,run:()=>clog(SYMS.map(s=>`${s} (${NAME[s]})`).join(", "),"info")},
 {c:"stats",d:"Spielstatistik anzeigen",auth:1,run:()=>{const t=S.stats;clog(`Spins ${fmt(t.spins)} | eingesetzt ${fmt(t.wagered)} | gewonnen ${fmt(t.won)} | bester ${fmt(t.best)} | Spielzeit ${fmtPlay(t.playtimeMs||0)} | RTP ${t.wagered?(100*t.won/t.wagered).toFixed(2)+"%":"-"}`,"info")}},
 {c:"status",d:"Aktive Admin-States anzeigen",auth:1,run:()=>{clog(`Admin ${admin?"AN":"AUS"} | GOD ${god?"AN":"AUS"} | Force ${force?NAME[force]:"-"} | Luck ${luck}% | FS ${inFs?fsLeft:"-"} | Auto ${auto?"AN":"AUS"} | Turbo ${turbo?"AN":"AUS"}`,"info")}},
 {c:"bonus",d:"Tagesbonus abholen",run:()=>{dailyBonus()}},
 {c:"ach",d:"Achievements anzeigen",run:()=>{const k=Object.keys(S.ach);if(!k.length)return clog("Noch keine Achievements.","info");k.forEach(id=>clog(`• ${S.ach[id].name}`,"ok"))}},
 {c:"hist",d:"Letzte Gewinne anzeigen",run:()=>{if(!S.hist.length)return clog("Noch keine Gewinne.","info");S.hist.forEach(h=>clog(`${new Date(h.t).toLocaleTimeString("de-DE")}  +${fmt(h.total)}  (${h.m.toFixed(1)}x)`,"info"))}},
 {c:"sim <n>",d:"Schnellsimulation (Standard 1000)",auth:1,run:(a)=>{const N=Math.max(1,Math.min(200000,pnum(a[0])||1000));let w=0,won=0,hits=0,best=0;const b=bet();for(let i=0;i<N;i++){const g=roll(),r=evaluate(g,b,1);w+=b;won+=r.total;if(r.total>0)hits++;if(r.total>best)best=r.total}clog(`SIM ${fmt(N)} Spins @ ${fmt(b)}: RTP ${(100*won/w).toFixed(2)}% | Hit ${(100*hits/N).toFixed(1)}% | Best ${fmt(best)} | Net ${won>=w?"+":""}${fmt(won-w)}`,"info")}},
 {c:"export",d:"Spielstand als JSON ausgeben",auth:1,run:async()=>{const data=JSON.stringify(S);try{await navigator.clipboard.writeText(data);clog("Save in Zwischenablage kopiert.","ok")}catch(e){clog("Clipboard nicht verfügbar – Save im Log:","warn")}clog(data,"info")}},
 {c:"import <json>",d:"Spielstand aus JSON laden",auth:1,run:(a)=>{const raw=lineArg();if(!raw)return clog('Nutzung: /import {"balance":...}',"err");try{const o=JSON.parse(raw);if(typeof o.balance!=="number")throw 0;S={...JSON.parse(JSON.stringify(SDEF)),...o,balance:Math.max(0,Math.min(1e13,Math.floor(o.balance))),bet_i:Math.max(0,Math.min(BETS.length-1,Math.floor(o.bet_i||3))),stats:{...SDEF.stats,...(o.stats||{})},ach:{...SDEF.ach,...(o.ach||{})},hist:Array.isArray(o.hist)?o.hist.slice(0,8):[]};clog("Spielstand importiert.","ok")}catch(e){clog("Ungültiges JSON.","err")}}},
 {c:"reset",d:"Alles zurücksetzen",auth:1,run:()=>{S=JSON.parse(JSON.stringify(SDEF));god=false;force=null;luck=0;auto=false;inFs=false;fsLeft=0;fsTotal=0;lastWin=0;clog("Alles zurückgesetzt.","warn")}},
 {c:"clear",d:"Konsole leeren",run:()=>{logEl.textContent=""}},
];
function lineArg(){const m=cin._lastLine||"";return m.replace(/^\S+\s+/,"").trim()}
async function runCmd(line){cin._lastLine=line;const p=line.replace(/^\//,"").trim().split(/\s+/),cmd=p[0].toLowerCase(),a=p.slice(1);
 const c=CMDS.find(x=>x.c.split(/[\s\[]/)[0]===cmd)||(["add","coins"].includes(cmd)&&CMDS.find(x=>x.c.startsWith("give")));
 if(!c){clog("Unbekannt: /"+cmd+" – /help","err");return}
 if(c.auth&&!admin){clog("Gesperrt – Admin nur per DB-Rolle (is_admin).","err");return}
 await c.run(a);save();ui();conSync()}
function complete(v){const p=v.replace(/^\//,"");const parts=p.split(/\s+/);if(parts.length<=1){const m=CMDS.map(x=>"/"+x.c.split(/[\s\[]/)[0]).filter(x=>x.startsWith("/"+parts[0].toLowerCase()));return m.length===1?m[0]+" ":v}
 const cmd=parts[0].toLowerCase();if(["force"].includes(cmd)){const s=parts[1]||"";const m=SYMS.filter(x=>x.startsWith(s.toLowerCase()));if(m.length===1)return "/"+cmd+" "+m[0]+" "}
 return v}
function toggleCon(o){conOpen=o===undefined?!conOpen:o;con.classList.toggle("open",conOpen);con.setAttribute("aria-hidden",conOpen?"false":"true");con.toggleAttribute("inert",!conOpen);if(conOpen){conSync();setTimeout(()=>cin.focus(),50)}else cin.blur()}

$("bConClose").onclick=()=>toggleCon(false);
const _bAU=$("bAdminUnlock"); if(_bAU) _bAU.onclick=()=>{ runCmd("/login"); const i=$("adminPw"); if(i) i.value=""; };
const _aPw=$("adminPw"); if(_aPw) _aPw.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); $("bAdminUnlock")?.click(); } });
document.querySelectorAll("#conActions [data-cmd]").forEach(b=>b.onclick=()=>{const c=b.dataset.cmd;clog("> "+c,"cmd");runCmd(c);cin.focus()});

cin.addEventListener("keydown",e=>{e.stopPropagation();
 if(e.key==="Enter"){const l=cin.value.trim();cin.value="";if(l){hist.push(l);hi=hist.length;clog("> "+l,"cmd");runCmd(l)}}
 else if(e.key==="Tab"){e.preventDefault();const n=complete(cin.value.trim());if(n!==cin.value)cin.value=n}
 else if(e.key==="ArrowUp"&&hist.length){hi=Math.max(0,hi-1);cin.value=hist[hi];e.preventDefault()}
 else if(e.key==="ArrowDown"&&hist.length){hi=Math.min(hist.length,hi+1);cin.value=hist[hi]||"";e.preventDefault()}
 else if(e.key==="l"&&e.ctrlKey){e.preventDefault();logEl.textContent="";clog("Konsole geleert.","info")}
 else if(e.key==="Escape")toggleCon(false)});
addEventListener("keydown",e=>{if(e.key==="F1"||e.key==="^"||e.key==="`"||e.code==="Backquote"){e.preventDefault();toggleCon();return}if(!currentUser){return}if(conOpen||info.open||(window.dlgChat&&dlgChat.open)||(window.dlgProfile&&dlgProfile.open)||(window.dlgBoard&&dlgBoard.open)||(window.dlgSettings&&dlgSettings.open))return;
 if(e.key===" "||e.key==="Enter"){e.preventDefault();spin()}else if(e.key==="ArrowUp"){e.preventDefault();chBet(1)}else if(e.key==="ArrowDown"){e.preventDefault();chBet(-1)}
 else if(e.key==="a"||e.key==="A")tAuto();else if(e.key==="t"||e.key==="T")tTurbo();else if(e.key==="i"||e.key==="I")info.showModal();else if(e.key==="m"||e.key==="M")tSnd();
 else if((e.key==="r"||e.key==="R")&&!busy&&!inFs&&S.balance<BETS[0]&&!god){S.balance+=START;save();ui()}});
function applySettings(){document.body.classList.toggle("no-anim",!S.settings.animations);document.body.classList.toggle("no-shake",!S.settings.shake);document.body.classList.toggle("design-new",S.settings.design!=="classic");document.body.classList.toggle("design-classic",S.settings.design==="classic");muted=!S.settings.sound;const bs=$("bSnd");if(bs)bs.textContent=muted?"Ton aus":"Ton an"}
applySettings();
ui();

// ---- Settings ----
const SETTINGS_UI = { q:'', open:{appearance:true, gameplay:true, status:true, account:false} };
function renderSettings(){
  const b=$("settingsBox"); if(!b) return;
  const s=S.settings;
  const q=(SETTINGS_UI.q||'').trim().toLowerCase();
  const match=(...parts)=>!q || parts.join(' ').toLowerCase().includes(q);
  const row=(k,label,desc)=>`<div class="setting-row" data-setting-label="${escAttr(label)}"><div><label>${label}</label><small>${desc}</small></div><label class="switch"><input type="checkbox" data-set="${k}" ${s[k]?"checked":""}><i></i></label></div>`;
  const section=(id,icon,title,desc,inner,forceOpen=false)=>{
    const has=q ? inner.includes('data-setting-visible="1"') : true;
    if(q && !has) return '';
    const open = forceOpen || !!SETTINGS_UI.open[id] || !!q;
    return `<section class="set-section ${open?'open':''}" data-set-section="${id}">
      <button type="button" class="set-section-head" data-set-toggle="${id}" aria-expanded="${open?'true':'false'}">
        <span class="set-section-icon">${icon}</span>
        <span class="set-section-meta"><span class="set-section-title">${title}</span><span class="set-section-desc">${desc}</span></span>
        <span class="set-section-chev" aria-hidden="true">${open?'▾':'▸'}</span>
      </button>
      <div class="set-section-body" ${open?'':'style="display:none"'}>${inner}</div>
    </section>`;
  };

  const appearanceItems = [
    match('design','look','klassisch','neu') ? `<div class="setting-row" data-setting-visible="1"><div><label>Design</label><small>Wähle zwischen dem neuen Look und dem klassischen Design.</small></div><select id="setDesign" class="set-select"><option value="new" ${s.design!=="classic"?"selected":""}>Neu (Default)</option><option value="classic" ${s.design==="classic"?"selected":""}>Klassisch</option></select></div>` : '',
    match('animationen','übergänge','ui') ? row("animations","Animationen","Allgemeine UI-Animationen und Übergänge").replace('class="setting-row"','class="setting-row" data-setting-visible="1"') : '',
    match('große gewinne','big win','effekte','overlay') ? row("bigWinFx","Große Gewinn-Effekte","Dramatische Big-Win-Overlays und Count-Up").replace('class="setting-row"','class="setting-row" data-setting-visible="1"') : '',
    match('konfetti','partikel') ? row("confetti","Konfetti","Partikel/Confetti bei großen Gewinnen").replace('class="setting-row"','class="setting-row" data-setting-visible="1"') : '',
  ].join('');

  const gameplayItems = [
    match('sound','ton','audio') ? row("sound","Sound","Alle Spielsounds an/aus").replace('class="setting-row"','class="setting-row" data-setting-visible="1"') : '',
    match('vibration','haptik','shake') ? row("vibration","Vibration","Haptisches Feedback auf unterstützten Geräten").replace('class="setting-row"','class="setting-row" data-setting-visible="1"') : '',
    match('shake','fehler','feedback') ? row("shake","Shake/Fehler-Feedback","Kleine Shake-Effekte bei Fehlern/Events").replace('class="setting-row"','class="setting-row" data-setting-visible="1"') : '',
  ].join('');

  const st=myStatus;
  const statusItems = [
    match('status','online','abwesend','dnd','nicht stören') ? `<div class="setting-row" data-setting-visible="1"><div><label>Status</label><small>Zeige anderen, ob du online, abwesend oder nicht stören bist.</small></div><select id="setStatus" class="set-select"><option value="online" ${st==='online'?'selected':''}>Online</option><option value="idle" ${st==='idle'?'selected':''}>Abwesend</option><option value="dnd" ${st==='dnd'?'selected':''}>Bitte nicht stören</option></select></div>` : '',
    match('eigener status','status text','was machst du') ? `<div class="setting-row" data-setting-visible="1"><div><label>Eigener Status</label><small>Kurzer Text, den andere in deinem Profil sehen.</small></div><input id="setCustomStatus" class="set-input" maxlength="80" placeholder="Was machst du gerade?" value="${escAttr(myCustomStatus||'')}"></div>` : '',
  ].join('');

  const adminItems = [
    match('admin','extras','karl marx','panel') ? `<div class="setting-row" data-setting-visible="1" style="flex-direction:column;align-items:stretch;gap:10px"><div><label>Admin & Extras</label><small>Admin-Panel funktioniert auf PC, Handy und Tablet. Karl-Marx-Modus ist immer verfügbar.</small></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button id="setOpenAdmin" type="button">${admin?"Admin-Panel öffnen":"Admin freischalten"}</button><button id="setKarl" type="button">☭ Karl-Marx-Modus</button></div><div class="muted" style="font-size:12px">Status: ${admin?"<b style='color:#86efac'>Admin aktiv</b>":"<b style='color:#fca5a5'>gesperrt</b>"} · Admin per Passwort oder DB-Rolle.</div></div>` : '',
    match('passwort','konto','sicherheit','login') ? `<div class="setting-row" data-setting-visible="1" style="flex-direction:column;align-items:stretch;gap:10px"><div><label>Passwort ändern</label><small>${currentUser?"Neues Passwort für deinen Account setzen.":"Nur möglich, wenn du eingeloggt bist."}</small></div>${currentUser?`<div class="row2"><div class="field"><label>Neues Passwort</label><input id="setPw1" type="password" autocomplete="new-password" placeholder="Mind. 6 Zeichen"></div><div class="field"><label>Passwort bestätigen</label><input id="setPw2" type="password" autocomplete="new-password" placeholder="Wiederholen"></div></div><div style="display:flex;gap:8px;justify-content:flex-end"><button id="setPwBtn" type="button">Passwort speichern</button></div><div id="setPwMsg" class="muted" style="font-size:12px"></div>`:`<div class="muted">Bitte zuerst einloggen.</div>`}</div>` : '',
  ].join('');

  const body = [
    section('appearance','🎨','Aussehen','Design und visuelle Effekte.', appearanceItems),
    section('gameplay','🎰','Spiel & Feedback','Sound, Vibration und Spielreaktionen.', gameplayItems),
    section('status','💬','Status & Präsenz','Dein Status und eigener Statustext.', statusItems),
    section('account','🔐','Konto & Admin','Passwort, Admin und Extras.', adminItems),
  ].join('');

  b.innerHTML = `
    <div class="settings-shell">
      <div class="settings-top">
        <div class="settings-search-wrap">
          <svg class="settings-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
          <input id="settingsSearch" class="settings-search" type="search" placeholder="Einstellung suchen..." value="${escAttr(SETTINGS_UI.q||'')}" autocomplete="off">
          ${q?`<button id="settingsSearchClear" type="button" class="settings-search-clear" aria-label="Suche löschen">×</button>`:''}
        </div>
        <div class="settings-meta muted">${q?'Gefilterte Ergebnisse':'4 Kategorien'}</div>
      </div>
      ${body || `<div class="settings-empty">Keine Einstellung gefunden für „${esc(SETTINGS_UI.q||'')}“.</div>`}
    </div>`;

  b.querySelectorAll('[data-set-toggle]').forEach(btn=>btn.onclick=()=>{
    const id=btn.dataset.setToggle;
    SETTINGS_UI.open[id]=!SETTINGS_UI.open[id];
    renderSettings();
  });
  b.querySelectorAll("[data-set]").forEach(i=>i.onchange=()=>{S.settings[i.dataset.set]=i.checked;SND.toggle(i.checked);applySettings();save();});
  const ds=$("setDesign"); if(ds) ds.onchange=()=>{ S.settings.design=ds.value; applySettings(); save(); SND.click(); };
  const stSel=$("setStatus"); if(stSel) stSel.onchange=()=>{ setMyStatus(stSel.value,true); SND.click(); };
  const csInp=$("setCustomStatus"); if(csInp){ const saveCS=()=>{ myCustomStatus=(csInp.value||'').trim().slice(0,80); localStorage.setItem('gs_custom_status', myCustomStatus); syncPresence(); }; csInp.onchange=saveCS; csInp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); saveCS(); } }); }
  const pwBtn=$("setPwBtn"); if(pwBtn) pwBtn.onclick=changePasswordFromSettings;
  const ss=$("settingsSearch");
  if(ss){
    ss.oninput=(e)=>{ SETTINGS_UI.q=e.target.value||''; const pos=e.target.selectionStart; renderSettings(); const n=$("settingsSearch"); if(n){ n.focus(); try{ n.setSelectionRange(pos,pos); }catch(_){} } };
  }
  const ssc=$("settingsSearchClear"); if(ssc) ssc.onclick=()=>{ SETTINGS_UI.q=''; renderSettings(); $("settingsSearch")?.focus(); };
}
async function changePasswordFromSettings(){
 if(!sbReady()||!currentUser) return uiAlert("Bitte zuerst einloggen.");
 const p1=$("setPw1")?.value||"", p2=$("setPw2")?.value||"", msg=$("setPwMsg");
 if(p1.length<6){ if(msg) msg.textContent="Passwort muss mindestens 6 Zeichen haben."; return; }
 if(p1!==p2){ if(msg) msg.textContent="Passwörter stimmen nicht überein."; return; }
 const btn=$("setPwBtn"); if(btn){ btn.disabled=true; btn.textContent="Speichere..."; }
 const {error}=await sb.auth.updateUser({password:p1});
 if(btn){ btn.disabled=false; btn.textContent="Passwort speichern"; }
 if(error){ if(msg) msg.textContent=error.message; await uiAlert(friendlyErr(error)); return; }
 if($("setPw1")) $("setPw1").value=""; if($("setPw2")) $("setPw2").value="";
 if(msg) msg.textContent="Passwort wurde geändert.";
 SND.success(); await uiAlert("Passwort erfolgreich geändert.");
}
$("bSettings").onclick=()=>{renderSettings();$("dlgSettings").showModal()};
$("bShop").onclick=()=>{renderShop();$("dlgShop").showModal()};

// ---- Supabase / Profile / Leaderboard / Chat ----

// ---- Shop ----
const SHOP_ITEMS=[
  {id:'fx_rainbow', cat:'Effekte', name:'Regenbogen-Name', desc:'Dein Name leuchtet in Regenbogenfarben im Chat & Profil.', price:25000, icon:'🌈', type:'effect', value:'rainbow'},
  {id:'fx_ice', cat:'Effekte', name:'Ice-Name', desc:'Kalter Eis-Effekt für deinen Namen.', price:18000, icon:'❄️', type:'effect', value:'ice'},
  {id:'fx_fire_buy', cat:'Effekte', name:'Fire-Name', desc:'Feuriger Namenseffekt (auch ohne Level 12).', price:12000, icon:'🔥', type:'effect', value:'fire'},
  {id:'boost_xp3', cat:'Boosts', name:'XP-Boost x3', desc:'3x XP für deine nächsten 25 Spins.', price:8000, icon:'⚡', type:'boost', value:'xp', amount:25},
  {id:'boost_luck5', cat:'Boosts', name:'Glücks-Boost', desc:'Kleiner Glücksschub für die nächsten 15 Spins (subtil, kein Garant).', price:15000, icon:'🍀', type:'boost', value:'luck', amount:15},
  {id:'title_highroller', cat:'Titel', name:'Titel: High Roller', desc:'Zeige "High Roller" als Shop-Titel in deinem Profil.', price:10000, icon:'🎩', type:'title', value:'High Roller'},
  {id:'title_whale', cat:'Titel', name:'Titel: Whale', desc:'Zeige "Whale" als Shop-Titel in deinem Profil.', price:30000, icon:'🐋', type:'title', value:'Whale'},
  {id:'title_lucky', cat:'Titel', name:'Titel: Lucky Legend', desc:'Zeige "Lucky Legend" als Shop-Titel in deinem Profil.', price:50000, icon:'🏆', type:'title', value:'Lucky Legend'},
  {id:'cosmetic_frame', cat:'Kosmetik', name:'Goldener Rahmen', desc:'Ein goldener Rahmen für dein Profilgefühl (kosmetisches Badge).', price:20000, icon:'🖼️', type:'cosmetic', value:'gold_frame'},
  {id:'cosmetic_diamond', cat:'Kosmetik', name:'Diamant-Badge', desc:'Ein Diamant-Badge für dein Profil.', price:35000, icon:'💎', type:'cosmetic', value:'diamond_badge'},
];
function shopOwned(item){
  const inv=S.inv||{};
  if(item.type==='effect') return (inv.effects||[]).includes(item.value);
  if(item.type==='boost') return (inv.boosts?.[item.value]||0)>0;
  if(item.type==='title') return inv.title===item.value || (inv.cosmetics||[]).includes('title:'+item.value);
  if(item.type==='cosmetic') return (inv.cosmetics||[]).includes(item.value);
  return false;
}
function shopCanBuy(item){
  if(item.type==='boost') return S.balance>=item.price; // stackable
  return !shopOwned(item) && S.balance>=item.price;
}
function buyShopItem(id){
  const item=SHOP_ITEMS.find(x=>x.id===id); if(!item) return;
  if(item.type!=='boost' && shopOwned(item)){ uiAlert('Du besitzt das bereits.'); return; }
  if(S.balance < item.price){ SND.error(); uiAlert('Nicht genug Coins.'); return; }
  S.balance -= item.price;
  S.inv = S.inv || {effects:["none"],boosts:{xp:0,luck:0},title:null,cosmetics:[]};
  if(item.type==='effect'){ S.inv.effects=S.inv.effects||["none"]; if(!S.inv.effects.includes(item.value)) S.inv.effects.push(item.value); }
  if(item.type==='boost'){ S.inv.boosts=S.inv.boosts||{xp:0,luck:0}; S.inv.boosts[item.value]=(S.inv.boosts[item.value]||0)+item.amount; }
  if(item.type==='title'){ S.inv.cosmetics=S.inv.cosmetics||[]; const k='title:'+item.value; if(!S.inv.cosmetics.includes(k)) S.inv.cosmetics.push(k); S.inv.title=item.value; }
  if(item.type==='cosmetic'){ S.inv.cosmetics=S.inv.cosmetics||[]; if(!S.inv.cosmetics.includes(item.value)) S.inv.cosmetics.push(item.value); }
  save(); ui(); SND.win(); clog(`Shop: ${item.name} gekauft für ${fmtNum(item.price)} Coins.`, 'ok');
  renderShop(); renderProfile();
}
function equipShopTitle(val){ S.inv=S.inv||{}; S.inv.title = (S.inv.title===val)?null:val; save(); renderShop(); renderProfile(); }
const COIN_ICONS = {
  small:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg1" x1="12" y1="12" x2="52" y2="52"><stop stop-color="#F7E3A1"/><stop offset="1" stop-color="#C9972D"/></linearGradient></defs><ellipse cx="32" cy="36" rx="18" ry="8" fill="#9A741F"/><ellipse cx="32" cy="32" rx="18" ry="8" fill="url(#cg1)"/><ellipse cx="32" cy="32" rx="12" ry="5" stroke="rgba(122,88,16,.35)" stroke-width="2"/><path d="M32 27v10M28 30h6a2 2 0 1 1 0 4h-4a2 2 0 1 0 0 4h6" stroke="#7A5810" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  medium:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg2" x1="10" y1="10" x2="54" y2="54"><stop stop-color="#F7E3A1"/><stop offset="1" stop-color="#C9972D"/></linearGradient><linearGradient id="cg2b" x1="16" y1="16" x2="48" y2="48"><stop stop-color="#FDE9B0"/><stop offset="1" stop-color="#D9A63A"/></linearGradient></defs><ellipse cx="28" cy="40" rx="16" ry="7" fill="#9A741F"/><ellipse cx="28" cy="36" rx="16" ry="7" fill="url(#cg2)"/><ellipse cx="36" cy="30" rx="16" ry="7" fill="#A97E22"/><ellipse cx="36" cy="26" rx="16" ry="7" fill="url(#cg2b)"/><path d="M36 22v8M33 24h5a1.8 1.8 0 1 1 0 3.6h-3.5a1.8 1.8 0 1 0 0 3.6H40" stroke="#7A5810" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  large:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg3" x1="8" y1="8" x2="56" y2="56"><stop stop-color="#F7E3A1"/><stop offset="1" stop-color="#C9972D"/></linearGradient></defs><ellipse cx="32" cy="43" rx="20" ry="8" fill="#8F6A1A"/><ellipse cx="32" cy="39" rx="20" ry="8" fill="#B88924"/><ellipse cx="32" cy="35" rx="20" ry="8" fill="#9A741F"/><ellipse cx="32" cy="31" rx="20" ry="8" fill="url(#cg3)"/><ellipse cx="32" cy="31" rx="13" ry="5" stroke="rgba(122,88,16,.3)" stroke-width="2"/><path d="M32 27v8M29 29h5a1.7 1.7 0 1 1 0 3.4h-3.4a1.7 1.7 0 1 0 0 3.4H35" stroke="#7A5810" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  vault:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg4" x1="12" y1="10" x2="52" y2="54"><stop stop-color="#F7E3A1"/><stop offset="1" stop-color="#C9972D"/></linearGradient><linearGradient id="cg4b" x1="18" y1="18" x2="46" y2="46"><stop stop-color="#FFF3C9"/><stop offset="1" stop-color="#DDA93B"/></linearGradient></defs><rect x="12" y="14" width="40" height="36" rx="10" fill="url(#cg4)"/><rect x="16" y="18" width="32" height="28" rx="8" fill="rgba(122,88,16,.12)" stroke="rgba(122,88,16,.25)" stroke-width="2"/><circle cx="32" cy="32" r="8" fill="url(#cg4b)" stroke="#7A5810" stroke-width="2"/><circle cx="32" cy="32" r="2.5" fill="#7A5810"/><path d="M32 24v3M32 37v3M24 32h3M37 32h3" stroke="#7A5810" stroke-width="2" stroke-linecap="round"/></svg>`,
  diamond:`<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cg5" x1="14" y1="10" x2="50" y2="54"><stop stop-color="#CFFAFE"/><stop offset=".5" stop-color="#A5F3FC"/><stop offset="1" stop-color="#67E8F9"/></linearGradient><linearGradient id="cg5b" x1="20" y1="18" x2="44" y2="46"><stop stop-color="#ECFEFF"/><stop offset="1" stop-color="#67E8F9"/></linearGradient></defs><path d="M20 18h24l8 10-20 22L12 28l8-10Z" fill="url(#cg5)" stroke="rgba(8,145,178,.45)" stroke-width="2" stroke-linejoin="round"/><path d="M12 28h40M20 18l6 10 6-10 6 10 6-10M26 28l6 22 6-22" stroke="rgba(8,145,178,.35)" stroke-width="2" stroke-linejoin="round"/><path d="M26 28l6-10 6 10-6 22-6-22Z" fill="url(#cg5b)" opacity=".9"/></svg>`
};
const SHOP_COIN_PACKS=[
  {id:'coins_5k',  name:'Starter',     amountLabel:'5.000 Coins',     desc:'Kleines Paket für ein paar Spins.', coins:5000,    icon:COIN_ICONS.small},
  {id:'coins_25k', name:'Bronze',      amountLabel:'25.000 Coins',    desc:'Gut für eine längere Session.',     coins:25000,   icon:COIN_ICONS.medium},
  {id:'coins_100k',name:'Silber',      amountLabel:'100.000 Coins',   desc:'Mehr Spielraum zum Zocken.',        coins:100000,  icon:COIN_ICONS.large},
  {id:'coins_500k',name:'Gold',        amountLabel:'500.000 Coins',   desc:'Für High-Roller-Runden.',           coins:500000,  icon:COIN_ICONS.vault},
  {id:'coins_1m',  name:'Diamond',     amountLabel:'1.000.000 Coins', desc:'Das große Paket, nur zum Spaß.',     coins:1000000, icon:COIN_ICONS.diamond},
  {id:'coins_1b',  name:'Milliardär',  amountLabel:'1.000.000.000 Coins', desc:'Schenk dir selbst eine Milliarde. Einfach weil du es kannst.', coins:1000000000, icon:COIN_ICONS.vault},
];
function buyCoinPack(id){
  const pack=SHOP_COIN_PACKS.find(p=>p.id===id); if(!pack) return;
  // Nur Spielgeld / kostenlos - kein Echtgeld.
  S.balance = Math.min(1e13, (S.balance||0) + pack.coins);
  save(); ui(); renderShop(); SND.coin();
  clog(`+${fmtNum(pack.coins)} Spielcoins erhalten (${pack.name}).`, 'ok');
}
function renderShop(){
  const box=$("shopBox"); if(!box) return;
  const coinPacks = `<div class="shop-section"><div class="shop-section-head"><div><h4>Spielcoins</h4><p class="muted">Kostenloses Spielgeld. Nur zum Spaß, kein Echtgeld.</p></div></div><div class="shop-grid coin-grid">${SHOP_COIN_PACKS.map(p=>`<div class="shop-item coin-pack"><div class="shop-item-top"><div class="shop-icon">${p.icon}</div><span class="shop-tag-free">Gratis</span></div><div class="shop-info"><div class="shop-name">${esc(p.name)}</div><div class="shop-amount">${esc(p.amountLabel)}</div><div class="shop-desc">${esc(p.desc)}</div></div><div class="shop-action"><button class="shop-buy" data-buy-pack="${escAttr(p.id)}">Paket holen</button></div></div>`).join('')}</div></div>`;
  box.innerHTML = `<div class="shop-top"><div><div class="muted">Guthaben</div><div class="shop-bal"><img src="assets/coin.svg" alt="" class="shop-bal-icon">${fmtNum(S.balance)} <small>Coins</small></div></div></div>${coinPacks}`;
  box.querySelectorAll('[data-buy-pack]').forEach(b=>b.onclick=()=>buyCoinPack(b.dataset.buyPack));
}

const SUPABASE_URL = "https://olxmyeqtxurdecfauywm.supabase.co"; // z.B. https://xyzcompany.supabase.co
const SUPABASE_ANON_KEY = "sb_publishable_uOZ5PtMD_Ae2qOngpdjwsA_9O1iUoNY"; // Public anon key (OK im Frontend mit RLS)
const KLIPY_ENABLED = true; // GIFs via Supabase Edge Function (Secret serverseitig)
const REMEMBER_KEY="gs_remember"; let rememberMe = localStorage.getItem(REMEMBER_KEY)!=="0";
const sb = (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth:{ persistSession:true, autoRefreshToken:true, storage: rememberMe ? localStorage : sessionStorage } }) : null;
let currentUser = null;
let profile = null;
let chatSub = null;
let lastSharedWin = null;
let boardFilter="all";
let _chatLastSeen = Number(localStorage.getItem('gs_chat_seen')||0);
function updateChatBadge(n){ const b=$('chatBadge'); if(!b) return; const v=Math.max(0,Number(n)||0); b.style.display=v>0?'inline-flex':'none'; b.textContent=v>0?(v>99?'99+':String(v)):''; }
function markChatSeen(ids){ const maxId=Math.max(_chatLastSeen, ...(ids||[]).map(Number).filter(Number.isFinite)); if(maxId>_chatLastSeen){ _chatLastSeen=maxId; localStorage.setItem('gs_chat_seen', String(_chatLastSeen)); } updateChatBadge(0); }


function sbReady(){ if(sb) return true; const msg = "Supabase ist noch nicht konfiguriert. Trage SUPABASE_URL und SUPABASE_ANON_KEY in script.js ein und führe supabase-setup.sql in Supabase aus."; const b=$("authBox"); if(b){b.innerHTML=`<p class="muted">${msg}</p>`;} clog(msg,"warn"); return false; }
function esc(s=""){ return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c])); }
function escAttr(s=""){ return esc(s).replace(/`/g,"&#96;"); }
function safeCssUrl(u=""){ u=String(u||""); if(!u) return ""; if(/^(https?:\/\/|\.?\/?[\w.#%+-])/i.test(u)) return u.replace(/['"\\()<>]/g,c=>"%"+c.charCodeAt(0).toString(16)); return ""; }
function openImage(url){ if(!url) return; const v=$("imgViewer"),img=$("imgViewerImg"); if(!v||!img) return; img.src=url; if(!v.open) v.showModal(); }
function friendlyErr(e, fallback="Unbekannter Fehler"){ const msg=String(e?.message||e||fallback); if(!navigator.onLine) return "Keine Internetverbindung."; if(/Failed to fetch|NetworkError|Load failed/i.test(msg)) return "Netzwerkfehler – bitte Verbindung prüfen."; return msg; }
function uiAlert(msg){ return new Promise(res=>{ const m=$("uiModal"), t=$("uiModalMsg"), ok=$("uiModalOk"), ca=$("uiModalCancel"); if(!m){ alert(String(msg)); return res(); } t.textContent=String(msg??""); ca.style.display="none"; ok.textContent="OK"; if(!m.open) m.showModal(); const close=()=>{ if(m.open) m.close(); ok.onclick=null; ca.onclick=null; m.onclick=null; document.removeEventListener("keydown",kd); res(); }; const kd=e=>{ if(e.key==="Escape"||e.key==="Enter"){ e.preventDefault(); close(); } }; ok.onclick=close; m.onclick=e=>{ if(e.target===m) close(); }; document.addEventListener("keydown",kd); ok.focus(); }); }
function uiConfirm(msg){ return new Promise(res=>{ const m=$("uiModal"), t=$("uiModalMsg"), ok=$("uiModalOk"), ca=$("uiModalCancel"); if(!m){ return res(confirm(String(msg))); } t.textContent=String(msg??""); ca.style.display=""; ok.textContent="Best\u00e4tigen"; if(!m.open) m.showModal(); const done=v=>{ if(m.open) m.close(); ok.onclick=ca.onclick=null; m.onclick=null; document.removeEventListener("keydown",kd); res(v); }; const kd=e=>{ if(e.key==="Escape"){ e.preventDefault(); done(false); } if(e.key==="Enter"){ e.preventDefault(); done(true); } }; ok.onclick=()=>done(true); ca.onclick=()=>done(false); m.onclick=e=>{ if(e.target===m) done(false); }; document.addEventListener("keydown",kd); ok.focus(); }); }
function fmtNum(n){ return fmt(Math.floor(Number(n)||0)); }
function fmtPlay(ms){ ms=Math.max(0,Math.floor(Number(ms)||0)); const s=Math.floor(ms/1000), h=Math.floor(s/3600), m=Math.floor((s%3600)/60); return h?`${h}h ${m}m`:`${m}m`; }
function nameFxClass(fx){ return fx==="gold"?"name-fx-gold":fx==="neon"?"name-fx-neon":fx==="fire"?"name-fx-fire":fx==="rainbow"?"name-fx-rainbow":fx==="ice"?"name-fx-ice":""; }
function levelTitle(lvl){ if(lvl>=20) return "Legend"; if(lvl>=10) return "High Roller"; if(lvl>=5) return "Pro Spinner"; return "Starter"; }
function unlockedEffects(lvl){ const out=["none"]; if(lvl>=3) out.push("gold"); if(lvl>=7) out.push("neon"); if(lvl>=12) out.push("fire"); const inv=Array.isArray(S?.inv?.effects)?S.inv.effects:[]; for(const e of inv){ if(e && !out.includes(e)) out.push(e); } return out; }

function updateGate(){const g=$("authGate");if(!g)return;const need=!currentUser;g.classList.toggle("show",need);document.body.style.overflow=need?"hidden":"";}
async function refreshAuth(){
  if(!sb){ renderAuth(); updateGate(); return; }
  const {data} = await sb.auth.getSession();
  currentUser = data.session?.user || null;
  if(currentUser){ await loadProfile(); await ensureProfileAvatar(); }
  renderAuth(); renderProfile(); updateGate();
  if(currentUser) { subscribeChat(); loadBoard(); loadChat(); }
}
function authForm(prefix){return `<form id="${prefix}AuthForm" class="auth-form" novalidate><div class="row2"><div class="field"><label for="${prefix}Email">E-Mail</label><input id="${prefix}Email" name="email" type="email" autocomplete="email" placeholder="du@example.com"></div><div class="field"><label for="${prefix}Pass">Passwort</label><input id="${prefix}Pass" name="password" type="password" autocomplete="current-password" placeholder="Passwort"></div></div><label class="pill" style="margin:0 0 12px;display:inline-flex;gap:8px;align-items:center"><input type="checkbox" id="${prefix}Remember" ${rememberMe?"checked":""}> Angemeldet bleiben</label><div style="display:flex;gap:8px;flex-wrap:wrap"><button id="${prefix}Login" type="submit">Login</button><button id="${prefix}Register" type="button">Registrieren</button></div><p class="muted" style="margin-top:10px">Melde dich mit deiner E-Mail an, um deinen Fortschritt zu speichern.</p></form>`}

function wireAuth(prefix){const f=$(prefix+"AuthForm"),r=$(prefix+"Register");if(f)f.onsubmit=(e)=>{e.preventDefault();login(prefix);};if(r)r.onclick=()=>register(prefix);}

function renderAuth(){
  const boxes=["authBox","gateAuthBox"].map(id=>$(id)).filter(Boolean);
  for(const box of boxes){
    if(!sb){ box.innerHTML = `<p class="muted">Supabase ist nicht konfiguriert. Setze <b>SUPABASE_URL</b> und <b>SUPABASE_ANON_KEY</b> in <code>script.js</code>.</p><p class="muted">Danach SQL aus <code>supabase-setup.sql</code> im Supabase SQL Editor ausführen.</p>`; continue; }
    if(currentUser){ box.innerHTML = `<div class="muted">Angemeldet als <b>${esc(currentUser.email||currentUser.id)}</b></div><div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><button id="${box.id}-logout">Logout</button><button id="${box.id}-sync">Profil syncen</button></div>`; const lo=$(box.id+"-logout"),sy=$(box.id+"-sync"); if(lo)lo.onclick=logout; if(sy)sy.onclick=syncProfile; continue; }
    const p = box.id==="gateAuthBox"?"gate":"auth"; box.innerHTML=authForm(p); wireAuth(p);
  }
}
function setRemember(prefix){const el=$(prefix+"Remember");rememberMe=!!(el?el.checked:rememberMe);localStorage.setItem(REMEMBER_KEY,rememberMe?"1":"0")}
async function register(prefix="auth"){ if(!sbReady()) return; setRemember(prefix); const email=$(prefix+"Email").value.trim(), password=$(prefix+"Pass").value; if(!email||!email.includes("@")){ await uiAlert("Bitte eine gültige E-Mail eingeben."); return; } if(!password||password.length<6){ await uiAlert("Passwort muss mindestens 6 Zeichen haben."); return; } const {data,error}=await sb.auth.signUp({email,password}); if(error) { await uiAlert(error.message + "\n\nPrüfe in Supabase: Authentication > Providers > Email ist aktiviert und Anonymous Sign-Ins ist nicht versehentlich der genutzte Flow."); return; } if(data?.session){ await refreshAuth(); return; } await uiAlert("Registriert. Prüfe ggf. deine E-Mail-Bestätigung und logge dich dann ein."); await refreshAuth(); }
async function login(prefix="auth"){ if(!sbReady()) return; setRemember(prefix); const email=$(prefix+"Email").value.trim(), password=$(prefix+"Pass").value; if(!email||!password){ await uiAlert("Bitte E-Mail und Passwort eingeben."); return; } const {error}=await sb.auth.signInWithPassword({email,password}); if(error){ await uiAlert(friendlyErr(error)); return; } await refreshAuth(); }
async function logout(){ if(!sb) return; await sb.auth.signOut(); currentUser=null; profile=null; admin=false; god=false; force=null; renderAuth(); renderProfile(); updateGate(); conSync(); ui(); }

function dicebearAvatar(userId){ return userId ? `https://api.dicebear.com/10.x/identicon/svg?seed=${encodeURIComponent(String(userId))}` : ""; }
function defaultBannerColor(seed){
  const str=String(seed||'goldenspin');
  let h=0; for(let i=0;i<str.length;i++) h=(h*31 + str.charCodeAt(i))>>>0;
  const hue = h % 360;
  // softer, more neutral default; real avatar-matched color is resolved async when possible
  const s=42, l=34;
  const a=s*Math.min(l/100,1-l/100)/100;
  const f=n=>{ const k=(n+hue/30)%12; const c=l/100-a*Math.max(Math.min(k-3,9-k,1),-1); return Math.round(255*c).toString(16).padStart(2,'0'); };
  return `#${f(0)}${f(8)}${f(4)}`;
}
async function resolveAvatarBannerColor(avatarUrl, seed){
  try{
    const url=String(avatarUrl||'');
    if(url.includes('api.dicebear.com/') && url.includes('/identicon/')){
      const r = await fetch(url, {mode:'cors'});
      if(r.ok){
        const svg = await r.text();
        const fills = [...svg.matchAll(/fill="(#[0-9a-fA-F]{3,8})"/g)].map(m=>m[1]).filter(c=>c.toLowerCase()!=='#000' && c.toLowerCase()!=='#000000');
        if(fills[0]) return fills[0];
      }
    }
    if(/^data:image\//.test(url) || /^https?:\/\//.test(url)){
      const color = await sampleImageColor(url);
      if(color) return color;
    }
  }catch(e){}
  return defaultBannerColor(seed);
}
function sampleImageColor(url){
  return new Promise((resolve)=>{
    try{
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = ()=>{
        try{
          const c=document.createElement('canvas'); c.width=24; c.height=24;
          const ctx=c.getContext('2d'); ctx.drawImage(img,0,0,24,24);
          const d=ctx.getImageData(0,0,24,24).data;
          let r=0,g=0,b=0,n=0;
          for(let i=0;i<d.length;i+=4){ const a=d[i+3]; if(a<40) continue; r+=d[i]; g+=d[i+1]; b+=d[i+2]; n++; }
          if(!n) return resolve(null);
          r=Math.round(r/n); g=Math.round(g/n); b=Math.round(b/n);
          resolve('#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''));
        }catch(e){ resolve(null); }
      };
      img.onerror = ()=>resolve(null);
      img.src = url;
    }catch(e){ resolve(null); }
  });
}
async function ensureProfileAvatar(){
  if(!sbReady()||!currentUser||!profile||profile.id!==currentUser.id||String(profile.avatar_url||"").trim()) return;
  const avatar_url=dicebearAvatar(currentUser.id);
  try{
    const {data,error}=await sb.from("profiles").update({avatar_url}).eq("id",currentUser.id).or('avatar_url.is.null,avatar_url.eq.""').select("*").maybeSingle();
    if(error){ console.warn("Default avatar could not be saved:",error.message); return; }
    if(data){ profile={...profile,...data}; return; }
    const {data:latest}=await sb.from("profiles").select("*").eq("id",currentUser.id).maybeSingle();
    if(latest) profile=latest;
  }catch(error){ console.warn("Default avatar could not be saved:",error); }
}
async function loadProfile(){ if(!sb||!currentUser) { admin=false; return; } const {data} = await sb.from("profiles").select("*").eq("id", currentUser.id).maybeSingle();
  if(!data){
    const username = (currentUser.email||"player").split("@")[0].replace(/[^a-zA-Z0-9_]/g,"").slice(0,20) || "player";
    const ins = { id: currentUser.id, username, display_name: username, bio:"", avatar_url:dicebearAvatar(currentUser.id), banner_url:"", name_effect:"none", ...profileStats(), is_public:true, show_balance:true, show_stats:true };
    const {data:created,error} = await sb.from("profiles").insert(ins).select().single();
    if(!error) profile=created;
  } else {
    profile=data;
    // DB ist Source of Truth für Spielstand
    S.level = Math.max(1, Number(data.level)||1);
    S.xp = Math.max(0, Number(data.xp)||0);
    S.balance = Math.max(0, Number(data.balance)||0);
    S.stats.wagered = Math.max(0, Number(data.invested)||0);
    S.stats.won = Math.max(0, Number(data.revenue)||0);
    S.stats.best = Math.max(0, Number(data.best_win)||0);
    S.stats.spins = Math.max(0, Number(data.spins)||0);
    S.stats.playtimeMs = Math.max(Number(S.stats.playtimeMs)||0, Number(data.playtime_ms)||0);
    save(); ui();
  }
  admin = !!profile?.is_admin;
  conSync(); ui();
}
function profileStats(){ return { level:S.level, xp:S.xp, balance:S.balance, invested:S.stats.wagered, revenue:S.stats.won, best_win:S.stats.best, spins:S.stats.spins, playtime_ms:Math.floor(S.stats.playtimeMs||0) }; }
async function syncProfile(){ if(!sbReady()||!currentUser) { await uiAlert("Bitte zuerst einloggen."); return; } const st=profileStats();
  const {error}=await _syncStatsRpc(st);
  if(error){ await uiAlert(friendlyErr(error)); return; } await loadProfile(); renderProfile(); clog("Profil synchronisiert.","ok"); }

async function compressImageFile(file, maxW=1280, maxH=1280, quality=.82){
  if(!/^image\/(png|jpe?g|webp|gif)$/i.test(file.type||'')) return file;
  if(/gif/i.test(file.type||'')) return file;
  const url = URL.createObjectURL(file);
  try{
    const img = await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=url; });
    let {width:w,height:h}=img; const ratio=Math.min(1,maxW/w,maxH/h); w=Math.max(1,Math.round(w*ratio)); h=Math.max(1,Math.round(h*ratio));
    const c=document.createElement('canvas'); c.width=w; c.height=h; c.getContext('2d').drawImage(img,0,0,w,h);
    const blob=await new Promise(res=>c.toBlob(res,'image/jpeg',quality));
    if(!blob) return file;
    return new File([blob], (file.name.replace(/\.[^.]+$/,'')||'image')+'.jpg', {type:'image/jpeg'});
  } finally { URL.revokeObjectURL(url); }
}
async function uploadAsset(file, kind){
  if(!sbReady()||!currentUser||!file) return null;
  const allowed=['image/png','image/jpeg','image/webp','image/gif','audio/webm','audio/ogg','audio/mpeg','audio/mp4','audio/wav'];
  if(file.type && !allowed.includes(file.type) && !/^image\//.test(file.type) && !/^audio\//.test(file.type)){ await uiAlert('Dateityp nicht erlaubt.'); return null; }
  const maxSize = kind==='voice' ? 8*1024*1024 : 5*1024*1024;
  if(file.size > maxSize){ await uiAlert(`Datei zu groß (max ${Math.round(maxSize/1024/1024)} MB).`); return null; }
  let up=file;
  if(/^image\//.test(file.type||'')) up = await compressImageFile(file, kind==='avatar'?512:1600, kind==='avatar'?512:900, .84);
  const ext=(up.name.split(".").pop()||"bin").toLowerCase();
  const path=`${currentUser.id}/${kind}-${Date.now()}.${ext}`;
  const {error}=await sb.storage.from("profiles").upload(path,up,{upsert:true, contentType: up.type||undefined});
  if(error){ await uiAlert(friendlyErr(error)); return null; }
  const {data}=sb.storage.from("profiles").getPublicUrl(path); return data.publicUrl;
}


function getProfileBg(){ try{ return localStorage.getItem('gs_profile_bg')||''; }catch(e){ return ''; } }
function setProfileBg(v){ try{ if(v) localStorage.setItem('gs_profile_bg', v); else localStorage.removeItem('gs_profile_bg'); }catch(e){} }
function ensureProfileCustomization(){
  if(typeof S.profileAccent!=='string') S.profileAccent='';
  if(typeof S.profileBannerColor!=='string') S.profileBannerColor='';
  if(!S.profileAvatarShape) S.profileAvatarShape='rounded';
  if(!S.profileCardStyle) S.profileCardStyle='glass';
  if(typeof S.profileBgDim!=='number') S.profileBgDim=45;
}
ensureProfileCustomization();
function applyProfileCustomization(){
  ensureProfileCustomization();
  const r=document.documentElement;
  if(S.profileAccent) r.style.setProperty('--profile-accent', S.profileAccent); else r.style.removeProperty('--profile-accent');
  const bannerColor = (S.profileBannerColor||S.profileBannerAutoColor||defaultBannerColor((typeof currentUser!=='undefined'&&currentUser?.id)||(typeof profile!=='undefined'&&profile?.id)||'goldenspin'));
  r.style.setProperty('--profile-banner-color', bannerColor);
  r.style.setProperty('--profile-bg-dim', String(Math.max(10,Math.min(85, Number(S.profileBgDim)||45))/100));
  document.body.dataset.avatarShape = S.profileAvatarShape||'rounded';
  document.body.dataset.profileCard = S.profileCardStyle||'glass';
}
function applyProfileBg(){
  const bg=getProfileBg();
  const card=document.querySelector('#profileBox .profile-card');
  const box=document.getElementById('profileBox');
  [card,box,document.getElementById('userPopover')].forEach(el=>{ if(!el) return; el.classList.toggle('has-custom-bg', !!bg); if(bg) el.style.setProperty('--profile-bg', `url("${bg}")`); else el.style.removeProperty('--profile-bg'); });
  const profileBox=document.getElementById('profileBox');
  if(profileBox) profileBox.style.setProperty('--profile-bg-dim', String(Math.max(10,Math.min(85, Number(S.profileBgDim)||45))/100));
}
async function fileToDataUrl(file, max=1600, quality=0.82){
  const img = await new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=URL.createObjectURL(file); });
  let w=img.width, h=img.height; const scale=Math.min(1, max/Math.max(w,h)); w=Math.round(w*scale); h=Math.round(h*scale);
  const c=document.createElement('canvas'); c.width=w; c.height=h; c.getContext('2d').drawImage(img,0,0,w,h);
  URL.revokeObjectURL(img.src);
  return c.toDataURL('image/jpeg', quality);
}
function renderProfile(){
  const box=$("profileBox"); if(!box) return;
  if(!currentUser || !profile){ box.style.display="none"; return; }
  box.style.display="block";
  const fx = profile.name_effect||"none"; const fxClass=nameFxClass(fx); const st=profileStats();
  const effects=unlockedEffects(S.level).map(v=>`<option value="${v}" ${fx===v?"selected":""}>${v}</option>`).join("");
  const bannerColor = (S.profileBannerColor||S.profileBannerAutoColor||defaultBannerColor(profile.id||currentUser?.id||profile.username));
  const avatarStyle = profile.avatar_url ? `style="background-image:url('${safeCssUrl(profile.avatar_url)}')"` : '';
  const bannerStyle = profile.banner_url
    ? `style="--banner-image:url('${safeCssUrl(profile.banner_url)}');background-color:${escAttr(bannerColor)}"`
    : `style="background-color:${escAttr(bannerColor)}"`;
  box.innerHTML = `
  <div class="profile-card profile-card-rich">
    <div class="profile-banner ${profile.banner_url?'has-image':''}" ${bannerStyle}></div>
    <div class="profile-main">
      <div class="profile-top-row">
        <div class="profile-avatar ${profile.avatar_url?"has-img":""}" ${profile.avatar_url?`data-img="${escAttr(profile.avatar_url)}"`:""} ${avatarStyle}>${profile.avatar_url?"":esc((profile.display_name||"P")[0].toUpperCase())}</div>
        <div class="profile-top-actions">
          <button id="pShare" type="button" class="profile-action-btn">Profil-Link kopieren</button>
        </div>
      </div>
      <div class="profile-name ${fxClass}">${esc(profile.display_name||profile.username||"Player")}</div>
      <div class="profile-sub">@${esc(profile.username||"player")} · ${esc(levelTitle(S.level))} · Level ${S.level}</div>

      <div class="profile-sub" style="opacity:.75;font-size:12px">ID: <span id="pUid"></span> <button id="pCopyUid" type="button" class="profile-action-btn" style="padding:2px 8px;font-size:11px;margin-left:6px">Kopieren</button></div>
      ${profile.bio?`<div class="profile-bio">${esc(profile.bio)}</div>`:""}
      <div class="badge-line"><span class="pill">XP ${fmtNum(S.xp)}</span><span class="pill">${S.daily===new Date().toDateString()?"Tagesbonus geholt":"Tagesbonus verfügbar"}</span><span class="pill">${profile.is_public?"Öffentlich":"Privat"}</span></div>
      <div class="stat-grid">
        <div class="stat-box"><small>Guthaben</small><b>${fmtNum(st.balance)}</b></div>
        <div class="stat-box"><small>Investiert</small><b>${fmtNum(st.invested)}</b></div>
        <div class="stat-box"><small>Umsatz/Gewinne</small><b>${fmtNum(st.revenue)}</b></div>
        <div class="stat-box"><small>Best Win</small><b>${fmtNum(st.best_win)}</b></div>
        <div class="stat-box"><small>Spins</small><b>${fmtNum(st.spins)}</b></div>
        <div class="stat-box"><small>Spielzeit</small><b>${fmtPlay(st.playtime_ms)}</b></div>
      </div>
    </div>
  </div>
  <div class="profile-editor">
    <div class="profile-editor-head"><div><h4>Profil bearbeiten</h4><p class="muted">Passe dein Profil an. Änderungen werden gespeichert.</p></div></div>
    <div class="row2">
      <div class="field"><label>Anzeigename</label><input id="pName" value="${esc(profile.display_name||"")}" maxlength="24" placeholder="Dein Name"></div>
      <div class="field"><label>Username</label><input id="pUser" value="${esc(profile.username||"")}" maxlength="24" placeholder="username"></div>
    </div>
    <div class="field"><label>Bio</label><textarea id="pBio" rows="3" maxlength="160" placeholder="Schreib kurz etwas über dich...">${esc(profile.bio||"")}</textarea></div>
    <div class="row2">
      <div class="field"><label>Namenseffekt</label><select id="pFx">${effects}</select></div>
      <div class="field"><label>Sichtbarkeit</label><select id="pPriv"><option value="public" ${profile.is_public?"selected":""}>Öffentlich</option><option value="private" ${!profile.is_public?"selected":""}>Privat</option></select></div>
    </div>
    <div class="row2">
      <div class="field"><label>Profilbild</label><input id="pAvatar" type="file" accept="image/*"></div>
      <div class="field"><label>Banner</label><input id="pBanner" type="file" accept="image/*"></div>
    </div>
    <div class="field"><label>Profil-Hintergrund</label><input id="pBg" type="file" accept="image/*"><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" id="pBgRemove" class="profile-action-btn" style="padding:8px 12px">Hintergrund entfernen</button><span class="muted" style="align-self:center;font-size:12px">Lokaler Hintergrund (nur dieses Gerät)</span></div></div>
    <div class="row2">
      <div class="field"><label>Akzentfarbe</label><div style="display:flex;gap:10px;align-items:center"><input id="pAccent" type="color" value="${escAttr(S.profileAccent||'#d4af37')}" style="width:56px;height:44px;padding:4px;border-radius:10px"><button type="button" id="pAccentReset" class="profile-action-btn" style="padding:8px 12px">Zurücksetzen</button></div></div>
      <div class="field"><label>Banner-Farbe</label><div style="display:flex;gap:10px;align-items:center"><input id="pBannerColor" type="color" value="${escAttr(S.profileBannerColor||defaultBannerColor(profile.id||currentUser?.id||profile.username))}" style="width:56px;height:44px;padding:4px;border-radius:10px"><button type="button" id="pBannerColorReset" class="profile-action-btn" style="padding:8px 12px">Zurücksetzen</button></div></div>
    </div>
    <div class="row2">
      <div class="field"><label>Avatar-Form</label><select id="pAvatarShape"><option value="rounded" ${(S.profileAvatarShape||'rounded')==='rounded'?'selected':''}>Abgerundet</option><option value="round" ${S.profileAvatarShape==='round'?'selected':''}>Rund</option><option value="square" ${S.profileAvatarShape==='square'?'selected':''}>Eckig</option></select></div>
      <div class="field"><label>Karten-Stil</label><select id="pCardStyle"><option value="glass" ${(S.profileCardStyle||'glass')==='glass'?'selected':''}>Glass</option><option value="solid" ${S.profileCardStyle==='solid'?'selected':''}>Solid</option><option value="outline" ${S.profileCardStyle==='outline'?'selected':''}>Outline</option></select></div>
    </div>
    <div class="row2">
      <div class="field"><label>Hintergrund-Dimmung</label><input id="pBgDim" type="range" min="10" max="80" value="${Number(S.profileBgDim??45)}"><small class="muted">Dunkler Overlay: ${Number(S.profileBgDim??45)}%</small></div>
      <div class="field"><label>Hinweis</label><div class="muted" style="font-size:12px;line-height:1.5;padding-top:8px">Die Banner-Farbe wird voll deckend angezeigt. Wenn du ein Banner-Bild hochlädst, wird das Bild darüber angezeigt.</div></div>
    </div>
    <div class="profile-toggles">
      <label class="pill"><input type="checkbox" id="pShowBal" ${profile.show_balance?"checked":""}> Guthaben zeigen</label>
      <label class="pill"><input type="checkbox" id="pShowStats" ${profile.show_stats?"checked":""}> Stats zeigen</label>
    </div>
    <div class="profile-actions">
      <button id="pSave" class="btn-primary">Speichern</button>
    </div>
  </div>`;
  $("pSave").onclick=saveProfile;
  $("pShare").onclick=copyProfileLink;
  const _pCopyUid=$("pCopyUid"); if(_pCopyUid) _pCopyUid.onclick=async()=>{ const uid=String(profile?.public_uid||profile?.id||""); if(!uid) return; try{ await navigator.clipboard.writeText(uid); msg("ID kopiert: "+uid); }catch{ prompt("ID kopieren:", uid); } };
  const pBgR=$("pBgRemove"); if(pBgR) pBgR.onclick=()=>{ setProfileBg(''); applyProfileBg(); SND.click(); }; 
  $("pAccentReset")?.addEventListener('click', ()=>{ S.profileAccent=''; applyProfileCustomization(); const a=$("pAccent"); if(a) a.value='#d4af37'; const defBan=defaultBannerColor(profile?.id||currentUser?.id||profile?.username); const b=$("pBannerColor"); if(b && !S.profileBannerColor) b.value=defBan; const ban=document.querySelector('#profileBox .profile-banner'); if(ban && !profile?.banner_url){ ban.style.backgroundImage='none'; ban.style.backgroundColor=S.profileBannerColor||defBan; } save(); SND.click(); });
  $("pAccent")?.addEventListener('input', e=>{ S.profileAccent=e.target.value; applyProfileCustomization(); const defBan=defaultBannerColor(profile?.id||currentUser?.id||profile?.username); const b=$("pBannerColor"); if(b && !S.profileBannerColor) b.value=defBan; const ban=document.querySelector('#profileBox .profile-banner'); if(ban && !profile?.banner_url){ ban.style.backgroundImage='none'; ban.style.backgroundColor=S.profileBannerColor||defBan; } save(); });
  $("pBannerColorReset")?.addEventListener('click', ()=>{ S.profileBannerColor=''; applyProfileCustomization(); const defBan=defaultBannerColor(profile?.id||currentUser?.id||profile?.username); const b=$("pBannerColor"); if(b) b.value=defBan; const ban=document.querySelector('#profileBox .profile-banner'); if(ban){ ban.style.backgroundColor=defBan; if(!profile?.banner_url) ban.style.backgroundImage='none'; } save(); SND.click(); });
  $("pBannerColor")?.addEventListener('input', e=>{ S.profileBannerColor=e.target.value; applyProfileCustomization(); const ban=document.querySelector('#profileBox .profile-banner'); if(ban){ ban.style.backgroundColor=S.profileBannerColor; if(!profile?.banner_url) ban.style.backgroundImage='none'; } save(); });
  $("pAvatarShape")?.addEventListener('change', e=>{ S.profileAvatarShape=e.target.value; applyProfileCustomization(); save(); });
  $("pCardStyle")?.addEventListener('change', e=>{ S.profileCardStyle=e.target.value; applyProfileCustomization(); save(); });
  $("pBgDim")?.addEventListener('input', e=>{ S.profileBgDim=Number(e.target.value)||45; applyProfileCustomization(); save(); const s=e.target.parentElement?.querySelector('small'); if(s) s.textContent='Dunkler Overlay: '+S.profileBgDim+'%'; });
  applyProfileCustomization();
  applyProfileBg();
  if(!S.profileBannerColor && !profile.banner_url){
    resolveAvatarBannerColor(profile.avatar_url, profile.id||currentUser?.id||profile.username).then(col=>{
      if(!col) return;
      S.profileBannerAutoColor = col;
      const ban=document.querySelector('#profileBox .profile-banner');
      if(ban && !S.profileBannerColor && !(profile && profile.banner_url)){ ban.style.backgroundColor = col; }
      const inp=$('pBannerColor');
      if(inp && !S.profileBannerColor) inp.value = col;
      applyProfileCustomization();
    }).catch(()=>{});
  }
}
async function saveProfile(){ if(!sbReady()||!currentUser) return; const fx=$("pFx").value; if(!unlockedEffects(S.level).includes(fx)){ await uiAlert("Dieser Namenseffekt ist noch nicht freigeschaltet."); return; }
  let avatar_url=profile.avatar_url||"", banner_url=profile.banner_url||"";
  const af=$("pAvatar").files[0], bf=$("pBanner").files[0], bgf=$("pBg")?.files?.[0];
  if(af) { const u=await uploadAsset(af,"avatar"); if(u) avatar_url=u; }
  if(bf) { const u=await uploadAsset(bf,"banner"); if(u) banner_url=u; }
  if(bgf){ try{ const dataUrl=await fileToDataUrl(bgf, 1600, 0.82); setProfileBg(dataUrl); }catch(e){ console.warn('bg upload failed',e); } }
  const patch={ username:$("pUser").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,"").slice(0,24), display_name:$("pName").value.trim().slice(0,24), bio:$("pBio").value.trim().slice(0,160), name_effect:fx, is_public:$("pPriv").value==="public", show_balance:$("pShowBal").checked, show_stats:$("pShowStats").checked, avatar_url, banner_url, updated_at:new Date().toISOString() };
  const {error}=await sb.from("profiles").update(patch).eq("id",currentUser.id); if(error){ await uiAlert(friendlyErr(error)); return; }
  // Sync game stats via server-side RPC (protected columns).
  const st=profileStats();
  const {error:statsErr}=await _syncStatsRpc(st);
  if(statsErr){ console.warn('Stat-Sync fehlgeschlagen:', statsErr.message||statsErr); }
  await loadProfile(); renderProfile(); applyProfileBg(); clog("Profil gespeichert.","ok"); }
applyProfileCustomization();
function copyProfileLink(){ if(!profile?.username) return; const url = location.protocol.startsWith('http') ? (location.origin + '/@' + encodeURIComponent(profile.username)) : (location.href.split('?')[0] + '?u=' + encodeURIComponent(profile.username)); navigator.clipboard?.writeText(url).then(()=>clog("Profil-Link kopiert: "+url,"ok")).catch(()=>prompt('Profil-Link:',url)); }

let _popoverAnchor=null;
function closeUserPopover(){ const p=$('userPopover'); if(p){ p.style.display='none'; p.innerHTML=''; p.setAttribute('aria-hidden','true'); p.classList.remove('has-custom-bg'); p.style.backgroundImage=''; p.style.backgroundSize=''; p.style.backgroundPosition=''; } _popoverAnchor=null; }
document.addEventListener('click',(e)=>{ const p=$('userPopover'); if(!p||p.style.display==='none') return; if(p.contains(e.target)) return; if(e.target.closest('[data-profile]')) return; closeUserPopover(); });
document.addEventListener('keydown',(e)=>{ if(e.key==='Escape') closeUserPopover(); });
document.addEventListener('scroll',(e)=>{
  const t = e.target;
  const id = (t && t.id) || '';
  if(id==='chatLog' || id==='dmLog') return;
  if(t && t.closest && (t.closest('#chatLog') || t.closest('#dmLog') || t.closest('#emojiPicker') || t.closest('#msgMenu') || t.closest('#userPopover'))) return;
  if(_popoverAnchor) closeUserPopover();
}, true);
async function openUserPopover(username, anchor){
  const pop=$('userPopover'); if(!pop) return openPublicProfile(username);
  closeUserPopover();
  _popoverAnchor=anchor||null;
  pop.style.display='block'; pop.setAttribute('aria-hidden','false');
  pop.innerHTML=`<div class="up-banner"></div><div class="up-body"><div class="up-avatar"><span>...</span></div><div class="up-name">Lade Profil...</div></div>`;
  // position
  const rect=(anchor||document.body).getBoundingClientRect?.()||{left:20,top:80,bottom:120};
  const pw=340; let left=rect.left; let top=rect.bottom+8;
  if(left+pw>window.innerWidth-12) left=window.innerWidth-pw-12;
  if(left<12) left=12;
  pop.style.left=left+'px'; pop.style.top=top+'px';
  pop.style.maxHeight=(window.innerHeight-24)+'px'; pop.style.overflow='auto';

  const isJonas = username==='__jonas__' || String(username||'').toLowerCase()==='jonas';
  let data;
  if(isJonas){
    data={id:'__jonas__', username:'jonas', display_name:'Jonas', bio:'ich bin der größte Idiot', avatar_url:'jonas.jpg', banner_url:'', name_effect:'none', level:0, xp:0, is_public:true, show_balance:false, show_stats:false};
  } else {
    if(!sbReady()){ pop.innerHTML='<div class="up-body" style="padding:16px">Nicht verfügbar.</div>'; return; }
    const {data:d, error} = await sb.from('profiles').select('id,username,display_name,bio,avatar_url,banner_url,name_effect,level,xp,balance,invested,revenue,best_win,spins,playtime_ms,is_public,show_balance,show_stats,is_admin').eq('username', String(username||'').toLowerCase()).maybeSingle();
    if(error||!d){ pop.innerHTML='<div class="up-body" style="padding:16px">Profil nicht gefunden.</div>'; return; }
    data=d;
  }
  const uid=data.id;
  const st=getUserStatus(uid);
  const cs=getUserCustomStatus(uid);
  const stLabel=st==='offline'?fmtLastSeen(getUserLastSeen(uid)):(STATUS_LABELS[st]||'Offline');
  const avStyle = data.avatar_url?`style="background-image:url('${safeCssUrl(data.avatar_url)}')"`:'';
  const initial=esc((data.display_name||data.username||'P')[0]||'P').toUpperCase();
  const isMe=currentUser && uid===currentUser.id;
  const popBannerColor = isMe ? (S.profileBannerColor||S.profileBannerAutoColor||defaultBannerColor(uid||data.username)) : defaultBannerColor(uid||data.username);
  const bannerStyle = data.banner_url?`style="--banner-image:url('${safeCssUrl(data.banner_url)}');background-color:${escAttr(popBannerColor)}"`:`style="background-color:${escAttr(popBannerColor)}"`;
  const canAct=!isMe && uid!=='__jonas__' && !!currentUser;
  const actions = isMe
    ? `<div class="up-actions"><button class="primary" id="upEditProfile">Profil bearbeiten</button></div>`
    : `<div class="up-actions">${canAct?`<button class="primary" id="upMsg">Nachricht</button><button id="upCall">Anrufen</button>`:''}<button id="upView">Profil</button></div>`;
  const ownBg = (isMe && (S.profileBg||localStorage.getItem('gs_profile_bg')||'')) || '';
  pop.innerHTML = `
    <div class="up-banner ${data.banner_url?'has-image':''}" ${bannerStyle}></div>
    <div class="up-body">
      <div class="up-avatar" ${avStyle}>${data.avatar_url?'':initial}<span class="up-status st-${esc(st)}" title="${esc(stLabel)}"></span></div>
      <div class="up-name ${nameFxClass(data.name_effect)}">${esc(data.display_name||data.username||'Player')}</div>
      <div class="up-user">@${esc(data.username||'player')} · ${esc(stLabel)}</div>
      ${cs?`<div class="up-custom">${esc(cs)}</div>`:''}
      ${data.bio?`<div class="up-bio">${esc(data.bio)}</div>`:''}
      <div class="up-meta"><span>Level ${Number(data.level||0)}</span><span>${fmtNum(Number(data.xp||0))} XP</span></div>
      ${actions}
    </div>`;
  pop.classList.toggle('has-custom-bg', !!ownBg);
  if(!data.banner_url){
    resolveAvatarBannerColor(data.avatar_url, uid||data.username).then(col=>{
      if(!col) return;
      const ban=pop.querySelector('.up-banner');
      if(ban && !data.banner_url){ ban.style.backgroundColor = col; if(isMe && !S.profileBannerColor) S.profileBannerAutoColor = col; }
    }).catch(()=>{});
  }
  pop.style.setProperty('--profile-bg-dim', String(Math.max(10,Math.min(85, Number(S.profileBgDim)||45))/100));
  pop.style.setProperty('--profile-bg', ownBg ? `url("${safeCssUrl(ownBg)}")` : 'none');
  pop.style.backgroundImage = ownBg ? `url('${safeCssUrl(ownBg)}')` : '';
  pop.style.backgroundSize = ownBg ? 'cover' : '';
  pop.style.backgroundPosition = ownBg ? 'center' : '';
  // reposition after render
  const h=pop.offsetHeight; if(top+h>window.innerHeight-12) top=Math.max(12, rect.top-h-8); if(top<12) top=12; pop.style.top=top+'px';
  pop.querySelector('#upView')?.addEventListener('click', ()=>{ closeUserPopover(); openPublicProfile(data.username||username); });
  pop.querySelector('#upEditProfile')?.addEventListener('click', async ()=>{ closeUserPopover(); $('dlgProfile').showModal(); await refreshAuth(); });
  pop.querySelector('#upMsg')?.addEventListener('click', async ()=>{ closeUserPopover(); openChatDialog(true); chatTab('dm'); const friend={id:data.id, username:data.username, display_name:data.display_name, avatar_url:data.avatar_url, name_effect:data.name_effect}; dmFriend=friend; renderDmFriends(); loadDm(friend); });
  pop.querySelector('#upCall')?.addEventListener('click', ()=>{ closeUserPopover(); startCall({id:data.id, username:data.username, display_name:data.display_name, avatar_url:data.avatar_url}); });
}

async function openPublicProfile(username){
  if(username === "__jonas__" || String(username||"").toLowerCase() === "jonas"){
    $("dlgUser").showModal();
    const box=$("userViewBox");
    box.innerHTML = `
      <div class="profile-card">
        <div class="profile-banner" style="background-image:none;background-color:#7a1f1f"></div>
        <div class="profile-main">
          <div class="profile-avatar has-img" style="background-image:url('${safeCssUrl(JONAS.avatar)}')"></div>
          <div class="profile-name">${esc(JONAS.name)}</div>
          <div class="profile-sub">@jonas · Casino-Legende · Level 0</div>
          <div class="profile-bio">ich bin der größte Idiot</div>
          <div class="badge-line"><span class="pill">Alles verloren</span><span class="pill">Broke</span></div>
          <div class="stat-grid">
            <div class="stat-box"><small>Guthaben</small><b>0</b></div>
            <div class="stat-box"><small>Investiert</small><b>∞</b></div>
            <div class="stat-box"><small>Umsatz/Gewinne</small><b>-∞</b></div>
            <div class="stat-box"><small>Best Win</small><b>kurz reich</b></div>
            <div class="stat-box"><small>Spins</small><b>zu viele</b></div>
            <div class="stat-box"><small>Spielzeit</small><b>zu lang</b></div>
          </div>
        </div>
      </div>`;
    return;
  }
  if(!sbReady()){ $("dlgUser").showModal(); return; }
  $("dlgUser").showModal();
  const box=$("userViewBox"); box.innerHTML='<div class="loading-state"><div class="spin-loader"></div><span>Lade Profil...</span></div>';
  const {data,error}=await sb.from("profiles").select("id,username,display_name,bio,avatar_url,banner_url,name_effect,level,xp,balance,invested,revenue,best_win,spins,playtime_ms,is_public,show_balance,show_stats").eq("username",username.toLowerCase()).maybeSingle();
  if(error||!data){ box.innerHTML='<p class="muted">Profil nicht gefunden.</p>'; return; }
  if(!data.is_public && data.username!==profile?.username){ box.innerHTML='<p class="muted">Dieses Profil ist privat.</p>'; return; }
  const fxClass=nameFxClass(data.name_effect||'none');
  const isMe = currentUser && data.id===currentUser.id;
  const canCall = !isMe && !!currentUser && !!data.id;
  const ownBg = (isMe && (S.profileBg||localStorage.getItem('gs_profile_bg')||'')) || '';
  box.style.setProperty('--profile-bg-dim', String(Math.max(10,Math.min(85, Number(S.profileBgDim)||45))/100));
  box.innerHTML = `
    <div class="profile-card profile-card-rich${ownBg?' has-custom-bg':''}" ${ownBg?`style="--profile-bg:url('${safeCssUrl(ownBg)}');background-image:url('${safeCssUrl(ownBg)}');background-size:cover;background-position:center"`:''}>
      <div class="profile-banner ${data.banner_url?'has-image':''}" style="${data.banner_url?`--banner-image:url('${safeCssUrl(data.banner_url)}');background-color:${escAttr((currentUser&&data.id===currentUser.id)?(S.profileBannerColor||defaultBannerColor(data.id||data.username)) : defaultBannerColor(data.id||data.username))}`:`background-color:${escAttr((currentUser&&data.id===currentUser.id)?(S.profileBannerColor||defaultBannerColor(data.id||data.username)) : defaultBannerColor(data.id||data.username))}`}"></div>
      <div class="profile-main">
        <div class="profile-top-row">
          <div class="profile-avatar ${data.avatar_url?"has-img":""}" ${data.avatar_url?`data-img="${escAttr(data.avatar_url)}"`:""} style="${data.avatar_url?`background-image:url('${safeCssUrl(data.avatar_url)}')`:''}">${data.avatar_url?'':esc((data.display_name||'P')[0].toUpperCase())}</div>
          ${canCall?`<div class="profile-top-actions" style="display:flex;gap:8px;flex-wrap:wrap"><button id="profileCallBtn" type="button" class="profile-action-btn"><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>Anrufen</button><button id="profileDmBtn" type="button" class="profile-action-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="16" height="16"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Nachricht</button></div>`:''}
        </div>
        <div class="profile-name ${fxClass}">${esc(data.display_name||data.username||'Player')}</div>
        <div class="profile-sub">@${esc(data.username||'player')} · ${esc(levelTitle(data.level||1))} · Level ${data.level||1}</div>
        ${data.bio?`<div class="profile-bio">${esc(data.bio)}</div>`:''}
        <div class="badge-line"><span class="pill">XP ${fmtNum(data.xp||0)}</span><span class="pill">${data.is_public?'Öffentlich':'Privat'}</span></div>
        ${(data.show_stats||data.show_balance)?`<div class="stat-grid">
          ${data.show_balance?`<div class="stat-box"><small>Guthaben</small><b>${fmtNum(data.balance||0)}</b></div>`:''}
          ${data.show_stats?`<div class="stat-box"><small>Investiert</small><b>${fmtNum(data.invested||0)}</b></div><div class="stat-box"><small>Umsatz/Gewinne</small><b>${fmtNum(data.revenue||0)}</b></div><div class="stat-box"><small>Best Win</small><b>${fmtNum(data.best_win||0)}</b></div><div class="stat-box"><small>Spins</small><b>${fmtNum(data.spins||0)}</b></div><div class="stat-box"><small>Spielzeit</small><b>${fmtPlay(data.playtime_ms||0)}</b></div>`:''}
        </div>`:''}
      </div>
    </div>`;
  if(canCall){
    $('profileCallBtn')?.addEventListener('click', ()=>startCall({id:data.id, username:data.username, display_name:data.display_name, avatar_url:data.avatar_url}));
    $('profileDmBtn')?.addEventListener('click', async ()=>{ $('dlgUser').close(); openChatDialog(true); chatTab('dm'); const friend={id:data.id, username:data.username, display_name:data.display_name, avatar_url:data.avatar_url, name_effect:data.name_effect}; dmFriend=friend; renderDmFriends(); loadDm(friend); });
  }
}

async function loadBoard(){ if(!sbReady()) return; const box=$("boardBox"); box.innerHTML='<div class="loading-state"><div class="spin-loader"></div><span>Lade Leaderboard...</span></div>';
  if(boardFilter==="friends" && currentUser){ try{ await loadFriends(); }catch(e){} }
  const friendIds = new Set((dmFriends||[]).filter(r=>r.status==="accepted").map(r=>r.requester_id===currentUser?.id?r.addressee_id:r.requester_id));
  let q = sb.from("profiles").select("id,username,display_name,avatar_url,level,balance,revenue,best_win,is_public,show_balance,show_stats,name_effect").eq("is_public",true).order("revenue",{ascending:false}).limit(50);
  const {data,error}=await q;
  if(error){ box.innerHTML=`<p class="muted">${esc(error.message)}</p>`; return; }
  let rows=(data||[]).filter(p=>boardFilter!=="friends" || friendIds.has(p.id) || p.id===currentUser?.id);
  if(boardFilter==="friends") rows=rows.slice(0,20);
  if(!rows.length){ box.innerHTML=`<p class="muted">${boardFilter==="friends"?"Noch keine Freunde im Leaderboard.":"Noch keine öffentlichen Profile."}</p>`; return; }
  const top3 = rows.slice(0,3);
  const rest = rows.slice(3);
  const medal = (i)=> i===0?'👑':i===1?'🥈':i===2?'🥉':'#'+(i+1);
  const podium = top3.length ? `<div class="lb-podium">${top3.map((p,i)=>{
    const av=p.avatar_url?`style="background-image:url('${safeCssUrl(p.avatar_url)}')"`:'';
    const ini=!p.avatar_url?esc((p.display_name||p.username||'P')[0]||'P').toUpperCase():'';
    const me=currentUser && p.id===currentUser.id;
    return `<button type="button" class="lb-pod lb-pod-${i+1} ${me?'me':''}" data-u="${escAttr(p.username||'')}">
      <div class="lb-pod-rank">${medal(i)}</div>
      <div class="lb-pod-av" ${av}>${ini}</div>
      <div class="lb-pod-name ${nameFxClass(p.name_effect)}">${esc(p.display_name||p.username||'Player')}</div>
      <div class="lb-pod-user">@${esc(p.username||'player')}</div>
      <div class="lb-pod-score"><span>${fmtNum(p.revenue||0)}</span><small>Umsatz</small></div>
      <div class="lb-pod-meta">Lv ${p.level||1} · Best ${fmtNum(p.best_win||0)}</div>
    </button>`;
  }).join('')}</div>` : '';
  const list = rest.length ? `<div class="lb-list">${rest.map((p,i)=>{
    const rank=i+4;
    const av=p.avatar_url?`style="background-image:url('${safeCssUrl(p.avatar_url)}')"`:'';
    const ini=!p.avatar_url?esc((p.display_name||p.username||'P')[0]||'P').toUpperCase():'';
    const me=currentUser && p.id===currentUser.id;
    return `<button type="button" class="lb-row ${me?'me':''}" data-u="${escAttr(p.username||'')}">
      <div class="lb-rank">#${rank}</div>
      <div class="lb-user"><div class="lb-av" ${av}>${ini}</div><div class="lb-user-meta"><div class="lb-name ${nameFxClass(p.name_effect)}">${esc(p.display_name||p.username||'Player')}</div><div class="lb-sub">@${esc(p.username||'player')} · Level ${p.level||1}</div></div></div>
      <div class="lb-stats"><div class="lb-stat"><b>${fmtNum(p.revenue||0)}</b><small>Umsatz</small></div><div class="lb-stat hide-sm"><b>${fmtNum(p.best_win||0)}</b><small>Best Win</small></div></div>
    </button>`;
  }).join('')}</div>` : '';
  box.innerHTML = `<div class="lb-wrap">${podium}${list}</div>`;
  box.querySelectorAll("[data-u]").forEach(el=>el.onclick=()=>openPublicProfile(el.dataset.u));
}

const QUICK_REACT=['👍','❤️','😂','🔥','🎉'];
function formatMsgText(c){
  let raw = c||"";
  // code blocks
  const codeBlocks=[];
  raw = raw.replace(/```([\s\S]*?)```/g,(_,code)=>{ const i=codeBlocks.length; codeBlocks.push(`<pre class="md-code"><code>${esc(code.replace(/^\n|\n$/g,''))}</code></pre>`); return `%%CB${i}%%`; });
  let h=esc(raw);
  // restore code blocks placeholders before other inline transforms? they were replaced before esc, so placeholders are in raw; but we escaped raw after. Placeholders are safe.
  h=h.replace(/%%CB(\d+)%%/g,(_,i)=>codeBlocks[Number(i)]||'');
  // block quotes (lines starting with &gt; )
  h=h.replace(/^&gt; ?(.*)$/gm,'<div class="md-quote">$1</div>');
  h=h.replace(/(https?:\/\/[^\s<]+)/g,(url)=>`<a href="${url}" target="_blank" rel="noopener noreferrer" class="msg-link">${url}</a>`);
  h=h.replace(/`([^`\n]+)`/g,'<code class="md-inline">$1</code>');
  h=h.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');
  h=h.replace(/\*([^*\n]+)\*/g,'<em>$1</em>');
  h=h.replace(/~~([^~\n]+)~~/g,'<del>$1</del>');
  h=h.replace(/\|\|([^|\n]+)\|\|/g,'<span class="md-spoiler" onclick="this.classList.add(\'revealed\')">$1</span>');
  h=h.replace(/@everyone\b/g,'<span class="mention me">@everyone</span>');
  h=h.replace(/@here\b/g,'<span class="mention me">@here</span>');
  h=h.replace(/@([a-zA-Z0-9_]{2,24})/g,(m,u)=>{ const me=currentUser&&profile&&u.toLowerCase()===(profile.username||"").toLowerCase(); return `<span class="mention ${me?"me":""}" data-profile="${escAttr(u)}">@${esc(u)}</span>`; });
  return h;
}
function isAudioUrl(c){ return /^https:\/\/.+\.(webm|ogg|mp3|m4a|wav|mp4)(\?.*)?$/i.test(c||"") || /\/voice-\d+\.(webm|ogg|mp3|m4a|wav|mp4)/i.test(c||""); }
function youtubeId(url){ const m=String(url||'').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/); return m?m[1]:null; }
function youtubeEmbed(url){ const id=youtubeId(url); if(!id) return ''; const thumb=`https://i.ytimg.com/vi/${id}/hqdefault.jpg`; return `<div class="yt-embed" data-yt="${escAttr(id)}"><img src="${thumb}" alt="YouTube" loading="lazy"><button type="button" class="yt-play" aria-label="Play">▶</button></div>`; }
function msgBody(c,deleted){ if(deleted) return `<div class="muted"><i>Nachricht gelöscht</i></div>`; c=c||""; const reply=extractReply(c); let quoteHtml=''; if(reply){ quoteHtml=`<div class="msg-reply-quote"><span class="rq-line"></span><span class="rq-text">${esc(reply.quote)}</span></div>`; c=reply.body; } const isAudio=isAudioUrl(c); if(isAudio) return `${quoteHtml}<div class="voice-msg"><span class="voice-label">Sprachnachricht</span><audio controls preload="metadata" src="${esc(c)}"></audio></div>`; const isGif=/^https:\/\/(media\d*\.tenor\.com|static\.klipy\.com|[\w.-]*klipy\.com)\/.+/i.test(c)||/^https:\/\/.+\.(gif|png|jpg|jpeg|webp)(\?.*)?$/i.test(c); if(isGif) return `${quoteHtml}<div><img class="gif" src="${esc(c)}" alt="GIF" loading="lazy"></div>`; const yt=youtubeId(c.trim()); const extra=yt?youtubeEmbed(c.trim()):''; return `${quoteHtml}<div>${formatMsgText(c)}</div>${extra}`; }
function discordTime(ts){
  const d=new Date(ts), now=new Date();
  const sameDay=d.toDateString()===now.toDateString();
  const y=new Date(now); y.setDate(now.getDate()-1);
  const yesterday=d.toDateString()===y.toDateString();
  const t=d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
  if(sameDay) return `Heute um ${t}`;
  if(yesterday) return `Gestern um ${t}`;
  return d.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"})+" "+t;
}
function discordClock(ts){ return new Date(ts).toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"}); }
function discordDateSep(ts){
  const d=new Date(ts), now=new Date();
  const sameDay=d.toDateString()===now.toDateString();
  const y=new Date(now); y.setDate(now.getDate()-1);
  const yesterday=d.toDateString()===y.toDateString();
  if(sameDay) return "Heute";
  if(yesterday) return "Gestern";
  return d.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
}
function sameDayTs(a,b){ return new Date(a).toDateString()===new Date(b).toDateString(); }
function shouldGroup(prev, cur){
  if(!prev||!cur) return false;
  const sameAuthor = prev._authorKey && prev._authorKey===cur._authorKey;
  const within = Math.abs((cur.ts||0)-(prev.ts||0)) < 7*60*1000;
  return sameAuthor && within;
}
const ICO_REACT=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/><path d="M19 3v4M17 5h4" stroke-width="2"/></svg>`;
const ICO_EDIT=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`;
const ICO_DEL=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`;
const ICO_REPLY=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>`;
const ICO_PIN=`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5v6l1 1 1-1v-6h5v-2l-2-2z"/></svg>`;
const ICO_COPY=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const ICO_ADD_REACT=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/><path d="M19 3v4M17 5h4"/></svg>`;
function renderReacts(reacts, msgId, kind){
  const map={}; (reacts||[]).forEach(r=>{ map[r.emoji]=(map[r.emoji]||[]); map[r.emoji].push(r.user_id); });
  const chips=Object.entries(map).map(([em,users])=>{ const mine=currentUser&&users.includes(currentUser.id); return `<button class="react-chip ${mine?'mine':''}" data-ract="${kind}" data-mid="${msgId}" data-em="${esc(em)}" title="${esc(em)}">${esc(em)} <span class="react-count">${users.length}</span></button>`; }).join('');
  const addBtn=`<button class="react-chip react-add" data-emoji-open="${kind}" data-mid="${msgId}" title="Reaktion hinzufügen" aria-label="Reaktion hinzufügen">${ICO_ADD_REACT}</button>`;
  return (chips||'') ? `<div class="react-row">${chips}${addBtn}</div>` : '';
}

function setReply(kind, id, name, content){
  const snippet = String(content||'').replace(/\s+/g,' ').trim().slice(0,80);
  const r={id,name,content:snippet};
  if(kind==='dm') dmReply=r; else chatReply=r;
  renderReplyBar(kind);
  (kind==='dm'?$('dmInput'):$('chatInput'))?.focus();
}
function clearReply(kind){ if(kind==='dm') dmReply=null; else chatReply=null; renderReplyBar(kind); }
function renderReplyBar(kind){
  const r = kind==='dm'?dmReply:chatReply;
  const bar = $(kind==='dm'?'dmReplyBar':'chatReplyBar');
  if(!bar) return;
  if(!r){ bar.style.display='none'; bar.innerHTML=''; return; }
  bar.style.display='flex';
  bar.innerHTML = `<div class="reply-bar-text">Antwort an <b>${esc(r.name||'User')}</b>: <span>${esc(r.content||'')}</span></div><button type="button" class="reply-bar-close" data-reply-close="${kind}" aria-label="Antwort abbrechen">x</button>`;
  bar.querySelector('[data-reply-close]')?.addEventListener('click', ()=>clearReply(kind));
}
function applyReplyPrefix(kind, content){
  const r = kind==='dm'?dmReply:chatReply;
  if(!r) return content;
  const snippet = String(r.content||'').replace(/\n/g,' ').slice(0,80);
  return `> ${r.name||'User'}: ${snippet}\n\n${content}`;
}
function extractReply(content){
  const m = String(content||'').match(/^> ([^\n]{1,120})\n\n([\s\S]*)$/);
  if(!m) return null;
  return {quote:m[1], body:m[2]};
}
function hoverBar(kind, id, mine, deleted, content, authorName=''){
  const reply = !deleted ? `<button class="hb-btn" data-reply="${kind}" data-mid="${id}" data-name="${escAttr(authorName||'User')}" data-content="${escAttr(String(content||'').slice(0,120))}" title="Antworten" aria-label="Antworten">${ICO_REPLY}</button>` : '';
  const pin = !deleted ? `<button class="hb-btn" data-pin="${kind}" data-mid="${id}" title="Anpinnen/Loslösen" aria-label="Anpinnen">${ICO_PIN}</button>` : '';
  const addReact = `<button class="hb-btn" data-emoji-open="${kind}" data-mid="${id}" title="Reaktion hinzufügen" aria-label="Reaktion hinzufügen">${ICO_REACT}</button>`;
  const edit = (!deleted && mine) ? `<button class="hb-btn" data-edit="${kind}" data-mid="${id}" data-content="${escAttr(content||'')}" title="Bearbeiten" aria-label="Bearbeiten">${ICO_EDIT}</button>` : '';
  const del = mine ? `<button class="hb-btn hb-del" data-del="${kind}" data-mid="${id}" ${deleted?'data-purge="1"':''} title="${deleted?'Endgültig entfernen':'Löschen'}" aria-label="${deleted?'Endgültig entfernen':'Löschen'}">${ICO_DEL}</button>` : '';
  return `<div class="msg-hover-bar">${reply}${pin}${addReact}${edit}${del}</div>`;
}
function renderChatMsg(m, opts={}){
  const p=m.profiles||{}; const mine=currentUser && m.user_id===currentUser.id;
  const grouped=!!opts.grouped;
  const win=m.win_amount?`<div class="win-card"><b>\ud83c\udfb0 Gewinn geteilt:</b> +${fmtNum(m.win_amount)} Coins${m.win_mult?` (${Number(m.win_mult).toFixed(1)}x)`:""}</div>`:"";
  const body=msgBody(m.content,m.deleted);
  const edited=m.edited_at && !m.deleted ? ` <span class="msg-edited">(bearbeitet)</span>` : '';
  const uname=p.username||"";
  const av=p.avatar_url?`style="background-image:url('${safeCssUrl(p.avatar_url)}')"`:"";
  const initial=esc((p.display_name||p.username||"P")[0]||"P").toUpperCase();
  const ts=new Date(m.created_at).getTime();
  const fullTime=discordTime(m.created_at);
  const shortTime=discordClock(m.created_at);
  const st = getUserStatus(m.user_id);
  const dot = `<span class="status-dot msg-status-dot st-${esc(st)}" data-status-uid="${esc(m.user_id||'')}" title="${esc(STATUS_LABELS[st]||'Offline')}"></span>`;
  const gutter = grouped
    ? `<div class="msg-gutter" aria-hidden="true"><span class="msg-time-hover" title="${esc(fullTime)}">${esc(shortTime)}</span></div>`
    : `<div class="msg-av-wrap"><div class="msg-avatar" ${uname?`data-profile="${escAttr(uname)}"`:""} ${av}>${p.avatar_url?"":initial}</div>${dot}</div>`;
  const meta = grouped ? '' : `<div class="meta"><b class="${nameFxClass(p.name_effect)} ${uname?"u-link":""}" ${uname?`data-profile="${escAttr(uname)}"`:""}>${esc(p.display_name||p.username||"Player")}</b><span class="msg-ts" title="${esc(fullTime)}">${esc(fullTime)}</span>${edited}</div>`;
  const editedInline = grouped && edited ? `<span class="msg-edited">(bearbeitet)</span>` : '';
  return `<div class="chat-msg${grouped?' grouped':''}" data-kind="chat" data-mid="${m.id}" data-ts="${ts}" data-author="${escAttr(m.user_id||'')}" data-mine="${mine?1:0}" data-deleted="${m.deleted?1:0}" data-content="${escAttr(m.content||'')}">${hoverBar('chat',m.id,mine,!!m.deleted,m.content||'', p.display_name||p.username||'User')}${gutter}<div class="msg-body">${meta}<div class="msg-text">${body.startsWith('<div class="muted">')?body:body}${editedInline}</div>${win}${renderReacts(m.message_reactions,m.id,'chat')}</div></div>`;
}

// ---- Jonas Bot ----
const JONAS = { name:'Jonas', avatar:'jonas.jpg' };
const JONAS_LINES = [
  'bruder ich hab alles verloren...',
  'nein mann... wieder alles weg',
  'warum mach ich das... alles weg 😭',
  'ich schwör ich war kurz reich, jetzt bin ich broke',
  'all in gegangen... schlecht idee',
  'noch ein spin... ok jetzt ist wirklich alles weg',
  'mein konto ist so leer wie mein herz',
  'ich hör auf. (spinnt nochmal) ...alles weg',
  'wer leiht mir 10k? hab alles verzockt',
  'BRO ES WAR GERADE NOCH DA',
  'ich hab grad mein ganzes guthaben verloren alter',
  'nie wieder turbo... ok maybe doch',
  'jonas out. konto auch out.',
  'das casino hat mich wieder zerstört 💀'
];
let jonasMsgs=[];
let jonasEnabled=false;
function renderJonasMsg(m, opts={}){
  const ts = Number(m.at)||Date.now();
  const grouped=!!opts.grouped;
  const fullTime=discordTime(ts);
  const shortTime=discordClock(ts);
  const gutter = grouped
    ? `<div class="msg-gutter" aria-hidden="true"><span class="msg-time-hover" title="${esc(fullTime)}">${esc(shortTime)}</span></div>`
    : `<div class="msg-av-wrap"><div class="msg-avatar" data-profile="__jonas__" style="background-image:url('${safeCssUrl(JONAS.avatar)}');cursor:pointer"></div><span class="status-dot msg-status-dot st-online" title="Online"></span></div>`;
  const meta = grouped ? '' : `<div class="meta"><b class="u-link" data-profile="__jonas__" style="cursor:pointer">${esc(JONAS.name)}</b><span class="msg-ts" title="${esc(fullTime)}">${esc(fullTime)}</span><span class="bot-tag">BOT</span></div>`;
  return `<div class="chat-msg chat-msg-bot${grouped?' grouped':''}" data-kind="bot" data-ts="${ts}" data-author="__jonas__">${gutter}<div class="msg-body">${meta}<div class="msg-text"><div>${esc(m.text)}</div></div></div></div>`;
}
function pushJonasMsg(){
  if(!jonasEnabled) return;
  const text = JONAS_LINES[Math.floor(Math.random()*JONAS_LINES.length)];
  const msg = {at:Date.now(), text};
  jonasMsgs.push(msg);
  if(jonasMsgs.length>30) jonasMsgs = jonasMsgs.slice(-30);
  const box=$("chatLog");
  if(box && $("dlgChat")?.open && $("chatGlobalPane")?.style.display!=='none'){
    loadChat();
  }
}
function scheduleJonas(){
  if(!jonasEnabled) return;
  const delay = 120000 + Math.floor(Math.random()*180000); // 2-5 min
  setTimeout(()=>{ pushJonasMsg(); scheduleJonas(); }, delay);
}



async function handlePasteUpload(e, kind){
  const items = e.clipboardData?.items || [];
  for(const it of items){
    if(it.type && it.type.startsWith('image/')){
      const file = it.getAsFile();
      if(!file) continue;
      e.preventDefault();
      const url = await uploadAsset(file, 'chat');
      if(!url) return;
      if(kind==='dm'){
        if(!dmFriend || !sbReady() || !currentUser) return;
        const {error}=await sb.from('dm_messages').insert({sender_id:currentUser.id, receiver_id:dmFriend.id, content:url.slice(0,500)});
        if(error) await uiAlert(friendlyErr(error)); else loadDm(dmFriend);
      } else {
        await sendChat(url, null);
      }
      return;
    }
  }
}
$('chatInput')?.addEventListener('paste', e=>handlePasteUpload(e,'chat'));
$('dmInput')?.addEventListener('paste', e=>handlePasteUpload(e,'dm'));

function setupDropUpload(zoneId, kind){
  const zone=$(zoneId); if(!zone) return;
  zone.addEventListener('dragover', e=>{ if([... (e.dataTransfer?.items||[])].some(i=>i.kind==='file')){ e.preventDefault(); zone.classList.add('drag-over'); } });
  zone.addEventListener('dragleave', e=>{ if(!zone.contains(e.relatedTarget)) zone.classList.remove('drag-over'); });
  zone.addEventListener('drop', async e=>{
    const file=e.dataTransfer?.files?.[0]; if(!file) return; e.preventDefault(); zone.classList.remove('drag-over');
    const url=await uploadAsset(file,'chat'); if(!url) return;
    if(kind==='dm'){ if(!dmFriend||!sbReady()||!currentUser) return; const {error}=await sb.from('dm_messages').insert({sender_id:currentUser.id, receiver_id:dmFriend.id, content:url.slice(0,500)}); if(error) await uiAlert(friendlyErr(error)); else loadDm(dmFriend); }
    else await sendChat(url,null);
  });
}
setupDropUpload('chatGlobalPane','chat');
setupDropUpload('chatDmPane','dm');

function isNearBottom(el, threshold=80){ if(!el) return true; return (el.scrollHeight - el.scrollTop - el.clientHeight) < threshold; }
function scrollLogToBottom(id, behavior='auto'){
  const log=$(id); if(!log) return;
  const doScroll=()=>{ log.scrollTop = log.scrollHeight; };
  doScroll();
  requestAnimationFrame(doScroll);
  setTimeout(doScroll, 60);
  setTimeout(doScroll, 180);
  const btn=$(id==='chatLog'?'chatJumpBottom':'dmJumpBottom');
  if(btn) btn.style.display='none';
}
function setupJumpBottom(logId, btnId){
  const log=$(logId), btn=$(btnId); if(!log||!btn) return;
  const update=()=>{
    const near = isNearBottom(log, 120);
    btn.style.display = near ? 'none' : 'inline-flex';
    if(near && logId==='chatLog' && $('dlgChat')?.open && $('chatGlobalPane')?.style.display!=='none'){
      const ids=[...log.querySelectorAll('.chat-msg[data-mid]')].map(e=>Number(e.dataset.mid)).filter(Number.isFinite);
      if(ids.length) markChatSeen(ids);
    }
  };
  log.addEventListener('scroll', update, {passive:true});
  btn.onclick=()=>{ scrollLogToBottom(logId); setTimeout(update, 120); };
  if(typeof ResizeObserver!=='undefined') new ResizeObserver(update).observe(log);
  update();
}
setupJumpBottom('chatLog','chatJumpBottom');
setupJumpBottom('dmLog','dmJumpBottom');
$('chatPinsBtn')?.addEventListener('click',()=>openPins('chat'));

let chatSearchTerm='';
function applyChatSearch(){
  const term=chatSearchTerm.toLowerCase().trim();
  document.querySelectorAll('#chatLog .chat-msg').forEach(el=>{
    if(!term){ el.style.display=''; return; }
    const txt=(el.dataset.content||el.textContent||'').toLowerCase();
    el.style.display = txt.includes(term) ? '' : 'none';
  });
}
$('chatSearchBtn')?.addEventListener('click', ()=>{
  const bar=$('chatSearchBar'); if(!bar) return;
  const show=bar.style.display==='none';
  bar.style.display=show?'flex':'none';
  if(show){ $('chatSearchInput')?.focus(); } else { chatSearchTerm=''; if($('chatSearchInput')) $('chatSearchInput').value=''; applyChatSearch(); }
});
$('chatSearchClose')?.addEventListener('click', ()=>{ chatSearchTerm=''; const i=$('chatSearchInput'); if(i) i.value=''; $('chatSearchBar').style.display='none'; applyChatSearch(); });
$('chatSearchInput')?.addEventListener('input', e=>{ chatSearchTerm=e.target.value||''; applyChatSearch(); });


function setupComposerTextarea(inputId, formId){
  const ta=$(inputId), form=$(formId); if(!ta||!form) return;
  const resize=()=>{ ta.style.height='auto'; ta.style.height=Math.min(180, ta.scrollHeight)+'px'; };
  ta.addEventListener('input', resize);
  ta.addEventListener('keydown', e=>{
    if(e.key==='ArrowUp' && !ta.value.trim()){
      const kind=inputId==='dmInput'?'dm':'chat';
      if(editLastOwnMessage(kind)){ e.preventDefault(); return; }
    }
    if(e.key==='Enter' && !e.shiftKey){
      // if mention/emoji suggest open, let that handler handle it
      const sug=$('chatMentionSuggest');
      const sugOpen = sug && sug.style.display!=='none' && sug.innerHTML.trim();
      if(inputId==='chatInput' && sugOpen) return;
      e.preventDefault();
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
    }
  });
  form.addEventListener('submit', ()=>setTimeout(resize,0));
  resize();
}
setupComposerTextarea('chatInput','chatForm');
setupComposerTextarea('dmInput','dmForm');

function editLastOwnMessage(kind){
  const log=$(kind==='dm'?'dmLog':'chatLog'); if(!log) return false;
  const mine=[...log.querySelectorAll('.chat-msg[data-mine="1"][data-deleted="0"]')].pop();
  if(!mine) return false;
  const id=+mine.dataset.mid; const content=mine.dataset.content||'';
  if(id) editMsg(kind,id,content);
  return true;
}

function pinKey(kind){
  const owner=currentUser?.id||'guest';
  return kind==='dm' && dmFriend?.id ? `gs_pins_${owner}_dm_${dmFriend.id}` : `gs_pins_${owner}_global`;
}
function getPins(kind){ try{ return JSON.parse(localStorage.getItem(pinKey(kind))||'[]'); }catch(e){ return []; } }
function setPins(kind, arr){ try{ localStorage.setItem(pinKey(kind), JSON.stringify(arr.slice(0,50))); }catch(e){} }
function isPinned(kind,id){ return getPins(kind).includes(String(id)); }
function togglePin(kind,id){ const k=String(id); let arr=getPins(kind); if(arr.includes(k)) arr=arr.filter(x=>x!==k); else arr=[k,...arr]; setPins(kind,arr); renderPinsBtn(kind); if(kind==='dm') loadDm(dmFriend); else loadChat(); }
function renderPinsBtn(kind){
  const btn=$(kind==='dm'?'dmPinsBtn':'chatPinsBtn');
  const arr=getPins(kind);
  if(btn){ btn.style.display=arr.length?'inline-flex':'none'; btn.textContent=`📌 ${arr.length}`; }
}
function openPins(kind){
  const arr=getPins(kind);
  if(!arr.length){ uiAlert('Keine gepinnten Nachrichten.'); return; }
  const log=$(kind==='dm'?'dmLog':'chatLog');
  const items=arr.map(id=>{
    const el=log?.querySelector(`.chat-msg[data-mid="${CSS.escape(id)}"]`);
    const txt=(el?.dataset.content||'Nachricht').slice(0,80);
    return `<div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,.08)"><div style="font-size:13px;color:#d4d4d8">${esc(txt)}</div></div>`;
  }).join('');
  uiAlert(items || 'Keine gepinnten Nachrichten gefunden.', 'Gepinnte Nachrichten');
}
// ---- Typing indicators ----
let typingGlobalCh=null, typingDmCh=null, typingDmPeer=null;
const typingUsers={global:new Map(), dm:new Map()};
let _typingSendT=0;
function typingName(){ return profile?.display_name||profile?.username||'Jemand'; }
function renderTyping(kind){
  const el=$(kind==='dm'?'dmTyping':'chatTyping');
  const map=typingUsers[kind];
  if(!el||!map) return;
  const now=Date.now();
  for(const [id,v] of map){ if(now-v.at>3500) map.delete(id); }
  const names=[...map.values()].map(v=>v.name).filter(Boolean);
  if(!names.length){ el.style.display='none'; el.innerHTML=''; return; }
  const text = names.length===1 ? `${esc(names[0])} tippt` : names.length===2 ? `${esc(names[0])} und ${esc(names[1])} tippen` : `${esc(names[0])} und ${names.length-1} andere tippen`;
  el.style.display='block';
  el.innerHTML = `${text}<span class="dots"><i></i><i></i><i></i></span>`;
}
function handleTypingEvent(kind, payload){
  const uid=payload?.user_id; if(!uid || (currentUser && uid===currentUser.id)) return;
  typingUsers[kind].set(uid,{name:payload?.name||'Jemand', at:Date.now()});
  renderTyping(kind);
  setTimeout(()=>renderTyping(kind), 3600);
}
function ensureTypingGlobal(){
  if(!sb||typingGlobalCh) return;
  typingGlobalCh = sb.channel('typing:global').on('broadcast',{event:'typing'},({payload})=>handleTypingEvent('global',payload)).subscribe();
}
function ensureTypingDm(peerId){
  if(!sb||!currentUser||!peerId) return;
  const key=[currentUser.id, peerId].sort().join(':');
  if(typingDmCh && typingDmPeer===key) return;
  if(typingDmCh){ try{ sb.removeChannel(typingDmCh); }catch(e){} typingDmCh=null; typingDmPeer=null; }
  typingDmPeer=key;
  typingDmCh = sb.channel('typing:dm:'+key).on('broadcast',{event:'typing'},({payload})=>handleTypingEvent('dm',payload)).subscribe();
}
function sendTyping(kind){
  if(!sb||!currentUser) return;
  const now=Date.now(); if(now-_typingSendT<1800) return; _typingSendT=now;
  const payload={user_id:currentUser.id,name:typingName(),at:now};
  if(kind==='dm'){
    if(dmFriend?.id) ensureTypingDm(dmFriend.id);
    try{ typingDmCh?.send({type:'broadcast',event:'typing',payload}); }catch(e){}
  } else {
    ensureTypingGlobal();
    try{ typingGlobalCh?.send({type:'broadcast',event:'typing',payload}); }catch(e){}
  }
}
$('chatInput')?.addEventListener('input', ()=>sendTyping('global'));
$('dmInput')?.addEventListener('input', ()=>sendTyping('dm'));
async function loadChatNow(){ const box=$("chatLog"); if(!box) return;
  const renderMerged=(realList)=>{
    const merged = (realList||[]).map(m=>({ts:new Date(m.created_at).getTime(), real:true, id:m.id, authorKey:'u:'+m.user_id, m}));
    (jonasMsgs||[]).forEach(m=>merged.push({ts:Number(m.at)||0, real:false, authorKey:'__jonas__', jm:m}));
    merged.sort((a,b)=>a.ts-b.ts);
    let out='', prev=null, lastDay=null, newSepDone=false;
    const lastSeen = Number(_chatLastSeen||0);
    for(const item of merged){
      const day = new Date(item.ts).toDateString();
      if(day!==lastDay){ out+=`<div class="date-sep"><span>${esc(discordDateSep(item.ts))}</span></div>`; lastDay=day; prev=null; }
      if(!newSepDone && item.real && Number(item.id)>lastSeen && lastSeen>0){
        out+=`<div class="date-sep new-sep"><span>Neue Nachrichten</span></div>`;
        newSepDone=true; prev=null;
      }
      const grouped = shouldGroup(prev, item);
      out += item.real ? renderChatMsg(item.m,{grouped}) : renderJonasMsg(item.jm,{grouped});
      prev = item;
    }
    box.innerHTML = out || '<p class="muted">Noch keine Nachrichten.</p>';
    bindMsgActions(box,'chat');
    return merged.filter(x=>x.real).map(x=>Number(x.id)).filter(Number.isFinite);
  };
  if(!sb){ renderMerged([]); box.scrollTop=box.scrollHeight; return; }
  const forceBottom = !!_chatForceBottom || !$('dlgChat')?.open;
  const wasBottom = forceBottom || isNearBottom(box, 80);
  const prevFromBottom = Math.max(0, box.scrollHeight - box.scrollTop - box.clientHeight);
  const {data,error}=await sb.from("messages").select("id,user_id,content,created_at,edited_at,deleted,win_amount,win_mult,profiles(username,display_name,avatar_url,name_effect),message_reactions(emoji,user_id)").order("created_at",{ascending:false}).limit(40);
  if(error){ box.innerHTML=`<p class="muted">${esc(error.message)}</p>`; bindMsgActions(box,'chat'); return; }
  const list=(data||[]).slice().reverse();
  const ids = renderMerged(list);
  if(wasBottom){
    scrollLogToBottom('chatLog');
  } else {
    box.scrollTop = Math.max(0, box.scrollHeight - box.clientHeight - prevFromBottom);
  }
  const chatVisible = !!($('dlgChat')?.open && $('chatGlobalPane')?.style.display!=='none');
  const atBottomNow = wasBottom || isNearBottom(box, 120);
  if(chatVisible && atBottomNow){
    markChatSeen(ids);
    _chatForceBottom = false;
  } else if(chatVisible) {
    const unseen=ids.filter(id=>id>_chatLastSeen).length;
    updateChatBadge(unseen);
  } else {
    const unseen=ids.filter(id=>id>_chatLastSeen).length;
    updateChatBadge(unseen);
  }
  renderPinsBtn('chat'); applyChatSearch();
}
let _chatLoadT=0;
function loadChat(){ clearTimeout(_chatLoadT); _chatLoadT=setTimeout(()=>{ _chatLoadT=0; loadChatNow(); }, 180); }
function subscribeChat(){ if(!sb||chatSub) return; ensureTypingGlobal(); chatSub = sb.channel("public:messages").on("postgres_changes",{event:"*",schema:"public",table:"messages"}, ()=>{ loadChat(); }).on("postgres_changes",{event:"*",schema:"public",table:"message_reactions"}, ()=>{ loadChat(); }).subscribe(); }
let _lastChatSend=0;
let chatReply=null, dmReply=null;

function applySlashCommand(text){
  const t=text.trim();
  if(t==='/shrug') return '¯\\_(ツ)_/¯';
  if(t==='/tableflip') return '(╯°□°）╯︵ ┻━┻';
  if(t==='/unflip') return '┬─┬ ノ( ゜-゜ノ)';
  if(t==='/lenny') return '( ͡° ͜ʖ ͡°)';
  if(t.startsWith('/me ')) return '*' + t.slice(4).trim() + '*';
  return text;
}
async function sendChat(content, win){ if(!sbReady()||!currentUser) { await uiAlert("Bitte zuerst einloggen."); return; } const now=Date.now(); if(now-_lastChatSend<1200){ return; } _lastChatSend=now; content=applySlashCommand(content); const finalContent=applyReplyPrefix('chat', content).slice(0,300); const payload={ user_id:currentUser.id, content:finalContent, win_amount:win?.amount||null, win_mult:win?.mult||null };
  const {error}=await sb.from("messages").insert(payload); if(error){ await uiAlert(friendlyErr(error)); return; } $("chatInput").value=""; clearReply('chat'); loadChat(); }
async function editMsg(kind,id,prev=''){
  if(!sbReady()||!currentUser) return;
  const table=kind==='dm'?'dm_messages':'messages';
  const cur = prompt('Nachricht bearbeiten:', prev); if(cur===null) return;
  const text=cur.trim(); if(!text) return;
  const {error}=await sb.from(table).update({content:text.slice(0, kind==='dm'?500:300), edited_at:new Date().toISOString(), deleted:false}).eq('id',id).eq(kind==='dm'?'sender_id':'user_id', currentUser.id);
  if(error){ await uiAlert(friendlyErr(error)); return; }
  kind==='dm' ? (dmFriend&&loadDm(dmFriend)) : loadChat();
}
async function deleteMsg(kind,id,purge=false){
  if(!sbReady()||!currentUser) return;
  if(!await uiConfirm(purge?'Nachricht endgültig entfernen?':'Nachricht löschen?')) return;
  const table=kind==='dm'?'dm_messages':'messages';
  const ownerCol=kind==='dm'?'sender_id':'user_id';
  const q=purge ? sb.from(table).delete().eq('id',id).eq(ownerCol,currentUser.id) : sb.from(table).update({deleted:true, content:'', edited_at:new Date().toISOString()}).eq('id',id).eq(ownerCol,currentUser.id);
  const {error}=await q;
  if(error){ await uiAlert(friendlyErr(error)); return; }
  kind==='dm' ? (dmFriend&&loadDm(dmFriend)) : loadChat();
}
const _pendingReactions=new Set();
async function toggleReact(kind,id,emoji){
  if(!sbReady()||!currentUser) return;
  const reactionKey=`${kind}:${id}:${currentUser.id}:${emoji}`;
  if(_pendingReactions.has(reactionKey)) return;
  _pendingReactions.add(reactionKey);
  const table=kind==='dm'?'dm_reactions':'message_reactions';
  const box=$(kind==='dm'?'dmLog':'chatLog');
  const msg=box?.querySelector(`.chat-msg[data-mid="${CSS.escape(String(id))}"]`);
  const chip=msg?.querySelector(`.react-chip[data-em="${CSS.escape(emoji)}"]`);
  const existing=chip?.classList.contains('mine')||false;
  const row=msg?.querySelector('.react-row');
  // Reflect the click immediately; reconcile from the server after the write.
  if(existing){
    if(chip){
      const count=chip.querySelector('.react-count'), n=Number(count?.textContent||0)-1;
      if(n<=0) chip.remove(); else { chip.classList.remove('mine'); if(count) count.textContent=String(n); }
    }
  }else if(chip){
    chip.classList.add('mine');
    const count=chip.querySelector('.react-count'); if(count) count.textContent=String(Number(count.textContent||0)+1);
  }else if(msg){
    const body=msg.querySelector('.msg-body');
    const fresh=document.createElement('div'); fresh.className='react-row';
    fresh.innerHTML=`<button class="react-chip mine" data-ract="${kind}" data-mid="${Number(id)}" data-em="${escAttr(emoji)}" title="${escAttr(emoji)}">${esc(emoji)} <span class="react-count">1</span></button><button class="react-chip react-add" data-emoji-open="${kind}" data-mid="${Number(id)}" title="Reaktion hinzufügen" aria-label="Reaktion hinzufügen">${ICO_ADD_REACT}</button>`;
    body?.append(fresh);
  }
  if(row && !row.querySelector('.react-chip:not(.react-add)')) row.remove();
  try{
    const {error}=existing
      ? await sb.from(table).delete().eq('message_id',id).eq('user_id',currentUser.id).eq('emoji',emoji)
      : await sb.from(table).insert({message_id:id,user_id:currentUser.id,emoji});
    if(error){
      if(kind==='dm'&&dmFriend) loadDm(dmFriend); else if(kind==='chat') loadChat();
      await uiAlert(friendlyErr(error)); return;
    }
    // Realtime refresh reconciles the optimistic chip; coalesce fallback refresh for disconnected clients.
    if(kind==='dm'&&dmFriend) loadDm(dmFriend);
    else if(kind==='chat') loadChat();
  }finally{ _pendingReactions.delete(reactionKey); }
}
let _menuMsg=null;
function closeMsgMenu(){ const m=$('msgMenu'); if(m){m.style.display='none';m.innerHTML='';} if(_menuMsg){_menuMsg.classList.remove('menu-open'); _menuMsg=null;} }
function openMsgMenu(e,msgEl){
  e.preventDefault(); closeMsgMenu();
  const kind=msgEl.dataset.kind, id=+msgEl.dataset.mid, mine=msgEl.dataset.mine==='1', deleted=msgEl.dataset.deleted==='1', content=msgEl.dataset.content||'';
  const m=$('msgMenu'); if(!m) return;
  _menuMsg=msgEl; msgEl.classList.add('menu-open');
  const reactBtns=QUICK_REACT.map(em=>`<button class="msg-menu-react" data-radd="${kind}" data-mid="${id}" data-em="${em}" title="${em}">${em}</button>`).join('');
  let html=`<div class="msg-menu-reacts">${reactBtns}<button class="msg-menu-react msg-menu-react-add" data-emoji-open="${kind}" data-mid="${id}" title="Reaktion hinzufügen" aria-label="Reaktion hinzufügen"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg><span class="add-plus">+</span></button></div>`;
  html+=`<div class="sep"></div>`;
  if(!deleted){ html+=`<button class="msg-menu-item" data-reply="${kind}" data-mid="${id}" data-name="${escAttr(msgEl.querySelector('.meta b')?.textContent||'User')}" data-content="${escAttr(content)}"><span class="mi-icon">${ICO_REPLY}</span><span class="mi-label">Antworten</span></button>`; }
  if(!deleted){ html+=`<button class="msg-menu-item" data-pin="${kind}" data-mid="${id}"><span class="mi-icon">${ICO_PIN}</span><span class="mi-label">${isPinned(kind,id)?'Loslösen':'Anpinnen'}</span></button>`; }
  html+=`<button class="msg-menu-item" data-emoji-open="${kind}" data-mid="${id}"><span class="mi-icon">${ICO_REACT}</span><span class="mi-label">Reaktion hinzufügen</span></button>`;
  if(mine && !deleted){ html+=`<button class="msg-menu-item" data-edit="${kind}" data-mid="${id}" data-content="${escAttr(content)}"><span class="mi-icon">${ICO_EDIT}</span><span class="mi-label">Nachricht bearbeiten</span></button>`; }
  if(!deleted && content){ html+=`<button class="msg-menu-item" data-copy="${escAttr(content)}"><span class="mi-icon">${ICO_COPY}</span><span class="mi-label">Text kopieren</span></button>`; }
  if(mine){ html+=`<div class="sep"></div><button class="msg-menu-item danger" data-del="${kind}" data-mid="${id}" ${deleted?'data-purge="1"':''}><span class="mi-icon">${ICO_DEL}</span><span class="mi-label">${deleted?'Endgültig entfernen':'Nachricht löschen'}</span></button>`; }
  m.innerHTML=html; m.style.display='block';
  bindMsgActions(m,kind);
  requestAnimationFrame(()=>{ const r=m.getBoundingClientRect(), vw=innerWidth, vh=innerHeight; let x=e.clientX, y=e.clientY; if(x+r.width>vw) x=vw-r.width-8; if(y+r.height>vh) y=vh-r.height-8; m.style.left=Math.max(8,x)+'px'; m.style.top=Math.max(8,y)+'px'; });
}
document.addEventListener('click',(e)=>{ if(!e.target.closest('#msgMenu') && !e.target.closest('#emojiPicker')) closeMsgMenu(); });
document.addEventListener('scroll',(e)=>{ if(e.target && (e.target.closest?.('#emojiPicker') || e.target.closest?.('#msgMenu'))) return; const mm=$('msgMenu'); const ep=$('emojiPicker'); if((mm&&mm.style.display==='block')||(ep&&ep.style.display!=='none'&&ep&&ep.style.display!=='')){ closeMsgMenu(); closeEmojiPicker(); } },{passive:true,capture:true});
addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeEmojiPicker(); closeMsgMenu(); } });
function bindMsgActions(box,kind){
  if(box && (box.id==='chatLog' || box.id==='dmLog')){
    if(box._msgDelegated) return;
    box._msgDelegated = true;
    let lpTimer=0, lpMsg=null, lpX=0, lpY=0, lpFired=false;
    const lpClear=()=>{ clearTimeout(lpTimer); lpTimer=0; lpMsg=null; lpFired=false; };
    box.addEventListener('click', (e)=>{
      if(lpFired){ lpFired=false; return; }
      const yt=e.target.closest('.yt-embed');
      if(yt && yt.dataset.yt){ e.preventDefault(); e.stopPropagation(); const id=yt.dataset.yt; yt.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${escAttr(id)}?autoplay=1" title="YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`; yt.classList.add('playing'); return; }
      const img=e.target.closest('.msg-text img, .win-card img, .chat-log img.gif, .dm-log img.gif');
      if(img && img.src){ e.preventDefault(); e.stopPropagation(); openImage(img.src); return; }
      const profEl=e.target.closest('[data-profile]');
      if(profEl){ e.stopPropagation(); openUserPopover(profEl.dataset.profile, profEl); return; }
      const reply=e.target.closest('[data-reply]');
      if(reply){ closeMsgMenu(); setReply(reply.dataset.reply, +reply.dataset.mid, reply.dataset.name||'User', reply.dataset.content||''); return; }
      const pin=e.target.closest('[data-pin]');
      if(pin){ closeMsgMenu(); togglePin(pin.dataset.pin, pin.dataset.mid); return; }
      const edit=e.target.closest('[data-edit]');
      if(edit){ closeMsgMenu(); editMsg(edit.dataset.edit, +edit.dataset.mid, edit.dataset.content||''); return; }
      const del=e.target.closest('[data-del]');
      if(del){ closeMsgMenu(); deleteMsg(del.dataset.del, +del.dataset.mid, del.dataset.purge==='1'); return; }
      const radd=e.target.closest('[data-radd]');
      if(radd){ closeMsgMenu(); toggleReact(radd.dataset.radd, +radd.dataset.mid, radd.dataset.em); return; }
      const ract=e.target.closest('[data-ract]');
      if(ract){ closeMsgMenu(); toggleReact(ract.dataset.ract, +ract.dataset.mid, ract.dataset.em); return; }
      const emo=e.target.closest('[data-emoji-open]');
      if(emo){ const k=emo.dataset.emojiOpen, id=+emo.dataset.mid; closeMsgMenu(); openEmojiPicker(e, k, id); return; }
      const copy=e.target.closest('[data-copy]');
      if(copy){ const t=copy.dataset.copy||''; try{navigator.clipboard.writeText(t);}catch(_){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();} closeMsgMenu(); SND.click(); return; }
    });
    box.addEventListener('contextmenu', (e)=>{
      const msg=e.target.closest('.chat-msg');
      if(msg){ openMsgMenu(e,msg); }
    });
    box.addEventListener('pointerdown', (e)=>{
      if(e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
      if(e.target.closest('button,a,input,textarea,select,[data-profile],[data-emoji-open],.yt-embed,img,audio')) return;
      const msg=e.target.closest('.chat-msg');
      if(!msg) return;
      lpClear();
      lpMsg=msg; lpX=e.clientX; lpY=e.clientY; lpFired=false;
      lpTimer=setTimeout(()=>{
        if(!lpMsg) return;
        lpFired=true;
        try{ navigator.vibrate?.(10); }catch(_){}
        openMsgMenu({preventDefault(){}, clientX:lpX, clientY:lpY}, lpMsg);
      }, 450);
    }, {passive:true});
    box.addEventListener('pointermove', (e)=>{ if(!lpTimer) return; if(Math.abs(e.clientX-lpX)>10 || Math.abs(e.clientY-lpY)>10) lpClear(); }, {passive:true});
    box.addEventListener('pointerup', ()=>{ clearTimeout(lpTimer); lpTimer=0; lpMsg=null; setTimeout(()=>{ lpFired=false; }, 400); }, {passive:true});
    box.addEventListener('pointercancel', lpClear, {passive:true});
    box.addEventListener('scroll', lpClear, {passive:true});
    return;
  }
  box.querySelectorAll('[data-reply]').forEach(b=>b.onclick=()=>{ closeMsgMenu(); setReply(b.dataset.reply, +b.dataset.mid, b.dataset.name||'User', b.dataset.content||''); });
  box.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>{ closeMsgMenu(); togglePin(b.dataset.pin, b.dataset.mid); });
  box.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{ closeMsgMenu(); editMsg(b.dataset.edit, +b.dataset.mid, b.dataset.content||''); });
  box.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{ closeMsgMenu(); deleteMsg(b.dataset.del, +b.dataset.mid, b.dataset.purge==='1'); });
  box.querySelectorAll('[data-radd]').forEach(b=>b.onclick=()=>{ closeMsgMenu(); toggleReact(b.dataset.radd, +b.dataset.mid, b.dataset.em); });
  box.querySelectorAll('[data-ract]').forEach(b=>b.onclick=()=>{ closeMsgMenu(); toggleReact(b.dataset.ract, +b.dataset.mid, b.dataset.em); });
  box.querySelectorAll('[data-emoji-open]').forEach(b=>b.onclick=(e)=>{ const k=b.dataset.emojiOpen, id=+b.dataset.mid; closeMsgMenu(); openEmojiPicker(e, k, id); });
  box.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{ const t=b.dataset.copy||''; try{navigator.clipboard.writeText(t);}catch(_){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();} closeMsgMenu(); SND.click(); });
  box.querySelectorAll('.chat-msg').forEach(msg=>{ msg.oncontextmenu=(e)=>openMsgMenu(e,msg); });
  box.querySelectorAll('[data-profile]').forEach(el=>el.onclick=(e)=>{ e.stopPropagation(); openUserPopover(el.dataset.profile, el); });
}


const EMOJI_SHORTCODES = [
  ['grinning','😀'],['smiley','😃'],['smile','😄'],['grin','😁'],['laughing','😆'],['sweat_smile','😅'],['joy','😂'],['rofl','🤣'],
  ['slight_smile','🙂'],['upside_down','🙃'],['wink','😉'],['blush','😊'],['innocent','😇'],['heart_eyes','😍'],['star_struck','🤩'],
  ['kissing_heart','😘'],['yum','😋'],['stuck_out_tongue','😛'],['zany_face','🤪'],['money_mouth','🤑'],['hugs','🤗'],['thinking','🤔'],
  ['shushing','🤫'],['raised_eyebrow','🤨'],['neutral_face','😐'],['expressionless','😑'],['smirk','😏'],['unamused','😒'],['rolling_eyes','🙄'],
  ['grimacing','😬'],['relieved','😌'],['pensive','😔'],['sleepy','😪'],['sleeping','😴'],['mask','😷'],['sick','🤒'],['vomiting','🤮'],
  ['hot','🥵'],['cold','🥶'],['dizzy_face','😵'],['mind_blown','🤯'],['sunglasses','😎'],['nerd','🤓'],['confused','😕'],['worried','😟'],
  ['frowning','☹️'],['astonished','😲'],['pleading','🥺'],['cry','😢'],['sob','😭'],['scream','😱'],['angry','😠'],['rage','😡'],
  ['skull','💀'],['poop','💩'],['clown','🤡'],['ghost','👻'],['alien','👽'],['robot','🤖'],['heart','❤️'],['broken_heart','💔'],
  ['fire','🔥'],['star','⭐'],['sparkles','✨'],['zap','⚡'],['boom','💥'],['100','💯'],['tada','🎉'],['gift','🎁'],
  ['trophy','🏆'],['clap','👏'],['pray','🙏'],['muscle','💪'],['ok_hand','👌'],['thumbsup','👍'],['+1','👍'],['thumbsdown','👎'],['-1','👎'],
  ['wave','👋'],['eyes','👀'],['brain','🧠'],['check','✅'],['x','❌'],['warning','⚠️'],['question','❓'],['exclamation','❗'],
  ['rocket','🚀'],['moneybag','💰'],['gem','💎'],['slot_machine','🎰'],['coin','🪙'],['party','🥳'],['cool','😎'],['salute','🫡']
].map(([name,emoji])=>({name,emoji}));
// ---- Chat @mention suggestions ----
let chatMentionTimer=null, chatMentionItems=[], chatMentionIdx=-1, chatSuggestMode='mention';
function getMentionQuery(){
  const inp=$("chatInput"); if(!inp) return null;
  const pos=inp.selectionStart ?? inp.value.length;
  const left=inp.value.slice(0,pos);
  const m=left.match(/(^|\s)@([a-zA-Z0-9_]*)$/);
  if(!m) return null;
  return { q:m[2]||"", start:pos - m[2].length - 1, end:pos };
}
function getEmojiQuery(){
  const inp=$("chatInput"); if(!inp) return null;
  const pos=inp.selectionStart ?? inp.value.length;
  const left=inp.value.slice(0,pos);
  const m=left.match(/(^|\s):([a-zA-Z0-9_+-]{1,32})$/);
  if(!m) return null;
  return { q:m[2]||"", start:pos - m[2].length - 1, end:pos };
}
function hideChatMention(){ chatMentionItems=[]; chatMentionIdx=-1; chatSuggestMode='mention'; const box=$("chatMentionSuggest"); if(box){ box.innerHTML=""; box.style.display="none"; } }
function renderChatMention(items){
  chatSuggestMode='mention';
  chatMentionItems=items||[]; chatMentionIdx=items.length?0:-1;
  const box=$("chatMentionSuggest"); if(!box) return;
  if(!items.length){ hideChatMention(); return; }
  box.style.display="flex";
  box.innerHTML=items.map((p,i)=>{
    const av=p.avatar_url?`style="background-image:url('${safeCssUrl(p.avatar_url)}')"`:'';
    const ini=esc((p.display_name||p.username||'P')[0]||'P').toUpperCase();
    return `<div class="mention-item ${i===0?'active':''}" data-mention-i="${i}"><div class="dm-av" ${av}>${p.avatar_url?'':ini}</div><div><div class="mention-name">${esc(p.display_name||p.username||'Player')}</div><div class="mention-sub">@${esc(p.username||'')}</div></div></div>`;
  }).join('');
  box.querySelectorAll('[data-mention-i]').forEach(el=>el.onmousedown=(e)=>{e.preventDefault(); insertChatMention(+el.dataset.mentionI);});
}
function renderEmojiSuggest(items){
  chatSuggestMode='emoji';
  chatMentionItems=items||[]; chatMentionIdx=items.length?0:-1;
  const box=$("chatMentionSuggest"); if(!box) return;
  if(!items.length){ hideChatMention(); return; }
  box.style.display="flex";
  box.innerHTML=items.map((it,i)=>`<div class="mention-item ${i===0?'active':''}" data-mention-i="${i}"><div class="emoji-suggest-icon">${it.emoji}</div><div><div class="mention-name">:${esc(it.name)}:</div><div class="mention-sub">Emoji</div></div></div>`).join('');
  box.querySelectorAll('[data-mention-i]').forEach(el=>el.onmousedown=(e)=>{e.preventDefault(); insertChatMention(+el.dataset.mentionI);});
}
function insertChatMention(i){
  const item=chatMentionItems[i]; if(!item) return;
  const inp=$("chatInput");
  const ctx = chatSuggestMode==='emoji' ? getEmojiQuery() : getMentionQuery();
  if(!inp || !ctx) { hideChatMention(); return; }
  const before=inp.value.slice(0,ctx.start);
  const after=inp.value.slice(ctx.end);
  const insert = chatSuggestMode==='emoji' ? (item.emoji+' ') : ('@'+(item.username||item.display_name||'')+' ');
  inp.value=before+insert+after;
  const np=before.length+insert.length;
  inp.focus(); inp.setSelectionRange(np,np);
  hideChatMention();
}
async function searchChatMention(q=''){
  if(!sbReady()){ hideChatMention(); return; }
  let req=sb.from('profiles').select('id,username,display_name,avatar_url').order('username',{ascending:true}).limit(8);
  q=(q||'').trim().replace(/^@/,'');
  if(q){ const qq=q.replace(/[*%,()\\]/g,''); req=req.or(`username.ilike.*${qq}*,display_name.ilike.*${qq}*`); }
  const {data,error}=await req;
  if(error){ console.error(error); hideChatMention(); return; }
  renderChatMention(data||[]);
}
function searchEmojiSuggest(q=''){
  q=(q||'').toLowerCase().replace(/[^a-z0-9_+-]/g,'');
  if(!q){ hideChatMention(); return; }
  const items=EMOJI_SHORTCODES.filter(e=>e.name.includes(q)).slice(0,10);
  renderEmojiSuggest(items);
}
function updateChatMentionActive(){
  const box=$("chatMentionSuggest"); if(!box) return;
  box.querySelectorAll('.mention-item').forEach((el,i)=>el.classList.toggle('active', i===chatMentionIdx));
  const active=box.querySelector('.mention-item.active'); if(active) active.scrollIntoView({block:'nearest'});
}
const _chatInp=$("chatInput");
if(_chatInp){
  _chatInp.addEventListener('input',()=>{
    // :shortcode: complete
    const pos=_chatInp.selectionStart ?? _chatInp.value.length;
    const left=_chatInp.value.slice(0,pos);
    const cm=left.match(/:([a-zA-Z0-9_+-]{2,32}):$/);
    if(cm){
      const found=EMOJI_SHORTCODES.find(e=>e.name===cm[1].toLowerCase());
      if(found){
        const before=_chatInp.value.slice(0,pos-cm[0].length);
        const after=_chatInp.value.slice(pos);
        _chatInp.value=before+found.emoji+' '+after;
        const np=(before+found.emoji+' ').length;
        _chatInp.setSelectionRange(np,np);
      }
    }
    const ectx=getEmojiQuery();
    const mctx=getMentionQuery();
    clearTimeout(chatMentionTimer);
    if(ectx){ chatMentionTimer=setTimeout(()=>searchEmojiSuggest(ectx.q),50); return; }
    if(mctx){ chatMentionTimer=setTimeout(()=>searchChatMention(mctx.q),150); return; }
    hideChatMention();
  });
  _chatInp.addEventListener('keydown',(e)=>{
    const box=$("chatMentionSuggest");
    const open=box && box.style.display!=='none' && chatMentionItems.length;
    if(!open) return;
    if(e.key==='ArrowDown'){ e.preventDefault(); chatMentionIdx=Math.min(chatMentionItems.length-1, chatMentionIdx+1); updateChatMentionActive(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); chatMentionIdx=Math.max(0, chatMentionIdx-1); updateChatMentionActive(); }
    else if(e.key==='Enter' || e.key==='Tab'){ e.preventDefault(); insertChatMention(chatMentionIdx>=0?chatMentionIdx:0); }
    else if(e.key==='Escape'){ e.preventDefault(); hideChatMention(); }
  });
  _chatInp.addEventListener('blur',()=>setTimeout(hideChatMention,150));
}
$("chatForm").addEventListener("submit",e=>{e.preventDefault(); const v=$("chatInput").value.trim(); if(v){ hideChatMention(); sendChat(v,null); } });
$("bProfile").onclick=async()=>{ $("dlgProfile").showModal(); await refreshAuth(); };
$("bBoard").onclick=async()=>{ document.body.style.overflow="hidden"; $("dlgBoard").showModal(); if(sbReady()) loadBoard(); };$("dlgBoard").addEventListener("close",()=>{document.body.style.overflow="";});
const _ba=$("boardAll"); if(_ba) _ba.onclick=()=>{ boardFilter="all"; $("boardAll").classList.add("on"); $("boardFriends").classList.remove("on"); $("boardAll").setAttribute('aria-selected','true'); $("boardFriends").setAttribute('aria-selected','false'); loadBoard(); };
const _bf=$("boardFriends"); if(_bf) _bf.onclick=()=>{ boardFilter="friends"; $("boardFriends").classList.add("on"); $("boardAll").classList.remove("on"); $("boardFriends").setAttribute('aria-selected','true'); $("boardAll").setAttribute('aria-selected','false'); loadBoard(); };
function chatBasePath(){
  let p = location.pathname;
  p = p.replace(/\/chat\/?$/i, '/');
  p = p.replace(/index\.html$/i, '');
  if(!p.endsWith('/')) p += '/';
  return p;
}
let _chatForceBottom=false;
function openChatDialog(pushUrl=true){
  $("dlgChat").showModal();
  _chatForceBottom = true;
  if(pushUrl){
    const want = chatBasePath() + 'Chat';
    try{
      if(location.pathname.toLowerCase()!==want.toLowerCase()) history.pushState({chat:true}, '', want);
    }catch(e){
      try{ location.hash='chat'; }catch(_){}
    }
  }
  (async()=>{ if(sbReady()){ await refreshAuth(); loadChat(); } })();
  requestAnimationFrame(()=>scrollLogToBottom('chatLog'));
  setTimeout(()=>scrollLogToBottom('chatLog'), 120);
  setTimeout(()=>scrollLogToBottom('chatLog'), 400);
}
function closeChatDialog(updateUrl=true){
  if($("dlgChat")?.open) $("dlgChat").close();
  if(updateUrl && (location.pathname.toLowerCase().endsWith('/chat') || location.hash.toLowerCase()==='#chat')){
    try{ history.pushState({}, '', chatBasePath()); }catch(e){ try{ history.replaceState({}, '', location.pathname + location.search); }catch(_){} }
    try{ if(location.hash.toLowerCase()==='#chat') history.replaceState({}, '', chatBasePath()); }catch(_){}
  }
}
$("bChat").onclick=()=>{ openChatDialog(true); };
$("dlgChat").addEventListener("close",()=>{ $("gifPanel").style.display="none"; setGifPreview(null); $("gifSearch").value=""; $("gifResults").innerHTML=""; try{closeEmojiPicker()}catch(e){} closeMsgMenu(); try{resetVoice()}catch(e){}; if(location.pathname.toLowerCase().endsWith('/chat') || location.hash.toLowerCase()==='#chat'){ try{ history.replaceState({}, '', chatBasePath()); }catch(e){} } });
$("bShareWin").onclick=()=>{ if(!lastSharedWin) return; openChatDialog(true); if(!sbReady()) return; setTimeout(()=>{ $("chatInput").value=`Ich habe gerade +${fmtNum(lastSharedWin.amount)} Coins gewonnen!`; $("chatInput").focus(); }, 50); };

const _bigShowOrig = bigShow;
// wrap bigShow to remember last win for sharing
bigShow = async function(amount,title,m,winCells=[]){ lastSharedWin={amount, mult:m, title:title||""}; return _bigShowOrig(amount,title,m,winCells); };

refreshAuth();

function handleChatRoute(){
  let p = location.pathname.toLowerCase();
  const h = location.hash.toLowerCase();
  try{
    const r=sessionStorage.getItem('gs_redirect');
    if(r){ sessionStorage.removeItem('gs_redirect'); const rp=r.toLowerCase(); if(rp.includes('/chat')) { if(!$("dlgChat")?.open) openChatDialog(false); return; } }
  }catch(e){}
  if(p.endsWith('/chat') || h === '#chat'){
    if(!$("dlgChat")?.open) openChatDialog(false);
  }
}
window.addEventListener('popstate', handleChatRoute);
handleChatRoute();


// ---- DMs / Friends ----
let dmSub=null, dmFriend=null, dmFriends=[], dmRequests=[];

function chatTab(which){
  const g=which==='global';
  $("chatGlobalPane").style.display=g?'flex':'none';
  $("chatDmPane").style.display=g?'none':'flex';
  $("tabGlobal").classList.toggle('on',g);
  $("tabDm").classList.toggle('on',!g);
  $("tabGlobal").setAttribute('aria-selected', g?'true':'false');
  $("tabDm").setAttribute('aria-selected', !g?'true':'false');
  const head=$('chatHeadTitle');
  if(head) head.textContent = g ? '# global' : (dmFriend ? '@'+(dmFriend.username||dmName(dmFriend)) : 'Direktnachrichten');
  if(g){
    _chatForceBottom=true;
    scrollLogToBottom('chatLog');
    setTimeout(()=>scrollLogToBottom('chatLog'),120);
    const ids=[...document.querySelectorAll('#chatLog .chat-msg[data-mid]')].map(e=>Number(e.dataset.mid)).filter(Number.isFinite);
    markChatSeen(ids);
  }
  if(!g){
    _dmForceBottom=true;
    if(sbReady()){ loadFriends(); if(dmFriend) loadDm(dmFriend); }
    scrollLogToBottom('dmLog');
    setTimeout(()=>scrollLogToBottom('dmLog'),120);
  }
}
$("tabGlobal").onclick=()=>chatTab('global');
$("tabDm").onclick=()=>chatTab('dm');
// Chat opens to DMs; global is an explicit server/channel selection.
chatTab('dm');
$("chatCreateGroup")?.addEventListener('click', async()=>{
  await uiAlert('Gruppen-Chats benötigen eine Gruppen-Unterhaltung in der Datenbank. Die aktuelle DM-Struktur unterstützt nur 1:1-Nachrichten; ich lasse deshalb keine scheinbare Gruppe entstehen, in der Nachrichten verloren gehen.');
});

function dmName(p){ return p?.display_name || p?.username || 'Player'; }
function dmAvatar(p, cls='dm-av', uid=null){
  const url=p?.avatar_url||'';
  const ini=esc((dmName(p)[0]||'P').toUpperCase());
  const id = uid || p?.id || '';
  const dot = id ? `<span class="status-dot st-${esc(getUserStatus(id))}" data-status-uid="${esc(id)}" title="${esc(STATUS_LABELS[getUserStatus(id)]||'Offline')}"></span>` : '';
  return `<div class="dm-av-wrap ${cls==='dm-av-lg'?'dm-av-wrap-lg':''}"><div class="${cls}" ${url?`style="background-image:url('${safeCssUrl(url)}')"`:''}>${url?'':ini}</div>${dot}</div>`;
}
function renderDmRequests(){
  const box=$("dmRequests"); if(!box) return;
  const mine=dmRequests.filter(r=>r.status==='pending' && r.addressee_id===currentUser?.id);
  const sec=$("dmPendingSection"); const cnt=$("dmPendingCount");
  if(sec) sec.style.display = mine.length ? 'block' : 'none';
  if(cnt) cnt.textContent = String(mine.length);
  box.innerHTML = mine.map(r=>{
    const p=r.requester||{};
    return `<div class="dm-user dm-request-row"><div class="dm-user-main">${dmAvatar(p)}<div class="dm-user-info"><div class="dm-user-name">${esc(dmName(p))}</div><div class="meta">Eingehende Freundschaftsanfrage</div></div></div><div class="row"><button class="dm-accept" data-accept="${r.id}" title="Annehmen">✓</button><button class="dm-decline" data-decline="${r.id}" title="Ablehnen">✕</button></div></div>`;
  }).join('');
  box.querySelectorAll('[data-accept]').forEach(b=>b.onclick=()=>respondFriend(+b.dataset.accept,'accepted'));
  box.querySelectorAll('[data-decline]').forEach(b=>b.onclick=()=>respondFriend(+b.dataset.decline,'declined'));
}
function renderDmFriends(){
  const box=$("dmFriends"); if(!box) return;
  const accepted=dmFriends.filter(r=>r.status==='accepted');
  if(!accepted.length){ box.innerHTML='<div class="dm-empty">Noch keine Freunde. Klicke oben auf +, um jemanden hinzuzufügen.</div>'; return; }
  box.innerHTML = accepted.map(r=>{
    const other = r.requester_id===currentUser?.id ? r.addressee : r.requester;
    const id = other?.id;
    const active = dmFriend?.id===id;
    const uname = escAttr(other?.username||'');
    return `<div class="dm-user ${active?'active':''}" data-open="${esc(id||'')}"><div class="dm-user-main"><span ${uname?`data-profile="${uname}" style="cursor:pointer;display:contents"`:''}>${dmAvatar(other)}</span><div class="dm-user-info"><div class="dm-user-name ${nameFxClass(other?.name_effect)}" ${uname?`data-profile="${uname}"`:''} style="cursor:pointer">${esc(dmName(other))}</div><div class="meta" ${uname?`data-profile="${uname}"`:''} style="cursor:pointer">@${esc(other?.username||'')}</div></div></div><div class="dm-user-actions"><span class="dm-msg-icon" title="Nachricht"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="16" height="16"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span></div></div>`;
  }).join('');
  box.querySelectorAll('[data-open]').forEach(el=>el.onclick=(e)=>{
    const prof=e.target.closest('[data-profile]');
    if(prof){ e.preventDefault(); e.stopPropagation(); openUserPopover(prof.dataset.profile, prof); return; }
    const id=el.dataset.open; const r=accepted.find(x=>{const o=x.requester_id===currentUser?.id?x.addressee:x.requester; return o?.id===id;});
    const other=r?(r.requester_id===currentUser?.id?r.addressee:r.requester):null;
    if(other){ dmFriend=other; renderDmFriends(); loadDm(other); }
  });
}
async function loadFriends(){
  if(!sbReady()||!currentUser) return;
  const {data,error}=await sb.from('friendships').select('id,requester_id,addressee_id,status,requester:profiles!friendships_requester_id_fkey(id,username,display_name,avatar_url,name_effect),addressee:profiles!friendships_addressee_id_fkey(id,username,display_name,avatar_url,name_effect)').or(`requester_id.eq.${currentUser.id},addressee_id.eq.${currentUser.id}`).order('created_at',{ascending:false});
  if(error){ console.error(error); $("dmFriends").innerHTML=`<div class="dm-empty">${esc(error.message)}</div>`; return; }
  dmFriends=data||[];
  dmRequests=dmFriends;
  renderDmRequests(); renderDmFriends();
}
let dmSuggestTimer=null, dmSuggestItems=[];
function dmFriendStatus(targetId){
  const r=dmFriends.find(x=>(x.requester_id===currentUser?.id&&x.addressee_id===targetId)||(x.addressee_id===currentUser?.id&&x.requester_id===targetId));
  return r?.status||null;
}
function renderDmSuggest(items){
  dmSuggestItems=items||[];
  const box=$("dmSuggest"); if(!box) return;
  if(!items.length){ box.innerHTML=''; return; }
  box.innerHTML=items.map(p=>{
    const st=dmFriendStatus(p.id);
    const label=st==='accepted'?'Freunde':st==='pending'?'Ausstehend':'Add';
    const dis=!!st;
    const av=p.avatar_url?`style="background-image:url('${safeCssUrl(p.avatar_url)}')"`:'';
    const ini=esc((p.display_name||p.username||'P')[0]||'P').toUpperCase();
    return `<div class="dm-suggest-item" data-suggest-id="${esc(p.id)}"><div class="dm-av" ${av}>${p.avatar_url?'':ini}</div><div class="dm-suggest-meta"><div class="dm-suggest-name">${esc(p.display_name||p.username||'Player')}</div><div class="dm-suggest-sub">@${esc(p.username||'')}</div></div><button type="button" class="dm-suggest-add" data-add-id="${esc(p.id)}" data-add-name="${escAttr(p.username||'')}" ${dis?'disabled':''}>${label}</button></div>`;
  }).join('');
  box.querySelectorAll('[data-add-id]').forEach(btn=>btn.onclick=async(e)=>{ e.stopPropagation(); if(btn.disabled) return; btn.disabled=true; btn.textContent='...'; await addFriend(btn.dataset.addName, {silent:true}); await loadFriends(); renderDmSuggest(dmSuggestItems); });
  box.querySelectorAll('.dm-suggest-item').forEach(item=>item.onclick=(e)=>{ if(e.target.closest('[data-add-id]')) return; const b=item.querySelector('[data-add-id]'); if(b && !b.disabled) b.click(); });
}
async function searchDmUsers(q=''){
  if(!sbReady()||!currentUser) return;
  let req=sb.from('profiles').select('id,username,display_name,avatar_url').neq('id',currentUser.id).order('username',{ascending:true}).limit(10);
  q=(q||'').trim().replace(/^@/,'');
  if(q){ const qq=q.replace(/[*%,()\\]/g,''); req=req.or(`username.ilike.*${qq}*,display_name.ilike.*${qq}*`); }
  const {data,error}=await req;
  if(error){ console.error(error); return; }
  renderDmSuggest(data||[]);
}
async function addFriend(nameArg, opts={}){
  if(!sbReady()||!currentUser) return false;
  const name=(nameArg ?? $("dmUserInput").value).trim().toLowerCase().replace(/^@/,'');
  if(!name) return false;
  const {data:target,error:fe}=await sb.from('profiles').select('id,username,display_name').ilike('username',name).maybeSingle();
  if(fe||!target){ if(!opts.silent) await uiAlert('User nicht gefunden.'); return false; }
  if(target.id===currentUser.id){ if(!opts.silent) await uiAlert('Das bist du selbst.'); return false; }
  const exists=dmFriends.find(r=>(r.requester_id===currentUser.id&&r.addressee_id===target.id)||(r.addressee_id===currentUser.id&&r.requester_id===target.id));
  if(exists){ if(!opts.silent) await uiAlert(exists.status==='accepted'?'Ihr seid schon befreundet.':'Anfrage existiert bereits.'); return false; }
  const {error}=await sb.from('friendships').insert({requester_id:currentUser.id, addressee_id:target.id, status:'pending'});
  if(error){ if(!opts.silent) await uiAlert(friendlyErr(error)); return false; }
  if(!opts.silent){ $("dmUserInput").value=''; await loadFriends(); searchDmUsers($("dmUserInput").value); }
  return true;
}
async function addEveryone(){
  if(!sbReady()||!currentUser) return;
  const btn=$("dmAddEveryone"); if(btn){ btn.disabled=true; btn.textContent='Füge hinzu...'; }
  try{
    let q=sb.from('profiles').select('id,username,display_name').neq('id',currentUser.id).order('username',{ascending:true}).limit(50);
    const {data,error}=await q;
    if(error) throw error;
    const targets=(data||[]).filter(p=>!dmFriendStatus(p.id));
    if(!targets.length){ await uiAlert('Keine neuen Nutzer zum Hinzufügen gefunden.'); return; }
    let ok=0;
    for(const p of targets){
      const {error:e}=await sb.from('friendships').insert({requester_id:currentUser.id, addressee_id:p.id, status:'pending'});
      if(!e) ok++;
    }
    await loadFriends();
    await searchDmUsers($("dmUserInput")?.value||'');
    await uiAlert(ok?`${ok} Freundschaftsanfrage(n) gesendet.`:'Keine Anfragen gesendet.');
  }catch(e){ console.error(e); await uiAlert(friendlyErr(e)); }
  finally{ if(btn){ btn.disabled=false; btn.textContent='Alle hinzufügen'; } }
}
async function respondFriend(id,status){
  if(!sbReady()||!currentUser) return;
  const {error}=await sb.from('friendships').update({status, updated_at:new Date().toISOString()}).eq('id',id);
  if(error){ await uiAlert(friendlyErr(error)); return; }
  await loadFriends();
}
function renderDmMsg(m, opts={}){
  const mine=m.sender_id===currentUser?.id;
  const grouped=!!opts.grouped;
  const who = mine ? (profile||{}) : (dmFriend||{});
  const name = mine ? (profile?.display_name||profile?.username||'Du') : dmName(dmFriend);
  const avUrl = who.avatar_url;
  const av=avUrl?`style="background-image:url('${safeCssUrl(avUrl)}')"`:"";
  const initial=esc((name||"P")[0]||"P").toUpperCase();
  const body=msgBody(m.content,m.deleted);
  const edited=m.edited_at && !m.deleted ? ` <span class="msg-edited">(bearbeitet)</span>` : '';
  const ts=new Date(m.created_at).getTime();
  const fullTime=discordTime(m.created_at);
  const shortTime=discordClock(m.created_at);
  const stUid = m.sender_id;
  const st = getUserStatus(stUid);
  const dot = `<span class="status-dot msg-status-dot st-${esc(st)}" data-status-uid="${esc(stUid||'')}" title="${esc(STATUS_LABELS[st]||'Offline')}"></span>`;
  const gutter = grouped
    ? `<div class="msg-gutter" aria-hidden="true"><span class="msg-time-hover" title="${esc(fullTime)}">${esc(shortTime)}</span></div>`
    : `<div class="msg-av-wrap"><div class="msg-avatar" ${av}>${avUrl?"":initial}</div>${dot}</div>`;
  const meta = grouped ? '' : `<div class="meta"><b>${esc(name)}</b><span class="msg-ts" title="${esc(fullTime)}">${esc(fullTime)}</span>${edited}</div>`;
  const editedInline = grouped && edited ? `<span class="msg-edited">(bearbeitet)</span>` : '';
  return `<div class="chat-msg dm-msg${grouped?' grouped':''}" data-kind="dm" data-mid="${m.id}" data-ts="${ts}" data-author="${escAttr(m.sender_id||'')}" data-mine="${mine?1:0}" data-deleted="${m.deleted?1:0}" data-content="${escAttr(m.content||'')}">${hoverBar('dm',m.id,mine,!!m.deleted,m.content||'', mine?(profile?.display_name||profile?.username||'Du'):(dmFriend?.display_name||dmFriend?.username||'User'))}${gutter}<div class="msg-body">${meta}<div class="msg-text">${body}${editedInline}</div>${renderReacts(m.dm_reactions,m.id,'dm')}</div></div>`;
}
async function loadDmNow(friend){
  if(!sbReady()||!currentUser||!friend) return;
  dmFriend=friend;
  const _chatHead=$('chatHeadTitle'); if(_chatHead) _chatHead.textContent='@'+(friend.username||dmName(friend));
  const st=getUserStatus(friend.id);
  const stLabel=st==='offline'?fmtLastSeen(getUserLastSeen(friend.id)):(STATUS_LABELS[st]||'Offline');
  $("dmHead").innerHTML=`<div style="display:flex;align-items:center;gap:10px;width:100%;min-width:0"><div class="dm-av-wrap" style="flex:0 0 32px;width:32px;height:32px"><div class="dm-av" ${friend.avatar_url?`style="background-image:url('${safeCssUrl(friend.avatar_url)}')"`:''}>${friend.avatar_url?'':esc((dmName(friend)[0]||'P').toUpperCase())}</div><span class="status-dot st-${esc(st)}" data-status-uid="${esc(friend.id)}" style="width:10px;height:10px;border-width:2px;right:-2px;bottom:-2px"></span></div><div style="min-width:0;flex:1"><div style="display:flex;align-items:center;gap:6px;min-width:0"><span style="color:#949ba4;font-weight:700">@</span><b class="${nameFxClass(friend.name_effect)}" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#f2f3f5">${esc(dmName(friend))}</b></div><div style="font-size:12px;line-height:1.2;color:#b5bac1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(stLabel)}</div></div><button id="dmPinsBtn" type="button" class="xbtn" style="display:none;font-size:13px;width:auto;padding:0 10px" title="Gepinnte Nachrichten">📌 0</button><button id="dmCallBtn" class="dm-call-btn" type="button" title="Sprachanruf starten" aria-label="Sprachanruf starten"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg></button></div>`;
  const dmIn=$('dmInput'); if(dmIn) dmIn.placeholder='Nachricht an @'+(friend.username||dmName(friend));
  setTimeout(()=>{ const b=$("dmCallBtn"); if(b) b.onclick=()=>startCall(friend); const pb=$("dmPinsBtn"); if(pb) pb.onclick=()=>openPins('dm'); },0);
  const {data,error}=await sb.from('dm_messages').select('id,sender_id,receiver_id,content,created_at,edited_at,deleted,dm_reactions(emoji,user_id)').or(`and(sender_id.eq.${currentUser.id},receiver_id.eq.${friend.id}),and(sender_id.eq.${friend.id},receiver_id.eq.${currentUser.id})`).order('created_at',{ascending:true}).limit(100);
  const box=$("dmLog");
  if(error){ box.innerHTML=`<p class="muted">${esc(error.message)}</p>`; return; }
  const list=data||[];
  let out='', prev=null, lastDay=null;
  for(const m of list){
    const ts=new Date(m.created_at).getTime();
    const day=new Date(ts).toDateString();
    if(day!==lastDay){ out+=`<div class="date-sep"><span>${esc(discordDateSep(ts))}</span></div>`; lastDay=day; prev=null; }
    const item={ts, _authorKey:'u:'+m.sender_id};
    const grouped=shouldGroup(prev,item);
    out+=renderDmMsg(m,{grouped});
    prev=item;
  }
  const wasBottom = _dmForceBottom || isNearBottom(box, 80);
  const prevFromBottom = Math.max(0, box.scrollHeight - box.scrollTop - box.clientHeight);
  box.innerHTML=out || '<p class="muted">Noch keine DMs. Sag hallo!</p>';
  bindMsgActions(box,'dm');
  if(wasBottom) scrollLogToBottom('dmLog'); else box.scrollTop = Math.max(0, box.scrollHeight - box.clientHeight - prevFromBottom);
  _dmForceBottom = false;
  renderPinsBtn('dm');
}
let _dmLoadT=0,_dmLoadArg=null;
function loadDm(friend){ _dmLoadArg=friend||_dmLoadArg; if(_dmLoadArg?.id) ensureTypingDm(_dmLoadArg.id); clearTimeout(_dmLoadT); _dmLoadT=setTimeout(()=>{ const f=_dmLoadArg; _dmLoadT=0; loadDmNow(f); }, 150); }
async function sendDm(){
  if(!sbReady()||!currentUser||!dmFriend){ await uiAlert('Wähle zuerst einen Freund aus.'); return; }
  let v=$("dmInput").value.trim(); if(!v) return; v=applySlashCommand(v);
  const {error}=await sb.from('dm_messages').insert({sender_id:currentUser.id, receiver_id:dmFriend.id, content:applyReplyPrefix('dm', v).slice(0,500)});
  if(error){ await uiAlert(friendlyErr(error)); return; }
  $("dmInput").value=''; clearReply('dm'); loadDm(dmFriend);
}
$("dmAddBtn").onclick=()=>addFriend();
const _dmT=$("dmAddToggle"); if(_dmT) _dmT.onclick=()=>{ const b=$("dmAddBox"); if(b){ b.style.display=b.style.display==='none'?'block':'none'; if(b.style.display!=='none') searchDmUsers($("dmUserInput")?.value||''); } };
const _dmIn=$("dmUserInput"); if(_dmIn){ _dmIn.addEventListener('input',e=>{ clearTimeout(dmSuggestTimer); dmSuggestTimer=setTimeout(()=>searchDmUsers(e.target.value),220); }); _dmIn.addEventListener('focus',()=>searchDmUsers(_dmIn.value)); _dmIn.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); addFriend(); } }); }
const _dmAE=$("dmAddEveryone"); if(_dmAE) _dmAE.onclick=addEveryone;
$("dmForm").addEventListener('submit',e=>{ e.preventDefault(); sendDm(); });

function subscribeDm(){
  if(!sb||dmSub||!currentUser) return;
  dmSub = sb.channel('dm-'+currentUser.id)
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_messages',filter:`receiver_id=eq.${currentUser.id}`}, payload=>{ if(dmFriend && payload.new?.sender_id===dmFriend.id) loadDm(dmFriend); loadFriends(); })
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_messages',filter:`sender_id=eq.${currentUser.id}`}, payload=>{ if(dmFriend && payload.new?.receiver_id===dmFriend.id) loadDm(dmFriend); })
    .on('postgres_changes',{event:'*',schema:'public',table:'dm_reactions'}, ()=>{ if(dmFriend) loadDm(dmFriend); })
    .subscribe();
}

const _refreshAuthOrig = refreshAuth;
refreshAuth = async function(){ await _refreshAuthOrig(); if(currentUser){ subscribeDm(); loadFriends(); subscribeCallInbox(); initPresence(); ensureTypingGlobal(); } else { unsubscribeCallInbox(); teardownPresence(); } };
setTimeout(()=>{ if(currentUser){ subscribeDm(); loadFriends(); subscribeCallInbox(); initPresence(); } }, 1200);


// ---- Presence / Status (Discord-like) ----
let presenceCh=null, presenceState={}, myStatus=localStorage.getItem('gs_status')||'online';
let myCustomStatus=localStorage.getItem('gs_custom_status')||'';
let lastSeenMap=JSON.parse(localStorage.getItem('gs_last_seen')||'{}');
let _idleTimer=null, _isAutoIdle=false;
const STATUS_LABELS={online:'Online',idle:'Abwesend',dnd:'Bitte nicht stören',offline:'Offline'};
function saveLastSeen(){ try{ localStorage.setItem('gs_last_seen', JSON.stringify(lastSeenMap)); }catch(e){} }
function setMyStatus(s, manual=true){ if(!STATUS_LABELS[s]) s='online'; myStatus=s; if(manual) localStorage.setItem('gs_status', s); _isAutoIdle=false; syncPresence(); renderSettings(); updateOwnStatusUI(); }
function getUserStatus(uid){ if(!uid) return 'offline'; if(currentUser && uid===currentUser.id) return myStatus==='invisible'?'offline':myStatus; const entries=presenceState[uid]||presenceState[String(uid)]||[]; const p=entries[0]; return (p?.status)||'offline'; }
function getUserCustomStatus(uid){ if(!uid) return ''; if(currentUser && uid===currentUser.id) return myCustomStatus||''; const entries=presenceState[uid]||presenceState[String(uid)]||[]; const p=entries[0]; return (p?.custom_status||p?.customStatus||''); }
function getUserLastSeen(uid){ const st=getUserStatus(uid); if(st!=='offline') return null; const t=lastSeenMap[uid]; return t?Number(t):null; }
function fmtLastSeen(ts){ if(!ts) return 'Zuletzt online – unbekannt'; const diff=Date.now()-ts; const m=Math.floor(diff/60000), h=Math.floor(diff/3600000), d=Math.floor(diff/86400000); if(m<1) return 'Zuletzt online – gerade eben'; if(m<60) return `Zuletzt online – vor ${m} Min.`; if(h<24) return `Zuletzt online – vor ${h} Std.`; if(d<7) return `Zuletzt online – vor ${d} Tag${d===1?'':'en'}`; return 'Zuletzt online – '+new Date(ts).toLocaleDateString('de-DE'); }
function statusDotHtml(uid, cls='status-dot'){ const st=getUserStatus(uid); return `<span class="${cls} st-${esc(st)}" title="${esc(STATUS_LABELS[st]||'Offline')}"></span>`; }
function updateOwnStatusUI(){ document.querySelectorAll('[data-own-status-dot]').forEach(el=>{ const st=myStatus; el.className=el.className.replace(/\bst-\w+/g,'')+' st-'+st; el.title=STATUS_LABELS[st]||st; }); }
function syncPresence(){ if(!presenceCh||!currentUser) return; try{ presenceCh.track({user_id:currentUser.id, status:myStatus, custom_status:myCustomStatus||'', last_active_at:Date.now()}); }catch(e){} }
function initPresence(){
  if(!sb||!currentUser||presenceCh) return;
  presenceCh = sb.channel('online-users', { config:{ presence:{ key: currentUser.id } } });
  presenceCh.on('presence', {event:'sync'}, ()=>{
    const state = presenceCh.presenceState();
    const next={};
    for(const k of Object.keys(state)){ const arr=state[k]||[]; const p=arr[0]||{}; const uid=p.user_id||k; next[uid]=arr; }
    // detect leaves for last seen
    for(const uid of Object.keys(presenceState)){ if(!next[uid]){ lastSeenMap[uid]=Date.now(); } }
    presenceState=next;
    saveLastSeen();
    renderPresenceDots();
  });
  presenceCh.subscribe(async (status)=>{ if(status==='SUBSCRIBED'){ syncPresence(); } });
  resetIdleTimer();
  ['mousemove','keydown','mousedown','touchstart','scroll'].forEach(ev=>document.addEventListener(ev, resetIdleTimer, {passive:true}));
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden) return; resetIdleTimer(); });
}
function teardownPresence(){ if(presenceCh){ try{ sb.removeChannel(presenceCh); }catch(e){} presenceCh=null; } presenceState={}; }
function resetIdleTimer(){
  if(_idleTimer) clearTimeout(_idleTimer);
  if(_isAutoIdle && myStatus==='idle'){ myStatus=localStorage.getItem('gs_status')||'online'; if(myStatus==='idle') myStatus='online'; _isAutoIdle=false; syncPresence(); renderSettings(); updateOwnStatusUI(); }
  _idleTimer=setTimeout(()=>{ const base=localStorage.getItem('gs_status')||'online'; if(base==='online' && myStatus==='online'){ myStatus='idle'; _isAutoIdle=true; syncPresence(); renderSettings(); updateOwnStatusUI(); } }, 5*60*1000);
}
let _presenceRenderT=0;
function renderPresenceDots(){
  clearTimeout(_presenceRenderT);
  _presenceRenderT=setTimeout(()=>{
    document.querySelectorAll('[data-status-uid]').forEach(el=>{ const uid=el.getAttribute('data-status-uid'); const st=getUserStatus(uid); el.className=el.className.replace(/\bst-\w+/g,'')+' st-'+st; el.title=STATUS_LABELS[st]||st; });
    try{ if($('dlgChat')?.open && $('chatDmPane')?.style.display!=='none') renderDmFriends(); }catch(e){}
  }, 200);
}

// ---- Calls (WebRTC audio via Supabase Realtime signaling) ----
let callInbox=null, callPeerChannel=null, callPc=null, callLocalStream=null, callRemoteStream=null;
let callState='idle'; // idle|calling|ringing|active
let callPeer=null; // {id, username, display_name, avatar_url}
let callDir=null; // 'out'|'in'
let callStartAt=0, callTimerIv=null, callRingTimeout=null, callMuted=false, callDeafened=false;
let callIceBuffer=[];
const CALL_ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun2.l.google.com:19302','stun:global.stun.twilio.com:3478']}];

function callDisplayName(p){ return p?.display_name || p?.username || 'Player'; }
function callSetUI(){
  const ov=$('callOverlay'), bar=$('callBar');
  const inOverlay = callState==='calling' || callState==='ringing';
  if(ov){
    ov.dataset.state=callState;
    ov.classList.toggle('show', inOverlay);
    ov.style.display=inOverlay?'flex':'none';
    ov.classList.toggle('is-ringing', inOverlay);
    ov.classList.toggle('is-incoming', callState==='ringing');
    ov.setAttribute('aria-hidden',inOverlay?'false':'true');
  }
  if(bar){ const show = callState==='active'; bar.classList.toggle('show', show); bar.style.display=show?'flex':'none'; }
  const name = callDisplayName(callPeer);
  if($('callName')) $('callName').textContent = name;
  if($('callBarName')) $('callBarName').textContent = name;
  if($('callSub')) $('callSub').textContent = callState==='ringing' ? 'Eingehender Sprachanruf' : 'Sprachanruf';
  if($('callStatus')) $('callStatus').textContent = callState==='calling' ? 'Klingelt…' : callState==='ringing' ? 'Eingehender Anruf…' : callState==='active' ? 'Sprachverbindung aktiv' : '';
  if($('callBarStatusText')) $('callBarStatusText').textContent = callDeafened ? 'Tonausgabe deaktiviert' : 'Sprachverbindung';
  const av=$('callAvatar');
  if(av){
    const url=callPeer?.avatar_url||'';
    av.style.backgroundImage = url ? `url('${safeCssUrl(url)}')` : '';
    av.textContent = url ? '' : (name[0]||'P').toUpperCase();
  }
  const actions=$('callActions');
  if(actions){
    if(callState==='calling') actions.innerHTML=`<button type="button" class="call-round call-round-decline" id="callCancelBtn" title="Abbrechen" aria-label="Abbrechen"><svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M21 15.46l-5.27-.61-2.52 2.52a15.045 15.045 0 0 1-6.59-6.59l2.53-2.53L8.54 3H3.03C2.45 13.18 10.82 21.55 21 20.97v-5.51z"/></svg></button><div class="call-action-label">Abbrechen</div>`;
    else if(callState==='ringing') actions.innerHTML=`<div class="call-action-wrap"><button type="button" class="call-round call-round-decline" id="callDeclineBtn" title="Ablehnen" aria-label="Ablehnen"><svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M21 15.46l-5.27-.61-2.52 2.52a15.045 15.045 0 0 1-6.59-6.59l2.53-2.53L8.54 3H3.03C2.45 13.18 10.82 21.55 21 20.97v-5.51z"/></svg></button><div class="call-action-label">Ablehnen</div></div><div class="call-action-wrap"><button type="button" class="call-round call-round-accept" id="callAcceptBtn" title="Annehmen" aria-label="Annehmen"><svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg></button><div class="call-action-label">Annehmen</div></div>`;
    else actions.innerHTML='';
    $('callCancelBtn')?.addEventListener('click', ()=>hangupCall('cancelled'));
    $('callAcceptBtn')?.addEventListener('click', acceptCall);
    $('callDeclineBtn')?.addEventListener('click', ()=>hangupCall('declined'));
  }
  const muteBtn=$('callMuteBtn');
  const micEffective = callMuted || callDeafened;
  if(muteBtn){ muteBtn.classList.toggle('on', micEffective); muteBtn.title = micEffective ? 'Stummschaltung aufheben' : 'Stummschalten'; muteBtn.setAttribute('aria-label', muteBtn.title); muteBtn.innerHTML = micEffective
    ? '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M19 11v1c0 .6-.1 1.2-.3 1.7l1.5 1.5c.5-.9.8-2 .8-3.2v-1h-2Zm-7 5c.3 0 .6 0 .9-.1l-1.4-1.4c-.2 0-.3.1-.5.1-2.8 0-5-2.2-5-5v-1H4v1c0 3.5 2.6 6.4 6 6.9V20H8v2h8v-2h-2v-2.1c.5-.1 1-.2 1.5-.4l-1.5-1.5c-.3.1-.7.1-1 .1v-.1Zm5-5V5c0-2.8-2.2-5-5-5S7 2.2 7 5v.2l10 10V11ZM2.4 2.4 1 3.8l5 5V11c0 3.3 2.7 6 6 6 .3 0 .7 0 1-.1l1.6 1.6c-.8.3-1.7.5-2.6.5-3.9 0-7-3.1-7-7v-1h-2v1c0 4.6 3.4 8.4 7.9 8.9V22H8v2h8v-2h-3v-1.1c1.1-.1 2.1-.4 3-.9l3.6 3.6 1.4-1.4L2.4 2.4Z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Z"/><path d="M19 11v1a7 7 0 0 1-14 0v-1h2v1a5 5 0 1 0 10 0v-1h2Z"/><path d="M11 19.95V22H8v2h8v-2h-3v-2.05A7.002 7.002 0 0 0 19 13v-1h-2v1a5 5 0 0 1-10 0v-1H5v1a7.002 7.002 0 0 0 6 6.95Z"/></svg>'; }
  const defBtn=$('callDeafenBtn');
  if(defBtn){ defBtn.classList.toggle('on', callDeafened); defBtn.title = callDeafened ? 'Ton aktivieren' : 'Ton deaktivieren'; defBtn.setAttribute('aria-label', defBtn.title); defBtn.innerHTML = callDeafened
    ? '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 1a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5v0a7 7 0 1 1 14 0v0h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a3 3 0 0 0 3-3v-5a9 9 0 0 0-9-9Z"/><path d="M3.51 3.51 2.1 4.92l16.97 16.97 1.41-1.41L3.51 3.51Z"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 1a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5a7 7 0 1 1 14 0h-2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1a3 3 0 0 0 3-3v-5a9 9 0 0 0-9-9Z"/></svg>'; }
}
function callFmtTime(ms){ const s=Math.max(0,Math.floor(ms/1000)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function startCallTimer(){ stopCallTimer(); callStartAt=Date.now(); const tick=()=>{ const el=$('callBarTime'); if(el) el.textContent=callFmtTime(Date.now()-callStartAt); }; tick(); callTimerIv=setInterval(tick,1000); }
function stopCallTimer(){ if(callTimerIv){ clearInterval(callTimerIv); callTimerIv=null; } const el=$('callBarTime'); if(el) el.textContent='00:00'; }
function stopRingTimeout(){ if(callRingTimeout){ clearTimeout(callRingTimeout); callRingTimeout=null; } }
async function ensureCallPeerChannel(peerId){
  if(callPeerChannel && callPeerChannel._callPeerId===peerId && callPeerChannel._subscribed) return callPeerChannel;
  if(callPeerChannel){ try{ await sb.removeChannel(callPeerChannel); }catch(e){} callPeerChannel=null; }
  const ch = sb.channel('calls:'+peerId, {config:{broadcast:{self:false}}});
  ch._callPeerId=peerId; ch._subscribed=false;
  const status = await new Promise((resolve)=>{
    let done=false;
    ch.subscribe((st)=>{ if(done) return; if(st==='SUBSCRIBED'){ done=true; ch._subscribed=true; resolve(st); } else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED'){ done=true; resolve(st); } });
    setTimeout(()=>{ if(!done){ done=true; resolve('TIMEOUT'); } }, 6000);
  });
  if(status!=='SUBSCRIBED') console.warn('Call peer channel status:', status);
  callPeerChannel=ch;
  return ch;
}
async function sendCallSignal(peerId, event, payload){
  if(!sbReady()||!currentUser) return false;
  try{
    const ch = await ensureCallPeerChannel(peerId);
    const res = await ch.send({type:'broadcast', event, payload:{...payload, from: currentUser.id, fromName: profile?.display_name||profile?.username||'Player', fromAvatar: profile?.avatar_url||'', fromUsername: profile?.username||''}});
    if(res !== 'ok') console.warn('call signal not ok', event, res);
    return res === 'ok' || res === true;
  }catch(e){ console.error('call signal failed', e); return false; }
}
function cleanupCall(sendHangup=false, reason=''){
  stopRingTimeout(); stopCallTimer();
  try{ callPc?.close(); }catch(e){}
  callPc=null;
  try{ callLocalStream?.getTracks()?.forEach(t=>t.stop()); }catch(e){}
  callLocalStream=null;
  callRemoteStream=null;
  const ra=$('callRemoteAudio'); if(ra){ try{ ra.srcObject=null; }catch(e){} }
  if(sendHangup && callPeer?.id){
    const ev = (reason==='declined' || reason==='cancelled' || reason==='busy') ? reason : 'hangup';
    sendCallSignal(callPeer.id, ev, {reason});
  }
  if(callPeerChannel){ const ch=callPeerChannel; callPeerChannel=null; try{ sb.removeChannel(ch); }catch(e){} }
  callState='idle'; callPeer=null; callDir=null; callMuted=false; callDeafened=false; callIceBuffer=[]; window._pendingCallOffer=null;
  const ra2=$('callRemoteAudio'); if(ra2) ra2.muted=false;
  callSetUI();
}
function createPc(peerId){
  const pc = new RTCPeerConnection({iceServers: CALL_ICE});
  pc.onicecandidate = (e)=>{ if(e.candidate) sendCallSignal(peerId,'ice',{candidate:e.candidate.toJSON?e.candidate.toJSON():e.candidate}); };
  pc.ontrack = (e)=>{ const ra=$('callRemoteAudio'); if(!ra) return; callRemoteStream=e.streams?.[0]||callRemoteStream||new MediaStream(); if(!e.streams?.[0]){ try{ callRemoteStream.addTrack(e.track); }catch(_){} } ra.srcObject=callRemoteStream; ra.play?.().catch(()=>{}); };
  pc.onconnectionstatechange = ()=>{ if(['failed','closed'].includes(pc.connectionState) && callState!=='idle'){ cleanupCall(false); } };
  return pc;
}
async function startCall(friend){
  if(!sbReady()||!currentUser){ await uiAlert('Bitte zuerst einloggen.'); return; }
  if(!friend?.id) return;
  if(callState!=='idle'){ await uiAlert('Es läuft bereits ein Anruf.'); return; }
  if(friend.id===currentUser.id) return;
  callPeer={id:friend.id, username:friend.username, display_name:friend.display_name, avatar_url:friend.avatar_url};
  callDir='out'; callState='calling'; callMuted=false; callSetUI();
  try{
    callLocalStream = await navigator.mediaDevices.getUserMedia({audio:true});
  }catch(e){ cleanupCall(false); await uiAlert('Mikrofon-Zugriff fehlgeschlagen. Bitte Berechtigung erlauben.'); return; }
  callPc = createPc(friend.id);
  callLocalStream.getTracks().forEach(t=>callPc.addTrack(t, callLocalStream));
  try{
    const offer = await callPc.createOffer({offerToReceiveAudio:true});
    await callPc.setLocalDescription(offer);
    const ok = await sendCallSignal(friend.id,'offer',{sdp: offer.sdp, type: offer.type, fromName: profile?.display_name||profile?.username||'Player', fromAvatar: profile?.avatar_url||'', fromUsername: profile?.username||''});
    if(!ok) throw new Error('Signal fehlgeschlagen');
  }catch(e){ console.error(e); cleanupCall(false); await uiAlert('Anruf konnte nicht gestartet werden.'); return; }
  stopRingTimeout();
  callRingTimeout=setTimeout(()=>{ if(callState==='calling'){ hangupCall('timeout'); uiAlert('Keine Antwort.'); } }, 30000);
}
async function acceptCall(){
  if(callState!=='ringing' || !callPeer?.id) return;
  stopRingTimeout();
  try{
    callLocalStream = await navigator.mediaDevices.getUserMedia({audio:true});
  }catch(e){ await uiAlert('Mikrofon-Zugriff fehlgeschlagen.'); hangupCall('mic-denied'); return; }
  if(!callPc) callPc = createPc(callPeer.id);
  callLocalStream.getTracks().forEach(t=>callPc.addTrack(t, callLocalStream));
  try{
    if(callPc.remoteDescription==null && window._pendingCallOffer && window._pendingCallOffer.from===callPeer.id){
      await callPc.setRemoteDescription(new RTCSessionDescription(window._pendingCallOffer.sdp));
      window._pendingCallOffer=null;
    }
    const answer = await callPc.createAnswer();
    await callPc.setLocalDescription(answer);
    await sendCallSignal(callPeer.id,'answer',{sdp: answer.sdp, type: answer.type});
    for(const c of callIceBuffer.splice(0)){ try{ await callPc.addIceCandidate(new RTCIceCandidate(c)); }catch(e){} }
    callState='active'; callSetUI(); startCallTimer();
    const ra=$('callRemoteAudio'); if(ra) ra.play?.().catch(()=>{});
  }catch(e){ console.error(e); cleanupCall(true,'accept-failed'); await uiAlert('Anruf konnte nicht angenommen werden.'); }
}
async function hangupCall(reason='hangup'){
  if(callState==='idle') return;
  const peerId=callPeer?.id;
  cleanupCall(true, reason);
}
async function handleCallSignal(event, payload){
  const from = payload?.from;
  if(!from || (currentUser && from===currentUser.id)) return;
  if(event==='offer'){
    if(callState!=='idle'){
      // busy
      await sendCallSignal(from,'busy',{});
      return;
    }
    callPeer={id:from, username:payload.fromUsername||'', display_name:payload.fromName||'Anruf', avatar_url:payload.fromAvatar||''};
    callDir='in'; callState='ringing'; callMuted=false;
    window._pendingCallOffer={from, sdp:{type:payload.type, sdp:payload.sdp}};
    callPc = createPc(from);
    callSetUI();
    stopRingTimeout();
    callRingTimeout=setTimeout(()=>{ if(callState==='ringing'){ hangupCall('timeout'); } }, 35000);
  } else if(event==='answer'){
    if(callState!=='calling' || !callPc || from!==callPeer?.id) return;
    try{
      await callPc.setRemoteDescription(new RTCSessionDescription({type:payload.type, sdp:payload.sdp}));
      for(const c of callIceBuffer.splice(0)){ try{ await callPc.addIceCandidate(new RTCIceCandidate(c)); }catch(e){} }
      callState='active'; callSetUI(); startCallTimer(); stopRingTimeout();
      const ra=$('callRemoteAudio'); if(ra) ra.play?.().catch(()=>{});
    }catch(e){ console.error(e); cleanupCall(true,'answer-failed'); }
  } else if(event==='ice'){
    if(from!==callPeer?.id || !payload?.candidate) return;
    if(!callPc || !callPc.remoteDescription){ callIceBuffer.push(payload.candidate); return; }
    try{ await callPc.addIceCandidate(new RTCIceCandidate(payload.candidate)); }catch(e){ console.warn('ICE add failed', e); }
  } else if(event==='hangup' || event==='busy' || event==='declined' || event==='cancelled'){
    if(from!==callPeer?.id && callState!=='idle') return;
    if(event==='busy') await uiAlert('Nutzer ist gerade beschäftigt.');
    if(event==='declined') { /* silent */ }
    cleanupCall(false);
  }
}
function subscribeCallInbox(){
  if(!sb||!currentUser) return;
  if(callInbox?._subscribed && callInbox?._uid===currentUser.id) return;
  if(callInbox){ try{ sb.removeChannel(callInbox); }catch(e){} callInbox=null; }
  const ch = sb.channel('calls:'+currentUser.id, {config:{broadcast:{self:false}}});
  ch._uid = currentUser.id; ch._subscribed=false;
  ch
    .on('broadcast',{event:'offer'}, ({payload})=>handleCallSignal('offer',payload))
    .on('broadcast',{event:'answer'}, ({payload})=>handleCallSignal('answer',payload))
    .on('broadcast',{event:'ice'}, ({payload})=>handleCallSignal('ice',payload))
    .on('broadcast',{event:'hangup'}, ({payload})=>handleCallSignal('hangup',payload))
    .on('broadcast',{event:'busy'}, ({payload})=>handleCallSignal('busy',payload))
    .on('broadcast',{event:'declined'}, ({payload})=>handleCallSignal('declined',payload))
    .on('broadcast',{event:'cancelled'}, ({payload})=>handleCallSignal('cancelled',payload))
    .subscribe((status)=>{
      if(status==='SUBSCRIBED'){ ch._subscribed=true; console.log('[call] inbox ready'); }
      else if(status==='CHANNEL_ERROR' || status==='TIMED_OUT'){
        console.warn('[call] inbox status', status);
        if(callInbox===ch){ ch._subscribed=false; }
      }
    });
  callInbox = ch;
}
function unsubscribeCallInbox(){
  if(callInbox){ try{ sb.removeChannel(callInbox); }catch(e){} callInbox=null; }
  if(callState!=='idle') cleanupCall(false);
}
$('callHangupBtn')?.addEventListener('click', ()=>hangupCall('hangup'));
$('callMuteBtn')?.addEventListener('click', ()=>{
  if(!callLocalStream) return;
  if(callDeafened){ callDeafened=false; const ra=$('callRemoteAudio'); if(ra) ra.muted=false; }
  callMuted=!callMuted;
  callLocalStream.getAudioTracks().forEach(t=>t.enabled=!callMuted);
  callSetUI();
});
$('callDeafenBtn')?.addEventListener('click', ()=>{
  callDeafened=!callDeafened;
  const ra=$('callRemoteAudio'); if(ra) ra.muted=callDeafened;
  if(callLocalStream){
    if(callDeafened){ callLocalStream.getAudioTracks().forEach(t=>t.enabled=false); }
    else { callLocalStream.getAudioTracks().forEach(t=>t.enabled=!callMuted); }
  }
  callSetUI();
});
window.startCall = startCall;

// ---- Voice messages ----
let mediaRec=null, voiceChunks=[], voiceStream=null, voiceTarget=null, voiceTimerIv=null, voiceStartAt=0, voiceBlob=null;
function voiceEls(target){
  if(target==='dm') return {bar:$('dmVoiceBar'), status:document.querySelector('.dm-voice-status'), timer:document.querySelector('.dm-voice-timer'), dot:document.querySelector('#dmVoiceBar .voice-dot'), cancel:$('dmVoiceCancel'), send:$('dmVoiceSend'), mic:$('dmMicBtn')};
  return {bar:$('voiceBar'), status:$('voiceStatus'), timer:$('voiceTimer'), dot:$('voiceRecDot'), cancel:$('voiceCancel'), send:$('voiceSend'), mic:$('micBtn')};
}
function fmtVoiceTime(ms){ const s=Math.floor(ms/1000); return Math.floor(s/60)+':' + String(s%60).padStart(2,'0'); }
function setVoiceUI(target, state){ // state: idle|recording|preview|sending
  ['chat','dm'].forEach(t=>{
    const e=voiceEls(t); if(!e.bar) return;
    const on = (target===t && state!=='idle');
    e.bar.style.display = on ? 'flex' : 'none';
    if(e.mic) e.mic.classList.toggle('recording', target===t && state==='recording');
    if(on){
      if(e.status) e.status.textContent = state==='recording'?'Aufnahme...' : state==='preview'?'Aufnahme bereit' : 'Sende...';
      if(e.dot) e.dot.style.animationPlayState = state==='recording' ? 'running' : 'paused';
      if(e.send) e.send.disabled = state==='sending';
      if(e.cancel) e.cancel.disabled = state==='sending';
    }
  });
}
function stopVoiceTracks(){ try{ voiceStream?.getTracks()?.forEach(t=>t.stop()); }catch(e){} voiceStream=null; }
function clearVoiceTimer(){ if(voiceTimerIv){ clearInterval(voiceTimerIv); voiceTimerIv=null; } }
function resetVoice(){ clearVoiceTimer(); stopVoiceTracks(); mediaRec=null; voiceChunks=[]; voiceBlob=null; const t=voiceTarget; voiceTarget=null; if(t) setVoiceUI(t,'idle'); else { setVoiceUI('chat','idle'); setVoiceUI('dm','idle'); } }
async function startVoice(target){
  if(!sbReady()||!currentUser){ await uiAlert('Bitte zuerst einloggen.'); return; }
  if(target==='dm' && !dmFriend){ await uiAlert('Wähle zuerst einen Freund aus.'); return; }
  if(mediaRec && mediaRec.state==='recording'){ // stop -> preview
    try{ mediaRec.stop(); }catch(e){} return;
  }
  if(voiceTarget && voiceTarget!==target) resetVoice();
  if(!navigator.mediaDevices?.getUserMedia){ await uiAlert('Sprachnachrichten werden von diesem Browser nicht unterstützt.'); return; }
  try{
    voiceStream = await navigator.mediaDevices.getUserMedia({audio:true});
    voiceChunks=[]; voiceBlob=null; voiceTarget=target;
    const mime = ['audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus','audio/mp4'].find(m=>window.MediaRecorder?.isTypeSupported?.(m)) || '';
    mediaRec = mime ? new MediaRecorder(voiceStream,{mimeType:mime}) : new MediaRecorder(voiceStream);
    mediaRec.ondataavailable = e=>{ if(e.data && e.data.size>0) voiceChunks.push(e.data); };
    mediaRec.onstop = ()=>{
      clearVoiceTimer(); stopVoiceTracks();
      const type = mediaRec?.mimeType || 'audio/webm';
      voiceBlob = new Blob(voiceChunks,{type});
      setVoiceUI(target,'preview');
      const e=voiceEls(target); if(e.timer) e.timer.textContent = fmtVoiceTime(Date.now()-voiceStartAt);
    };
    mediaRec.start();
    voiceStartAt=Date.now();
    setVoiceUI(target,'recording');
    const e=voiceEls(target); if(e.timer) e.timer.textContent='0:00';
    clearVoiceTimer(); voiceTimerIv=setInterval(()=>{ const e2=voiceEls(target); if(e2.timer) e2.timer.textContent=fmtVoiceTime(Date.now()-voiceStartAt); if(Date.now()-voiceStartAt>120000){ try{mediaRec?.stop()}catch(e){} } }, 250);
  }catch(e){ console.error(e); resetVoice(); await uiAlert('Mikrofon-Zugriff fehlgeschlagen.'); }
}
async function sendVoice(){
  if(!voiceBlob || !voiceTarget || !sbReady() || !currentUser) return;
  const target=voiceTarget;
  if(target==='dm' && !dmFriend){ await uiAlert('Wähle zuerst einen Freund aus.'); return; }
  setVoiceUI(target,'sending');
  try{
    const ext = (voiceBlob.type.split('/')[1]||'webm').split(';')[0].replace('mp4','m4a');
    const file = new File([voiceBlob], `voice-${Date.now()}.${ext}`, {type: voiceBlob.type || 'audio/webm'});
    const url = await uploadAsset(file,'voice');
    if(!url){ throw new Error('Upload fehlgeschlagen'); }
    if(target==='dm'){
      const {error}=await sb.from('dm_messages').insert({sender_id:currentUser.id, receiver_id:dmFriend.id, content:url});
      if(error) throw error;
      resetVoice(); loadDm(dmFriend);
    } else {
      const {error}=await sb.from('messages').insert({user_id:currentUser.id, content:url, win_amount:null, win_mult:null});
      if(error) throw error;
      resetVoice(); $("chatInput").value=""; loadChat();
    }
  }catch(e){ console.error(e); setVoiceUI(target,'preview'); await uiAlert(e.message||'Sprachnachricht konnte nicht gesendet werden.'); }
}
function cancelVoice(){ if(mediaRec && mediaRec.state==='recording'){ try{mediaRec.stop();}catch(e){} } resetVoice(); }
const _mic=$('micBtn'); if(_mic) _mic.onclick=()=>startVoice('chat');
const _dmMic=$('dmMicBtn'); if(_dmMic) _dmMic.onclick=()=>startVoice('dm');
const dmEmojiBtn=$('dmEmojiBtn'); if(dmEmojiBtn) dmEmojiBtn.onclick=(e)=>openEmojiPicker(e,'input',null,'dmInput');
const dmAttachBtn=$('dmAttachBtn'), dmFileInput=$('dmFileInput');
if(dmAttachBtn && dmFileInput){
  dmAttachBtn.onclick=()=>dmFileInput.click();
  dmFileInput.onchange=async()=>{ const f=dmFileInput.files?.[0]; dmFileInput.value=''; if(!f||!dmFriend) return; const url=await uploadAsset(f,'chat'); if(url){ const {error}=await sb.from('dm_messages').insert({sender_id:currentUser.id, receiver_id:dmFriend.id, content:url.slice(0,500)}); if(!error){ loadDm(dmFriend); } else await uiAlert(friendlyErr(error)); } };
}
const _vc=$('voiceCancel'); if(_vc) _vc.onclick=cancelVoice;
const _vs=$('voiceSend'); if(_vs) _vs.onclick=sendVoice;
const _dvc=$('dmVoiceCancel'); if(_dvc) _dvc.onclick=cancelVoice;
const _dvs=$('dmVoiceSend'); if(_dvs) _dvs.onclick=sendVoice;

// ---- KLIPY GIFs ----
let gifTimer=null, selectedGif=null, gifMode='trending';
function gifUrl(u){ if(!u) return ""; return /^https?:\/\//i.test(u)?u:"https://"+u.replace(/^\/+/,""); }
function pickGifUrl(item){
  const f=item?.file||item?.media_formats||{};
  const tryObj=o=>o?.gif?.url||o?.webp?.url||o?.url||o;
  const candidates=[f.sm, f.xs, f.md, f.tinygif, f.gif, f.nanogif, f.hd, f];
  for(const c of candidates){ const u=typeof c==="string"?c:tryObj(c); if(typeof u==="string" && u) return gifUrl(u); }
  return "";
}
function setGifPreview(url){
  selectedGif=url||null;
  const p=$("gifPreview"), img=$("gifPreviewImg");
  if(!p||!img) return;
  if(url){ img.src=url; p.style.display="block"; }
  else { img.removeAttribute("src"); p.style.display="none"; }
  document.querySelectorAll("#gifResults img[data-gif]").forEach(i=>i.classList.toggle("selected", i.dataset.gif===url));
}
function setGifTitle(t){ const el=$("gifTitle"); if(el) el.textContent=t||""; }
function setActiveGifCat(q){
  document.querySelectorAll(".gif-cat").forEach(b=>b.classList.toggle("on", b.dataset.q===q));
}
async function renderGifItems(list, emptyMsg){
  const box=$("gifResults"); if(!box) return;
  const items=(Array.isArray(list)?list:[]).map(pickGifUrl).filter(Boolean);
  box.innerHTML=items.length?items.map(u=>`<img src="${esc(u)}" data-gif="${esc(u)}" alt="gif" loading="lazy" draggable="false">`).join(""):`<p class="muted">${esc(emptyMsg||"Keine GIFs gefunden.")}</p>`;
  box.querySelectorAll("img[data-gif]").forEach(img=>img.onclick=()=>{ setGifPreview(img.dataset.gif); });
}
async function fetchKlipy(path, params={}){
  if(!sbReady()) throw new Error('Supabase nicht bereit.');
  const { data, error } = await sb.functions.invoke('klipy-gifs', { body: { path, params } });
  if(error) throw error;
  return Array.isArray(data?.items) ? data.items : [];
}
async function loadTrendingGifs(){
  const box=$("gifResults"); if(!box) return;
  if(!sbReady()){ box.innerHTML='<p class="muted">Bitte einloggen, um GIFs zu nutzen.</p>'; return; }
  box.innerHTML='<p class="muted">Lade Trending...</p>'; setGifPreview(null);
  setGifTitle("Trending GIFs"); setActiveGifCat("__trending__"); gifMode='trending';
  try{
    let list=[];
    try{ list=await fetchKlipy('/gifs/trending'); }catch(e){ list=[]; }
    if(!Array.isArray(list) || !list.length){
      try{ list=await fetchKlipy('/gifs/search',{q:'trending'}); }catch(e){ list=[]; }
    }
    await renderGifItems(list, "Keine Trending GIFs gefunden.");
  }catch(e){ console.error(e); box.innerHTML='<p class="muted">GIFs konnten nicht geladen werden.</p>'; }
}
async function searchGifs(q){
  const box=$("gifResults"); if(!box) return;
  if(!sbReady()){ box.innerHTML='<p class="muted">Bitte einloggen, um GIFs zu nutzen.</p>'; return; }
  q=(q||"").trim();
  if(!q){ await loadTrendingGifs(); return; }
  box.innerHTML='<p class="muted">Suche...</p>'; setGifPreview(null);
  setGifTitle(`Ergebnisse für "${q}"`); setActiveGifCat(null); gifMode='search';
  try{
    const list=await fetchKlipy('/gifs/search',{q});
    await renderGifItems(list, "Keine GIFs gefunden.");
  }catch(e){ console.error(e); box.innerHTML='<p class="muted">GIF-Suche fehlgeschlagen.</p>'; }
}
async function loadGifCategory(q,label){
  const box=$("gifResults"); if(!box) return;
  if(!sbReady()){ box.innerHTML='<p class="muted">Bitte einloggen, um GIFs zu nutzen.</p>'; return; }
  $("gifSearch").value="";
  setGifTitle(label||q); setActiveGifCat(q); gifMode='cat';
  box.innerHTML='<p class="muted">Lade...</p>'; setGifPreview(null);
  try{
    if(q==='__trending__'){ await loadTrendingGifs(); return; }
    const list=await fetchKlipy('/gifs/search',{q});
    await renderGifItems(list, "Keine GIFs gefunden.");
  }catch(e){ console.error(e); box.innerHTML='<p class="muted">GIFs konnten nicht geladen werden.</p>'; }
}
$("gifBtn").onclick=()=>{ const p=$("gifPanel"); p.style.display=p.style.display==="none"?"block":"none"; if(p.style.display==="block"){ $("gifSearch").focus(); if(!$("gifResults").children.length) loadTrendingGifs(); } else { setGifPreview(null); } };
const chatEmojiBtn=$('chatEmojiBtn'); if(chatEmojiBtn) chatEmojiBtn.onclick=(e)=>openEmojiPicker(e,'input',null,'chatInput');
const chatAttachBtn=$('chatAttachBtn'), chatFileInput=$('chatFileInput');
if(chatAttachBtn && chatFileInput){
  chatAttachBtn.onclick=()=>chatFileInput.click();
  chatFileInput.onchange=async()=>{ const f=chatFileInput.files?.[0]; chatFileInput.value=''; if(!f) return; const url=await uploadAsset(f,'chat'); if(url) await sendChat(url,null); };
}
$("gifClose").onclick=()=>{ $("gifPanel").style.display="none"; setGifPreview(null); };
$("gifSearch").addEventListener("input",e=>{ clearTimeout(gifTimer); const v=e.target.value; gifTimer=setTimeout(()=>{ if(!v.trim()) loadTrendingGifs(); else searchGifs(v); },350); });
$("gifPreviewSend").onclick=()=>{ if(selectedGif){ sendChat(selectedGif,null); $("gifPanel").style.display="none"; setGifPreview(null); $("gifSearch").value=""; $("gifResults").innerHTML=""; setGifTitle("Trending GIFs"); setActiveGifCat("__trending__"); } };
$("gifPreviewCancel").onclick=()=>setGifPreview(null);
document.querySelectorAll(".gif-cat").forEach(btn=>btn.onclick=()=>loadGifCategory(btn.dataset.q, btn.textContent.trim()));


// ---- Playtime ----
let _ptLast=Date.now();
setInterval(()=>{ const now=Date.now(); const dt=now-_ptLast; _ptLast=now; if(!document.hidden && dt>0 && dt<60000){ S.stats.playtimeMs=(S.stats.playtimeMs||0)+dt; } }, 10000);
setInterval(()=>{ if(S.stats.playtimeMs) save(); }, 60000);
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ save(); syncProfileSilent(); } _ptLast=Date.now(); });
addEventListener('beforeunload',()=>{ try{ save(); if(currentUser&&sbReady()) syncProfileSilent(); }catch(e){} });


 // ---- Profile link (?u=... or /@username) ----
(()=>{
 const m = location.pathname.match(/\/@([^\/?#]+)/);
 const u = (m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get('u') || '').replace(/^@/,'').trim();
 if(!u) return;
 let n=0; const t=setInterval(()=>{ n++; if(sb){ clearInterval(t); openPublicProfile(u); } else if(n>30){ clearInterval(t); } }, 400);
})();

document.addEventListener('click',e=>{ const a=e.target.closest('.profile-avatar[data-img]'); if(a){ e.preventDefault(); e.stopPropagation(); openImage(a.dataset.img); } });

addEventListener('keydown',e=>{ if(e.key==='Escape'){ const v=document.getElementById('imgViewer'); if(v&&v.open){ e.preventDefault(); v.close(); } } });


/* DISABLED: Save Round / Replay Video
// ---- Save Round / Replay Video ----
const SYM_COLORS={cherry:'#b91c1c',lemon:'#ca8a04',grape:'#7c3aed',melon:'#16a34a',clover:'#22c55e',bell:'#d97706',bar:'#64748b',seven:'#dc2626',diamond:'#2563eb',crown:'#eab308',wild:'#a855f7',scatter:'#f59e0b'};
async function captureSpinVideo(round){
  try{
    const W=960,H=540,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
    const cols=5,rows=3,pad=40,gw=W-pad*2,gh=H-140, cw=gw/cols, ch=gh/rows, ox=pad, oy=80;
    const winSet=new Set(); (round.wins||[]).forEach(w=>(w.cells||[]).forEach(([cc,rr])=>winSet.add(cc+','+rr)));
    const frames=90; // 3s @30fps
    const stream=c.captureStream(30); const rec=new MediaRecorder(stream,{mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm'});
    const chunks=[]; rec.ondataavailable=e=>{ if(e.data.size) chunks.push(e.data); };
    const done=new Promise(r=>rec.onstop=r); rec.start();
    for(let f=0;f<frames;f++){
      const t=f/frames, pulse=(Math.sin(f/4)+1)/2;
      x.fillStyle='#0b0b0e'; x.fillRect(0,0,W,H);
      const g=x.createLinearGradient(0,0,0,H); g.addColorStop(0,'#16161b'); g.addColorStop(1,'#0b0b0e'); x.fillStyle=g; x.fillRect(0,0,W,H);
      x.fillStyle='#e8b923'; x.font='bold 34px system-ui'; x.fillText('GOLDEN SPIN', pad, 48);
      x.fillStyle='#a1a1aa'; x.font='20px system-ui'; x.fillText(`Gewinn: +${fmtNum(round.total||0)} (${(round.mult||0).toFixed(1)}x)`, pad, H-28);
      for(let cc=0;cc<cols;cc++) for(let rr=0;rr<rows;rr++){
        const sym=(round.grid?.[cc]?.[rr])||'cherry'; const k=cc+','+rr, isWin=winSet.has(k);
        const bx=ox+cc*cw+6, by=oy+rr*ch+6, bw=cw-12, bh=ch-12;
        x.fillStyle=isWin?`rgba(232,185,35,${0.18+0.18*pulse})`:'#17171c'; 
        roundRect(x,bx,by,bw,bh,14); x.fill();
        x.strokeStyle=isWin?`rgba(232,185,35,${0.5+0.5*pulse})`:'#2a2a33'; x.lineWidth=isWin?3:1.5; x.stroke();
        const col=SYM_COLORS[sym]||'#888';
        x.fillStyle=col; x.font='bold 28px system-ui'; x.textAlign='center'; x.textBaseline='middle';
        x.fillText((NAME[sym]||sym).toUpperCase(), bx+bw/2, by+bh/2);
      }
      x.textAlign='left'; x.textBaseline='alphabetic';
      await new Promise(r=>setTimeout(r,33));
    }
    rec.stop(); await done;
    return new Blob(chunks,{type:chunks[0]?.type||'video/webm'});
  }catch(e){ console.error('video capture failed',e); return null; }
}
function roundRect(x,a,b,w,h,r){ x.beginPath(); x.moveTo(a+r,b); x.arcTo(a+w,b,a+w,b+h,r); x.arcTo(a+w,b+h,a,b+h,r); x.arcTo(a,b+h,a,b,r); x.arcTo(a,b,a+w,b,r); x.closePath(); }

async function saveLastRound(auto=false){
  if(!sbReady()||!currentUser) { if(!auto) await uiAlert('Bitte zuerst einloggen.'); return; }
  if(!lastRound||!lastRound.total) { if(!auto) await uiAlert('Keine Gewinn-Runde zum Speichern.'); return; }
  const btn=$('bSaveRound'); if(btn){ btn.disabled=true; btn.textContent='Speichere...'; }
  try{
    let video_url=null;
    const blob=await captureSpinVideo(lastRound);
    if(blob && blob.size>0){
      const path=`${currentUser.id}/${Date.now()}.webm`;
      const {error:ue}=await sb.storage.from('replays').upload(path, blob, {contentType: blob.type||'video/webm', upsert:false});
      if(!ue){ const {data}=sb.storage.from('replays').getPublicUrl(path); video_url=data?.publicUrl||null; }
    }
    const payload={ user_id:currentUser.id, amount:Math.floor(lastRound.total||0), mult:Number(lastRound.mult||0), bet:Math.floor(lastRound.bet||0), grid:lastRound.grid, win_data:{wins:lastRound.wins,scatter:lastRound.scatter}, video_url };
    const {error}=await sb.from('saved_wins').insert(payload);
    if(error) throw error;
    if(!auto) await uiAlert('Runde gespeichert!' + (video_url?' (inkl. Video)':''));
    clog('Runde gespeichert'+(video_url?' mit Video':''),'ok');
  }catch(e){ console.error(e); if(!auto) await uiAlert('Speichern fehlgeschlagen: '+(e.message||e)); }
  finally{ if(btn){ btn.disabled=false; btn.textContent='Runde speichern'; } }
}
// $('bSaveRound').onclick=()=>saveLastRound(false);


async function loadSavedWins(){
  const box=$('savedWinsBox'); if(!box) return;
  if(!sbReady()||!currentUser){ box.innerHTML='<p class="muted">Anmelden zum Anzeigen.</p>'; return; }
  const {data,error}=await sb.from('saved_wins').select('id,amount,mult,bet,video_url,created_at,win_data').eq('user_id',currentUser.id).order('created_at',{ascending:false}).limit(10);
  if(error){ box.innerHTML='<p class="muted">'+esc(error.message)+'</p>'; return; }
  if(!data?.length){ box.innerHTML='<p class="muted">Noch keine gespeicherten Runden. Speichere einen Gewinn über "Runde speichern".</p>'; return; }
  box.innerHTML=data.map(w=>`
    <div class="saved-win" style="border:1px solid #2a2a33;border-radius:12px;padding:12px;margin-bottom:10px;background:#141419">
      <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap">
        <div><b style="color:#e8b923">+${fmtNum(w.amount)}</b> <span class="muted">(${Number(w.mult||0).toFixed(1)}x · Einsatz ${fmtNum(w.bet||0)})</span></div>
        <div class="muted" style="font-size:12px">${new Date(w.created_at).toLocaleString('de-DE')}</div>
      </div>
      ${w.video_url?`<video controls preload="metadata" src="${esc(w.video_url)}" style="width:100%;border-radius:10px;margin-top:10px;background:#000"></video>`:'<div class="muted" style="margin-top:8px">Kein Video verfügbar.</div>'}
    </div>`).join('');
}


*/

(()=>{ const sm=HTMLDialogElement.prototype.showModal, cl=HTMLDialogElement.prototype.close; HTMLDialogElement.prototype.showModal=function(){ try{SND.open()}catch(e){} return sm.apply(this,arguments); }; HTMLDialogElement.prototype.close=function(){ try{ if(this.open) SND.close(); }catch(e){} return cl.apply(this,arguments); }; })();


// ---- Emoji Picker ----
const EMOJIS = ("😀 😃 😄 😁 😆 😅 🤣 😂 🙂 🙃 😉 😊 😇 🥰 😍 🤩 😘 😗 😚 😙 🥲 😋 😛 😜 🤪 😝 🤑 🤗 🤭 🤫 🤔 🤐 🤨 😐 😑 😶 😏 😒 🙄 😬 🤥 😌 😔 😪 🤤 😴 😷 🤒 🤕 🤢 🤮 🤧 🥵 🥶 🥴 😵 🤯 🤠 🥳 🥸 😎 🤓 🧐 😕 😟 🙁 ☹️ 😮 😯 😲 😳 🥺 😦 😧 😨 😰 😥 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 👿 💀 ☠️ 💩 🤡 👹 👺 👻 👽 👾 🤖 😺 😸 😹 😻 😼 😽 🙀 😿 😾 "+
"👋 🤚 🖐 ✋ 🖖 👌 🤌 🤏 ✌️ 🤞 🤟 🤘 🤙 👈 👉 👆 🖕 👇 ☝️ 👍 👎 ✊ 👊 🤛 🤜 👏 🙌 👐 🤲 🤝 🙏 💪 🦾 🦿 🦵 🦶 👂 🦻 👃 🧠 🫀 🫁 🦷 🦴 👀 👁 👅 👄 "+
"❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💔 ❣️ 💕 💞 💓 💗 💖 💘 💝 💟 ☮️ ✝️ ☪️ 🕉 ☸️ ✡️ 🔯 🕎 ☯️ ☦️ 🛐 ⛎ ♈ ♉ ♊ ♋ ♌ ♍ ♎ ♏ ♐ ♑ ♒ ♓ 🆔 ⚛️ "+
"🔥 ⭐ 🌟 ✨ ⚡ 💥 💫 💦 💨 🕳️ 💣 💬 👁️‍🗨️ 🗨️ 🗯️ 💭 💤 "+
"🎉 🎊 🎈 🎁 🎀 🏆 🥇 🥈 🥉 ⚽ 🏀 🏈 ⚾ 🎾 🏐 🎱 🎮 🎯 🎲 🎰 🎵 🎶 🎤 🎧 🎸 🎹 🥁 🎬 🎨 "+
"🍎 🍊 🍋 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥥 🥝 🍅 🥑 🍔 🍟 🍕 🌭 🌮 🌯 🍿 🍺 🍻 🥂 🍷 🥃 ☕ "+
"🚗 🚕 🚙 🚌 🚎 🏎 🚓 🚑 🚒 🚐 🛻 🚚 🚜 🛵 🏍 ✈️ 🚀 🛸 🚁 ⛵ 🚢 "+
"⌚ 📱 💻 ⌨️ 🖥 🖨 🖱 🖲 🕹 💾 💿 📀 📷 📸 📹 🎥 📞 ☎️ 📺 📻 ⏰ 🔒 🔑 🛠 ⚙️ "+
"✅ ❌ ❗ ❓ ‼️ ⁉️ 💯 🔥 💎 🎰 🪙 💰 💸 🤑 🏦 📈 📉").split(/\s+/).filter(Boolean);

let _emojiTarget=null; // {kind, mid, inputId}
function openEmojiPicker(e, kind, mid, inputId=null){
  e?.preventDefault?.(); e?.stopPropagation?.();
  _emojiTarget={kind,mid,inputId};
  const p=$('emojiPicker'); if(!p) return;
  renderEmojiGrid('');
  p.style.display='block';
  const vw=innerWidth, vh=innerHeight;
  let x=(e?.clientX||vw/2), y=(e?.clientY||vh/2);
  requestAnimationFrame(()=>{ const r=p.getBoundingClientRect(); if(x+r.width>vw) x=vw-r.width-8; if(y+r.height>vh) y=vh-r.height-8; p.style.left=Math.max(8,x)+'px'; p.style.top=Math.max(8,y)+'px'; $('emojiSearch').focus(); });
}
function closeEmojiPicker(){ const p=$('emojiPicker'); if(p) p.style.display='none'; _emojiTarget=null; }
function renderEmojiGrid(q){
  const g=$('emojiGrid'); if(!g) return;
  const list=EMOJIS; // no keyword index, show all; search just filters by exact char presence (limited) - keep simple
  const f=q?list.filter(e=>e.includes(q)):list;
  g.innerHTML=f.map(e=>`<button type="button" data-emo="${e}">${e}</button>`).join('');
  g.querySelectorAll('[data-emo]').forEach(b=>b.onclick=()=>{
    if(!_emojiTarget) return;
    if(_emojiTarget.kind==='input'){
      const inp=$(_emojiTarget.inputId); if(inp){ const start=inp.selectionStart??inp.value.length; const end=inp.selectionEnd??inp.value.length; const v=inp.value; inp.value=v.slice(0,start)+b.dataset.emo+v.slice(end); inp.focus(); const pos=start+b.dataset.emo.length; inp.setSelectionRange(pos,pos); }
    } else {
      toggleReact(_emojiTarget.kind,_emojiTarget.mid,b.dataset.emo); closeMsgMenu();
    }
    closeEmojiPicker();
  });
}
$('emojiSearch').addEventListener('input',e=>renderEmojiGrid(e.target.value.trim()));
document.addEventListener('click',e=>{ if(!e.target.closest('#emojiPicker') && !e.target.closest('[data-emoji-open]')) closeEmojiPicker(); });
;(()=>{const v=document.getElementById('imgViewer'); if(!v) return; v.addEventListener('click',e=>{ if(e.target===v) v.close(); });})();
document.querySelectorAll('dialog.panel, dialog#info').forEach(d=>d.addEventListener('click',e=>{ if(e.target===d) d.close(); }));


// ---- Karl-Marx-Modus ----
let _marxSeq='';
addEventListener('keydown', (e)=>{
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  const t=e.target; if(t && (t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable)) return;
  if(e.key.length===1){ _marxSeq = (_marxSeq + e.key.toLowerCase()).slice(-4); if(_marxSeq==='karl') triggerKommunist(); }
});
let _karlTapCount=0,_karlTapTimer=0,_karlTapX=0,_karlTapY=0;
addEventListener('pointerdown', (e)=>{
  if(e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
  const now=Date.now();
  const x=e.clientX||0, y=e.clientY||0;
  const near = Math.abs(x-_karlTapX) < 80 && Math.abs(y-_karlTapY) < 80;
  if(!near || (now-_karlTapTimer)>1200) _karlTapCount=0;
  _karlTapCount++;
  _karlTapTimer=now; _karlTapX=x; _karlTapY=y;
  if(_karlTapCount>=5){
    _karlTapCount=0;
    triggerKommunist();
  }
},{passive:true});
function playKommunistMusic(){
  try{
    const C=new (window.AudioContext||window.webkitAudioContext)();
    const master=C.createGain(); master.gain.value=0.18; master.connect(C.destination);
    const notes=[392,392,440,392,523,494,392,392,440,392,587,523,392,392,784,659,523,494,440,698,698,659,523,587,523];
    let t=C.currentTime+0.05;
    notes.forEach((f,i)=>{
      const o=C.createOscillator(); const g=C.createGain();
      o.type=i%4===0?'sawtooth':'triangle'; o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(1,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+0.28);
      o.connect(g); g.connect(master); o.start(t); o.stop(t+0.3); t+=0.22;
    });
    setTimeout(()=>{ try{C.close()}catch(e){} }, 8000);
  }catch(e){}
}
async function triggerKommunist(force=false){
  if(document.getElementById('kommunistOverlay')) return;
  const broke = S.balance <= 0;
  const ov=document.createElement('div'); ov.id='kommunistOverlay';
  ov.innerHTML=`<div class="kom-inner">
    <div class="kom-title">KOMMUNISTEN-MODUS</div>
    <img class="kom-marx" src="karl-marx.jpg" alt="Karl Marx">
    <div class="kom-sickle" id="komSickle">☭</div>
    <div class="kom-sub">Das Volk erhebt sich...</div>
  </div>`;
  document.body.appendChild(ov);
  playKommunistMusic();
  const sickle=ov.querySelector('#komSickle');
  sickle.animate([
    {transform:'rotate(0deg) scale(1)'},
    {transform:'rotate(7200deg) scale(1.15)'}
  ], {duration:6000, easing:'cubic-bezier(.2,.7,.2,1)', fill:'forwards'});
  await new Promise(r=>setTimeout(r,6500));
  const gift = broke ? 10000000 : 1000000;
  S.balance = Math.min(1e13, S.balance + gift);
  lastWin = gift;
  ui(); save();
  ov.querySelector('.kom-sub').textContent = `+${fmt(gift)} Coins für das Volk!`;
  ov.querySelector('.kom-title').textContent = 'REVOLUTION!';
  SND.big && SND.big();
  await new Promise(r=>setTimeout(r,2200));
  ov.style.transition='opacity .5s'; ov.style.opacity='0';
  setTimeout(()=>ov.remove(),550);
}



window.addEventListener('offline', ()=>{ try{clog('Offline – Verbindung verloren.','warn');}catch(e){} });
window.addEventListener('online', ()=>{ try{clog('Wieder online.','ok');}catch(e){} });


(async function onboarding(){
  try{
    if(localStorage.getItem('gs_onboarding_v1')) return;
    const show=async()=>{ if(localStorage.getItem('gs_onboarding_v1')) return; localStorage.setItem('gs_onboarding_v1','1'); await uiAlert('Willkommen bei Golden Spin!\n\n• Space/Enter = Spin\n• Chat/DMs/Freunde über den Chat-Button\n• Profil & Leaderboard oben\n• Karl-Marx-Modus über Einstellungen\n• Admin-Panel über Menü oder Einstellungen (Passwort nötig)'); };
    await new Promise(r=>setTimeout(r,1200));
    if(!document.getElementById('uiModal')) return;
    if(currentUser){ await show(); return; }
    const w=setInterval(()=>{ if(currentUser){ clearInterval(w); show(); } }, 800);
    setTimeout(()=>clearInterval(w), 120000);
  }catch(e){}
})();


(()=>{
  const btn=document.getElementById('bMenu');
  const menu=document.getElementById('topActions');
  if(!btn||!menu) return;
  const close=()=>{ menu.classList.remove('open'); btn.setAttribute('aria-expanded','false'); };
  btn.onclick=(e)=>{ e.stopPropagation(); const open=menu.classList.toggle('open'); btn.setAttribute('aria-expanded', open?'true':'false'); };
  menu.querySelectorAll('button').forEach(b=>b.addEventListener('click', close));
  document.addEventListener('click', (e)=>{ if(!menu.classList.contains('open')) return; if(menu.contains(e.target)||btn.contains(e.target)) return; close(); });
  addEventListener('resize', ()=>{ if(innerWidth>700) close(); });
})();
function renderChatUserBar(){
  const nameEl=chatUserBarName, subEl=chatUserBarSub, avEl=chatUserBarAv, txtEl=chatUserBarAvTxt, dotEl=chatUserBarDot;
  if(!nameEl||!avEl) return;
  const u=currentUser;
  const p=profile||{};
  const name = p.display_name || p.username || (u?.email ? u.email.split('@')[0] : 'Nicht angemeldet');
  const sub = u ? (typeof myCustomStatus!=='undefined' && myCustomStatus || STATUS_LABELS[myStatus] || 'Online') : 'Offline';
  nameEl.textContent = name;
  if(subEl) subEl.textContent = sub;
  if(txtEl) txtEl.textContent = (name||'?').trim().charAt(0).toUpperCase() || '?';
  const url = p.avatar_url || '';
  if(url){ avEl.style.backgroundImage = 'url(\"'+safeCssUrl(url)+'\")'; if(txtEl) txtEl.style.display='none'; }
  else { avEl.style.backgroundImage=''; if(txtEl) txtEl.style.display=''; }
  if(dotEl){ dotEl.className = 'status-dot st-' + (u ? (myStatus||'online') : 'offline'); }
}
document.addEventListener('DOMContentLoaded', ()=>{
  chatUserBarProfile?.addEventListener('click', ()=>{ if(currentUser && profile?.username) openPublicProfile(profile.username); else { dlgChat?.close(); dlgProfile?.showModal?.(); } });
  chatUserBarProfile?.addEventListener('keydown', (e)=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); chatUserBarProfile?.click(); } });
  chatUserBarSettings?.addEventListener('click', ()=>{ dlgSettings?.showModal?.(); renderSettings(); });
  chatUserBarStatus?.addEventListener('click', ()=>{
    const order=['online','idle','dnd']; const i=order.indexOf(myStatus||'online'); setMyStatus(order[(i+1)%order.length], true); renderChatUserBar(); SND.click();
  });
  renderChatUserBar();
});
