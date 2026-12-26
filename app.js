const D=window.AGPEYA,app=document.getElementById('app');
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let size=+get('size')||20,copte=get('copte')!=='0';
const apply=()=>{document.body.style.setProperty('--fs',size+'px');document.body.classList.toggle('fr',!copte)};
const suggest=()=>{const h=new Date().getHours();return D.h.find(x=>x.id===(h<5?'minuit':h<9?'aube':h<12?'tierce':h<15?'sexte':h<17?'none':h<18?'onzieme':h<23?'douzieme':'minuit'))};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const I={"voile": "images/voile.jpg", "p1": "images/p1.jpg", "p2": "images/p2.jpg", "p3": "images/p3.jpg", "p4": "images/p4.jpg", "p5": "images/p5.jpg", "p6": "images/p6.jpg", "p7": "images/p7.jpg", "p8": "images/p8.jpg", "p9": "images/p9.jpg", "p10": "images/p10.jpg", "p11": "images/p11.jpg", "aube": "images/aube.jpg", "tierce": "images/tierce.jpg", "sexte": "images/sexte.jpg", "none": "images/none.jpg", "onzieme": "images/onzieme.jpg", "douzieme": "images/douzieme.jpg", "minuit": "images/minuit.jpg"};
const pic=(h,tag='figure')=>I[h.id]?`<${tag} class="arch" style="display:block"><img src="${I[h.id]}" alt=""></${tag}>`:'';
const div=D.h.find(x=>x.id==='diverses'),PR=[];
for(const[k,t]of div.b){const p=PR[PR.length-1];if(k==='h')PR.push({n:t,b:[]});else if(p)/^avant d/.test(t)?p.n+=' '+t:p.b.push([k,t])}
for(const p of PR)if(p.n==='Prière')p.n='Prière : « Comme Tu es doux, Jésus »';
PR.forEach((p,i)=>p.id='p'+(i+1));
const $=i=>document.getElementById(i),frame=k=>I[k]?`<span class="frame"><img src="${I[k]}" alt="" onload="if(this.naturalWidth>this.naturalHeight){const f=this.parentNode;f.style.setProperty('--img','url('+this.src+')');f.classList.add('land')}"></span>`:'';
const shut=o=>{document.body.classList.toggle('open',!!o);$('burger').setAttribute('aria-expanded',!!o)};
let lock=null,asking=false;
const wanted=()=>!['','#','#diverses'].includes(location.hash)&&document.visibilityState==='visible';
async function wake(){if(!('wakeLock' in navigator))return;
if(!wanted()){if(lock){lock.release();lock=null}return}
if(lock&&!lock.released||asking)return;asking=true;
try{lock=await navigator.wakeLock.request('screen');if(!wanted()){lock.release();lock=null}}catch(e){}
asking=false}
addEventListener('visibilitychange',wake);addEventListener('pointerdown',wake);
function chrome(title,back,secs){$('bar').textContent=title;$('back').hidden=back===null;$('back').href='#'+(back||'');
$('side').innerHTML=`<h3>Taille du texte</h3><div class="row"><button id="m">A−</button><button id="p">A+</button></div><h3>Langue</h3><div class="row"><button id="co" aria-pressed="${copte}">Copte ${copte?'affiché':'masqué'}</button></div>${secs.length?'<h3>Dans cette prière</h3>'+secs.map((t,i)=>`<button class="sec" data-s="s${i}">${esc(t)}</button>`).join(''):''}<h3>Heures</h3><a href="#">Accueil</a>${D.h.map(h=>`<a href="#${h.id}">${h.n}</a>`).join('')}`;
for(const[i,d]of[['m',-2],['p',2]])$(i).onclick=()=>{size=Math.min(32,Math.max(16,size+d));put('size',size);apply()};
$('co').onclick=()=>{copte=!copte;put('copte',copte?1:0);apply();$('co').setAttribute('aria-pressed',copte);$('co').textContent='Copte '+(copte?'affiché':'masqué')}}
function home(){const s=suggest(),hours=D.h.filter(h=>h.id!=='diverses');chrome('Ⲁⲅⲡⲓⲁ',null,[]);
app.innerHTML=`<h1>Prières des heures</h1><a class="now" href="#${s.id}">${frame(s.id)}<span><small>À prier maintenant</small><b>${s.n}</b><i>${s.t}</i><u>Commencer</u></span></a><div class="title">Les heures</div><div class="grid">${hours.map(h=>`<a class="tile" href="#${h.id}">${frame(h.id)}<span>${h.n}<small>${h.s} h</small></span></a>`).join('')}</div><a class="wide" href="#diverses">Prières diverses</a>`}
function menu(){chrome('Prières diverses','',[]);app.innerHTML=`<h1>Prières diverses</h1><div class="grid">${PR.map((p,i)=>`<a class="tile" href="#diverses-${i+1}">${frame(p.id)}<span>${esc(p.n)}</span></a>`).join('')}</div>`}
const cpt=t=>/41 fois/.test(t)?'<div class="compteur"><button class="tap">Compter : <b>0</b> / 41</button><button class="raz">Remettre à zéro</button></div>':'';
function read(h,back){const all=back?h.b:[['h','Introduction de chaque heure'],...D.intro,['h',h.n],...h.b,...D.fin];
const secs=[];let body='';
for(let i=0;i<all.length;i++){const[k,t]=all[i];
if(k==='h'){body+=`<h2 id="s${secs.length}">${esc(t)}</h2>`;secs.push(t)}
else if(k==='c'){const x=all[i+1];let fr='';if(x&&x[0]!=='c'&&x[0]!=='h'){fr=`<p class="${x[0]}">${esc(x[1])}</p>${cpt(x[1])}`;i++}body+=`<div class="rep"><p class="c" lang="cop">${esc(t)}</p>${fr}</div>`}
else body+=`<p class="${k}">${esc(t)}</p>${cpt(t)}`}
chrome(h.n,back,secs);
app.innerHTML=`<h1>${esc(h.n)}</h1>${I[h.id]?`<figure><img src="${I[h.id]}" alt=""></figure>`:''}<div class="sheet">${body}</div>`}
function route(){const x=location.hash.slice(1),m=x.match(/^diverses-(\d+)$/),h=D.h.find(y=>y.id===x);shut(0);
m&&PR[m[1]-1]?read(PR[m[1]-1],'diverses'):x==='diverses'?menu():h?read(h,''):home();scrollTo(0,0);wake()}
$('burger').onclick=()=>shut(!document.body.classList.contains('open'));$('veil').onclick=()=>shut(0);
$('app').onclick=e=>{const d=e.target.closest('.compteur');if(!d)return;const b=d.querySelector('b');let n=+b.textContent;
if(e.target.closest('.raz'))n=0;else if(e.target.closest('.tap')&&n<41){n++;if(n===41&&navigator.vibrate)navigator.vibrate(300)}
b.textContent=n;d.classList.toggle('fini',n===41)};
addEventListener('keydown',e=>{if(e.key==='Escape')shut(0)});
$('side').onclick=e=>{const b=e.target.closest('.sec');if(b){shut(0);$(b.dataset.s).scrollIntoView()}else if(e.target.closest('a'))shut(0)};
addEventListener('hashchange',route);apply();route();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
