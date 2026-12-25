// Farm money engine: no drawing, no page. One call to step() is one month.
var Farm=(D=>{
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const VAR=Object.fromEntries(D.vars.map(v=>[v.id,v]));
const GRID={2:[4,2],3:[4,3],5:[5,4],8:[8,4],10:[8,5]};
const CROPS={sali:'Sali rice',sboro:'Sali + Boro rice',lemon:'Kaji Nemu lemon',napier:'Napier fodder',banana:'Banana',areca:'Areca nut (Tamul)'};
const TREE=id=>!!D.treeGrow[id],SETUP=id=>id==='lemon'||id==='napier'||TREE(id);
// months a crop holds the land; rice is off by November, so a winter crop can follow it
const busy=c=>{const a=Array(12).fill(null);if(c?.t==='sali')for(let m=5;m<=9;m++)a[m]='Sali rice';for(const e of c?.v||[])for(let k=0;k<VAR[e.id].dur;k++)a[(e.pm+k)%12]=VAR[e.id].name;return a;};
const fits=(c,id,pm,skip)=>{const b=busy(skip?{...c,v:c.v.filter(e=>e.id!==id)}:c);for(let k=0;k<VAR[id].dur;k++)if(b[(pm+k)%12])return false;return true;};
// best free month: the crop's own month first, then other good ones, then fair ones
const bestMonth=(c,id)=>{const v=VAR[id];let o=[v.pm,...v.win];for(let m=0;m<12;m++)if(v.suit[m]===.75)o.push(m);return o.find(m=>fits(c,id,m));};
// ---- the land is a grid of small spots, 4 by 4 to a quarter bigha, about 4.6 m each way. A field (one entry in S.cells) holds the
// spots it covers in p; its area sets every cost and yield. Fields keep their number for life, and an emptied one becomes null.
const SPB=64,Q4=4;
const area=c=>c?c.p.length/SPB:0,areaOf=(S,f)=>S.cells.reduce((s,c)=>s+(c&&f(c)?c.p.length:0),0)/SPB;
const grid=S=>{const g=Array(S.h.length).fill(-1);S.cells.forEach((c,i)=>{if(c)for(const p of c.p)g[p]=i;});return g;};
const freeN=S=>S.h.length-S.cells.reduce((s,c)=>s+(c?c.p.length:0),0);
const quarter=(S,q)=>{const w=S.cfg.cols,x=q%(w/Q4)*Q4,y=Math.floor(q/(w/Q4))*Q4,a=[];for(let j=0;j<Q4;j++)for(let i=0;i<Q4;i++)a.push((y+j)*w+x+i);return a;};
const quarterOf=(S,p)=>Math.floor(Math.floor(p/S.cfg.cols)/Q4)*(S.cfg.cols/Q4)+Math.floor(p%S.cfg.cols/Q4);
const nextTo=(S,p)=>{const w=S.cfg.cols,x=p%w;return[x?p-1:-1,x<w-1?p+1:-1,p-w,p+w].filter(j=>j>=0&&j<S.h.length);};
// spots of a rectangle, a straight line, the edge of the farm, or a ring round a field
const rect=(S,a,b)=>{const w=S.cfg.cols,o=[];for(let y=Math.min(Math.floor(a/w),Math.floor(b/w));y<=Math.max(Math.floor(a/w),Math.floor(b/w));y++)for(let x=Math.min(a%w,b%w);x<=Math.max(a%w,b%w);x++)o.push(y*w+x);return o;};
const line=(S,a,b)=>{const w=S.cfg.cols,dx=Math.abs(a%w-b%w),dy=Math.abs(Math.floor(a/w)-Math.floor(b/w));return rect(S,a,dx>=dy?Math.floor(a/w)*w+b%w:Math.floor(b/w)*w+a%w);};
const edge=S=>{const w=S.cfg.cols,n=S.h.length;return S.h.map((_,p)=>p).filter(p=>p<w||p>=n-w||p%w===0||p%w===w-1);};
const ring=(S,c)=>{const w=S.cfg.cols,on=new Set(c.p),o=new Set();for(const p of c.p)for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){const X=p%w+x,Y=Math.floor(p/w)+y;if(X>=0&&X<w&&Y>=0&&Y<S.h.length/w&&!on.has(Y*w+X))o.add(Y*w+X);}return[...o];};
// a shed stands on 3 by 3 spots: the free square nearest to the wanted spot
const stamp=(S,p,n=3)=>{const w=S.cfg.cols,H=S.h.length/w,g=grid(S),X=p%w,Y=Math.floor(p/w);let best=null,bd=99;for(let y=Y-n+1;y<=Y;y++)for(let x=X-n+1;x<=X;x++){if(x<0||y<0||x+n>w||y+n>H)continue;const a=rect(S,y*w+x,(y+n-1)*w+x+n-1);if(a.some(i=>g[i]>=0))continue;const d=Math.abs(x+(n-1)/2-X)+Math.abs(y+(n-1)/2-Y);if(d<bd){bd=d;best=a;}}return best;};
// the spot nearest the middle of a field
const anchor=(S,c)=>{const w=S.cfg.cols;let x=0,y=0;for(const p of c.p){x+=p%w;y+=Math.floor(p/w);}x/=c.p.length;y/=c.p.length;return c.p.reduce((b,p)=>{const d=(p%w-x)**2+(Math.floor(p/w)-y)**2;return d<b[1]?[p,d]:b;},[c.p[0],1e9])[0];};
const plants=(S,id,n)=>D.num[id+'.gap']?Math.max(1,Math.round(n/SPB*1338/get(S,id+'.gap')**2)):0;
// how much of the farm edge is grown lemon: a thorny live fence
const hedge=S=>{const g=grid(S),E=edge(S);return E.filter(p=>{const c=S.cells[g[p]];return c?.t==='lemon'&&S.t-c.born>=12;}).length/E.length;};
const bg=a=>{const v=Math.round(a*100)/100;return v===.25?'a quarter bigha':v===.5?'half a bigha':(v<.02?.02:v)+' bigha';};
// version 1 farms had 4 to 10 big plots a side: cut each into 16 spots
const cut=S=>{const w=S.cfg.cols,n=S.cells.length;S.v=2;S.cfg.cols=w*Q4;S.cfg.rows*=Q4;const h=S.h&&S.h.length===n?S.h:Array(n).fill(1);S.h=Array(n*Q4*Q4).fill(1);S.cells.forEach((c,q)=>{const a=quarter(S,q);for(const p of a)S.h[p]=h[q];if(c){c.p=a;c.h=h[q];}});if(S.gear){}};
// farms saved by the first version get the new fields
const fix=S=>{if(S.v!==2)cut(S);S.up={care:0,bio:0,...S.up};S.pol={calf:'sell',...S.pol};S.skill=S.skill||{milk:1,fish:1};S.asked=S.asked||{};S.credit=S.credit||0;S.won=S.won||{};S.ask=S.ask||null;S.cfg.dist=S.cfg.dist||0;S.cfg.play=true;if(!S.stock)for(const c of S.cells)if(c?.cur)c.sold=S.t%12===0?.4:S.t%12===1?.7:0;S.stock=S.stock||{};S.jobs=S.jobs||{};S.les=S.les||{};S.cfg.teach=S.cfg.teach??1;S.gear=S.gear||{};S.staff=S.staff||{};S.auto=S.auto||{sell:1};S.lvl=S.lvl||1;S.rentB=S.rentB||0;S.landV=S.landV||0;S.sales=S.sales||[];S.rep=S.rep||0;S.cfg.base=S.cfg.base||S.cfg.bigha;S.pol={feed:'usual',sell:'trader',rvar:'ranjit',...S.pol};return S;};
const get=(S,i)=>S.nums[i]??D.num[i].v;
const rnd=S=>{S.seed=(S.seed*16807)%2147483647;return S.seed/2147483647;};
const nrm=S=>Math.sqrt(-2*Math.log(rnd(S)))*Math.cos(6.2832*rnd(S));
const inf=S=>Math.pow(1+get(S,'infl')/100,S.t/12);
const mon=S=>S.t%12;
const create=c=>{const [cols,rows]=GRID[c.bigha].map(n=>n*Q4),n=cols*rows,H=c.h?.length===n?[...c.h]:Array.from({length:n},(_,p)=>c.h?.length===n/16?c.h[Math.floor(Math.floor(p/cols)/Q4)*(cols/Q4)+Math.floor(p%cols/Q4)]:1);return{v:2,t:0,seed:c.seed||12345,cfg:{adults:2,zone:1,dist:0,play:true,land:'own',landVal:0,draw:0,events:true,teach:1,...c,h:undefined,cols,rows,base:c.bigha},cash:c.savings,loan:null,cells:[],up:{well:0,bank:0,vacc:1,ins:0,care:0,bio:0},h:H,jobs:{},stock:{},les:{},pest:null,gear:{},staff:{},auto:{sell:1},lvl:1,rentB:0,landV:0,sales:[],rep:0,pol:{milk:'coop',rice:'trader',rebuy:1,calf:'sell',feed:'usual',sell:'trader',rvar:'ranjit'},skill:{milk:1,fish:1},ask:null,asked:{},credit:0,won:{},guard:null,nums:{},x:{},hist:[],log:[],straw:0,spent:0,due:0,flood:null,sick:0,nid:1};};
// ---- buying
const pc=(S,i)=>get(S,i)*inf(S);
const shedCost=(S,v)=>v.k==='cow'?pc(S,'cow.shed')*v.shedf:v.k==='goat'?pc(S,'goat.shed'):pc(S,v.id+'.shed');
const CAP={cow:8,goat:30,pig:18,bird:500},FULL={cow:'A shed holds 8 cows',goat:'A shed holds 30 does',pig:'A pig house holds 18 pigs',bird:'This poultry house is full'};
const kindOf=id=>CROPS[id]?'crop':id==='mix'?'fish':VAR[id].k;
// t is a list of spots, or the number of a quarter-bigha block. The answer says what it costs and which spots are used
const quote=(S,id,t)=>{const k=kindOf(id),g=grid(S),qn=typeof t==='number',T=qn?quarter(S,t):t,at=p=>S.cells[g[p]],free=T.filter(p=>g[p]<0),c0=at(T[0]);
 if(k==='veg'){const part=new Map();let no='';if(free.length)part.set(-1,free);for(const p of T)if(g[p]>=0)part.set(g[p],[...(part.get(g[p])||[]),p]);const use=[],pms={};for(const [i,ps]of part){const c=S.cells[i];if(c&&c.t!=='veg'&&c.t!=='sali'){no=no||'That plot is in use';continue;}if(c?.v?.some(e=>e.id===id)){no=no||VAR[id].name+' is already here';continue;}const pm=bestMonth(c,id);if(pm===undefined){no=no||'The land is busy when '+VAR[id].name.toLowerCase()+' must grow';continue;}pms[i]=pm;use.push(...ps);}
  if(!use.length)return{no};return{cost:0,use,pms,pm:pms[g[use[0]]]};}
 if(k==='crop'){if(!free.length)return{no:'That plot is in use'};if(id==='sboro'&&!S.up.well)return{no:'Boro rice needs a tube well. Buy one under More'};return{cost:SETUP(id)?pc(S,id+'.setup')*free.length/SPB:0,use:free};}
 if(k==='fish'){const c=c0?.t==='pond'?c0:null;if(!c){if(!free.length)return{no:'That plot is in use'};if(free.length<8)return{no:'A pond needs at least 8 squares'};return{cost:pc(S,'pond.dig')*free.length/SPB,dig:1,use:free};}
  const solo=id!=='mix'&&VAR[id].solo;if(c.mix.includes(id))return{no:'Already in this pond'};
  if(c.mix.length&&id!=='mix'&&(solo||c.mix.some(f=>VAR[f].solo)))return{no:(solo?VAR[id].name:VAR[c.mix[0]].name)+' needs its own pond'};return{cost:0,into:g[T[0]],use:c.p};}
 const v=VAR[id],in0=T.find(p=>at(p)?.t===k),c=in0===undefined?null:at(in0);let use=c?.p;if(!c){if(!qn&&T.length===1&&c0)return{no:'That plot is in use'};use=qn?[0,1,4,5].map(i=>rect(S,T[i],T[i]+2*S.cfg.cols+2)).find(a=>a.every(p=>g[p]<0)):stamp(S,T[Math.floor(T.length/2)]);if(!use)return{no:'A shed needs 3 by 3 free squares'};}
 const n=k==='goat'?5:v.lot||1;if((c?count(c):0)+n*(v.unit||1)>CAP[k])return{no:FULL[k]};
 return{cost:n*(pc(S,id+'.price')+shedCost(S,v)),n,use,into:c?g[in0]:undefined};};
const count=c=>c.t==='cow'?c.a.length:c.t==='goat'?Object.values(c.does).reduce((a,b)=>a+b,0):c.lots?c.lots.reduce((s,l)=>s+l.n0*VAR[l.b].unit,0):0;
const nextM=(S,m)=>S.t+((m-mon(S)+12)%12);
const add=(S,c)=>{S.cells.push(c);return c;};
// take some spots out of a field as a field of their own
const split=(S,i,ps)=>{const c=S.cells[i];if(ps.length>=c.p.length)return c;const on=new Set(ps),n=JSON.parse(JSON.stringify(c)),f=ps.length/c.p.length;n.p=[...ps];n.cost=(c.cost||0)*f;c.cost=(c.cost||0)*(1-f);c.p=c.p.filter(p=>!on.has(p));return add(S,n);};
// join a new field to a touching one that is exactly the same
const same=c=>JSON.stringify([c.t,c.born,c.h,c.start,c.b,(c.v||[]).map(e=>[e.id,e.pm,e.run,e.hit]),c.mix,!!c.cur,c.hit]);
const join=(S,c)=>{for(let hit=1;hit;){hit=0;const g=grid(S),k=same(c),me=S.cells.indexOf(c);for(const p of c.p){for(const q of nextTo(S,p)){const o=S.cells[g[q]];if(g[q]!==me&&o&&!o.a&&!o.does&&!o.lots&&same(o)===k){const a=S.cells[Math.min(me,g[q])],b=S.cells[Math.max(me,g[q])];a.p.push(...b.p);a.cost=(a.cost||0)+(b.cost||0);S.cells[Math.max(me,g[q])]=null;c=a;hit=1;break;}}if(hit)break;}}while(S.cells.length&&!S.cells[S.cells.length-1])S.cells.pop();return c;};
const byH=(S,ps)=>[0,1,2].map(h=>[h,ps.filter(p=>S.h[p]===h)]).filter(x=>x[1].length);
const level0=(S,ps)=>{const h=Math.min(...ps.map(p=>S.h[p]));for(const p of ps)S.h[p]=h;return h;};
const place=(S,id,t)=>{const q=quote(S,id,t);if(q.no)return q;if(q.cost>S.cash)return{no:'Not enough cash. You need Rs '+Math.round(q.cost).toLocaleString('en-IN')};
 S.cash-=q.cost;S.spent+=q.cost;S.capx=(S.capx||0)+q.cost;const k=kindOf(id),got=[];let c;
 if(k==='veg'){const g=grid(S),part={};for(const p of q.use)(part[g[p]]=part[g[p]]||[]).push(p);for(const i in part){if(+i<0)for(const [h,ps]of byH(S,part[i])){c=add(S,{t:'veg',born:S.t,v:[{id,pm:q.pms[i]}],cost:0,p:ps,h});got.push(c);}else{c=split(S,+i,part[i]);(c.v=c.v||[]).push({id,pm:q.pms[i]});got.push(c);}}}
 else if(k==='crop')for(const [h,ps]of byH(S,q.use)){c=add(S,{t:id,born:S.t,start:id==='sali'||id==='sboro'?nextM(S,5):S.t,b:nextM(S,10),hit:1,hitB:1,q:1,qb:1,cost:q.cost*ps.length/q.use.length,p:ps,h});got.push(c);}
 else if(k==='fish'){c=S.cells[q.into];if(!c){c=add(S,{t:'pond',born:S.t,mix:[],cur:null,g:0,hit:1,q:1,cost:q.cost,p:[...q.use],h:level0(S,q.use)});got.push(c);}if(id==='mix')c.mix=[...D.mix];else c.mix.push(id);if(c.cur&&c.g===0&&c.at===S.t)c.cur=null;}
 else{c=S.cells[q.into];const base={born:S.t,cost:0,p:[...q.use]};if(!c)base.h=level0(S,q.use);
  if(k==='cow'){if(!c)c=add(S,{t:'cow',a:[],...base});c.a.push({id:S.nid++,b:id,m:0,n:1,p:q.cost-shedCost(S,VAR[id])});}
  else if(k==='pig'||k==='bird'){if(!c)c=add(S,{t:k,lots:[],...base});c.lots.push({id:S.nid++,b:id,n:q.n,n0:q.n,age:0});}
  else{if(!c)c=add(S,{t:'goat',does:{},kids:[],...base});c.does[id]=(c.does[id]||0)+q.n;c.fresh=[...(c.fresh||[]),[S.t,id,q.n]];}
  c.cost+=q.cost;}
 for(const f of got)if(S.cells.includes(f))c=join(S,f);
 return{ok:1,cost:q.cost,i:S.cells.indexOf(c),n:q.use.length};};
// clear crops from some spots; ponds and sheds stay
const clear=(S,ps)=>{const g=grid(S),part={};let n=0;for(const p of ps){const c=S.cells[g[p]];if(c&&c.t!=='pond'&&!c.a&&!c.does&&!c.lots)(part[g[p]]=part[g[p]]||[]).push(p);}for(const i in part){n+=part[i].length;const c=split(S,+i,part[i]);S.cells[S.cells.indexOf(c)]=null;}while(S.cells.length&&!S.cells[S.cells.length-1])S.cells.pop();return n;};
// put a ready-made plan on the land; 'edge' means a border, planted on a raised bund where the land is low
const spotsFor=(S,t)=>{if(t!=='edge')return t;const g=grid(S),E=edge(S).filter(p=>g[p]<0);setH(S,E.filter(p=>S.h[p]===0),1);return E;};
const build=(S,put,skip)=>{for(const [id,...a]of put)for(const t of a){const T=spotsFor(S,t),q=quote(S,id,T);if(q.no||q.cost>S.cash)skip?.(id,q);else place(S,id,T);}return S;};
// the height of some spots changes: crops there become fields of their own, a pond or shed moves as a whole
const setH=(S,ps,h)=>{const g=grid(S),part={};for(const p of ps){S.h[p]=h;if(g[p]>=0)(part[g[p]]=part[g[p]]||[]).push(p);}const N=[];for(const i in part){const c=S.cells[i];if(c.t==='pond'||c.a||c.does||c.lots){c.h=h;for(const p of c.p)S.h[p]=h;}else if(c.h!==h){const n=split(S,+i,part[i]);n.h=h;N.push(n);}}for(const n of N)if(S.cells.includes(n))join(S,n);};
const cowWorth=(S,a)=>pc(S,a.b+'.price')*.8*Math.max(.35,1-.1*(a.n-1));
const kidWorth=(S,k)=>k.n*get(S,k.b+'.wt')*Math.min(1,(k.age+1)/12)*pc(S,'goat.kg')*.85;
const lotWorth=(S,l)=>{const v=VAR[l.b];return l.n*get(S,l.b+'.wt')*Math.min(1,(l.age+1)/(v.m==='lay'?5:v.mo))*pc(S,l.b+'.kg')*.8;};
const cellWorth=(S,c)=>!c?0:c.t==='cow'?c.a.reduce((s,a)=>s+cowWorth(S,a),0):c.t==='goat'?Object.entries(c.does).reduce((s,[b,n])=>s+n*pc(S,b+'.price')*.75,0)+c.kids.reduce((s,k)=>s+kidWorth(S,k),0)+(c.young||0):c.lots?c.lots.reduce((s,l)=>s+lotWorth(S,l),0):0;
const remove=(S,i)=>{const c=S.cells[i];if(!c)return 0;let g=cellWorth(S,c);if(c.t==='pond')g=-Math.min(48000*area(c)*inf(S),Math.max(0,S.cash));S.cash+=g;S.capx=(S.capx||0)-g;S.cells[i]=null;return g;};
const sellCow=(S,i,id)=>{const c=S.cells[i],j=c.a.findIndex(a=>a.id===id);if(j<0)return 0;const g=cowWorth(S,c.a[j]);S.cash+=g;S.capx=(S.capx||0)-g;c.a.splice(j,1);if(!c.a.length)S.cells[i]=null;return g;};
const upCost=(S,k)=>k==='well'?pc(S,'well'):k==='bank'?pc(S,'bank')*areaOf(S,c=>c.t==='pond'):0;
const borrow=(S,amt)=>{if(S.loan)return false;const r=get(S,'loan_rate')/1200,n=54;S.loan={bal:amt,r,wait:6,n,emi:0};S.cash+=amt;return true;};
const worth=S=>S.cash+S.due+(S.ready||[]).reduce((a,o)=>a+o.v,0)-(S.loan?S.loan.bal:0)+S.cells.reduce((s,c)=>s+cellWorth(S,c),0)+(S.landV||0)*inf(S)+gearCost(S)*.5+Object.entries(S.stock||{}).reduce((s,[k,q])=>s+q*stockPrice(S,k),0);
// the same roll for the same month, so what a question says is what happens
const vary=(S,n)=>{const x=Math.sin((S.cfg.seed%9973)*.37+S.t*12.9898+n*78.233)*43758.5453;return x-Math.floor(x);};
// lenders wait only so long: then staff leave and machines, animals and added land are sold
const debtMax=S=>150000*inf(S);
const crisis=S=>{const F=inf(S),got=[];S.staff={};for(const id of Object.keys(S.gear)){if(S.cash>=0)break;S.cash+=S.gear[id]*gearUnit(S,id)*.5;delete S.gear[id];got.push('Machines');}if(S.pol.milk==='doi'&&!S.gear.doi)S.pol.milk='coop';if(S.pol.rice==='mill'&&!S.gear.mill)S.pol.rice='trader';
 S.cells.forEach((c,i)=>{if(S.cash<0&&c&&(c.t==='cow'||c.t==='goat'||c.lots)){S.cash+=cellWorth(S,c);S.cells[i]=null;got.push('Animals');}});if(S.cash<0&&S.landV>0){S.cash+=S.landV*F*.8;S.rentB+=S.landV*F/pc(S,'land.buy');S.landV=0;got.push('Added land');}
 S.took=[...new Set(got)];if(S.cash<-debtMax(S)*.5)S.over=1;};
// ---- growing the farm: machines, safety, staff and land. gear holds units: plots covered for drip, bigha of water for aerators, 1 for the rest
const plotsOf=(S,f)=>areaOf(S,f)*4;
const UNITS={aerator:S=>Math.ceil(plotsOf(S,c=>c.t==='pond')/4),drip:S=>plotsOf(S,c=>c.t==='veg'||c.t==='lemon'||c.t==='banana'),fence:S=>S.h.length/SPB};
const gearUnit=(S,id)=>pc(S,id+'.cost')/(id==='drip'?4:1);
const gearMore=(S,id)=>UNITS[id]?Math.max(0,UNITS[id](S)-(S.gear[id]||0)):S.gear[id]?0:1;
const gearPrice=(S,id)=>gearMore(S,id)*gearUnit(S,id);
const gearCost=S=>Object.keys(S.gear||{}).reduce((s,id)=>s+(S.gear[id]||0)*gearUnit(S,id),0);
const cover=(S,id)=>S.gear?.[id]?Math.min(1,S.gear[id]/Math.max(.01,UNITS[id](S))):0;
const MACH={tiller:1,weeder:1,chaff:1,milker:1,aerator:1,drip:1,mill:1};
const payFor=(S,id)=>{const p=gearPrice(S,id);let off=0;if(S.perk==='half'&&MACH[id])off=Math.min(75000,p*.5);if(S.perk2==='cold'&&id==='cold')off=p*.5;return{p,off,net:p-off};};
const buyGear=(S,id)=>{const q=payFor(S,id);if(!q.p||q.net>S.cash)return false;S.cash-=q.net;S.spent+=q.net;S.capx=(S.capx||0)+q.net;S.gear[id]=(S.gear[id]||0)+gearMore(S,id);if(q.off){if(id==='cold')S.perk2='';else S.perk='';}
 if(id==='mill')S.pol.rice='mill';if(id==='doi')S.pol.milk='doi';if(id==='cart')S.pol.sell='haat';return true;};
const LANDK=[.75,1,1.3];
const landStep=S=>S.cfg.rows<16?{n:S.cfg.cols*Q4,row:1}:{n:S.cfg.rows*Q4,row:0},MAXL=15*SPB;
const landPrice=(S,h,rent)=>landStep(S).n/SPB*pc(S,rent?'land.rent':'land.buy')*LANDK[h];
const addLand=(S,h,rent)=>{const st=landStep(S),p=landPrice(S,h,rent);if(S.h.length+st.n>MAXL)return false;if(!rent){if(p>S.cash)return false;S.cash-=p;S.capx=(S.capx||0)+p;S.spent+=p;S.landV=(S.landV||0)+p/inf(S);}else S.rentB=(S.rentB||0)+p/pc(S,'land.rent');
 const {cols,rows}=S.cfg;if(st.row){for(let i=0;i<st.n;i++)S.h.push(h);S.cfg.rows+=Q4;}else{const H=[],mv=i=>i+Math.floor(i/cols)*Q4;for(let y=0;y<rows;y++){for(let x=0;x<cols;x++)H.push(S.h[y*cols+x]);for(let x=0;x<Q4;x++)H.push(h);}S.h=H;S.cfg.cols+=Q4;for(const c of S.cells)if(c)c.p=c.p.map(mv);}S.cfg.bigha=S.h.length/SPB;return true;};
const LEVELS=[['Family plot'],['Growing farm',90000,1,0],['Market farm',180000,3,0],['Commercial farm',300000,5,0],['Model farm',480000,8,1]];
const bestYear=S=>{let b=0;for(let y=0;y<Math.floor(S.hist.length/12);y++)b=Math.max(b,yearly(S,y).profit/Math.pow(1+get(S,'infl')/100,y));return b;};
const ups=S=>Object.values(S.gear).filter(v=>v>0).length+['well','bank'].filter(k=>S.up[k]).length+(S.landV>0?1:0)+(S.rentB>0?1:0),crewN=S=>Object.values(S.staff).reduce((a,b)=>a+b,0);
const level=S=>{const n=S.lvl||1,q=LEVELS[n];if(!q)return{n,name:LEVELS[n-1][0]};const b=bestYear(S),u=ups(S),c=crewN(S),P=[['p',b,q[1]],['u',u,q[2]],...(q[3]?[['c',c,q[3]]]:[])];return{n,name:LEVELS[n-1][0],next:q[0],parts:P.map(([k,a,z])=>({k,a,z,ok:a>=z})),p:P.reduce((s,[,a,z])=>s+Math.min(1,a/z),0)/P.length};};
const levelUp=S=>{const l=level(S);if(!l.next||!l.parts.every(x=>x.ok)||S.lvT&&S.t-S.lvT<6)return'';S.lvT=S.t;S.lvl++;if(S.lvl===2)S.perk='half';if(S.lvl===4)S.perk2='cold';return LEVELS[S.lvl-1][0];};
const LOANS=[[1e5,3e5,5e5],[3e5,5e5,8e5],[5e5,1e6,15e5],[1e6,2e6,3e6],[1e6,2e6,5e6]];
// ---- prices
const NAMES={banana:'Banana',areca:'Areca nut',fish:'Fish',lemon:'Lemon',goat:'Goats',pig:'Pigs',meat:'Poultry',egg:'Eggs'};
const SDEV={veg:.16,banana:.12,areca:.15,pig:.08,meat:.12,egg:.05,paddy:.08,lemon:.26,fish:.08,milk:.03,goat:.08,feed:.07};
const norm=(a,w)=>{const s=a.reduce((x,v,i)=>x+v*w[i],0);return a.map(v=>v/s);};
const SEA={lemon:norm([1.4,1.35,1.2,1,.9,.8,.75,.75,.85,1,1.2,1.35],D.cal.lemon.s),goat:norm([1.1,.95,.95,1.12,.95,1,.95,.95,.97,1.12,1,1.08],D.cal.goat.s)};
const fishSea=m=>[1.15,1,1,1.05,1,1,1,1,1,1,1,1][m];
for(const k of['banana','areca'])D.num['cap.'+k]=D.num['cap.'+k]||{g:'Market limits',n:(k==='banana'?'Bananas':'Areca nut')+' you can sell at full price',u:'kg a month',lo:k==='banana'?600:60,v:k==='banana'?1200:150,hi:k==='banana'?3000:400,c:'Low',s:'Planning estimate'};
const mkt=(S,k)=>Math.exp((S.x[k]||0))*inf(S);
const milkPrice=(S,b)=>(get(S,'milk.base')+(VAR[b].fat-4)*get(S,'milk.fat'))*mkt(S,'milk');
// price of a stored crop this month: paddy climbs after harvest, vegetables follow their own season
const stockPrice=(S,k)=>k==='paddy'?get(S,'paddy.trader')*(1+get(S,'store.up')/100*Math.min(8,(mon(S)+1)%12))*mkt(S,'paddy'):get(S,k+'.price')*VAR[k].idx[mon(S)]*mkt(S,'veg')*Math.exp(S.x['v_'+k]||0);
const STORES={paddy:1,potato:1,pumpkin:1},COLD={cabbage:1,caul:1,ginger:1};
const CURVE=[1.05,1.25,1.22,1.12,1.04,.97,.9,.83,.76,.7];
const curve=(v,m)=>{if(m>=v.md)return 0;const u=CURVE.slice(0,v.md),s=u.reduce((a,b)=>a+b,0)/v.md;return u[m]/s;};
// ---- fish
const NICHE={Top:0,Middle:1,Bottom:2};
const pondPlan=(S,mix)=>{ // one bigha
 if(!mix.length)return null;const f0=VAR[mix[0]];
 if(f0.solo){const y=get(S,f0.id+'.yield');return{solo:1,kg:{[f0.id]:y},seed:get(S,f0.id+'.seedn')*get(S,f0.id+'.seed'),feed:y*get(S,f0.id+'.feed')};}
 const carp=mix.filter(i=>VAR[i].level!=='Extra'),kg={};let seed=0,feed=0;
 if(carp.length){const w=carp.map(i=>D.mixw[D.mix.indexOf(i)]),W=w.reduce((a,b)=>a+b,0),lv=new Set(carp.map(i=>VAR[i].level)).size;
  const cap=get(S,'carp.yield')*[0,.55,.78,1][lv],n=get(S,'carp.seedn');
  carp.forEach((i,j)=>{const sh=w[j]/W;kg[i]=cap*sh*VAR[i].grow/1.06;seed+=n*sh*get(S,i+'.seed');feed+=kg[i]*get(S,'carp.feed')*(i==='silver'?.6:i==='grass'?.7:1.08);});}
 if(mix.includes('pabda')){kg.pabda=40;seed+=535*get(S,'pabda.seed');feed+=40*60;}
 return{kg,seed,feed};};
const WHO=['A wedding house','A school kitchen','A hotel in town','A Bihu committee','A tea garden canteen','A shop in Guwahati'];
const GROW=[0,0,.06,.1,.13,.14,.14,.14,.13,.1,.06,0];
// ---- selling the harvest
const milkSale=(S,milkL,way)=>{if(way==='doi'){const F=inf(S),all=Object.values(milkL).reduce((a,b)=>a+b,0),d=Math.min(all,get(S,'doi.cap')*30.4),k=all?1-d/all:0,rest={};for(const b in milkL)rest[b]=milkL[b]*k;const c=milkSale(S,rest,'coop');return{milk:c.milk+d*(get(S,'doi.price')-get(S,'doi.run'))*F,sub:c.sub,van:0};}let homeL=way==='home'?20*30.4:0,coopL=0,milk=0;const F=inf(S),cm=get(S,'cap.milk')*30.4;for(const b in milkL){const l=milkL[b],p=milkPrice(S,b),h=Math.min(l,homeL);homeL-=h;const full=Math.max(0,Math.min(l-h,cm-coopL));milk+=h*(p+get(S,'milk.home')*F)*.95+full*p+(l-h-full)*p*.75;coopL+=l-h;}return{milk,sub:Math.min(coopL,50*30.4)*(S.t<3?5:get(S,'milk.sub')),van:way==='home'?900*F:0};};
const millV=(S,q)=>q*(get(S,'mill.out')/100*get(S,'mill.price')+1.2-get(S,'mill.run'))*inf(S);
const haatDays=S=>S.staff.manager?0:get(S,'haat.days')*(S.gear.cart?.5:1),haatFee=S=>get(S,'haat.cost')*(S.gear.cart?.3:1)*inf(S);
const catOf=k=>k.startsWith('v_')?VAR[k.slice(2)].name:k==='milk'?'Milk':k==='paddy'||k==='joha'?'Rice':NAMES[k];
// how much of the weekly-market gain each thing gets: vegetables all of it, animals and fish less, because their traders pay closer to the market
const HAAT={lemon:1,banana:1,fish:.45,egg:.45,meat:.35,goat:.25},haatUp=(S,k)=>get(S,'haat.up')/100*(k.startsWith('v_')?1:HAAT[k]||0);
// every way to sell one thing, with the money it brings
const ways=(S,o)=>{const F=inf(S),k=o.k,id=k.replace('v_',''),m=(mon(S)+11)%12,L=[];
 if(k==='milk'){const c=milkSale(S,S.milkL,'coop'),h=milkSale(S,S.milkL,'home');const W=[['coop',c.milk+c.sub],['home',h.milk+h.sub-h.van]];if(S.gear.doi){const d=milkSale(S,S.milkL,'doi');W.push(['doi',d.milk+d.sub]);}return W;}
 L.push(['trader',o.v]);if(S.order?.k===k&&S.order.left>0){const n=Math.min(o.q,S.order.left);L.unshift(['order',o.v*(1+S.order.b*n/o.q)]);}
 if(k==='paddy'&&S.gear.mill)L.push(['mill',millV(S,o.q)]);
 if(k==='paddy')L.push(['govt',o.q*get(S,'paddy.govt')*F]);
 if(haatUp(S,k)&&k!=='v_mustard'){const kg=k==='egg'?o.q/18:o.q,sh=Math.min(1,(S.haatkg??600)/Math.max(1,kg)),have=S.lab?S.lab[1]-S.lab[0]:0,d=S.haat?0:haatDays(S),pay=Math.max(0,d-Math.max(0,have))*get(S,'wage')*F;L.push(['haat',o.v*(1+haatUp(S,k)*sh)-(S.haat?0:haatFee(S))-pay]);}
 if(STORES[id]||S.gear.cold&&COLD[id])L.push(['store',0]);
 if(k==='fish'){const c=o.at.map(i=>S.cells[i]).filter(c=>c?.t==='pond'&&c.cur&&!VAR[c.cur[0]].solo&&c.net);if(c.length&&(m===11||m===0)){const more=c.reduce((s,c)=>s+(1-c.sold)/c.net,0)/c.length;L.push(['all',o.v*(1+more*.94)],['wait',0]);}}
 if(k==='goat')L.push(['wait',0]);
 return L;};
const usualWay=(S,o)=>{const w=ways(S,o).map(x=>x[0]);if(w.includes('order'))return'order';const p=o.k==='milk'?S.pol.milk:o.k==='paddy'?S.pol.rice:S.pol.sell;return w.includes(p)?p:w[0];};
const collect=(S,k,way,quiet)=>{const j=(S.ready||[]).findIndex(o=>o.k===k);if(j<0)return 0;const o=S.ready[j],w=ways(S,o).find(x=>x[0]===way)||ways(S,o)[0];way=w[0];S.ready.splice(j,1);S.cash+=o.v;const h=S.hist[S.hist.length-1],cat=catOf(k),adj=(kk,a)=>{S.cash+=a;if(a>0||kk===cat){h.I[kk]=(h.I[kk]||0)+a;h.inc+=a;if(S.last){S.last.inc+=a;S.last.net+=a;}}else{h.C[kk]=(h.C[kk]||0)-a;h.cost-=a;if(S.last){S.last.cost-=a;S.last.net+=a;}}};
 if(way==='haat'){const kg=k==='egg'?o.q/18:o.q,first=!S.haat;if(first){adj('Transport',-haatFee(S));const d=haatDays(S),pay=Math.max(0,d-Math.max(0,S.lab?S.lab[1]-S.lab[0]:0))*get(S,'wage')*inf(S);if(pay>0)adj('Hired labour',-pay);if(S.lab)S.lab[0]+=d;S.haat=1;}adj(cat,o.v*haatUp(S,k)*Math.min(1,S.haatkg/Math.max(1,kg)));S.haatkg=Math.max(0,S.haatkg-kg);}
 else if(way==='store'){adj(cat,-o.v);const id=k.replace('v_','');S.stock[id]=(S.stock[id]||0)+o.q;}
 else if(way==='order'){adj(cat,w[1]-o.v);const O=S.order;O.left-=o.q;if(O.left<=.5){S.rep=Math.min(5,(S.rep||0)+1);S.log.push([S.t,'good','Order delivered: '+O.who+'.']);S.done=O.who;S.odone=(S.odone||0)+1;S.order=null;}}
 else if(way==='mill')adj(cat,w[1]-o.v);
 else if(way==='govt'){const g=o.q*get(S,'paddy.govt')*inf(S);adj(cat,g-o.v);S.cash-=g;S.due+=g;}
 else if(way==='home'||way==='doi'){const c=milkSale(S,S.milkL,'coop'),n=milkSale(S,S.milkL,way);adj('Milk',n.milk-c.milk);adj('Milk subsidy',n.sub-c.sub);if(n.van)adj('Milk delivery',-n.van);}
 else if(way==='all'){adj(cat,w[1]-o.v);for(const i of o.at){const c=S.cells[i];if(c?.cur&&!VAR[c.cur[0]].solo){c.sold=1;c.cur=null;}}}
 else if(way==='wait'){adj(cat,-o.v);if(k==='fish')for(const i of o.at){const c=S.cells[i];if(c?.cur&&c.net){c.sold=Math.max(0,c.sold-c.net);c.net=0;}}else for(const [i,b,n]of S.kidsold)S.cells[i]?.kids?.push({b,n,age:11});}
 h.cash=S.cash;if(!quiet){if(k==='milk')S.pol.milk=way;else if(k==='paddy'&&way!=='store')S.pol.rice=way;else if(way==='haat'||way==='trader')S.pol.sell=way;}return w[1];};
// the manager takes the best offer that pays now
const managerSells=S=>{let v=0,n=0;for(const o of[...(S.ready||[])]){const w=ways(S,o).filter(x=>!['all','wait','store'].includes(x[0])).sort((a,b)=>b[1]-a[1])[0];v+=collect(S,o.k,w[0],1);n++;}return n?v:0;};
const sellRest=S=>{let n=0;for(const o of[...(S.ready||[])]){collect(S,o.k,usualWay(S,o),1);n++;}return n;};
// big kids can go early, at a lower weight
const bigKids=(S,i)=>(S.cells[i]?.kids||[]).filter(k=>k.age>=7);
const kidsNow=(S,i)=>bigKids(S,i).reduce((s,k)=>s+k.n*.9*get(S,k.b+'.wt')*k.age/12*get(S,'goat.kg')*mkt(S,'goat')*.95,0);
const sellKids=(S,i)=>{const v=kidsNow(S,i),c=S.cells[i];c.kids=c.kids.filter(k=>k.age<7);S.cash+=v;const h=S.hist[S.hist.length-1];if(h){h.I.Goats=(h.I.Goats||0)+v;h.inc+=v;h.cash=S.cash;}return v;};
// ---- one month
const step=S=>{
 if(S.ready?.length)sellRest(S);const HV=S.cfg.play&&!S.pre,where={},mark=k=>{if(at>=0)(where[k]=where[k]||[]).includes(at)||where[k].push(at);};S.ready=[];S.kidsold=[];S.haat=0;S.haatkg=S.gear.cart?1500:600;S.done='';const GR=S.gear,cv={drip:cover(S,'drip'),aer:cover(S,'aerator'),fence:cover(S,'fence')},cropL=GR.tiller?1-get(S,'tiller.save')/100:1,vegL=cropL*(GR.weeder?1-get(S,'weeder.save')/100:1),milkLab=GR.milker?1-get(S,'milker.save')/100:1;
 const m=mon(S),I={},C={},ev=[],yr=S.t%12===0,inn=(k,v)=>{if(v)I[k]=(I[k]||0)+v;},out=(k,v)=>{if(v)C[k]=(C[k]||0)+v;},E=S.cfg.events,F=inf(S),J=S.jobs||{},PL=S.cfg.play||S.pre,by=S.by={},made=S.made={},stk=S.stock=S.stock||{},P=S.pol,rain=m>=5&&m<=8;S.jobs={};let at=-1,hh=1,HF=1;const rq={};const add=(v)=>{by[at]=(by[at]||0)+v;};
 if(S.due){S.cash+=S.due;S.due=0;}
 if(E)for(const k in SDEV)S.x[k]=.85*(S.x[k]||0)+nrm(S)*SDEV[k]*.527;
 if(E){const used=new Set(S.cells.flatMap(c=>(c?.v||[]).map(e=>'v_'+e.id)));for(const k of used)S.x[k]=.8*(S.x[k]||0)+nrm(S)*.17;}
 // manure from animals replaces up to a quarter of crop inputs
 const layers=S.cells.reduce((s,c)=>s+(c?.t==='bird'?c.lots.reduce((a,l)=>a+(VAR[l.b].m==='lay'?l.n:0),0):0),0),crowd=layers?Math.max(0,1-get(S,'bird.free')*S.cfg.bigha/layers):0,wk=vary(S,5)<.5?.3:1,pk=vary(S,6)<.5?.2:1;
 const Q={},sale=(k,q,v)=>{if(!Q[k])Q[k]=[0,0];Q[k][0]+=q;Q[k][1]+=v;if(at>=0){add(v);mark(k);}};let dung=0,cropB=0;for(const c of S.cells){if(!c)continue;if(c.t==='cow')dung+=c.a.reduce((s,a)=>s+VAR[a.b].dung*.365,0);else if(c.t==='goat')dung+=count(c)*.2;else if(c.t==='sali'&&c.v)cropB+=area(c);else if(c.lots)dung+=c.lots.reduce((s,l)=>s+l.n*(c.t==='pig'?.4:.015),0);else if(c.t!=='pond')cropB+=area(c);}
 if(GR.compost&&dung>0){const u=Math.min(10,dung*.5);dung-=u;inn('Vermicompost',u*400/12*get(S,'compost.price')*F);}const cvr=cropB?Math.min(1,dung/(cropB*1.34)):0,mat=1-.25*cvr;S.cover=cvr;
 // flood: chance from land type and district, then mild, bad or severe
 if(m===5){S.fm=E&&rnd(S)<Math.min(.85,D.zones[S.cfg.zone][1]*D.dist[S.cfg.dist||0][2])?5+Math.floor(rnd(S)*4):-1;}
 S.flood=null;let sev=0;if(S.after>0)S.after--;
 if(S.fm===m&&m>=5&&m<=8){const u=rnd(S);sev=u<.45?.6:u<.82?1:1.35;S.flood=sev;S.after=2;ev.push(['bad',(sev<1?'A small flood':sev>1.2?'A severe flood':'A flood')+' came. '+(sev>1.2?'Sand is left on the fields and banks are broken.':'Crops, fish and animals were hit.'),'flood']);}
 const G=S.guard||{},fl=k=>Math.min(.98,D.loss[k]*(S.mend>S.t?1-get(S,'spare.mend')/100:1)*sev*(.75+.5*rnd(S))*HF);
 // dry winter and cold
 if(m===10){S.dry=E&&rnd(S)<get(S,'r.dry')/100?1:0;if(S.dry)ev.push(['bad','Very little rain is expected this winter. Unwatered crops will suffer.','dry']);}if(m===4)S.dry=0;
 const dryNow=S.dry&&(m>=10||m<=3);
 if(E&&m===4&&rnd(S)<(S.up.vacc?.03:.1)&&S.cells.some(c=>c?.t==='cow')){S.sick=2;ev.push(['bad','Cattle disease outbreak. Milk falls for two months.']);}
 const hitG=E&&S.cells.some(c=>c?.t==='goat')&&rnd(S)<get(S,'r.goat')/1200*(S.up.vacc?.2:1);if(hitG)ev.push(['bad','Goat plague reached your flock. About a quarter died.']);
 const hitP=E&&S.cells.some(c=>c?.t==='pig')&&rnd(S)<get(S,'r.asf')/1200*(S.up.bio?.35:1);if(hitP)ev.push(['bad','African swine fever. Almost all your pigs died. There is no vaccine to buy and no payment for pigs that die.','asf']);
 const hitB=E&&S.cells.some(c=>c?.t==='bird')&&rnd(S)<get(S,'r.bird')/1200*(S.up.vacc?.5:1.3);if(hitB)ev.push(['bad','Disease in the poultry house. Half the birds died.']);
 const hitF=E&&m===11&&S.cells.some(c=>c?.t==='pond'&&c.cur)&&rnd(S)<get(S,'r.fish')/100*(S.up.care?.45:1)*(1-.3*cv.aer)?.15+.3*rnd(S):0;if(hitF)ev.push(['bad','Red spot disease in the ponds. '+Math.round(hitF*100)+'% of the fish were lost.']);
 let lab=0,green=0,need=0,straw=0,litres=0;const milkL={};
 for(let i=0;i<S.cells.length;i++){const c=S.cells[i];if(!c)continue;at=i;hh=c.h??1;const A=area(c);HF=hh===0?get(S,'low.flood'):hh===2?get(S,'high.flood'):1;
  if(c.v)for(const e of c.v){const v=VAR[e.id],rel=(m-e.pm+12)%12,p=e.id;
   if(rel===0){e.run=1;e.hit=1;e.q=v.suit[e.pm]*(E?Math.max(.35,1+.17*nrm(S)):1);}
   if(!e.run||rel>=v.dur)continue;
   if(S.flood)e.hit*=1-fl('veg');if(!S.up.well&&(m>=10||m<=3)&&!cv.drip){if(J.pump==='yes'&&v.water<.95)out('Pump hire',A*get(S,'pump.cost')*F);else e.hit*=1-(1-v.water)*(dryNow?.9:.5)/2*(hh===2?1.4:1);}
   if(hh===0&&rain)e.hit*=1-get(S,'low.veg')/100;
   if(S.pest===p){if(J.pest==='leave')e.hit*=1-get(S,'pest.leave')/100*pk;else{e.hit*=1-.06*pk;out('Seed and fertiliser',A*get(S,'pest.cost')*F);}}
   if(rel===1&&J.weed==='skip'){e.hit*=1-get(S,'weed.skip')/100*wk;lab-=A*get(S,p+'.lab')/v.dur*.7;}else if(rel===1&&J.weed==='half'){e.hit*=1-get(S,'weed.half')/100*wk;lab-=A*get(S,p+'.lab')/v.dur*.35;}
   out('Seed and fertiliser',A*get(S,p+'.mat')*F*mat*(rel===0?.45:.55/(v.dur-1)));lab+=A*get(S,p+'.lab')/v.dur*vegL;
   const kg=A*get(S,p+'.yield')*e.q*e.hit*v.h[rel]*(1+get(S,'drip.gain')/100*cv.drip);if(kg){made.veg=(made.veg||0)+kg;if(STORES[p]&&PL)made[p]=(made[p]||0)+kg;if(J[p]==='store')stk[p]=(stk[p]||0)+kg;else sale('v_'+p,kg,kg*get(S,p+'.price')*v.idx[m]*mkt(S,'veg')*Math.exp(S.x['v_'+p]||0)*(S.crash>S.t?.4:1));}
   if(rel===v.dur-1)e.run=0;}
  if(c.t==='sali'||c.t==='sboro'){
   if(S.t>=c.start){if(m===5){c.hit=c.sand?.75:1;c.sand=0;c.q=E?Math.max(.6,1+.1*nrm(S)):1;c.var=P.rvar;if(c.var==='sub1')out('Seed and fertiliser',80*A*F);}
    if(S.flood&&m>=5){c.hit*=1-fl('sali')*(c.var==='sub1'?1-get(S,'sub1.save')/100:1);if(sev>1.2)c.sand=1;}
    if(m===7&&J.weed==='skip'){c.hit*=1-get(S,'weed.skip')/100*wk;lab-=A*get(S,'rice.lab')*D.cal.sali.w[m];}else if(m===7&&J.weed==='half'){c.hit*=1-get(S,'weed.half')/100*wk;lab-=A*.5*get(S,'rice.lab')*D.cal.sali.w[m];}
    lab+=A*get(S,'rice.lab')*D.cal.sali.w[m]*cropL;out('Seed and fertiliser',A*Math.max(0,get(S,'sali.mat')-(GR.tiller?get(S,'tiller.hire'):0))*F*D.cal.sali.w[m]*mat);
    const kg=A*get(S,'sali.yield')*c.q*c.hit*D.cal.sali.s[m]*(hh===2?1-get(S,'high.rice')/100:1)*(c.var==='joha'?get(S,'joha.yield')/100:1);if(kg)rice(kg,c.var==='joha');if(m===11)S.straw+=A*get(S,'sali.yield')*c.q*c.hit;}
   if(c.t==='sboro'&&S.t>=c.b){if(m===10){c.hitB=1;c.qb=E?Math.max(.6,1+.1*nrm(S)):1;}
    if(S.flood&&m===5)c.hitB*=1-fl('boro');if(dryNow&&m===2)c.hitB*=.82;lab+=A*get(S,'rice.lab')*D.cal.boro.w[m]*cropL;out('Seed and fertiliser',A*Math.max(0,get(S,'boro.mat')-(GR.tiller?get(S,'tiller.hire'):0))*F*D.cal.boro.w[m]*mat);
    const kg=A*get(S,'boro.yield')*c.qb*c.hitB*D.cal.boro.s[m]*(hh===2?1-get(S,'high.rice')/100:1);if(kg)rice(kg);if(m===4)S.straw+=.8*A*get(S,'boro.yield')*c.qb*c.hitB;}}
  else if(c.t==='lemon'){const y=Math.floor((S.t-c.born)/12),g=D.lemonGrow[Math.min(4,y)];
   if(S.flood){const l=fl('lemon');c.hit*=1-l;if(l>.5)c.born=Math.min(S.t,c.born+8);out('Flood repairs',2000*A*sev*F);}else if(hh===0&&rain)c.hit*=1-get(S,'low.tree')/100;else if(dryNow&&!S.up.well)c.hit*=.95;else c.hit=Math.min(1,c.hit+.08);
   if(y>0||S.t-c.born>5){const u=y<1?.5:.6+.4*g;lab+=A*get(S,'lemon.lab')*D.cal.lemon.w[m]*(.35+.65*g)*vegL;out('Seed and fertiliser',A*get(S,'lemon.mat')*F*D.cal.lemon.w[m]*u*mat);}
   const kg=A*get(S,'lemon.yield')*g*c.hit*D.cal.lemon.s[m]*(1+get(S,'drip.gain')/100*cv.drip);if(kg)sale('lemon',kg,kg*(S.fixL?.till>S.t?S.fixL.p:get(S,'lemon.price')*SEA.lemon[m]*mkt(S,'lemon')));}
  else if(TREE(c.t)){const id=c.t,a=S.t-c.born,L=D.treeLife[id];if(L&&a>0&&a%L===0){out('Seed and fertiliser',pc(S,id+'.setup')*A*.75);c.born=S.t;}
   const y=Math.floor((S.t-c.born)/12),gr=D.treeGrow[id],g=gr[Math.min(gr.length-1,y)];if(S.flood){c.hit*=1-fl(id);out('Flood repairs',1600*A*sev*F);}else if(hh===0&&rain)c.hit*=1-get(S,'low.tree')/100*(id==='areca'?.5:1);else c.hit=Math.min(1,c.hit+.07);
   lab+=A*get(S,id+'.lab')*D.cal[id].w[m]*(.4+.6*g);if(y>0)out('Seed and fertiliser',A*get(S,id+'.mat')*F*D.cal[id].w[m]*mat);const kg=A*get(S,id+'.yield')*g*c.hit*D.cal[id].s[m]*(id==='banana'?1+get(S,'drip.gain')/100*cv.drip:1);if(kg)sale(id,kg,kg*get(S,id+'.price')*mkt(S,id));}
  else if(c.t==='napier'){const a=S.t-c.born;if(a>0&&a%48===0){out('Seed and fertiliser',pc(S,'napier.setup')*A);c.born=S.t;}
   if(S.flood)c.hit*=1-fl('napier');else c.hit=Math.min(dryNow&&!S.up.well?.5:hh===0&&rain?.75:1,c.hit+.25);
   const g=(S.t-c.born<3?0:1)*c.hit*(S.up.well&&(m<3||m>9)?1.2:1);green+=A*get(S,'napier.yield')*D.cal.napier.s[m]*g;
   lab+=A*get(S,'napier.lab')*D.cal.napier.w[m];out('Seed and fertiliser',A*get(S,'napier.mat')*F*D.cal.napier.w[m]*mat);}
  else if(c.t==='pond'){
   if(!c.cur&&c.mix.length&&m>=2&&m<=7&&!(J.stock==='wait'&&m<7)){c.sold=0;c.big=J.stock==='big'?1:0;c.cur=[...c.mix];c.g=0;c.hit=1;c.at=S.t;c.q=E?Math.max(.5,1+.12*nrm(S)):1;const p=pondPlan(S,c.cur);out('Fish seed and feed',A*(p.seed*(c.big?get(S,'year.seed'):1)+get(S,'pond.lime'))*F);}
   if(c.cur){const p=pondPlan(S,c.cur);lab+=A*get(S,'pond.lab')*D.cal.pond.w[m];
    if(hh===2&&(m>=10||m<=4))out('Pump hire',A*get(S,'high.pump')*F);
    if(GROW[m]){c.g+=GROW[m]*(hh===2?1-get(S,'high.pond')/100:1);out('Fish seed and feed',A*p.feed*GROW[m]*F*Math.exp(S.x.feed||0)*Math.max(.3,c.hit));}
    if(S.flood){const l=fl('pond')*(S.up.bank?.3:1)*(G.fish||1);c.hit*=1-l;out('Flood repairs',get(S,'repair')*A*sev*(S.up.bank?.4:1)*F);}
    if(hitF)c.hit*=1-hitF;if(S.up.care)out('Vet and medicine',get(S,'care')*A/12*F);
    const rem=1-(c.sold||0),jf=J.fish,sh=p.solo?(m===10?1:0):m===11||m===0?(jf==='none'?0:jf==='all'?rem:Math.min(rem,m===11?.4:.3)):m===1?rem:0;
    if(sh&&c.g>.1){for(const f in p.kg){const kg=A*p.kg[f]*c.g*c.q*c.hit*sh*S.skill.fish*(c.big?1+get(S,'year.gain')/100:1)*(1+get(S,'aerator.gain')/100*cv.aer);sale('fish',kg,kg*get(S,f+'.price')*fishSea(m)*mkt(S,'fish'));}c.sold=(c.sold||0)+sh;c.net=sh;if(p.solo||c.sold>.99)c.cur=null;}}}
  else if(c.t==='cow'){const fd=P.feed==='rich'?1:P.feed==='lean'?-1:0,n=c.a.length,ef=Math.min(1,.6+.8/n);
   for(let j=c.a.length-1;j>=0;j--){const a=c.a[j],v=VAR[a.b],b=a.b,L0=get(S,b+'.milk')*curve(v,a.m),L=Math.max(0,L0&&L0+fd*(fd<0?1.2:1)*get(S,'feed.milk'))*(hh===0&&rain?.92:1)*(S.sick?.65:1)*(S.after?.75:1)*S.skill.milk*(a.ill>S.t?.5:1)*(v.id==='hf'&&m>=5&&m<=8?.92:1);
    milkL[b]=(milkL[b]||0)+L*30.4;if(L){add(L*30.4*milkPrice(S,b));mark('milk');}litres+=L;need+=get(S,b+'.green')*30.4*(GR.chaff?1-get(S,'chaff.save')/100:1);straw+=get(S,b+'.straw')*30.4*(GR.chaff?1-get(S,'chaff.save')/100:1);
    out('Cattle and goat feed',Math.max(.3,get(S,b+'.c0')*(L?1:1.3)+.4*L0+(L0?fd:0))*30.4*get(S,'conc.price')*F*Math.exp(S.x.feed||0));
    out('Vet and medicine',(get(S,b+'.vet')+(S.up.vacc?get(S,'vacc_cow'):0)+(S.up.ins?get(S,'ins')/100*get(S,b+'.price'):0))*F/12);
    lab+=get(S,'cow.lab')*v.labf*ef/12*milkLab;
    if(a.m===3){if(S.pol.calf==='keep'&&(E?rnd(S):.4)<.45){(c.y=c.y||[]).push({b,age:3});}else inn('Calves',get(S,b+'.calf')*F);}
    a.m++;if(a.m>=v.ci){a.m=0;a.n++;}
    const p=get(S,b+'.death')/1200*(S.up.vacc?.8:1.6)*(S.sick?3:1)*(hh===0?get(S,'low.ill'):1)*(S.flood?1+8*sev*(G.animals||1)*HF:1);
    if(E&&rnd(S)<p){const pay=S.up.ins?.8*pc(S,b+'.price'):0;if(pay)inn('Insurance',pay);ev.push(['bad',v.name+' died.'+(pay?' Insurance paid.':'')]);c.a.splice(j,1);again(c,b);}
    else if(a.n>7){const g=cowWorth(S,a);inn('Calves',g);ev.push(['info',v.name+' got old and was sold.']);c.a.splice(j,1);again(c,b);}}
   if(S.flood)out('Flood repairs',900*sev*n*F*HF);
   if(c.y){for(const y of c.y){y.age++;out('Raising calves',get(S,'heifer')*VAR[y.b].dung/10*F);need+=6*30;if(y.age>=28){if(c.a.length<8){c.a.push({id:S.nid++,b:y.b,m:0,n:1,p:0});ev.push(['good','A '+VAR[y.b].name+' you raised has had her first calf and is giving milk.']);}else{inn('Calves',pc(S,y.b+'.price')*.75);ev.push(['good','You sold a young '+VAR[y.b].name+' you raised.']);}y.done=1;}}c.y=c.y.filter(y=>!y.done);}
   if(!c.a.length&&!c.y?.length)S.cells[i]=null;}
  else if(c.lots){
   for(const l of c.lots){const v=VAR[l.b],b=l.b,yr1=v.m==='lay';let feed=l.n*get(S,b+'.feed')/(yr1?12:v.mo);if(yr1&&crowd>0)feed+=l.n*crowd*Math.max(0,get(S,'bird.full')-get(S,b+'.feed'))/12;if(v.duck&&S.cells.some(x=>x?.t==='pond'))feed*=.75;
    out('Pig and poultry feed',feed*F*Math.exp(S.x.feed||0));out('Vet and medicine',l.n*(get(S,b+'.vet')/(yr1?12:v.mo)+(S.up.bio&&c.t==='pig'?get(S,'bio')/12:0))*F);lab+=l.n*get(S,b+'.lab')/12*Math.min(1,.5+(c.t==='pig'?2:60)/l.n0);
    l.n*=1-get(S,b+'.mort')/100/(yr1?12:v.mo)*(hh===0&&!v.duck?get(S,'low.ill'):1);if(S.flood)l.n*=1-(v.duck?.1:c.t==='pig'?.12:.35)*Math.min(1,sev*(G.animals||1)*HF);if(hitP&&c.t==='pig')l.n*=.04;if(hitB&&c.t==='bird')l.n*=v.duck?.75:.5;
    l.age++;if(yr1&&l.age>v.first){const e=l.n*get(S,b+'.eggs')/12;sale('egg',e,e*get(S,b+'.egg')*mkt(S,'egg'));}
    if(l.age>=v.mo||l.n<l.n0*.1){const kg=l.n*get(S,b+'.wt')*Math.min(1,l.age/(yr1?5:v.mo)),k=c.t==='pig'?'pig':'meat';sale(k,kg,kg*get(S,b+'.kg')*mkt(S,k)*(k==='pig'&&(m===0||m===3||m===11)?1.06:1));
     const cost=l.n0*pc(S,b+'.price');if(S.pol.rebuy&&S.cash>cost*1.2){out('Young animals',cost);l.n=l.n0;l.age=0;}else l.n=0;}}
   c.lots=c.lots.filter(l=>l.n>0);if(!c.lots.length)S.cells[i]=null;}
  else if(c.t==='goat'){if(hitG){for(const b in c.does)c.does[b]=Math.max(0,Math.round(c.does[b]*.76));c.kids.forEach(k=>k.n*=.7);if(!count(c)){c.does={};}}
   if(m===0&&E&&rnd(S)<.2)c.kids.forEach(k=>{if(k.age<3)k.n*=.85;});
   for(const b in c.does){const d=c.does[b],late=(c.fresh||[]).filter(f=>f[1]===b&&S.t-f[0]<5).reduce((s,f)=>s+f[2],0);
    const born=(d-late)*get(S,b+'.litter')*get(S,b+'.births')/12*Math.max(.1,1-get(S,b+'.mort')/100*(S.up.vacc?1:1.4)*(hh===0?get(S,'low.ill'):1));if(born>0)c.kids.push({b,n:born,age:0});
    out('Cattle and goat feed',d*get(S,b+'.feed')*F*Math.exp(S.x.feed||0)/12);out('Vet and medicine',d*(300+(S.up.vacc?get(S,'vacc_goat'):0))*F/12);lab+=d*get(S,'goat.lab')/12*Math.min(1,.7+3/d);}
   if(S.flood)c.kids.forEach(k=>k.n*=1-Math.min(.9,.18*sev*(G.animals||1)*HF));
   for(const k of c.kids){k.age++;if(k.age>=12){const kg=k.n*.87*get(S,k.b+'.wt');sale('goat',kg,kg*get(S,'goat.kg')*SEA.goat[m]*mkt(S,'goat'));S.kidsold.push([i,k.b,k.n]);k.n=0;}}c.kids=c.kids.filter(k=>k.n);}
 }
 function again(c,b){const p=pc(S,b+'.price');if(S.pol.rebuy&&S.cash>p*1.3){c.a.push({id:S.nid++,b,m:0,n:1,p});S.cash-=p;S.capx=(S.capx||0)+p;ev.push(['info','A new '+VAR[b].name+' was bought to replace it.']);}}
 at=-1;
 for(const k in stk){if(stk[k]>0&&(!PL||J[k]==='all'||m===7)){const v=stk[k]*stockPrice(S,k);if(k==='paddy')inn('Rice',v);else inn(VAR[k].name,v);stk[k]=0;}else stk[k]*=1-get(S,k==='paddy'?'store.paddy':'store.potato')/100*(GR.cold&&k!=='paddy'?.35:GR.store?.4:1);if(stk[k]<1)delete stk[k];}
 function rice(kg,joha){if(joha){const v=kg*get(S,'joha.price')*mkt(S,'paddy');add(v);inn('Rice',v);mark('joha');rq.joha=[(rq.joha?.[0]||0)+kg,(rq.joha?.[1]||0)+v];return;}if(PL)made.paddy=(made.paddy||0)+kg;if(J.paddy==='store'){stk.paddy=(stk.paddy||0)+kg;return;}if(P.rice==='mill'&&!HV){const v=millV(S,kg);add(v);inn('Rice',v);return;}const g=S.pol.rice==='govt'&&!HV,v=kg*get(S,g?'paddy.govt':'paddy.trader')*(g?F:mkt(S,'paddy'));add(v);inn('Rice',v);mark('paddy');rq.paddy=[(rq.paddy?.[0]||0)+kg,(rq.paddy?.[1]||0)+v];if(g){S.late=(S.late||0)+v;}}
 // selling more than the local market takes pushes the price down
 S.glut=[];if((P.sell==='haat'||S.staff.manager)&&!HV){const vq=Object.keys(Q).filter(k=>k.startsWith('v_')),tot=vq.reduce((s,k)=>s+Q[k][0],0);if(tot>20){const share=Math.min(1,S.haatkg/tot);for(const k of vq)Q[k][1]*=1+get(S,'haat.up')/100*share;out('Transport',haatFee(S));lab+=haatDays(S);}}
 for(const k in Q){const [q,v]=Q[k],vg=k.startsWith('v_'),cap=get(S,vg?'cap.veg':'cap.'+k),f=q<=cap?1:Math.max(.5,Math.pow(cap/q,.22));if(f<.93)S.glut.push(k);if(HV&&where[k])S.ready.push({k,q,v:v*f,at:where[k]});inn(vg?VAR[k.slice(2)].name:NAMES[k],v*f);}
 S.guard=null;
 // fodder and straw
 const used=Math.min(green,need);const buy=need-used,cg=get(S,'cap.green'),gx=(buy>cg?Math.min(6,1+.6*(1-cg/buy)+.3*Math.max(0,buy/cg-1.5)):1)*(S.after?1.5:1)*(dryNow?1.25:1);S.gx=gx;out('Cattle and goat feed',buy*get(S,'green.buy')*gx*F);inn('Fodder',(green-used)*get(S,'green.sell')*F);S.fod=[green,need];
 const su=Math.min(S.straw,straw);S.straw-=su;out('Cattle and goat feed',(straw-su)*get(S,'straw.price')*F);if(m===4&&S.straw>0&&!straw){inn('Rice',S.straw*get(S,'straw.price')*.3*F);S.straw=0;}
 // milk
 {const w=HV?'coop':P.milk,o=milkSale(S,milkL,w);inn('Milk',o.milk);inn('Milk subsidy',o.sub);if(w==='home'&&litres){lab+=6;out('Milk delivery',o.van);}if(HV&&litres){S.milkL=milkL;S.ready.push({k:'milk',q:litres*30.4,v:o.milk+o.sub,at:where.milk});}}S.litres=litres;
 if(HV)for(const k in rq)if(where[k])S.ready.push({k,q:rq[k][0],v:rq[k][1],at:where[k]});
 // labour
 {const st=S.staff;for(const k of['worker','manager','guard'])if(st[k])out('Salaries',st[k]*get(S,'pay.'+k)*F);if(GR.aerator&&m>=2&&m<=10)out('Electricity',Math.min(GR.aerator,UNITS.aerator(S))*get(S,'aerator.power')*F);if(GR.tiller&&[1,5,6,10,11].includes(m))inn('Ploughing for others',get(S,'tiller.rent')/5*F);if(GR.cold)inn('Cold room rent',get(S,'cold.rent')*F);if(GR.compost&&dung>0)lab+=2;if(P.milk==='doi'&&GR.doi&&litres)lab+=6;}
 if(J.spare==='wage'){inn('Day work',get(S,'spare.days')*get(S,'wage')*F);lab+=get(S,'spare.days');}else if(J.spare==='mend'){S.mend=S.t+8;lab+=6;}else if(J.spare==='soil'){S.soil=S.t+6;lab+=6;}if(S.soil>S.t&&C['Seed and fertiliser']>0)C['Seed and fertiliser']*=1-get(S,'spare.soil')/100;if(S.owe){const a=Math.min(S.owe[0],S.owe[1]);out('Family emergency',a);S.owe[0]-=a;if(S.owe[0]<1)S.owe=null;}
 const have=S.cfg.adults*22+(S.staff.worker||0)*26,hire=Math.max(0,lab-have);S.lab=[lab,have];out('Hired labour',hire*get(S,'wage')*F);
 if(S.cfg.land==='lease')out('Land rent',(S.cfg.base||S.cfg.bigha)*S.cfg.landVal/12*F);if(S.rentB)out('Land rent',S.rentB*get(S,'land.rent')/12*F);
 let paid=0;if(S.loan){const l=S.loan,i=l.bal*l.r;out('Interest',i);if(l.wait>0)l.wait--;else{if(!l.emi)l.emi=l.bal*l.r/(1-Math.pow(1+l.r,-l.n));paid=Math.min(l.bal,l.emi-i);l.bal-=paid;}if(l.bal<1)S.loan=null;}
 if(S.cash<0)out('Interest',-S.cash*get(S,'short_rate')/100);
 if(S.credit>0&&C['Cattle and goat feed']){const u=Math.min(S.credit,C['Cattle and goat feed']*.6);S.credit-=u;C['Cattle and goat feed']-=u;}
 const sum=o=>Object.values(o).reduce((a,b)=>a+b,0),inc=sum(I),cost=sum(C);
 S.cash+=inc-cost-paid-S.cfg.draw*F;if(S.late){S.cash-=S.late;S.due=S.late;S.late=0;}
 if(HV)S.cash-=S.ready.reduce((a,o)=>a+o.v,0);
 S.hist.push({t:S.t,I,C,inc,cost,cash:S.cash,capx:S.capx||0,paid,draw:S.cfg.draw*F});S.capx=0;if(S.sick)S.sick--;
 if(S.cash<0&&!S.neg){ev.push(['bad','Out of cash. You are now borrowing at '+get(S,'short_rate')+'% a month.']);}S.neg=S.cash<0;
 for(const e of ev)S.log.push([S.t,...e]);S.t++;if(S.cfg.play&&E&&typeof FarmAsk!=='undefined')FarmAsk.next(S,rnd);
 S.pest=null;if(S.cfg.play&&E&&S.t-(S.asked.pest??-9)>4&&rnd(S)<.2){const m2=mon(S),a=S.cells.flatMap(c=>(c?.v||[]).filter(e=>e.run&&(m2-e.pm+12)%12>0&&(m2-e.pm+12)%12<VAR[e.id].dur).map(e=>e.id));if(a.length){S.pest=a[Math.floor(rnd(S)*a.length)];S.asked.pest=S.t;}}

 if(HV){const sold={};for(const o of S.ready)if(o.k!=='milk')sold[o.k]=o.q;S.sales=[...(S.sales||[]).slice(-11),sold];
  if(S.order&&S.t>S.order.till){ev.push(['bad','You missed an order: '+S.order.who+'.']);S.log.push([S.t-1,'bad','You missed an order: '+S.order.who+'.']);S.rep=Math.max(-3,(S.rep||0)-1);S.order=null;}
  S.offer=null;if(!S.order&&S.t>3&&rnd(S)<.3+.05*(S.rep||0)+.05*S.lvl){const seen={};S.sales.forEach((x,i)=>{for(const k in x){const ago=S.sales.length-i;if(ago<=1||ago>=9)seen[k]=Math.max(seen[k]||0,x[k]);}});const ks=Object.keys(seen).filter(k=>seen[k]>=15&&k!=='areca'&&k!=='v_mustard');if(ks.length){const k=ks[Math.floor(rnd(S)*ks.length)],big=1+.4*(S.lvl-1),q=seen[k]*(.7+.7*rnd(S)*big),st=k==='egg'?50:10;S.offer={k,q:Math.max(st,Math.round(q/st)*st),b:Math.round((15+15*rnd(S))/5)*.05,till:S.t+3,who:WHO[Math.floor(rnd(S)*WHO.length)]};S.offer.left=S.offer.q;}}}
 S.last={t:S.t-1,inc,cost,net:inc-cost-paid-S.cfg.draw*F,ev:ev.map(e=>[e[0],e[1]])};if(HV){if(S.cash<-debtMax(S))crisis(S);const up=levelUp(S);if(up){S.up2=up;S.log.push([S.t-1,'good','Your farm is now a '+up+'.']);}if(S.staff.manager&&S.auto.sell){const v=managerSells(S);if(v)S.last.sold=v;}}return ev;};
// what this month brings if nothing goes wrong, with the choices made so far
const preview=S=>{const c=clone({...S,hist:[],log:[],ready:[]});c.cfg.play=false;c.cfg.events=false;c.pre=1;step(c);return{net:c.last.net,inc:c.last.inc,cost:c.last.cost,lab:c.lab,made:c.made,by:c.by};};
const clone=S=>JSON.parse(JSON.stringify(S));
const yearly=(S,y)=>{const h=S.hist.filter(r=>Math.floor(r.t/12)===y),o={I:{},C:{},inc:0,cost:0,capx:0,n:h.length};for(const r of h){for(const k in r.I)o.I[k]=(o.I[k]||0)+r.I[k];for(const k in r.C)o.C[k]=(o.C[k]||0)+r.C[k];o.inc+=r.inc;o.cost+=r.cost;o.capx+=r.capx;}o.profit=o.inc-o.cost;return o;};
// run many possible futures of the current farm; sold or dead cows are bought again
const future=(S0,seed,years=10)=>{const S=clone(S0);S.seed=(seed*7919+104729)%2147483646+1;for(let i=0;i<9;i++)rnd(S);S.cfg.events=true;if(S.ready?.length)sellRest(S);S.cfg.play=false;S.ask=null;S.jobs={};S.pest=null;S.pol.rebuy=1;S.capx=0; // set-up already paid is not a yearly cost

 // each future also draws its own yields, prices and costs from the published ranges
 for(const i in D.num)if(S0.nums[i]===undefined){const {lo,v,hi}=D.num[i],a=Math.min(v-lo,(hi-v)*1.3),b=Math.min(hi-v,(v-lo)*1.3),t=(rnd(S)+rnd(S)-1)*.85;S.nums[i]=v+(t<0?t*a:t*b);}
 const h0=S.hist.length,I0=inf(S0);let low=S.cash,neg=0;
 for(let k=0;k<years*12;k++){step(S);low=Math.min(low,S.cash);if(S.cash<0)neg++;}
 const h=S.hist.slice(h0),f=1+get(S0,'infl')/100;const real=h.reduce((s,r)=>s+(r.inc-r.cost-r.capx)/Math.pow(f,(r.t-S0.t)/12),0);
 return{year:real/years,short:neg>2,low,cash:h.filter((r,i)=>i%6===5).map(r=>r.cash)};};
// steady yearly profit of one unit, with family labour, no surprises, today's prices
const unit=(id,nums={})=>{const S=create({bigha:2,savings:1e8,events:false,adults:20});S.nums={...nums,infl:0};S.up.well=1;const k=kindOf(id);const n=k==='crop'||k==='fish'?4:1;for(let i=0;i<n;i++)place(S,id,i);const set=S.spent;for(let i=0;i<84;i++)step(S);
 let p=0;for(let y=k==='cow'?1:id==='lemon'?4:2;y<7;y++)p+=yearly(S,y).profit;const ys=k==='cow'?6:id==='lemon'?3:5;const g=k==='goat'?5:VAR[id]?.lot||1;return{setup:set/g,profit:p/ys/g};};
// honest yearly profit of one unit over ten uncertain years, set-up not included
const outlook=(id,nums={},N=80)=>{const k=kindOf(id),S=create({bigha:2,savings:3e6,seed:3,zone:1});S.nums=nums;S.up.well=1;const n=k==='crop'||k==='fish'||k==='veg'?4:1;for(let i=0;i<n;i++)place(S,id,i);const per=k==='goat'?5:k==='pig'?3:1,setup=S.spent/per,y=[];for(let i=0;i<N;i++)y.push(future(S,i+1).year/per);y.sort((a,b)=>a-b);return{setup,lo:y[Math.floor(N*.1)],p:y[Math.floor(N/2)],hi:y[Math.floor(N*.9)]};};
const goals=S=>{const h=S.hist,yrs=Math.floor(h.length/12);let best=0;for(let y=0;y<yrs;y++)best=Math.max(best,yearly(S,y).profit);const inc=new Set();h.slice(-12).forEach(r=>{for(const k in r.I)if(r.I[k]>500&&!/subsidy|Calves|Insurance|Fodder/.test(k))inc.add(k);});const Y=y=>yearly(S,y).profit,up2=yrs>2&&Y(yrs-1)>Y(yrs-2)&&Y(yrs-2)>Y(yrs-3)?1:yrs>1&&Y(yrs-1)>Y(yrs-2)?.5:0,w=worth(S),W=S.won,fl=S.log.some(l=>l[3]==='flood'&&S.t-l[0]>=6)&&!S.neg;
 const L=[['first','Sell your first harvest or milk',h.some(r=>r.inc>0)?1:0],['three','Earn from three different things in one year',inc.size/3],['five','Make Rs 5,000 a month over a full year',best/60000],['lakh5','Grow the farm and savings to Rs 5 lakh',w/500000],['ten','Make Rs 10,000 a month over a full year',best/120000],['more','Beat last year\'s profit two years in a row',up2],['kinds','Earn from five different things in one year',inc.size/5],['flood','Come through a flood without running out of cash',fl?1:0],['loan','Pay back a bank loan',W.hadLoan?(S.loan?Math.max(0,1-S.loan.bal/(W.hadLoan||1)):1):0],['twenty','Make Rs 20,000 a month over a full year',best/240000],['worth','Grow the farm and savings to Rs 15 lakh',w/1500000],['thirty','Make Rs 30,000 a month over a full year',best/360000],['lakh30','Grow the farm and savings to Rs 30 lakh',w/3e6],['lakh60','Grow the farm and savings to Rs 60 lakh',w/6e6],['gear','Buy your first machine',Object.keys(S.gear).length?1:0],['order','Deliver three special orders',(S.odone||0)/3],['staff','Hire someone for a monthly salary',crewN(S)?1:0],['land','Add land to your farm',S.landV||S.rentB?1:0],['model','Become a Model farm',(S.lvl-1)/4]];
 if(S.loan&&!W.hadLoan)W.hadLoan=S.loan.bal;const fresh=[];for(const [k,t,p]of L)if(p>=1&&!W[k]&&S.t>0){W[k]=S.t;fresh.push(t);}return{list:L.map(([k,t,p])=>({k,t,p:W[k]?1:Math.max(0,Math.min(.99,p)),done:!!W[k]})),fresh};};
// one clear thing to do now
const hint=S=>{const m=mon(S),free=freeN(S)/SPB*4;if(!S.cells.some(Boolean))return{t:'Your land is empty. Drag a card onto a plot to begin.',go:'cards'};if(S.neg)return{t:'You are out of cash and paying high interest. Sell an animal or take a bank loan.',go:'choice'};
 const now=D.vars.filter(v=>v.k==='veg'&&v.suit[m]===1).map(v=>v.name.replace(/ \(.*/,'')),bare=areaOf(S,c=>c.t==='sali'&&!(c.v||[]).length);
 if(free>=2&&now.length)return{t:`It is ${MON[m]}. ${now.slice(0,2).join(' and ')} can be planted now, and you have ${bg(free/4)} empty.`,go:'now'};
 if(bare&&(m>=8&&m<=10))return{t:'Your rice land will be empty after the harvest. Drop mustard or potato on it for a winter crop.',go:'now'};
 if(S.fod&&S.fod[1]>S.fod[0]*1.5&&S.fod[1]>400&&free>.5)return{t:'You are buying most of your fodder. Napier on an empty plot would cut the cost.',go:'crop'};
 if(S.cells.some(k=>k?.t==='pond'&&k.mix.length&&!VAR[k.mix[0]].solo&&new Set(k.mix.map(f=>VAR[f].level).filter(l=>l!=='Extra')).size<3))return{t:'One pond is not using all its water. Add fish that feed at another level.',go:'fish'};
 return null;};
const tip=(S,y)=>{const o=yearly(S,y),c=o.C,T=[];const add=(w,t)=>T.push([w,t]);if(S.neg)add(9,'You ran out of cash. Keep at least three months of costs in hand before you buy more.');if((c['Hired labour']||0)>o.cost*.25)add(6,'Hired labour ate a quarter of your costs. Fewer kinds of work, or more family time, would help.');if(S.fod&&S.fod[1]>S.fod[0]*1.4&&S.fod[1]>400)add(7,'You buy most of your green fodder. Planting Napier on free plots would cut that cost.');if(S.glut?.length)add(8,'You sold more '+(NAMES[S.glut[0]]||VAR[S.glut[0].slice(2)].name).toLowerCase()+' than the local market takes, so the price fell. Spread out what you produce.');
 const e=Object.entries(o.I).sort((a,b)=>b[1]-a[1]);if(e.length&&e[0][1]>o.inc*.7)add(5,'Most of your income is from '+e[0][0].toLowerCase()+'. A second source would protect you in a bad year.');if(S.cells.some(k=>k?.t==='pond'&&k.mix.length&&!VAR[k.mix[0]].solo&&new Set(k.mix.map(f=>VAR[f].level).filter(l=>l!=='Extra')).size<3))add(6,'A pond is not using all its water. Add fish that feed at the top, middle and bottom.');if(S.cells.some(k=>k?.t==='pond')&&!S.up.bank&&S.cfg.zone>=2)add(6,'Your land floods. Higher pond banks and a net would save many fish.');if(S.cells.some(k=>k?.t==='pig')&&!S.up.bio)add(5,'Swine fever has no cure. A clean, fenced pig shed cuts the risk.');const free=freeN(S)/SPB;if(free>=.7)add(3,'You have '+bg(free)+' empty. Even Napier or lemon would earn something.');add(1,o.profit>0?'A steady year. Save part of the profit for a flood or a sick animal.':'This year lost money. Open Test plan to compare a different mix before you spend more.');return T.sort((a,b)=>b[0]-a[0])[0][1];};
const decide=(S,i)=>FarmAsk.answer(S,i,()=>rnd(S));
return{SPB,area,areaOf,grid,freeN,quarter,quarterOf,nextTo,rect,line,edge,ring,stamp,anchor,plants,hedge,bg,split,build,clear,setH,bestMonth,MAXL,vary,debtMax,WHO,LEVELS,LOANS,LANDK,level,bestYear,ups,crewN,payFor,buyGear,gearMore,gearPrice,UNITS,cover,landStep,landPrice,addLand,managerSells,ways,usualWay,collect,sellRest,bigKids,kidsNow,sellKids,catOf,preview,stockPrice,SETUP,GROW,busy,fits,hint,TREE,decide,fix,outlook,goals,tip,D,VAR,CROPS,GRID,MON,CAP,get,create,quote,place,remove,sellCow,cowWorth,cellWorth,count,upCost,borrow,worth,step,clone,yearly,future,unit,pondPlan,milkPrice,inf,mon,kindOf,curve};
})(typeof FARM_DATA!=='undefined'?FARM_DATA:require('./data.js'));
if(typeof module!=='undefined')module.exports=Farm;
