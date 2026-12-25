// The guide: a lit-up box moves over each part of the game with a short note.
// It opens by itself the first time, and from the Guide button any time.
{
const $=i=>document.getElementById(i),G=window.GAME,KEY='assam-farm-guide',phone=()=>innerWidth<=820;
const STEPS=[
 {t:'Welcome to your farm',d:'You will plan a farm in Assam and run it one month at a time. This guide takes about two minutes.'},
 {s:'header',t:'Month, cash and profit',d:'The top bar shows the month, the cash you have, and this year\'s profit. If cash turns red, you are borrowing at a high rate.'},
 {s:'#left',c:'veg',sea:'now',t:'Pick what to grow or keep',d:'Each card shows what it gives and what it usually earns. Vegetables carry a season tag. Plant now shows only what suits this month.'},
 {s:'main',c:'veg',sea:'now',t:'Now you try',d:'Tap a card and paint: press on the land and move, and the crop is planted under your finger. Choose a small or large brush, or plant a line or a border. You can also drag a card onto the land. Green land suits it and red does not. I will wait here, or press Next.',go:1},
 {s:'main',t:'Look around',d:'Drag to turn the farm and pinch or scroll to zoom. Press Land to see where the land is high and where it is low.'},
 {s:'#right',p:'plot',t:'Plan the month',d:'This is where you decide. Weeding, stocking fish, which rice to plant, how to feed the cows. The usual answer is already chosen, so change only what you want.'},
 {s:'#time',t:'Then play it',d:'Play runs one month and stops, so you can plan the next. Skip ahead runs quiet months and stops when something needs you.'},
 {s:'main',t:'Collect and sell',d:'When something is ready, its picture pops up over the field: milk, eggs, fish, vegetables, goats. Tap it and choose who to sell to, or wait for a better price.'},
 {ask:1,t:'Life will surprise you',d:'A cow falls ill, the river rises, traders stop coming. Each choice costs or earns real money, so read it before you tap. This is only an example.'},
 {s:'#lvl',t:'Grow the farm',d:'This button shows your farm level. Tap it to buy machines, hire people, add land and protect it all. A picture with a green plus on the farm is a good buy for you now.'},
 {s:'#right',p:'money',t:'Where the money goes',d:'Money shows what earned, what cost the most, and every year\'s profit.'},
 {s:'#right',p:'test',t:'Test your plan',d:'This runs your farm through 200 different futures and shows a bad, usual and good result. Find it under More.'},
 {s:'#right',p:'more',t:'Everything else is here',d:'Loans, vaccines, your own local prices, and the teacher\'s on and off switch. You can play well without opening any of it.'},
 {t:'You are ready',d:'Plan this month, then press Play. The Guide button at the top brings this back any time.'}];
let i=0,count=0,back=null;
const filled=()=>G.S.cells.reduce((n,c)=>n+(c?1+(c.a?.length||0)+(c.lots?.length||0)+(c.mix?.length||0)+(c.v?.length||0):0),0);
const place=()=>{const s=STEPS[i],sp=$('spot'),b=$('bub');let r=null;if(s.s){let e=document.querySelector(s.s);if(phone()&&s.p)e=$('panel');r=e.getBoundingClientRect();}
 if(s.go&&r&&phone()){const l=$('left').getBoundingClientRect();r={left:0,top:r.top,right:innerWidth,bottom:l.bottom,width:innerWidth,height:l.bottom-r.top};}
 else if(s.go&&r){const l=$('left').getBoundingClientRect();r={left:l.left,top:l.top,right:r.right,bottom:r.bottom,width:r.right-l.left,height:r.bottom-l.top};}
 const p=4;Object.assign(sp.style,r?{left:Math.max(3,r.left+p)+'px',top:Math.max(3,r.top+p)+'px',width:Math.min(innerWidth-6,r.width-p*2)+'px',height:Math.min(innerHeight-6,r.height-p*2)+'px',opacity:1}:{left:'50%',top:'50%',width:'0px',height:'0px',opacity:0});sp.style.outline=r?'':'none';$('tour').classList.toggle('dim',!r);
 const w=b.offsetWidth,h=b.offsetHeight,W=innerWidth,H=innerHeight;let x=(W-w)/2,y=(H-h)/2;if(r){if(!phone()){if(s.go){x=W-w-14;y=H-h-16;}else if(r.left>W/2){x=r.left-w-16;y=r.top+50;}else if(r.right<W/2){x=r.right+16;y=r.top+60;}else if(r.bottom<H/3){x=Math.min(W-w-12,Math.max(12,r.left+r.width/2-w/2));y=r.bottom+16;}else{x=r.left+(r.width-w)/2;y=r.bottom-h-70;}}
  else{x=(W-w)/2;y=s.go?Math.max(6,r.top-10-h):r.top-h-12>=6?r.top-h-12:r.bottom+12;if(y<6)y=6;if(y+h>H-6)y=H-h-6;}}
 b.style.left=Math.max(12,Math.min(W-w-12,x))+'px';b.style.top=Math.max(6,Math.min(H-h-6,y))+'px';};
const show=()=>{const s=STEPS[i];G.sheet(false);if(s.p||s.c)G.show(s.p,s.c);if(s.sea)G.season(s.sea);if(s.p&&phone())G.sheet(true);$('gn').textContent=`${i+1} of ${STEPS.length}`;$('gt').textContent=s.t;$('gd').innerHTML='';$('gd').append(s.d);
 if(s.ask){const u=document.createElement('span');u.style.cssText='display:grid;gap:6px;margin-top:12px';for(const t of['Call the vet, Rs 1,500','Use home medicine']){const q=document.createElement('span');q.textContent=t;q.style.cssText='border:1px solid var(--line);border-radius:7px;padding:9px 12px;font-weight:500';u.append(q);}$('gd').append(u);}
 $('tour').classList.toggle('try',!!s.go);$('gb').style.visibility=i?'visible':'hidden';$('gg').textContent=i===STEPS.length-1?'Start playing':i?'Next':'Show me';if(s.go){count=filled();}Lang.flush();place();$('gt').focus({preventScroll:true});};
const open=()=>{if($('ask').open||$('year').open||$('start').open)return;G.stop();G.drop();back=document.activeElement;i=0;$('tour').classList.add('on');show();};
const close=()=>{$('tour').classList.remove('on','try','dim');G.sheet(false);G.show('plot');try{localStorage.setItem(KEY,'1');}catch(e){}$('guide').focus({preventScroll:true});};
$('guide').onclick=open;$('gx').onclick=close;$('gb').onclick=()=>{if(i)i--;show();};$('gg').onclick=()=>{if(i===STEPS.length-1)close();else{G.drop();i++;show();}};
addEventListener('resize',()=>{if($('tour').classList.contains('on'))place();});
addEventListener('keydown',e=>{if(!$('tour').classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')$('gg').click();else if(e.key==='ArrowLeft')$('gb').click();else if(e.key==='Tab'&&!STEPS[i].go){const f=[$('gx'),$('gb'),$('gg')].filter(b=>b.style.visibility!=='hidden'),n=f.indexOf(document.activeElement);e.preventDefault();f[(n+(e.shiftKey?-1:1)+f.length)%f.length].focus();}});
setInterval(()=>{if($('tour').classList.contains('on')&&STEPS[i].go&&filled()>count){count=1e9;$('gt').textContent='Well done';$('gd').textContent='You placed it, and the cost came out of your cash. You can undo it from the monthly plan. Press Next.';place();}},400);
const first=()=>{let seen=null;try{seen=localStorage.getItem(KEY);}catch(e){}if(!seen)open();};
addEventListener('farm-start',()=>setTimeout(first,60));
}
