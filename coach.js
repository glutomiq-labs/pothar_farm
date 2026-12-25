// The teacher: where things belong, what to fix, what mix to try, and short lessons.
// Each rule says whether it is published advice or our own planning rule.
var FarmCoach=(()=>{
const F=()=>Farm,PUB={aau:'AAU Package of Practices',is:'Indian Standard IS 11786',fish:'AAU fish culture guide',duck:'AAU fish with ducks',iifsr:'Farm model tested at Jorhat',our:'Our planning rule'};
const nm=id=>F().CROPS[id]||(id==='mix'?'Fish':F().VAR[id].name.replace(/ \(.*/,'')),H=(S,i)=>S.h?.[i]??1,HN=['low','middle','high'];
// fit takes a spot; q is a quarter-bigha block. around: what stands within a few steps of a spot
const nearQ=(S,q)=>{const w=S.cfg.cols/4,n=S.h.length/16,x=q%w;return[x?q-1:-1,x<w-1?q+1:-1,q-w,q+w].filter(j=>j>=0&&j<n);};
const around=(S,p,G)=>{const w=S.cfg.cols,g=G||F().grid(S),o=new Set();for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const X=p%w+x,Y=Math.floor(p/w)+y;if(X<0||Y<0||X>=w||Y>=S.h.length/w)continue;const c=S.cells[g[Y*w+X]];if(c)o.add(c.t);}return[...o];};
const rainy=(id,pm)=>{for(let k=0;k<F().VAR[id].dur;k++){const m=(pm+k)%12;if(m>=5&&m<=8)return true;}return false;};
// s: 2 good, 1 possible, 0 wrong place
const fit=(S,id,i,pm,G)=>{const k=F().kindOf(id),h=H(S,i),z=S.cfg.zone,g=n=>F().get(S,n);
 if(id==='sali'||id==='sboro')return h===2?{s:0,t:`Water runs off high land. Expect about ${g('high.rice')}% less rice.`,by:'our'}:h===0?{s:2,t:'Rice likes low land that holds water.',by:'our'}:{s:2,t:'Rice does well here.',by:'our'};
 if(k==='fish')return h===2?{s:0,t:'A pond on high land leaks. You will pay to pump water in.',by:'fish'}:h===0&&z>=2?{s:1,t:'It holds water, but floods can wash the fish out. Raise the banks.',by:'fish'}:{s:2,t:'This land holds water for a pond.',by:'fish'};
 if(id==='lemon'||id==='banana'||id==='areca')return h===0?{s:0,t:`${id==='lemon'?'Lemon':nm(id)} roots rot where water stands.`,by:'aau'}:h===2?{s:2,t:'High land drains well. Good for trees.',by:'aau'}:{s:2,t:'This land drains well enough.',by:'aau'};
 if(k==='veg'){const p=pm??F().bestMonth(S.cells[(G||F().grid(S))[i]],id)??F().VAR[id].pm,r=rainy(id,p);return h===0&&r?{s:0,t:`This crop stands here in the rains. Low land would drown much of it.`,by:'aau'}:h===0?{s:2,t:'Grown after the rains, so low, moist land is fine.',by:'our'}:{s:2,t:r?'Rain will drain away here.':'A good place for this crop.',by:'our'};}
 if(id==='napier')return h===0?{s:1,t:'Napier grows slower where water stands.',by:'our'}:{s:2,t:'Good for fodder.',by:'our'};
 const c=around(S,i,G);if(h===0)return{s:0,t:'Sheds must stay dry. Animals fall ill on wet, low land.',by:'is'};
 if(k==='pig'&&c.includes('bird')||k==='bird'&&!F().VAR[id].duck&&c.includes('pig'))return{s:1,t:'Keep pigs and poultry apart, so disease does not pass.',by:'our'};
 if(k==='bird'&&F().VAR[id].duck&&c.includes('pond'))return{s:2,t:'Next to the pond. Ducks find part of their own food.',by:'duck'};
 return h===2?{s:2,t:'High and dry. The best place for a shed.',by:'is'}:z>=3?{s:1,t:'Your land floods often. A high plot would be safer.',by:'is'}:{s:2,t:'Dry enough. A high plot is safer still.',by:'is'};};
const what=c=>c.t==='pond'?'mix':c.t==='cow'?c.a[0]?.b||'jersey':c.t==='goat'?Object.keys(c.does)[0]||'hill':c.lots?c.lots[0].b:c.t;
const check=S=>{const f=F(),V=f.VAR,L=[],fix=(t,why,by,x={})=>L.push({k:'fix',t,why,by,...x}),ok=(t,by)=>L.push({k:'good',t,by}),n=k=>f.areaOf(S,c=>c.t===k),bad={},G=f.grid(S);let placed=0;
 S.cells.forEach((c,i)=>{if(!c)return;placed+=f.area(c)*4;const ids=c.t==='veg'?c.v.map(e=>[e.id,e.pm]):[[what(c)],...(c.v||[]).map(e=>[e.id,e.pm])];for(const [id,pm]of ids){const q=fit(S,id,c.p[0],pm,G);if(!q.s){const key=nm(id),b=bad[key]=bad[key]||{t:q.t,by:q.by,at:[],n:0};b.n++;b.at.push(...c.p);}}});
 if(!placed)return L;
 for(const k in bad)fix(`${k} is on ${bad[k].n>1?bad[k].n+' wrong plots':'the wrong plot'}`,bad[k].t,bad[k].by,{at:bad[k].at});if(!Object.keys(bad).length)ok('Everything stands on land that suits it.','our');
 const mo=S.hist.slice(-3),cost=mo.length?mo.reduce((s,r)=>s+r.cost,0)/mo.length:f.preview(S).cost;if(cost>500)S.cash<cost*3?fix('You have little cash in hand',`Your farm costs about Rs ${Math.round(cost).toLocaleString('en-IN')} a month. Keep three months of that before you buy more.`,'our'):ok('You can pay for three months of costs.','our');
 const y=S.hist.slice(-12),I={};for(const r of y)for(const k in r.I)I[k]=(I[k]||0)+r.I[k];const T=Object.values(I).reduce((a,b)=>a+b,0),top=Object.entries(I).sort((a,b)=>b[1]-a[1])[0];if(y.length>=12&&top)top[1]>T*.65?fix(`${Math.round(top[1]/T*100)}% of your income is from ${top[0].toLowerCase()}`,'One bad price or disease would hurt the whole year. Add a second source.','our'):ok('Your income comes from more than one thing.','our');
 else if(placed>3&&new Set(S.cells.filter(Boolean).map(c=>c.t)).size<2)fix('You grow only one kind of thing','One bad price would hurt the whole year. Mix in something else.','our');
 const cows=S.cells.reduce((s,c)=>s+(c?.t==='cow'?c.a.length:0),0);if(cows){const need=cows/1.3,ha=n('napier');ha<need*.6?fix('Your cows need more fodder',`${cows} cow${cows>1?'s':''} eat about ${Math.round(need*10)/10} bigha of Napier. You have ${Math.round(ha*10)/10} bigha.`,'aau',{add:'napier'}):ok('You grow most of your own fodder.','aau');}
 if(S.cells.some(c=>c?.t==='pond'&&c.mix.length&&!V[c.mix[0]].solo&&new Set(c.mix.map(x=>V[x].level).filter(l=>l!=='Extra')).size<3))fix('A pond is not using all its water','Keep fish that feed at the top, middle and bottom.','fish',{add:'mix'});else if(n('pond'))ok('Your ponds use top, middle and bottom water.','fish');
 if(n('pond')&&!S.up.bank&&S.cfg.zone>=2)fix('Fish could escape in a flood','Higher banks and a net cut the loss by about two thirds.','our',{go:'choice'});
 const bare=S.cells.filter(c=>c?.t==='sali'&&!(c.v||[]).length).flatMap(c=>c.p);if(bare.length>=24)fix(`${f.bg(bare.length/f.SPB)} of rice land lies empty all winter`,'Mustard or potato can follow the rice on the same land.','aau',{at:bare,add:'mustard'});
 const free=f.freeN(S)/16;if(free>=2)fix(`${f.bg(free/4)} is empty`,'Even a cheap crop would earn something.','our',{add:'veg'});
 if(S.hist.length&&S.lab&&S.lab[0]>S.lab[1]*1.15)fix('Too much work for your family',`Last month needed ${Math.round(S.lab[0])} days and you have ${S.lab[1]}. You hired the rest.`,'our');
 {const E=f.edge(S),open=E.filter(p=>G[p]<0);if(open.length>E.length*.5&&S.cfg.zone<3)fix('The edge of your farm is empty','A border of lemon uses this land and its thorns keep stray cattle out.','our',{add:'lemon',edge:1});else if(f.hedge(S)>.6)ok('Your lemon border helps keep stray cattle out.','our');}
 const du=S.cells.reduce((s,c)=>s+(c?.lots||[]).reduce((a,l)=>a+(V[l.b].duck?l.n:0),0),0),w=Math.round(n('pond')*100)/100;if(w&&!du&&S.cells.some(Boolean)&&free)fix('Ducks would suit your pond',`About ${Math.round(w*36)} ducks fit ${w} bigha of water. They find part of their food.`,'duck',{add:'khaki'});
 return L.sort((a,b)=>(a.k==='fix'?0:1)-(b.k==='fix'?0:1));};
// ---- suggested mixes: try a few sensible plans on this land and money, test each one, keep the best
const MIX=[
 {n:'Rice and vegetables',d:'Cheapest to start. Needs daily work and brings money within months.',a:[['bird','kamrupa',1],['rice',.4],['veg',.6]]},
 {n:'Fish, rice and vegetables',d:'A pond on the low side, vegetables on the drier plots, ducks by the water.',a:[['pond',.22],['bird','khaki',1],['rice',.28],['veg',.38],['lemon',.12]]},
 {n:'A bit of everything',d:'Fish, a few animals, trees and crops. No single loss ruins you.',a:[['cow',2],['napier',.3],['pond',.2],['bird','khaki',1],['rice',.18],['goat',1],['veg',.2],['lemon',.2]]},
 {n:'Milk and fodder',d:'Money every week, but the most cash to start and work every day.',a:[['cow',3],['napier',.42],['rice',.28],['veg',.3]]},
 {n:'Trees and little work',d:'Lemon and areca nut. Slow for four years, then steady.',a:[['goat',1],['lemon',.45],['areca',.15],['rice',.25],['veg',.15]]}];
const WV=['tomato','brinjal','bean','caul','cabbage'],SV=['okra','ridge','bottle','okra','cucumber'];
const lay=(S0,M)=>{const f=F(),S=f.clone(S0);S.jobs={};const nq=S.h.length/16,H4=q=>H(S,f.quarter(S,q)[0]),typ=()=>{const g=f.grid(S);return Array.from({length:nq},(_,q)=>f.quarter(S,q).map(p=>S.cells[g[p]]?.t));},free=()=>typ().map((a,q)=>a.filter(t=>!t).length>=12?q:-1).filter(q=>q>=0),N=free().length,keep=Math.max(25000,S.cash*.2),did={};
 const best=(id,near2)=>{const T=near2?typ():0,G=f.grid(S),o=free().map(i=>{const q=fit(S,id,f.quarter(S,i)[5],undefined,G);return[i,q.s*10+(id==='mix'||id==='sali'?2-H4(i):H4(i))+(near2?nearQ(S,i).filter(j=>T[j].includes(near2)).length*1.5:0)];}).sort((a,b)=>b[1]-a[1])[0];return o&&o[1]>=10?o[0]:-1;};
 const put=(id,i)=>{if(i<0)return false;const q=f.quote(S,id,i);if(q.no||q.cost>S.cash-keep&&q.cost>0)return false;f.place(S,id,i);did[id]=(did[id]||0)+1;return true;};let v=0;
 const veg=i=>{if(i<0)return false;const w=WV[v%5],s=SV[v%5],p=f.quarter(S,i)[5];v++;const a=fit(S,w,p).s?put(w,i):false,b=fit(S,s,p).s?put(s,i):false;return a||b;};let shed=-1;
 for(const [k,a,b]of M.a){if(k==='cow'){shed=best('jersey');for(let j=0;j<Math.min(a,N/6);j++)if(!put('jersey',shed))break;put('napier',shed);}else if(k==='goat'){if(N>=8)put('hill',best('hill'));}else if(k==='bird'){if(N>=6)put(a,best(a,a==='khaki'?'pond':null));}
  else{const c=Math.round(a*N);for(let j=0;j<c;j++){if(k==='veg'){if(!veg(best('okra')>=0?best('okra'):best('tomato')))break;}else{const id={rice:'sali',pond:'mix'}[k]||k;const i=best(id,id==='mix'?'pond':null);if(!put(id,i))break;if(id==='sali')put(j%3===2?'potato':'mustard',i);}}}}
 for(const i of free()){if(H4(i)<2){if(put('sali',i))put('mustard',i);}else veg(i);}
 return{S,did,cost:S0.cash-S.cash};};
const suggest=(S,done,tick)=>{const out=[],q=MIX.slice(),go=()=>{const M=q.shift();if(!M){out.sort((a,b)=>b.score-a.score);const seen=new Set();done(out.filter(o=>{const k=JSON.stringify(o.did);if(seen.has(k))return false;seen.add(k);return true;}).slice(0,3));return;}
  const L=lay(S,M),R=Array.from({length:50},(_,i)=>F().future(L.S,i+1)),y=R.map(r=>r.year).sort((a,b)=>a-b),short=R.filter(r=>r.short).length/50;out.push({name:M.n,d:M.d,...L,lo:y[5],p:y[25],short,score:y[25]*.5+y[5]*.5-short*1e5});tick?.(5-q.length);setTimeout(go);};setTimeout(go,20);};
// ---- lessons: one idea and one small task each
const LES=[
 ['view','Know your land','Low land holds water. High land dries fast. Press Land under the farm to see which is which.',(S)=>S.les.view],
 ['low','Water-lovers go low','Rice and fish want land that holds water. Put rice or a pond on a low or middle plot.',S=>S.cells.some(c=>(c?.t==='sali'||c?.t==='pond')&&c.h<2)],
 ['dry','Animals and trees stay dry','Wet floors make animals ill, and lemon roots rot. Put a shed or lemon on a middle or high plot.',S=>S.cells.some(c=>c&&(c.t==='lemon'||c.a||c.does||c.lots)&&c.h>0)],
 ['season','Follow the season','A crop planted in its own month gives full yield. Plant any vegetable in a dark green month.',S=>S.cells.some(c=>c?.v?.some(e=>F().VAR[e.id].suit[e.pm]===1))],
 ['twice','Use the land twice','Rice land is empty from November. Put two crops on one plot, or mustard after rice.',S=>S.cells.some(c=>c&&((c.v||[]).length>1||c.t==='sali'&&(c.v||[]).length))],
 ['choose','Your work decides the harvest','Weeding, stocking and feeding change what you earn. Change one choice in the monthly plan.',S=>S.les.chose],
 ['back','Keep money back','Floods and illness come without warning. Play three months and still have three months of costs in hand.',S=>S.hist.length>=3&&S.cash>=S.hist.slice(-3).reduce((s,r)=>s+r.cost,0)],
 ['many','Do not lean on one thing','Prices crash and fish fall ill. Earn from three different things within a year.',S=>{const I=new Set();S.hist.slice(-12).forEach(r=>{for(const k in r.I)if(r.I[k]>500&&!/subsidy|Calves|Insurance|Fodder|help/.test(k))I.add(k);});return I.size>=3;}],
 ['test','Test before you spend','A good plan survives bad years. Run Test plan and get under 10% chance of running out of cash.',S=>S.les.tested]];
const lesson=(S,peek)=>{const fresh=[];let i=LES.findIndex(l=>!S.les['d_'+l[0]]);while(!peek&&i>=0&&LES[i][3](S)){S.les['d_'+LES[i][0]]=1;fresh.push(LES[i][1]);i=LES.findIndex(l=>!S.les['d_'+l[0]]);}return{i,n:LES.length,cur:i<0?null:{t:LES[i][1],d:LES[i][2],id:LES[i][0]},fresh};};
// land shapes for the start screen; row 0 is the back, the last row is by the road
const shape=(k,bigha)=>{const [w,r]=F().GRID[bigha];return Array.from({length:w*r},(_,i)=>{const x=i%w,y=Math.floor(i/w),a=n=>Math.max(0,Math.min(2,n)),q=(v,n)=>a(Math.floor(v/n*3));return k==='back'?q(y,r)===1&&r===2?1:r===2?y*2:q(y,r):k==='front'?(r===2?2-y*2:2-q(y,r)):k==='left'?q(x,w):k==='right'?2-q(x,w):k==='mid'?(y>0&&y<r-1&&x>0&&x<w-1?0:2):1;});};
const fitted=p=>{const [w,r]=F().GRID[p.cfg.bigha],h=Array(w*r).fill(1);for(const [id,...c]of p.put){if(c[0]==='edge')continue;const k=F().kindOf(id);for(const i of c)h[i]=id==='sali'||id==='sboro'||k==='fish'?(p.cfg.zone>=2||h[i]===2?h[i]:0):['cow','goat','pig','bird'].includes(k)||id==='lemon'||id==='areca'?2:h[i];}for(const [id,...c]of p.put)if(F().kindOf(id)==='veg'&&rainy(id,F().VAR[id].pm))for(const i of c)h[i]=Math.max(1,h[i]);return h;};
return{fit,check,suggest,lesson,shape,fitted,PUB,HN,LES,lay,MIX};
})();
if(typeof module!=='undefined')module.exports=FarmCoach;
