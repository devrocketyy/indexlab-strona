/* Kalkulator punktów — silnik i widok. Dane w dane.js. */
(()=>{
const K=window.KALK, $=s=>document.querySelector(s);
const NAZWA=Object.fromEntries(K.przedmioty);NAZWA.zaw='Egzamin zawodowy';NAZWA.zawpp='Egzamin zawodowy (pisemna + praktyczna)';NAZWA.zawmx='Egzamin zawodowy (lepsza część)';NAZWA.zawk='Egzamin zawodowy';
const KOL={bio:'var(--bio)',chem:'var(--che)',his:'var(--his)',wos:'var(--wos)',geo:'var(--geo)',mat:'#3b5bdb',biz:'#2b8a3e',hsz:'#d6336c',hmu:'#ae3ec9',gre:'#495057',pol:'#c2255c',ang:'#e8590c',obcy2:'#f08c00',fiz:'#1971c2',inf:'#5f3dc4',filoz:'#868e96',lac:'#a0522d'};
const WOJ={uw:'mazowieckie',pw:'mazowieckie',sgh:'mazowieckie',wum:'mazowieckie',sggw:'mazowieckie',urad:'mazowieckie',uj:'małopolskie',agh:'małopolskie',uek:'małopolskie',pwr:'dolnośląskie',umw:'dolnośląskie',uew:'dolnośląskie',uwr:'dolnośląskie',uken:'małopolskie',upl:'lubelskie',prz:'podkarpackie',zut:'zachodniopomorskie',polsl:'śląskie',sum:'śląskie',us:'śląskie',uekat:'śląskie',pl:'łódzkie',ul:'łódzkie',uml:'łódzkie',put:'wielkopolskie',uam:'wielkopolskie',ump:'wielkopolskie',uep:'wielkopolskie',pum:'zachodniopomorskie',usz:'zachodniopomorskie',cmumk:'kujawsko-pomorskie',umk:'kujawsko-pomorskie',pbs:'kujawsko-pomorskie',ur:'podkarpackie',umlub:'lubelskie',umb:'podlaskie',uwb:'podlaskie',uwm:'warmińsko-mazurskie',ujk:'świętokrzyskie',uo:'opolskie',ug:'pomorskie',pg:'pomorskie',umg:'pomorskie',gumed:'pomorskie',uz:'lubuskie'};
K.uczelnie.forEach(u=>u.zaw&&u.kierunki.forEach(k=>{if(!k.zaw)k.zaw=u.zaw}));
let WF='all';
let ZOK=true,ZK=null,ZAWOD='';try{ZAWOD=localStorage.getItem('ixl-zawod')||''}catch(e){}
try{const z=location.hash.match(/[#&]z=([^&]+)/);if(z)ZAWOD=decodeURIComponent(z[1])}catch(e){}
const ZAWODY=[...new Set(K.uczelnie.flatMap(u=>u.kierunki.flatMap(k=>k.zawody||[])))].sort((a,b)=>a.localeCompare(b,'pl'));
let FILTR='all',wyn={},ULUB=[];try{ULUB=JSON.parse(localStorage.getItem('ixl-ulub')||'[]')}catch(e){}
try{wyn=JSON.parse(localStorage.getItem('ixl-kalk')||'{}')}catch(e){}
let CEL=null;try{const c=location.hash.match(/[#&]k=([^&]+)/);if(c)CEL=decodeURIComponent(c[1])}catch(e){}
try{const h=location.hash.match(/^#w=([\w.,:-]+)/);if(h){wyn={};h[1].split(',').forEach(x=>{const[k,v]=x.split(':');if(k&&isFinite(+v))wyn[k]=Math.max(0,Math.min(100,+v))})}}catch(e){}
if(wyn.zaw!=null){if(wyn.zawPis==null)wyn.zawPis=wyn.zaw;if(wyn.zawPrak==null)wyn.zawPrak=wyn.zaw;delete wyn.zaw}
const num=v=>{const x=parseFloat(v);return isFinite(x)?Math.max(0,Math.min(100,x)):null};

function wartosc(t,p){if(p.startsWith('zaw')){if(typeof ZOK!=='undefined'&&!ZOK)return null;const[q,m='1',m2]=p.split(':'),a=wyn.zawPis,b=wyn.zawPrak;if(a==null&&b==null)return null;if(q==='zawpp')return m*(a??0)+m2*(b??0);if(q==='zawmx')return m*Math.max(a??0,b??0);if(q==='zawk'){const mp=(typeof ZK!=='undefined'&&ZK&&ZK.zawW)||{},z=typeof ZAWOD!=='undefined'?ZAWOD:'',w=z&&mp[z]!=null?mp[z]:Math.max(0,...Object.values(mp));return w*zawW()}const Z=zawW();return m==='a'?(Z+100)/2:m==='b'?Math.max(a!=null&&b!=null?0.3*a+0.7*b:Z,a??0,b??0):Z*m}let mP=.6,wp,wr;let rp;if(p.includes(':')){[p,wp,wr,rp]=p.split(':');t='W'}else if(p.includes('~')){[p,mP]=p.split('~');mP=+mP;t='PRx'}
  const P=wyn[p+'P'],R=wyn[p+'R'];if(t==='W'){if(+wp===0&&R==null)return null;if(P==null&&R==null)return null;if(rp==='a')return Math.max(P!=null?(P+ +wp)/2:0,R!=null?(R+ +wr)/2:0);if(rp==='s')return (P??0)*wp+(R??0)*wr;if(rp)return R!=null?R*wr:(P??0)*wp;return Math.max((P??0)*wp,(R??0)*wr)}
  const a=P??0,b=R??0;if(P==null&&R==null)return null;
  if(t==='P')return P;if(t==='R')return R;
  if(t==='PR')return Math.max(a*.6,b);if(t==='PRx')return Math.max(a*mP,b);if(t==='PR1')return Math.max(a,b);
  if(t==='PWR')return Math.max(a,R==null?0:a+1.5*b,2.5*b);}

function zawW(){const a=wyn.zawPis,b=wyn.zawPrak;return a==null&&b==null?null:a==null?b:b==null?a:(a+b)/2}
function zawOk(k){const z=typeof ZAWOD!=='undefined'?ZAWOD:'';return !k.zawody||(z?k.zawody.includes(z):k.zawody.length>0)}
function licz(k){ZOK=zawOk(k);ZK=k; // najlepszy przydział przedmiotów do składników
  let best=null;
  const rek=(i,uz,sum,wyb)=>{
    if(i===k.sk.length){if(!best||sum>best.sum)best={sum,wyb:[...wyb]};return}
    const s=k.sk[i];let jest=false;
    for(const p of s.p){const b=p.split(/[~:]/)[0];if(k.rozne&&!s.wolny&&uz.has(b))continue;
      const v=wartosc(s.t,p);if(v==null)continue;jest=true;
      if(!s.wolny)uz.add(b);wyb.push({p:p.split(/[~:]/)[0],m:p.includes('~')?p.split('~')[1]:null,uw:p.includes(':')?p.split(':').slice(1):null,v,s});rek(i+1,uz,sum+s.w*v,wyb);wyb.pop();if(!s.wolny)uz.delete(b);}
    if(!jest){wyb.push({p:null,v:0,s});rek(i+1,uz,sum,wyb);wyb.pop()}};
  rek(0,new Set(),0,[]);
  const W=k.sk.reduce((a,s)=>a+s.w,0);
  let pkt=k.W?best.sum/k.W:k.suma==='srednia'?best.sum/W:k.suma==='procent'?best.sum/100:best.sum;
  const brak=best.wyb.filter(x=>!x.p&&!x.s.opc).length;
  const wym=(k.wym||[]).filter(([p,m])=>(wyn[p+'R']??0)<m);
  if(k.alt&&zawW()!=null&&zawOk(k)){const r2=licz(k.alt);if(r2.pkt>pkt)return {...r2,brak:0,wym:[],alt:true}}
  let zp=0;if(k.zaw&&zawW()!=null&&zawOk(k)){zp=k.zaw.plus!=null?k.zaw.plus:k.zaw.mn*zawW();pkt+=zp}
  return {pkt:Math.round(pkt*100)/100,wyb:best.wyb,brak,wym,zp:Math.round(zp*100)/100};}

function analiza(k,u,pkt,pusty){
  if(!k.progi){return k.progiUwaga?`<div class="an"><p class="mut">${k.progiUwaga}</p></div>`:''}
  const max=k.max||u.max, pr=k.progi, ost=pr[pr.length-1], ys=pr.map(x=>x[1]);
  const MOB=innerWidth<560,W=MOB?330:440,H=MOB?250:230,L=36,R=MOB?12:24,T=34,B=34, lo=Math.max(0,Math.floor(Math.min(...ys,pusty?Infinity:pkt)*.92)), hi=Math.min(max,Math.ceil(Math.max(...ys,pusty?0:pkt)*1.04));
  const PAD=22,X=i=>L+PAD+(pr.length===1?(W-L-R-2*PAD)/2:i*(W-L-R-2*PAD)/(pr.length-1)), Y=v=>T+(H-T-B)*(1-(v-lo)/((hi-lo)||1));
  const P=pr.map((x,i)=>[X(i),Y(x[1])]);
  let d=`M${P[0][0]},${P[0][1]}`;for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],cx=(x1-x0)/2;d+=` C${x0+cx},${y0} ${x1-cx},${y1} ${x1},${y1}`}
  const gid='g'+Math.random().toString(36).slice(2,8);
  const area=`${d} L${P[P.length-1][0]},${H-B} L${P[0][0]},${H-B} Z`;
  const ticks=[lo,(lo+hi)/2,hi].map((v,j)=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/>`+(j===1?'':`<text x="${L-6}" y="${Y(v)+4}" text-anchor="end" class="ax">${fmt(Math.round(v))}</text>`)).join('');
  const kropki=pr.map((x,i)=>{const st=pusty?'':(pkt>=x[1]?'ok':'bad'),last=i===pr.length-1;
    return `<g class="pt ${st}${last?' last':''}" style="--d:${.35+i*.12}s"><circle cx="${P[i][0]}" cy="${P[i][1]}" r="${last?7:5.5}"><title>${x[0]}: ${fmt(x[1])} pkt</title></circle>
    <text x="${P[i][0]}" y="${P[i][1]-14}" text-anchor="middle" class="wv">${fmt(x[1])}</text></g><text x="${P[i][0]}" y="${H-10}" text-anchor="middle" class="ax${last?' axl':''}">${x[0]}</text>`}).join('');
  const ja=pusty?'':(()=>{const y=Y(pkt),lab=`Ty: ${fmt(pkt)}`,w=lab.length*7+16;let best=-1,xc=W-R-w/2;for(let i=0;i<P.length-1;i++){const m=(P[i][0]+P[i+1][0])/2,cy=(P[i][1]+P[i+1][1])/2,dd=Math.min(Math.abs(cy-y),Math.abs(P[i][1]-y)+8,Math.abs(P[i+1][1]-y)+8);if(dd>best){best=dd;xc=m}}const xr=Math.max(L,Math.min(W-R-w,xc-w/2));return `<line x1="${L}" x2="${W-R}" y1="${y}" y2="${y}" class="ja"/><g class="jl"><rect x="${xr}" y="${y-11}" width="${w}" height="22" rx="11"/><text x="${xr+w/2}" y="${y+4}" text-anchor="middle">${lab}</text></g>`})();
  const svg=`<svg viewBox="0 0 ${W} ${H}" class="wyk" role="img" aria-label="Progi punktowe ${pr.map(x=>x[0]+': '+x[1]).join(', ')}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".32"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>${ticks}<path d="${area}" fill="url(#${gid})" class="ar2"/><path d="${d}" class="ln" pathLength="1"/>${ja}${kropki}</svg>`;
  const pow=ys.filter(v=>pkt>=v).length, sr=ys.reduce((a,b)=>a+b,0)/ys.length;
  let wer='';
  if(!pusty){const d=pkt-ost[1];
    const kl=pow===ys.length?'ok':pow===0?'bad':'mid';
    const txt=pow===ys.length?'Twój wynik jest wyższy od progu w każdym roku z zestawienia.':pow===0?'Twój wynik jest niższy od progu w każdym roku z zestawienia.':`Twój wynik przekracza próg w ${pow} z ${ys.length} lat.`;
    wer=`<div class="wer ${kl}"><b>${d>=0?'+':''}${fmt(Math.round(d*100)/100)} pkt</b> względem progu z ${ost[0]} r. <span>${txt}</span></div>`}
  const kand=pr.some(x=>x[2]);
  return `<div class="an"><h4>Progi z ostatnich lat</h4>${wer}
  <p class="leg"><span class="lg l1"></span>próg<span class="lg dot ok"></span>wystarczyłoby<span class="lg dot bad"></span>za mało${pusty?'':'<span class="lg l2"></span>Twój wynik'}</p>${svg}
  <table class="tp"><tr><th>Rekrutacja</th><th>Próg</th>${kand?'<th>Kandydaci</th><th>Miejsca</th><th>Na 1 miejsce</th>':''}</tr>
  ${pr.slice().reverse().map(x=>`<tr><td>${x[0]}/${String(x[0]+1).slice(2)}</td><td><b>${fmt(x[1])}</b></td>${kand?`<td>${x[2]?x[2].toLocaleString('pl-PL'):'—'}</td><td>${x[3]??'—'}</td><td>${x[2]&&x[3]?fmt(Math.round(x[2]/x[3]*10)/10):'—'}</td>`:''}</tr>`).join('')}</table>
  <p class="src">Średni próg: ${fmt(Math.round(sr*100)/100)} pkt. Próg = wynik ostatniej osoby przyjętej${u.id==='uw'?' w I turze':''} (stacjonarne), ${u.progiZrodlo?`<a href="${u.progiZrodlo}" target="_blank" rel="noopener">zestawienie uczelni</a>`:''}. ${k.progiUwaga||''} Zasady liczenia punktów w starszych latach mogły się różnić, a próg w kolejnym roku może być wyższy.</p></div>`}

function stan(k,pkt){if(!k.progi)return '';const ys=k.progi.map(x=>x[1]),pw=ys.filter(v=>pkt>=v).length;return pw===ys.length?'ok':pw===0?'bad':'mid'}
function podium(pusty){const ol=$('#top');ol.innerHTML='';$('#topPusty').hidden=!pusty;if(pusty)return;
  const all=[],U=K.uczelnie.find(u=>u.id===FILTR);$('.podium .pt').textContent=U?'Najlepsze dopasowania — '+U.skrot:'Twoje najlepsze dopasowania';(U?[U]:K.uczelnie.filter(u=>WF==='all'||WOJ[u.id]===WF)).forEach(u=>u.kierunki.forEach(k=>{if(!k.progi)return;const r=licz(k);if(r.brak)return;const ost=k.progi[k.progi.length-1];all.push({u,k,d:r.pkt-ost[1],rel:(r.pkt-ost[1])/(k.max||u.max),st:stan(k,r.pkt)})}));
  all.sort((a,b)=>b.rel-a.rel).slice(0,3).forEach((x,i)=>{const li=document.createElement('li');
    li.innerHTML=`<span class="nr">${i+1}</span><span class="kn">${x.k.n}<small>${x.u.nazwa}</small></span><span class="kw ${x.st}">${x.d>=0?'+':''}${fmt(Math.round(x.d*10)/10)}<small>pkt do progu</small></span>`;ol.append(li)});
  if(!all.length){$('#topPusty').hidden=false;$('#topPusty').textContent=U&&!U.kierunki.some(k=>k.progi)?'Dla '+U.skrot+' nie mamy jeszcze progów z poprzednich lat.':'Uzupełnij wyniki z przedmiotów wymaganych na kierunkach z progami (np. biologia i chemia rozszerzona).'}}

function ile(k,u,r){if(!k.progi)return '';const cel=k.progi[k.progi.length-1][1],rok=k.progi[k.progi.length-1][0];if(r.pkt>=cel)return '';
  const ids=new Set();k.sk.forEach(c=>c.p.forEach(p=>ids.add(p.split(/[~:]/)[0])));const out=[];
  ids.forEach(id=>{const kR=id+'R',old=wyn[kR];wyn[kR]=100;const mx=licz(k).pkt;if(mx<cel){if(old==null)delete wyn[kR];else wyn[kR]=old;return}
    let lo=old??0,hi=100;for(let i=0;i<14;i++){const m=(lo+hi)/2;wyn[kR]=m;if(licz(k).pkt>=cel)hi=m;else lo=m}
    if(old==null)delete wyn[kR];else wyn[kR]=old;out.push([id,Math.ceil(hi),old])});
  out.sort((a,b)=>(a[1]-(a[2]??0))-(b[1]-(b[2]??0)));
  const uz=r.wyb.filter(x=>x.p).map(x=>x.p+'R'),kopia={...wyn};let dl=null;
  if(uz.length>1){const test=d=>{uz.forEach(kk=>{wyn[kk]=Math.min(100,(kopia[kk]??0)+d)});const v=licz(k).pkt;Object.keys(wyn).forEach(x=>{if(!(x in kopia))delete wyn[x]});Object.assign(wyn,kopia);return v};
    if(test(100)>=cel){let lo=0,hi=100;for(let i=0;i<14;i++){const m=(lo+hi)/2;if(test(m)>=cel)hi=m;else lo=m}dl=Math.ceil(hi)}}
  const rown=dl!=null?`<p class="rown">Albo podnieś <b>każde z rozszerzeń</b> (${uz.map(x=>NAZWA[x.slice(0,-1)]).join(', ')}) o <b>${dl} pkt proc.</b></p>`:'';
  if(!out.length)return `<div class="ile"><h4>Ile potrzebuję do progu z ${rok} r. (${fmt(cel)} pkt)?</h4><p class="mut">Nie wystarczy poprawa jednego przedmiotu.</p>${rown.replace('Albo podnieś','Podnieś')}</div>`;
  return `<div class="ile"><h4>Ile potrzebuję do progu z ${rok} r. (${fmt(cel)} pkt)?</h4><p class="mut">Wystarczy jedna z tych zmian (rozszerzenie):</p><ul>${out.slice(0,4).map(([id,n,o])=>`<li><span>${NAZWA[id]}</span><span class="z">${o==null?'—':o+'%'}</span><span class="str">→</span><b>${n}%</b></li>`).join('')}</ul>${rown}</div>`}
const APP={bio:'biologia',chem:'chemia',his:'historia',wos:'wos',geo:'geografia'};
function zysk(k,u,r){const base=r.pkt,out=[];const ids=new Set();k.sk.forEach(c=>c.p.forEach(p=>ids.add(p.split(/[~:]/)[0])));
  ids.forEach(id=>{const kR=id+'R',old=wyn[kR];if(old!=null&&old>=100)return;wyn[kR]=Math.min(100,(old??0)+10);const n=licz(k).pkt;if(old==null)delete wyn[kR];else wyn[kR]=old;
    const d=Math.round((n-base)*100)/100;if(d>0)out.push([id,d,old==null])});
  out.sort((a,b)=>b[1]-a[1]);if(!out.length)return '';
  const top=out.slice(0,3).map(([id,d,nowy])=>`<li><span>${NAZWA[id]} ${nowy?'(rozszerzenie: 10%)':'+10% z rozszerzenia'}</span><b>+${fmt(d)} pkt</b>${APP[id]?`<a href="https://app.indexlab.pl/" target="_blank" rel="noopener">ćwicz w IndexLab →</a>`:''}</li>`).join('');
  return `<div class="zysk"><h4>Gdzie zyskasz najwięcej?</h4><ul>${top}</ul></div>`}

const fmt=x=>x.toLocaleString('pl-PL',{maximumFractionDigits:2});
const TRYB={PRx:'',P:'podst.',R:'rozsz.',PR:'P×0,6 lub R',PR1:'P lub R',PWR:'max(P; P+1,5R; 2,5R)'};

function porownaj(pusty){const box=$('#porownaj');const L=[];K.uczelnie.forEach(u=>u.kierunki.forEach(k=>{if(ULUB.includes(u.id+'|'+k.n))L.push({u,k})}));
  box.hidden=!L.length;if(!L.length){box.innerHTML='';return}
  box.innerHTML=`<div class="por"><div class="porh"><h3>Twoje kierunki</h3><button type="button" class="wyczysc" data-czysc="1">wyczyść</button></div><div class="pors">${L.map(({u,k})=>{const r=licz(k),MX=k.max||u.max,pr=k.progi?k.progi[k.progi.length-1]:null,d=pr?r.pkt-pr[1]:null;
    return `<div class="pk2"><button type="button" class="gw on" data-kid="${u.id}|${k.n}" aria-label="Usuń z porównania">★</button><small>${u.skrot}</small><b>${k.n}</b><div class="pw"><span class="v">${pusty?'—':fmt(r.pkt)}</span><span class="mut">/ ${MX}</span></div>
    ${pr&&!pusty?`<div class="pd ${d>=0?'ok':'bad'}">${d>=0?'+':''}${fmt(Math.round(d*10)/10)} pkt do progu ${pr[0]}</div>`:`<div class="pd mut">${pr?'próg '+pr[0]+': '+fmt(pr[1]):'brak progów w zestawieniu'}</div>`}
    <i class="pbar"><i style="width:${pusty?0:Math.min(100,r.pkt/MX*100)}%"></i>${pr?`<em style="left:${pr[1]/MX*100}%"></em>`:''}</i></div>`}).join('')}</div></div>`}
// Przy wpisywaniu nie przeliczamy ~700 kierunków po każdym znaku — czekamy, aż palce się zatrzymają.
let _rt=0;function renderPozniej(ms=220){clearTimeout(_rt);_rt=setTimeout(()=>{zapisz();render()},ms)}
function detHTML(u,k,r,pusty,ok,kid){return `        ${k.zawody&&zawW()!=null?(ZAWOD?(k.zawody.includes(ZAWOD)?`<p class="ok">✓ Egzamin zawodowy liczy się tu dla zawodu: ${ZAWOD}.</p>`:`<p class="mut">Twój zawód (${ZAWOD}) nie jest uwzględniany na tym kierunku${k.zawody.length?' — egzamin zawodowy liczy się tylko dla: '+k.zawody.join(', '):''}.</p>`):(k.zawody.length?`<p class="mut">Egzamin zawodowy doliczony przy założeniu, że masz jeden z zawodów: ${k.zawody.join(', ')}. Wybierz swój zawód, żeby to sprawdzić.</p>`:'')):''}${r.alt?`<p class="mut">Liczone wariantem dla techników: ${k.alt.opis}.</p>`:''}<table>${r.zp?`<tr><td>Egzamin zawodowy (technik)</td><td class="mut">${k.zaw.plus!=null?(k.zaw.opis?'premia dla: '+k.zaw.opis:'premia z uchwały'):'× '+String(k.zaw.mn).replace('.',',')}</td><td><b>+${String(r.zp).replace('.',',')}</b></td></tr>`:''}${r.wyb.map(x=>`<tr><td>${x.p?NAZWA[x.p]:'<span class="mut">brak wyniku — '+x.s.p.map(p=>NAZWA[p]).join(', ')+'</span>'}</td><td class="mut">${x.p==='zawk'?'średnia z wyników × waga zawodu ('+(ZAWOD&&k.zawW&&k.zawW[ZAWOD]!=null?String(k.zawW[ZAWOD]).replace('.',','):'najwyższa: '+String(Math.max(...Object.values(k.zawW||{0:0}))).replace('.',','))+')':x.p==='zawmx'?'lepsza z części × '+String(x.uw[0]).replace('.',','):x.p==='zawpp'?'pisemna × '+String(x.uw[0]).replace('.',',')+' + praktyczna × '+String(x.uw[1]).replace('.',','):x.p==='zaw'?(x.uw&&x.uw[0]==='a'?'(średnia + 100)/2':x.uw&&x.uw[0]==='b'?'najlepszy z: wynik końcowy, pisemna, praktyczna':'średnia × '+String(x.uw?x.uw[0]:1).replace('.',',')):x.uw?(x.uw[2]==='a'?'(P+'+x.uw[0]+')/2 lub (R+'+x.uw[1]+')/2':x.uw[2]==='s'?'P×'+x.uw[0].replace('.',',')+' + R×'+x.uw[1].replace('.',','):x.uw[2]==='r'?'R×'+x.uw[1].replace('.',',')+' (bez R: P×'+x.uw[0].replace('.',',')+')':(+x.uw[0]?'P×'+x.uw[0].replace('.',',')+' lub ':'')+'R×'+x.uw[1].replace('.',',')):x.m?'P×'+String(x.m).replace('.',',')+' lub R':TRYB[x.s.t]}</td><td>${x.uw?'':`× ${fmt(x.s.w)}${k.suma==='procent'?'%':''}`}</td><td><b>${fmt(Math.round(x.v*100)/100)}</b></td></tr>`).join('')}</table>
        ${k.prog!=null?`<p class="${ok?'ok':'bad'}">${ok?'✓':'✗'} Minimum z uchwały: ${k.prog} pkt${ok?' — spełnione':''}. To nie jest próg przyjęcia z listy rankingowej.</p>`:''}
        ${r.wym.length?`<p class="bad">✗ Wymagane minimum: ${r.wym.map(([p,m])=>NAZWA[p]+' rozsz. '+m+'%').join(', ')}.</p>`:''}
        ${r.brak?`<p class="mut">Brakuje ${r.brak} ${r.brak>1?'przedmiotów':'przedmiotu'} — wpisz wynik, żeby wynik był pełny.</p>`:''}
        <div class="zslot"></div><button type="button" class="btn udk" data-udk="${kid}">Udostępnij ten kierunek</button>
        ${analiza(k,u,r.pkt,pusty)}
        <p class="src">${u.akt}${k.s?`, s. ${k.s}`:''}${k.zal?` · <a href="${u.zalUrl?u.zalUrl.replace('{z}',k.zal):`https://rekrutacja-info.wum.edu.pl/sites/rekrutacja-info.wum.edu.pl/files/uchwala_senatu_42-2026_zalacznik_zalacznik_${k.zal}.pdf`}" target="_blank" rel="noopener">${u.zalUrl?'zasady tego kierunku':'zał. '+k.zal+' (ten kierunek)'}</a>`:''} · <a href="${u.zrodlo}" target="_blank" rel="noopener">${u.zrodloNazwa||'uchwała (PDF)'}</a>${k.url?` · <a href="${k.url}" target="_blank" rel="noopener">strona kierunku</a>`:''}${u.zrodlo2?` · <a href="${u.zrodlo2}" target="_blank" rel="noopener">zał. z przedmiotami</a>`:''}${u.uwaga?`<br>${u.uwaga}`:''}</p>
`}
function zawLiczy(u,k){return zawW()!=null&&zawOk(k)&&(!!k.alt||!!k.zaw||k.sk.some(x=>x.p.some(p=>p.startsWith('zaw'))))}
let TZ=false;
function render(){const tz=document.getElementById('tzw');if(tz){tz.hidden=zawW()==null;if(zawW()==null)TZ=false;tz.querySelector('input').checked=TZ}
  const f=FILTR, lista=$('#wyniki');lista.innerHTML='';const frag=document.createDocumentFragment();
  const wiersze=[];
  const q=($('#szukaj').value||'').trim().toLowerCase();
  K.uczelnie.forEach(u=>{if(f!=='all'&&f!==u.id)return;if(WF!=='all'&&WOJ[u.id]!==WF)return;u.kierunki.forEach(k=>{if(q&&!(k.n+' '+u.nazwa+' '+u.skrot).toLowerCase().includes(q))return;if(TZ&&!zawLiczy(u,k))return;wiersze.push({u,k,r:licz(k)})})});
  if(!wiersze.length)lista.innerHTML='<p class="mut" style="padding:20px">Nie znaleziono kierunku. Spróbuj innej nazwy albo uczelni.</p>';
  const pusty=!Object.values(wyn).some(v=>v!=null);
  if($('#sort').value==='zapas'){const zp=x=>(x.r.pkt-x.k.progi[x.k.progi.length-1][1])/(x.k.max||x.u.max);
    for(let i=wiersze.length-1;i>=0;i--){const x=wiersze[i];if(!x.k.progi||x.r.brak)wiersze.splice(i,1)}const tr=x=>x.k.progi[x.k.progi.length-1][1]/(x.k.max||x.u.max);wiersze.sort((a,b)=>{const pa=zp(a)>=0,pb=zp(b)>=0;if(pa!==pb)return pb-pa;return pa?tr(b)-tr(a):zp(b)-zp(a)});
    const ile=wiersze.filter(x=>zp(x)>=0).length;lista.insertAdjacentHTML('beforeend',`<p class="zapasinfo">${pusty?'Wpisz wyniki, żeby zobaczyć, gdzie się dostajesz.':`Twój wynik przekracza ostatni próg na <b>${ile}</b> z ${wiersze.length} kierunków z progami. Na górze najtrudniejsze kierunki, na które się dostajesz, niżej te, do których brakuje najmniej. Kierunki, do których brakuje Ci przedmiotu, są ukryte.`}</p>`)}
  if($('#sort').value==='pct')wiersze.sort((a,b)=>b.r.pkt/(b.k.max||b.u.max)-a.r.pkt/(a.k.max||a.u.max));
  podium(pusty);porownaj(pusty);
  if(!pusty)wiersze.sort((a,b)=>(a.r.brak>0)-(b.r.brak>0));
  const PORCJA=40;let pokazane=0;const dorysuj=()=>{const frag=document.createDocumentFragment();wiersze.slice(pokazane,pokazane+PORCJA).forEach(({u,k,r})=>{
    const MX=k.max||u.max, pct=r.pkt/MX*100, el=document.createElement('details');el.className='kier'+(!pusty&&r.brak?' niep':'');
    const ok=k.prog!=null?(r.pkt>=k.prog):null;
    const kid=u.id+'|'+k.n,ul=ULUB.includes(kid);
    el.innerHTML=`<summary><span class="u">${u.skrot}<button type="button" class="gw${ul?' on':''}" data-kid="${kid}" aria-label="${ul?'Usuń z porównania':'Dodaj do porównania'}" title="Porównaj">${ul?'★':'☆'}</button></span><span class="n">${k.n}<small>${u.nazwa}${u.zasady?` <i class="stare" title="Uchwała na 2027/2028 nie jest jeszcze opublikowana">zasady ${u.zasady}</i>`:''}</small></span>
      <span class="pk"><b>${pusty?'—':fmt(r.pkt)}</b><small>/ ${MX}</small>${!pusty&&r.brak?'<em class="nie">brakuje przedmiotu</em>':''}${!pusty&&!r.brak&&k.progi?(()=>{const pp=k.progi[k.progi.length-1],d=Math.round((r.pkt-pp[1])*10)/10;return `<em class="zp ${d>=0?'ok':'bad'}">${d>=0?'+'+fmt(d)+' nad progiem':fmt(d)+' do progu'} ${pp[0]}</em>`})():''}</span>
      <span class="bar"><i class="${r.brak?'sz':stan(k,r.pkt)}" style="width:${pusty?0:pct}%"></i>${k.progi?`<em class="pp" style="left:${k.progi[k.progi.length-1][1]/MX*100}%" title="próg ${k.progi[k.progi.length-1][0]}"></em>`:''}${k.prog!=null?`<em style="left:${k.prog/MX*100}%" title="minimum z uchwały"></em>`:''}</span></summary>
      <div class="det"></div>`;
    el.addEventListener('toggle',()=>{const dd=el.querySelector('.det');if(el.open&&!dd.dataset.ok){dd.dataset.ok=1;dd.innerHTML=detHTML(u,k,r,pusty,ok,kid)}const z=el.querySelector('.zslot');if(el.open&&z&&!z.dataset.ok&&Object.keys(wyn).length){z.dataset.ok=1;const rr=licz(k);z.innerHTML=ile(k,u,rr)+zysk(k,u,rr)}});
    frag.append(el);});pokazane+=PORCJA;lista.append(frag);
    if(pokazane<wiersze.length){const st=document.createElement('button');st.type='button';st.className='dalej btn';st.textContent=`Pokaż więcej kierunków (${wiersze.length-pokazane})`;lista.append(st);let zrob=()=>{zrob=()=>{};io.disconnect();st.remove();dorysuj()};const io=new IntersectionObserver(e=>{if(e[0].isIntersecting)zrob()},{rootMargin:'800px'});io.observe(st);st.onclick=()=>zrob()}};
  DORYSUJ=dorysuj;dorysuj();
}
let DORYSUJ=null;
function otworzKid(kid){const q=()=>document.querySelector(`#wyniki [data-kid="${CSS.escape(kid)}"]`);let el=q(),n=0;while(!el&&n++<80){const st=document.querySelector('#wyniki .dalej');if(!st)break;st.remove();DORYSUJ();el=q()}return el}

// pola wyników
const box=$('#pola'),dod=$('#dodaj');
const OBOW=['pol','mat','ang'],RZADKIE=['lac','gre','hmu','hsz','biz','filoz'];let wiecej=false;
let wybrane=[...new Set([...OBOW,...K.przedmioty.map(x=>x[0]).filter(id=>wyn[id+'P']!=null||wyn[id+'R']!=null)])];
const zapisz=()=>{try{localStorage.setItem('ixl-kalk',JSON.stringify(wyn))}catch(e){}};
function pola(){box.innerHTML='';dod.innerHTML='';
  K.przedmioty.forEach(([id,n])=>{if(!wybrane.includes(id))return;const r=document.createElement('div');r.className='pole';r.style.setProperty('--c',KOL[id]||'var(--mut)');
    r.innerHTML=`<span class="pn"><i></i>${n}</span>${['P','R'].map(l=>`<input inputmode="decimal" placeholder="${l}" data-k="${id+l}" value="${wyn[id+l]??''}" aria-label="${n} ${l==='P'?'poziom podstawowy':'poziom rozszerzony'} %">`).join('')}${OBOW.includes(id)?'<span class="usun"></span>':`<button class="usun" type="button" data-u="${id}" aria-label="Usuń ${n}">✕</button>`}`;
    box.append(r)});
  K.przedmioty.forEach(([id,n])=>{if(wybrane.includes(id)||(!wiecej&&RZADKIE.includes(id)))return;const b=document.createElement('button');b.type='button';b.dataset.a=id;b.style.setProperty('--c',KOL[id]||'var(--mut)');b.innerHTML=`<i></i>${n}`;dod.append(b)});
  if(!wiecej&&RZADKIE.some(id=>!wybrane.includes(id))){const b=document.createElement('button');b.type='button';b.className='wiecej';b.dataset.w='1';b.textContent='więcej przedmiotów…';dod.append(b)}
  const z=document.createElement('div');z.className='zawblok';
  z.innerHTML=`<div class="zt"><i></i>Egzamin zawodowy <small>dla absolwentów technikum</small></div><div class="zpola"><label><span>Część pisemna</span><input inputmode="decimal" placeholder="%" data-k="zawPis" value="${wyn.zawPis??''}" aria-label="Egzamin zawodowy, część pisemna — średnia z kwalifikacji %"></label><label><span>Część praktyczna</span><input inputmode="decimal" placeholder="%" data-k="zawPrak" value="${wyn.zawPrak??''}" aria-label="Egzamin zawodowy, część praktyczna — średnia z kwalifikacji %"></label></div><label class="zawod"><span>Twój zawód</span><input list="zawody" id="zawod" placeholder="np. technik ekonomista" value="${ZAWOD.replace(/"/g,'&quot;')}" autocomplete="off"><datalist id="zawody">${ZAWODY.map(z=>`<option value="${z}">`).join('')}</datalist></label><p class="zawp">Wpisz średni % z części pisemnych i z części praktycznych wszystkich kwalifikacji z dyplomu technika i wybierz zawód — kalkulator uwzględni egzamin tylko tam, gdzie uczelnia go liczy.</p>`;
  box.append(z);
  $('#dodajW').hidden=!dod.children.length}
dod.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w){wiecej=true;pola();return}wybrane.push(b.dataset.a);pola();const i=box.querySelector(`[data-k="${b.dataset.a}R"]`);i&&i.focus()};
box.addEventListener('click',e=>{const b=e.target.closest('[data-u]');if(!b)return;const id=b.dataset.u;wybrane=wybrane.filter(x=>x!==id);delete wyn[id+'P'];delete wyn[id+'R'];zapisz();pola();render()});
box.addEventListener('change',e=>{if(e.target.id!=='zawod')return;const v=e.target.value.trim().toLowerCase();ZAWOD=ZAWODY.includes(v)?v:'';if(!ZAWOD)e.target.value='';try{localStorage.setItem('ixl-zawod',ZAWOD)}catch(x){}render()});
box.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const v=num(e.target.value.replace(',','.'));
  if(v==null)delete wyn[k];else wyn[k]=v;renderPozniej()});
$('#wyczysc').onclick=()=>{wyn={};wybrane=[...OBOW];try{localStorage.removeItem('ixl-kalk')}catch(e){}pola();render()};
$('#przyklad').onclick=()=>{setTimeout(()=>$('#top').scrollIntoView({behavior:'smooth',block:'center'}),50);wyn={polP:78,matP:92,matR:74,angP:96,angR:88,bioR:81,chemR:76,fizR:62,infR:70,wosR:68,hisR:64};
  wybrane=[...OBOW,'bio','chem','fiz','inf','his','wos'];zapisz();pola();render()};
pola();
$('#udostepnij').onclick=async()=>{const q=Object.entries(wyn).map(([k,v])=>k+':'+v).join(',');const url=location.href.split('#')[0]+'#w='+q+(ZAWOD?'&z='+encodeURIComponent(ZAWOD):'');
  try{if(navigator.share){await navigator.share({title:'Moje punkty — kalkulator IndexLab',url});return}await navigator.clipboard.writeText(url);$('#udostepnij').textContent='Skopiowano link ✓';setTimeout(()=>$('#udostepnij').textContent='Udostępnij wynik',2000)}catch(e){prompt('Skopiuj link:',url)}};
const ch=$('#chipy');[['all','Wszystkie'],...K.uczelnie.map(u=>[u.id,u.skrot])].forEach(([id,n])=>{const b=document.createElement('button');b.type='button';b.role='tab';b.textContent=n;b.dataset.id=id;b.setAttribute('aria-selected',id===FILTR);if(id!=='all')b.title=K.uczelnie.find(u=>u.id===id).nazwa;ch.append(b)});
const sw=document.createElement('label');sw.className='sortuj';sw.innerHTML='Województwo <select id="woj"><option value="all">wszystkie</option>'+[...new Set(Object.values(WOJ))].sort((a,b)=>a.localeCompare(b,'pl')).map(w=>`<option>${w}</option>`).join('')+'</select>';$('.sortuj').before(sw);
const tzw=document.createElement('label');tzw.id='tzw';tzw.className='tzw';tzw.hidden=true;tzw.innerHTML='<input type="checkbox"> Tylko gdzie liczy się mój egzamin zawodowy';document.querySelector('.filtry').append(tzw);tzw.querySelector('input').onchange=e=>{TZ=e.target.checked;render()};
$('#woj').onchange=e=>{WF=e.target.value;ch.querySelectorAll('button').forEach(b=>{b.hidden=b.dataset.id!=='all'&&WF!=='all'&&WOJ[b.dataset.id]!==WF});if(FILTR!=='all'&&WOJ[FILTR]!==WF&&WF!=='all'){FILTR='all';ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x.dataset.id==='all'))}render()};
ch.onclick=e=>{const b=e.target.closest('button');if(!b)return;FILTR=b.dataset.id;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));render()};$('#sort').onchange=render;
document.addEventListener('click',async e=>{const ud=e.target.closest('[data-udk]');if(ud){e.preventDefault();const q=Object.entries(wyn).map(([a,v])=>a+':'+v).join(',');const url=location.href.split('#')[0]+'#'+(q?'w='+q+'&':'')+'k='+encodeURIComponent(ud.dataset.udk);try{if(navigator.share){await navigator.share({title:'Kalkulator punktów IndexLab',url});return}await navigator.clipboard.writeText(url);ud.textContent='Skopiowano link ✓';setTimeout(()=>ud.textContent='Udostępnij ten kierunek',2000)}catch(x){prompt('Skopiuj link:',url)}return}
  const g=e.target.closest('[data-kid]');const c=e.target.closest('[data-czysc]');if(c){ULUB=[];try{localStorage.setItem('ixl-ulub','[]')}catch(x){}render();return}
  if(!g)return;e.preventDefault();e.stopPropagation();const id=g.dataset.kid;ULUB=ULUB.includes(id)?ULUB.filter(x=>x!==id):[...ULUB,id].slice(-6);try{localStorage.setItem('ixl-ulub',JSON.stringify(ULUB))}catch(x){}
  const open=[...document.querySelectorAll('details.kier[open] [data-kid]')].map(x=>x.dataset.kid);render();open.forEach(o=>{const el=otworzKid(o);el&&(el.closest('details').open=true)})},true);let tq;$('#szukaj').addEventListener('input',()=>{clearTimeout(tq);tq=setTimeout(render,120)});
$('#stan').textContent=K.stan;$('#ile').textContent=K.uczelnie.reduce((a,u)=>a+u.kierunki.length,0);
$('#wkr').textContent=K.wkrotce.join(', ');$('#ileU').textContent=K.uczelnie.length;
const nav=$('#nav'),mob=$('#mob');addEventListener('scroll',()=>nav.classList.toggle('sc',scrollY>8),{passive:true});
$('#menu').onclick=()=>{mob.classList.add('on');$('#menu').setAttribute('aria-expanded','true')};
$('#zamknij').onclick=()=>{mob.classList.remove('on');$('#menu').setAttribute('aria-expanded','false')};
mob.addEventListener('click',e=>{if(e.target.closest('a'))mob.classList.remove('on')});
const rk=$('#rok');if(rk)rk.textContent=new Date().getFullYear();
render();
if(CEL){const [uid,...rest]=CEL.split('|'),kn=rest.join('|');if(K.uczelnie.some(u=>u.id===uid)){FILTR=uid;ch.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x.dataset.id===uid));$('#szukaj').value=kn;render();const el=otworzKid(CEL);if(el){const d=el.closest('details');d.open=true;setTimeout(()=>d.scrollIntoView({behavior:'smooth',block:'start'}),200)}}}
})();
