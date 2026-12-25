// The growth path: what can be bought, who can be hired, and what each would earn on this very farm.
var FarmGrow=(()=>{
const F=()=>Farm,has=(S,t)=>S.cells.some(c=>c?.t===t),n=(S,t)=>S.cells.filter(c=>c?.t===t).length,cows=S=>S.cells.reduce((s,c)=>s+(c?.t==='cow'?c.a.length:0),0);
const G=(S,k)=>F().get(S,k);
// id, group, name, what it does, whether this farm can use it (else the reason)
const LIST=[
 ['weeder','work','Power weeder',S=>`Cuts vegetable and lemon work by about ${G(S,'weeder.save')}%.`,S=>has(S,'veg')||has(S,'lemon')||'For farms with vegetables or lemon.'],
 ['tiller','work','Power tiller',S=>`Cuts crop work by about ${G(S,'tiller.save')}%. No more ploughing hire, and neighbours pay you to plough.`,S=>has(S,'sali')||has(S,'sboro')||has(S,'veg')||'For farms with rice or vegetables.'],
 ['drip','work','Drip irrigation',S=>`About ${G(S,'drip.gain')}% more vegetables, lemon and banana, and no dry-winter loss.`,S=>!S.up.well?'You need a tube well first.':F().UNITS.drip(S)>0||'For farms with vegetables, lemon or banana.'],
 ['chaff','work','Chaff cutter',S=>`Chopped fodder goes about ${G(S,'chaff.save')}% further.`,S=>cows(S)>0||'For farms with cows.'],
 ['milker','work','Milking machine',S=>`Cuts cow work by about ${G(S,'milker.save')}%. Worth it from about five cows.`,S=>cows(S)>0||'For farms with cows.'],
 ['aerator','work','Pond aerator',S=>`Puts air in the water. About ${G(S,'aerator.gain')}% more fish and less disease.`,S=>has(S,'pond')||'For farms with a pond.'],
 ['store','sell','Raised storehouse (Bhoral)',()=>'Stored paddy and potato lose less than half as much.',S=>has(S,'sali')||has(S,'sboro')||S.cells.some(c=>c?.v?.some(e=>e.id==='potato'||e.id==='pumpkin'))||'For farms with rice, potato or pumpkin.'],
 ['mill','sell','Small rice mill',S=>`Sell rice at about Rs ${G(S,'mill.price')} a kg instead of paddy.`,S=>has(S,'sali')||has(S,'sboro')||'For farms with rice.'],
 ['doi','sell','Curd and paneer unit',S=>`Turn up to ${G(S,'doi.cap')} litres of milk a day into curd and paneer.`,S=>cows(S)>0||'For farms with cows.'],
 ['compost','sell','Vermicompost beds',S=>`Turn half your dung into compost that sells at about Rs ${G(S,'compost.price')} a kg.`,S=>cows(S)>0||has(S,'goat')||'For farms with cows or goats.'],
 ['cart','sell','Electric cargo rickshaw',()=>'Carry more to the weekly market, at a third of the cost and half the time.',()=>true],
 ['cold','sell','Solar cold room',()=>'Keep cabbage, cauliflower, ginger and potato until the price is good. Neighbours pay to use it too.',S=>S.lvl>=3||'Opens when you are a Market farm.'],
 ['fence','safe','Solar fence',()=>'Keeps out nearly all stray cattle and wild elephants. A mild shock, harmless to animals.',S=>S.cells.some(Boolean)||'Plant something first.'],
 ['lights','safe','Solar lights and a camera',()=>'Fish thieves come much less often.',S=>has(S,'pond')||'For farms with a pond.']];
const STAFF=[['worker','Farm worker',()=>'Gives 26 days of work a month. You are never short of hands at harvest.',6],['manager','Farm manager',()=>'Sells every harvest for you at the best price that day, and takes it to the market. Skip ahead no longer stops for routine work.',1],['guard','Night guard',()=>'Stops nearly all theft, and more than half of the animal raids.',1]];
const can=(S,id)=>{const q=LIST.find(x=>x[0]===id)[4](S);return q===true||q;};
// expected yearly loss from thieves and animals, which the 10-year test does not include
const risk=(S,f,g,l)=>{const R=F(),ys=R.yearly(S,Math.max(0,Math.floor(S.t/12)-1)).I,fish=ys.Fish||0;let crop=0;for(const k in ys)if(k==='Rice'||R.D.vars.some(v=>v.k==='veg'&&v.name===k))crop+=ys[k];const th=.5*(l?.4:1)*(g?.1:1)*Math.min(2500*R.inf(S),fish*.12),st=.55*(1-.9*f)*(g?.4:1)*(1200*R.inf(S)+crop*.06),el=[1,3].includes(S.cfg.dist)?0:.18*(1-.9*f)*(g?.7:1)*(1500*R.inf(S)+(ys.Rice||0)*.15);return th+st+el;};
// change in yearly profit on this farm: the same futures, with and without
const base=(S,N,Y)=>Array.from({length:N},(_,i)=>F().future(S,i+1,Y).year);
const gain=(S,id,B,N=10,Y=4)=>{const f=F(),T=f.clone(S);if(id==='fence')return risk(S,f.cover(S,'fence'),S.staff.guard,S.gear.lights)-risk(S,1,S.staff.guard,S.gear.lights);if(id==='lights')return risk(S,f.cover(S,'fence'),S.staff.guard,0)-risk(S,f.cover(S,'fence'),S.staff.guard,1);
 if(['worker','manager','guard'].includes(id)){T.staff[id]=(T.staff[id]||0)+1;}else{T.cash+=1e8;S=f.clone(S);S.cash+=1e8;T.perk='';T.perk2='';f.buyGear(T,id);T.cash=S.cash;T.capx=S.capx||0;}
 const a=base(T,N,Y);let d=0;for(let i=0;i<N;i++)d+=a[i]-B[i];d/=N;if(id==='guard')d+=risk(S,f.cover(S,'fence'),0,S.gear.lights)-risk(S,f.cover(S,'fence'),1,S.gear.lights);return d;};
const advise=(S,step,done)=>{const f=F(),A=f.clone(S);A.cash+=1e8;const ids=[...LIST.filter(x=>x[4](S)===true&&f.gearMore(S,x[0])>0).map(x=>x[0]),...STAFF.filter(x=>(S.staff[x[0]]||0)<x[3]).map(x=>x[0])],out={};let B=null;const go=()=>{if(!B)B=base(A,10,4);else{const id=ids.shift();if(!id){done(out);return;}out[id]=gain(A,id,B);step(out);}setTimeout(go);};setTimeout(go,10);};
return{LIST,STAFF,can,gain,advise,base,risk};
})();
if(typeof module!=='undefined')module.exports=FarmGrow;
