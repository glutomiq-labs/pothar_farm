// Languages. The game thinks in English; this file shows it in Assamese or Bangla.
// Words live in lang.js. "#" stands for a number, "*" for a piece that is translated on its own.
var Lang=(()=>{
const KEY='assam-farm-lang',DIG='০১২৩৪৫৬৭৮৯',NUM=/(?:Rs )?\d+(?:,\d+)*(?:\.\d+)?/g;let quiet=0,cur='en',W={},RX=[],memo=new Map(),miss=new Set(),obs=null;const done=new Map();
const dig=s=>s.replace(/\d/g,d=>DIG[d]),money=s=>dig(s.replace('Rs ','₹'));
const load=l=>{W={};RX=[];memo=new Map();miss=new Set();if(l==='en'||typeof LANG_WORDS==='undefined')return;const k=l==='as'?1:2;for(const r of LANG_WORDS){if(r[0].includes('*')){RX.push([new RegExp('^'+r[0].replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'(.+?)')+'$'),r[k],r[0].replace(/\*/g,'').length,/[.?!] [A-Z*]/.test(r[0])]);}else W[r[0]]=r[k];}RX.sort((a,b)=>b[2]-a[2]);};
const fill=(t,n,w)=>{let i=0,j=0;return t.replace(/([#*])(\d?)/g,(_,c,d)=>c==='#'?money(n[d?d-1:i++]??''):w[d?d-1:j++]??'');};
const EN=/[A-Za-z]{2,}/;
// one piece of text: the whole sentence first, then smaller parts
const piece=s=>{const n=s.match(NUM)||[],k=s.replace(NUM,'#');if(W[k]!==undefined)return fill(W[k],n,[]);const lc=k[0]?.toUpperCase()+k.slice(1);if(W[lc]!==undefined)return fill(W[lc],n,[]);
 const multi=/[.?!] (?=[A-Z0-9#])/.test(k);for(const [r,t,,two]of RX){if(multi&&!two)continue;const m=k.match(r);if(!m||r.source[1]==='('&&m[1].includes(': '))continue;let at=0;const lit=k.split('#');let ok=true;const w=[];let c=0;const used=[];
  // numbers inside a captured piece go with that piece, the rest belong to the sentence
  let pos=0,ni=0;const whole=m[0];let src=whole;for(let g=1;g<m.length;g++){const p=src.indexOf(m[g],pos);const before=src.slice(pos,p);for(const ch of before)if(ch==='#')used.push(n[ni++]);let part='';for(const ch of m[g])part+=ch==='#'?n[ni++]:ch;w.push(part);pos=p+m[g].length;}for(const ch of src.slice(pos))if(ch==='#')used.push(n[ni++]);
  return fill(t,used,w.map(x=>tr(x)));}
 const S=(sep,j)=>{const a=s.split(sep);return a.length>1?a.map(x=>tr(x)).join(j):null;};
 const sen=S(/(?<=[.?!]) (?=[A-Z0-9#])/,' ');if(sen!==null)return sen;
 if(/[.:]$/.test(k)&&W[k.slice(0,-1)]!==undefined)return fill(W[k.slice(0,-1)],n,[])+(k.endsWith('.')?'।':':');
 quiet++;let out=null;try{for(const [sep,j]of[[/(?<=:) /,' '],[/ · /,' · '],[/, /,', '],[/ \+ /,' + ']]){out=S(sep,j);if(out!==null)break;}}finally{quiet--;}
 if(out!==null){if(EN.test(out)&&!quiet)miss.add(k);return out;}
 if(EN.test(k)&&!quiet)miss.add(k);return money2(s);};
const money2=s=>s.replace(NUM,money);
const tr=s=>{if(cur==='en'||s==null)return s;s=String(s);if(!/[A-Za-z0-9]/.test(s))return s;let o=memo.get(s);if(o!==undefined)return o;const l=s.match(/^\s*/)[0],r=s.match(/\s*$/)[0],b=s.trim().replace(/&amp;/g,'&').replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c));
 if(/<[a-z/]/i.test(b)){const k=b.replace(/<[^>]*>/g,m=>'\u0001');const tags=b.match(/<[^>]*>/g)||[];const plain=b.replace(/<b[^>]*>|<\/b>/g,'');
  // a sentence with a bold number or name inside: translate it whole and keep the bold part
  const bm=b.match(/^([^<]*)<b([^>]*)>([^<]*)<\/b>([^<]*)$/);if(bm&&(bm[1].trim()||bm[4].trim())){const key=(bm[1]+'~'+bm[4]).trim(),n=key.match(NUM)||[],kk=key.replace(NUM,'#');let t=W[kk],w=[];if(t===undefined)for(const [q,v]of RX){const m=kk.match(q);if(m&&!m.slice(1).some(x=>x.includes('#'))){t=v;w=m.slice(1).map(tr);break;}}if(t===undefined&&EN.test(kk)&&!quiet)miss.add(kk);if(t!==undefined)o=fill(t,n,w).replace('~',`<b${bm[2]}>${tr(bm[3])}</b>`);}
  if(o===undefined)o=b.split(/(<[^>]*>)/).map(x=>x[0]==='<'?x:tr(x)).join('');}
 else o=piece(b);
 o=l+o+r;if(memo.size>6000)memo.clear();if(!quiet)memo.set(s,o);return o;};
const SKIP=/^(SCRIPT|STYLE|CANVAS|INPUT|IMG)$/;
const put=(el,en,html)=>{const o=tr(en);if(o!==en){done.set(el,{en,o:null});el.innerHTML=o;done.get(el).o=el.innerHTML;}};
const walk=el=>{if(SKIP.test(el.tagName)||el.hasAttribute?.('data-raw'))return;if(el.hasAttribute('aria-label')){const a=el.getAttribute('aria-label'),b=tr(a);if(a!==b){el.dataset.al=a;el.setAttribute('aria-label',b);}}if(el.tagName==='OPTGROUP'){const a=el.label,b=tr(a);if(a!==b){el.dataset.lb=a;el.label=b;}}
 let text=false;for(const n of el.childNodes)if(n.nodeType===3&&/[A-Za-z0-9]/.test(n.data)){text=true;break;}
 if(!text){for(const c of[...el.children])walk(c);return;}
 if(![...el.children].every(c=>/^(B|BR|TSPAN)$/.test(c.tagName))){for(const n of[...el.childNodes])if(n.nodeType===3){const o=tr(n.data);if(o!==n.data){const en=n.data;n.data=o;done.set(n,{en,o});}}else if(n.nodeType===1)walk(n);return;}
 put(el,el.innerHTML);};
const flush=()=>{if(cur==='en'||!obs)return;handle(obs.takeRecords());};
const handle=rs=>{const seen=new Set();for(const r of rs){const n=r.target.nodeType===3?r.target.parentNode:r.target;if(!n||!n.isConnected||seen.has(n))continue;seen.add(n);if(n.closest?.('[data-raw]'))continue;walk(n);}obs.takeRecords();};
const set=l=>{if(!['en','as','bn'].includes(l))l='en';if(obs)obs.disconnect();for(const [n,d]of done){if(!n.isConnected)continue;if(n.nodeType===3){if(n.data===d.o)n.data=d.en;}else if(n.innerHTML===d.o)n.innerHTML=d.en;}done.clear();for(const e of document.querySelectorAll('[data-al]')){e.setAttribute('aria-label',e.dataset.al);delete e.dataset.al;}for(const e of document.querySelectorAll('[data-lb]')){e.label=e.dataset.lb;delete e.dataset.lb;}
 cur=l;load(l);document.documentElement.lang=l;try{localStorage.setItem(KEY,l);}catch(e){}if(l!=='en'){walk(document.body);obs=obs||new MutationObserver(handle);obs.observe(document.body,{childList:true,subtree:true,characterData:true});}window.dispatchEvent(new Event('langchange2'));};
const saved=()=>{try{return localStorage.getItem(KEY);}catch(e){return null;}};
const latin=s=>String(s).replace(/[০-৯]/g,d=>DIG.indexOf(d));
return{set,tr,flush,saved,latin,get cur(){return cur;},get miss(){return[...miss];}};
})();
if(typeof module!=='undefined')module.exports=Lang;
