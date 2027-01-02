{
const R=PLANO,V=VERSICULOS,P=MUSICA_DO_DIA,S=MUSICAS.map(([t,a,v])=>({t,a,u:'https://youtu.be/'+v}));
const $=i=>document.getElementById(i),MES='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split(' '),
SEM=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],
Q=['Qual verso você quer orar hoje?','O que esse texto mostra sobre Deus?','Que verso você quer guardar?','O que muda no seu dia com essa leitura?','Com quem você vai dividir isso hoje?','Pelo que você agradece hoje?','O que mais marcou você nesta semana?'],
T={a:'Antigo Testamento',n:'Novo Testamento',s:'Salmos e Provérbios'},
// céu alto, horizonte, sol, morro longe, morro perto
C=[['#0f8fb3','#9be3d6','#fff2b0','#2fa7a0','#0b4a55'],['#f26b4e','#ffc48a','#fff3cf','#c9473f','#6b1d33'],['#3f7fd1','#bfe0f2','#ffe27a','#5b93b8','#173a63'],['#e5894a','#ffdf9e','#fff6d8','#b9622f','#5a2a17'],['#4f78b8','#f8c3b0','#fff0c9','#6f6f9c','#2c2f5c'],['#2c5f8a','#b5d3dc','#fdf3d0','#47809a','#12324a'],['#4c8f8b','#e4e3b4','#ffe08a','#3f7b6c','#16403a'],['#e0a518','#ffe9a0','#fffbe6','#b57f13','#4f3606'],['#e0567f','#ffc3c9','#fff1c7','#b23a68','#5a1437'],['#3c9a5f','#d3ecaf','#fff2a8','#2d7d50','#0f3f2c'],['#2979b5','#ffd0a3','#fff1c0','#3a6c94','#143250'],['#b3263a','#f7b48c','#ffe9a6','#8a1f35','#43101f']];
const APP='https://biblia12meses.vercel.app';
const dt=i=>new Date(2027,0,1+i),now=new Date(),
hoje=Math.min(364,Math.max(0,Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(2027,0,1))/864e5))),
dm=d=>(d.getDate()==1?'1º':d.getDate())+' de '+MES[d.getMonth()];
let st={nome:'Bíblia em 12 meses',rec:{},q:{},mus:{}},on=new Set(),cur=hoje,mes=dt(cur).getMonth(),boxes=[],pronta=null;
try{const s=JSON.parse(localStorage.getItem('biblia12'));if(s&&s.rec&&s.q){st=s;st.mus=s.mus||{};if(/^Feliz Ano Novo! A jornada/.test(st.rec[0]))delete st.rec[0]}}catch{}
// marcações feitas quando o trecho inteiro era um círculo só: valem para todos os capítulos dele
if(!st.v){const conv=k=>{const[i,j]=k.split('.');return R[i][0].flatMap((c,n)=>c[2]==j?[i+'.'+n]:[])};
 st.lido=(st.lido||[]).flatMap(conv);st.pend=Object.fromEntries(Object.entries(st.pend||{}).flatMap(([k,v])=>conv(k).map(n=>[n,v])));st.v=2}
on=new Set(st.lido||[]);
const lido=i=>R[i][0].every((_,j)=>on.has(i+'.'+j));
const keep=()=>{try{localStorage.setItem('biblia12',JSON.stringify(st))}catch{}};
const verse=i=>st.rec[i]?[st.rec[i],'']:V[i],song=i=>st.mus[i]||S[P[i]];
const ask=i=>st.q[i]??Q[dt(i).getDay()];
const F=(w,s)=>`${w} ${s}px "Alegreya Sans","Segoe UI",sans-serif`;
function draw(i,marks){
 const c=document.createElement('canvas');c.width=1080;c.height=1440;const x=c.getContext('2d'),d=dt(i),p=C[d.getMonth()],r=R[i][0];
 const fit=(t,w,s,max)=>{do x.font=F(w,s);while(x.measureText(t).width>max&&--s>24);x.font=F(w,s)};
 let g=x.createLinearGradient(0,0,0,370);g.addColorStop(0,p[0]);g.addColorStop(1,p[1]);x.fillStyle=g;x.fillRect(0,0,1080,560);
 // caminho do sol: janeiro à esquerda, dezembro à direita
 const at=t=>[90+900*t,300-215*Math.sin(Math.PI*(.08+.84*t))];
 for(let k=0;k<=48;k++){const[a,b]=at(k/48);x.fillStyle=k/48<=i/364?'#fff':'#ffffff80';x.beginPath();x.arc(a,b,k%4?4:8,0,7);x.fill()}
 const[sx,sy]=at(i/364);x.fillStyle=p[2]+'55';x.beginPath();x.arc(sx,sy,92,0,7);x.fill();x.fillStyle=p[2];x.beginPath();x.arc(sx,sy,62,0,7);x.fill();
 x.fillStyle=p[3];x.beginPath();x.moveTo(0,275);x.bezierCurveTo(200,180,360,245,520,288);x.bezierCurveTo(700,335,860,180,1080,235);x.lineTo(1080,640);x.lineTo(0,640);x.fill();
 x.fillStyle=p[4];x.beginPath();x.moveTo(0,335);x.bezierCurveTo(260,270,420,360,640,325);x.bezierCurveTo(820,295,960,320,1080,290);x.lineTo(1080,760);x.lineTo(0,760);x.fill();
 x.textBaseline='alphabetic';x.fillStyle='#fff';
 x.fillStyle=p[4];fit(st.nome,800,50,520);x.textAlign='center';x.fillText(st.nome,540,205);x.textAlign='left';x.fillStyle='#fff';
 x.font=F(800,124);x.fillText('Dia '+(i+1),60,462);const w=x.measureText('Dia '+(i+1)).width;x.font=F(500,46);x.fillText('de 365',60+w+22,462);
 x.font=F(800,42);x.textAlign='right';x.fillText(SEM[d.getDay()],1020,416);x.font=F(500,42);x.fillText(dm(d),1020,462);x.textAlign='left';
 const[vt,vr]=verse(i);let vs=44,vl;const wrap=(t,m)=>{const o=[];let l='';for(const w of t.split(' ')){const n=l?l+' '+w:w;if(l&&x.measureText(n).width>m){o.push(l);l=w}else l=n}return[...o,l]};
 do{x.font=F(500,vs);vl=wrap(vr?`“${vt}”`:vt,960)}while(vl.length>3&&--vs>28);
 x.fillStyle=p[2];vl.forEach((l,n)=>x.fillText(l,60,530+n*(vs+8)));let ve=530+(vl.length-1)*(vs+8);
 if(vr){x.font=F(800,34);const rw=x.measureText(vr).width;x.font=F(500,vs);if(x.measureText(vl.at(-1)).width+rw+24>960)ve+=46;x.font=F(800,34);x.fillStyle='#fff';x.textAlign='right';x.fillText(vr,1020,ve);x.textAlign='left'}
 const y0=ve+36;x.fillStyle='#fff';x.fillRect(0,y0,1080,1440-y0);
 if(!marks){ // imagem para mandar: sem círculos nem linhas, só a leitura e a chamada para o app
  const fim=1230,pq=F(500,36),uma=r.length<6,lin=uma?r.length:Math.ceil(r.length/2),topo=y0+50;
  x.font=pq;x.fillStyle='#5b574b';x.fillText(i==hoje?'Leitura de hoje':'Leitura do dia',60,topo+20);
  const a=Math.min(uma?132:112,(fim-topo-50)/lin),ini=topo+36+(fim-topo-50-a*lin)/2;
  r.forEach(([,t],j)=>{const col=uma?0:j%2,l=uma?j:j>>1;fit(t,800,uma?Math.min(96,a*.8):Math.min(60,a*.66),uma?960:460);x.fillStyle='#1c1a14';x.fillText(t,60+col*490,ini+l*a+a*.68)});
  x.fillStyle=p[2];x.fillRect(0,fim,1080,210);x.fillStyle=p[4];x.font=F(800,68);x.fillText('Toque no link e leia agora',60,fim+92);x.font=F(500,42);x.fillText(APP.replace('https://',''),60,fim+152);
  x.textAlign='right';x.fillText(Math.max(5,Math.round(R[i][1]*.125))+' min',1020,fim+152);x.textAlign='left';return[c,[]]}
 let y=y0+30;const bx=[];
 // até 2 capítulos: um por linha, grande. Mais que isso: duas colunas, agrupadas por testamento
 const grande=r.length<3,grupos=[...new Set(r.map(c=>c[0]))].map(k=>[k,r.flatMap((c,j)=>c[0]==k?[[c[1],j]]:[])]);
 const alt=grande?138:Math.min(104,Math.floor((1346-y-100-grupos.length*46)/grupos.reduce((n,g)=>n+Math.ceil(g[1].length/2),0)));
 const item=(t,j,X,Y,W,raio,tam,bx0)=>{const cy=Y,cx=X+raio+2;
  fit(t,800,tam,W-raio*2-40);x.fillStyle='#1c1a14';x.fillText(t,X+raio*2+(grande?36:22),cy+tam*.34);
  x.lineWidth=grande?8:6;x.strokeStyle=p[4];x.beginPath();x.arc(cx,cy,raio,0,7);x.stroke();
  if(marks&&marks.has(i+'.'+j)){const q=raio/50;x.strokeStyle='#e5283f';x.lineWidth=20*q;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(cx-34*q,cy-4*q);x.quadraticCurveTo(cx-16*q,cy+14*q,cx-4*q,cy+34*q);x.quadraticCurveTo(cx+16*q,cy-30*q,cx+70*q,cy-66*q);x.stroke();x.lineCap='butt'}
  bx[j]=bx0};
 for(const[k,cs]of grupos){x.fillStyle='#5b574b';x.font=F(500,34);
  if(grande)cs.forEach(([t,j])=>{x.fillStyle='#5b574b';x.font=F(500,34);x.fillText(T[k],196,y+28);item(t,j,60,y+72,960,50,76,[32,y,1016,138]);y+=152});
  else{x.fillText(T[k],60,y+30);y+=46;cs.forEach(([t,j],n)=>{const X=60+n%2*490,Y=y+(n>>1)*alt;item(t,j,X,Y+alt/2,470,Math.min(34,alt*.36),48,[X-20,Y,486,alt])});y+=Math.ceil(cs.length/2)*alt}}
 y+=2;x.fillStyle=p[1]+'66';x.fillRect(0,y,1080,1440-y);
 fit(ask(i),800,46,960);x.fillStyle=p[4];x.fillText(ask(i),60,y+64);
 x.strokeStyle=p[4]+'70';x.lineWidth=3;x.setLineDash([3,11]);x.lineCap='round';for(let l=y+148;l<1326;l+=78){x.beginPath();x.moveTo(60,l);x.lineTo(1020,l);x.stroke()}x.setLineDash([]);
 x.fillStyle=p[4];x.fillRect(0,1346,1080,94);x.fillStyle=p[2];x.beginPath();x.ellipse(76,1409,15,11,-.35,0,7);x.fill();x.fillRect(86,1366,6,42);x.beginPath();x.moveTo(86,1366);x.quadraticCurveTo(112,1372,108,1396);x.quadraticCurveTo(106,1382,86,1380);x.fill();
 const so=song(i);let mu=so.a?`${so.t} · ${so.a}`:so.t;x.font=F(800,34);if(so.a&&x.measureText(mu).width>640)mu=`${so.t} · ${so.a.split(/, | e /)[0]}`;fit(mu,800,38,640);x.fillStyle='#fff';x.fillText(mu,128,1390);x.font=F(500,29);x.fillStyle=p[2];x.fillText('Para ouvir, toque no link da legenda',128,1424);
 x.fillStyle='#fff';x.font=F(500,34);x.textAlign='right';x.fillText('leitura: '+Math.max(5,Math.round(R[i][1]*.125))+' min',1020,1406);
 return[c,bx]}
const text=()=>APP;
const textoAntigo=i=>[`*${st.nome}*`,`Dia ${i+1} de 365 · ${SEM[dt(i).getDay()]}, ${dm(dt(i))}`,'',verse(i)[1]?`“${verse(i)[0]}” (${verse(i)[1]})`:verse(i)[0],'',...R[i][0].map(r=>'⬜ '+r[1]),'',`_${ask(i)}_`,'',`🎵 ${song(i).t}${song(i).a?' · '+song(i).a:''}`,song(i).u,'','Leu? Marque na imagem (ou troque ⬜ por ✅) e devolva no grupo.'].join('\n');
const fname=i=>{const d=dt(i),z=n=>String(n).padStart(2,'0');return`Dia ${String(i+1).padStart(3,'0')} - ${z(d.getDate())}-${z(d.getMonth()+1)}.png`};
const blob=c=>new Promise(r=>c.toBlob(r,'image/png'));
// o player só é refeito quando a música muda, para marcar leitura não parar o som
const vid=u=>(u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/)||[])[1];
function som(){const s=song(cur);$('st').textContent=s.a?`${s.t} · ${s.a}`:s.t;if($('yt').getAttribute('href')==s.u)return;$('yt').href=s.u;$('player').innerHTML='';$('play').hidden=!vid(s.u)}
// tela de quem não é admin: capítulos de hoje, dias pendentes e andamento do ano
const ler=(t,k)=>`<button class="ler" data-ler="${k}" aria-label="Ler ${t}">Ler</button>`;
const rotulo=i=>'Anotações do dia'+(temNota(st.fone,i)?' ✓':'');
const feitos=new Set();let limite=7;
function membro(){
 const d=dt(hoje),caps=i=>R[i][0].map((c,j)=>[i+'.'+j,c[1],on.has(i+'.'+j)]),n=R.filter((_,i)=>lido(i)).length,hj=caps(hoje),falta=hj.filter(c=>!c[2]).length,foco=document.activeElement?.dataset?.k;
 $('mdia').textContent='Dia '+(hoje+1);$('mdata').textContent=SEM[d.getDay()]+', '+dm(d);
 $('mst').textContent=falta?(falta==1?'Falta 1 capítulo hoje':`Faltam ${falta} capítulos hoje`):'Leitura de hoje concluída';
 const bt=([k,t,ok],st)=>`<div class="${st?'lin':'chip'}"><button data-k="${k}" aria-pressed="${ok}"><i aria-hidden="true">${ok?'✓':''}</i>${st?`<span>${t}<br><em>${ok?'Lido':'Pendente'}</em></span>`:t}</button>${ler(t,k)}</div>`;
 $('mcap').innerHTML=hj.map(c=>bt(c,1)).join('');
 $('mnota').dataset.nota=hoje;$('mnota').textContent=rotulo(hoje);
 const atras=[];for(let i=0;i<hoje;i++)if(!lido(i)||feitos.has(i))atras.push(i);
 const ab=atras.filter(i=>!lido(i)).length;
 $('pt').innerHTML=ab?`Pendentes <span>${ab==1?'1 dia':ab+' dias'}</span>`:'Nenhum dia atrasado';
 $('pp').textContent=ab?'Toque no círculo quando terminar de ler.':'Você está em dia com os dias anteriores.';
 $('pds').innerHTML=atras.slice(0,limite).map(i=>`<li><b>Dia ${i+1}</b> · ${SEM[dt(i).getDay()].toLowerCase()}, ${dm(dt(i))}<div class="chips">${caps(i).map(c=>bt(c)).join('')}</div><button class="nota" data-nota="${i}">${rotulo(i)}</button></li>`).join('');
 $('pmais').hidden=atras.length<=limite;
 $('ano').textContent=`Você leu ${n} de 365 dias (${pctAno(n)})`;$('barra').firstChild.style.width=n/3.65+'%';
 $('mms').innerHTML=MES.map((m,j)=>{const ds=R.map((_,i)=>i).filter(i=>dt(i).getMonth()==j),l=ds.filter(lido).length;return`<div><b>${m[0].toUpperCase()+m.slice(1,3)}</b>${l} de ${ds.length}<u><i style="width:${100*l/ds.length}%"></i></u></div>`}).join('');
 // o sol anda no arco conforme os dias lidos
 const a=$('arco'),q=a.getPointAtLength(a.getTotalLength()*(.08+.84*n/365));$('sol').setAttribute('transform',`translate(${q.x} ${q.y})`);
 if(foco)document.querySelector(`#membro [data-k="${foco}"]`)?.focus({preventScroll:true})}
function marcar(k){const i=+k.split('.')[0];on.has(k)?on.delete(k):on.add(k);if(i<hoje&&lido(i))feitos.add(i);(st.pend??={})[k]=on.has(k);st.lido=[...on];keep();paint();months();enviar()}
function barra(){const n=R.filter((_,i)=>lido(i)).length,b=$('pct').firstChild;b.firstChild.style.width=n/3.65+'%';b.setAttribute('aria-valuenow',(n/3.65).toFixed(1));b.setAttribute('aria-valuetext',`${n} de 365 dias lidos`);$('pct').lastChild.textContent=pctAno(n)}
function paint(){barra();if(!st.adm)return st.fone&&membro();som();$('nvt').innerHTML='<p>Ler os capítulos</p>'+R[cur][0].map((c,j)=>`<div>${c[1]}${ler(c[1],cur+'.'+j)}</div>`).join('')+`<button class="nota" data-nota="${cur}">${rotulo(cur)}</button>`;const[c,b]=draw(cur,on);$('img').src=c.toDataURL('image/png');
 $('img').alt=`Dia ${cur+1}: ${R[cur][0].map(r=>r[1]).join('; ')}`;
 $('leg').textContent=text(cur);preparar();$('wa').href='https://wa.me/?text='+encodeURIComponent(text(cur));
 if($('hits').children.length!=b.length)$('hits').innerHTML=b.map((_,j)=>`<button data-j="${j}"></button>`).join('');
 b.forEach(([l,y,w,h],j)=>{const e=$('hits').children[j],k=cur+'.'+j;e.style.left=l/10.8+'%';e.style.width=w/10.8+'%';e.style.top=y/14.4+'%';e.style.height=h/14.4+'%';e.setAttribute('aria-label','Marcar '+R[cur][0][j][1]);e.setAttribute('aria-pressed',on.has(k))})}
function months(){const n=R.filter((_,i)=>lido(i)).length;$('prog').textContent=`Você leu ${n} de 365 dias`;$('ms').innerHTML=MES.map((m,j)=>`<button data-m="${j}" aria-pressed="${j==mes}">${m[0].toUpperCase()+m.slice(1,3)}</button>`).join('');
 $('ds').innerHTML=R.map((r,i)=>dt(i).getMonth()==mes?`<button data-i="${i}" aria-current="${i==cur}"><b>${dt(i).getDate()} ${SEM[dt(i).getDay()].slice(0,3).toLowerCase()}${lido(i)?' <i role="img" aria-label="lido">✓</i>':''}</b><span>${r[0].map(a=>a[1]).join(' · ')}</span></button>`:'').join('')}
function go(i){cur=Math.min(364,Math.max(0,i));mes=dt(cur).getMonth();const p=C[mes],s=document.documentElement.style;s.setProperty('--deep',p[4]);s.setProperty('--hor',p[1]);s.setProperty('--morro',p[3]);s.setProperty('--sky',p[0]);s.setProperty('--sun',p[2]);document.querySelector('meta[name=theme-color]').content=p[4];
 $('nome').value=st.nome;$('recado').value=st.rec[cur]||V[cur][0];drawMus();$('perg').value=ask(cur);$('prev').disabled=!cur;$('next').disabled=cur==364;$('today').textContent=cur==hoje?'Hoje':'Voltar para hoje';$('msg').textContent='';
 $('lote').textContent=`Baixar 14 dias de uma vez, a partir de ${dt(cur).getDate()}/${mes+1} (ZIP)`;paint();months()}
const say=t=>$('msg').textContent=t;
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
function baixar(nome,data){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=nome;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
// o compartilhamento precisa abrir no mesmo toque, então a imagem em branco do dia fica pronta antes
function preparar(){const i=cur;pronta=null;blob(draw(i,null)[0]).then(b=>{if(i==cur)pronta=new File([b],fname(i),{type:'image/png'})})}
const copiar=()=>{try{return navigator.clipboard.writeText(text(cur)).then(()=>true,()=>false)}catch{return Promise.resolve(false)}};
// ZIP simples, sem compressão
const tb=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const v of b)c=tb[(c^v)&255]^(c>>>8);return~c>>>0};
function zip(fs){const out=[],cd=[];let o=0,cl=0;for(const[n,b]of fs){const nm=new TextEncoder().encode(n),mk=(sig,cen)=>{const a=[[4,sig],...(cen?[[2,20]]:[]),[2,20],[2,2048],[2,0],[2,0],[2,0x5621],[4,crc(b)],[4,b.length],[4,b.length],[2,nm.length],[2,0],...(cen?[[2,0],[2,0],[2,0],[4,0],[4,o]]:[])],u=new Uint8Array(a.reduce((s,q)=>s+q[0],0)),v=new DataView(u.buffer);let q=0;for(const[z,w]of a){z==2?v.setUint16(q,w,true):v.setUint32(q,w,true);q+=z}return u};
 const h=mk(0x04034b50);cd.push(mk(0x02014b50,1),nm);cl+=46+nm.length;out.push(h,nm,b);o+=h.length+nm.length+b.length}
 const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,fs.length,true);e.setUint16(10,fs.length,true);e.setUint32(12,cl,true);e.setUint32(16,o,true);return new Blob([...out,...cd,e.buffer],{type:'application/zip'})}
$('prev').onclick=()=>go(cur-1);$('next').onclick=()=>go(cur+1);$('today').onclick=()=>go(hoje);
$('play').onclick=()=>{const f=document.createElement('iframe');f.title='Música do dia';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.src=`https://www.youtube.com/embed/${vid(song(cur).u)}?autoplay=1&playsinline=1`;$('player').replaceChildren(f);$('play').hidden=true};
$('hits').onclick=e=>{const b=e.target.closest('button');if(!b)return;marcar(cur+'.'+b.dataset.j)};
$('ms').onclick=e=>{const b=e.target.closest('button');if(b){mes=+b.dataset.m;months()}};
$('ds').onclick=e=>{const b=e.target.closest('button');if(b){go(+b.dataset.i);scrollTo(0,0)}};
$('nome').oninput=e=>{st.nome=e.target.value;keep();paint()};
$('recado').oninput=e=>{const v=e.target.value.replace(/\s+/g,' ').trim();v&&v!=V[cur][0]?st.rec[cur]=v:delete st.rec[cur];keep();paint()};
function drawMus(){const c=st.mus[cur],k=c?S.findIndex(s=>s.u==c.u&&s.t==c.t):P[cur];$('mus').innerHTML=S.map((s,j)=>[s,j]).sort((a,b)=>a[0].t.localeCompare(b[0].t,'pt')).map(([s,j])=>`<option value="${j}">${s.t} · ${s.a}</option>`).join('')+'<option value="x">Outra música, colar link</option>';$('mus').value=k<0?'x':k;$('nova').hidden=k>=0;if(k<0){$('mt').value=c.t;$('mu').value=c.u}}
$('mus').onchange=e=>{const v=e.target.value;if(v=='x'){$('nova').hidden=false;$('mt').value=$('mu').value='';$('mt').focus();return}v==P[cur]?delete st.mus[cur]:st.mus[cur]=S[v];keep();drawMus();paint()};
$('mt').oninput=$('mu').oninput=()=>{const t=$('mt').value.trim(),u=$('mu').value.trim();if(t&&/^https:\/\/\S+$/.test(u)){st.mus[cur]={t,a:'',u};say('');keep();paint()}else say('Preencha o nome e cole o link completo, começando com https://')};
$('perg').oninput=e=>{st.q[cur]=e.target.value;keep();paint()};
$('share').onclick=async()=>{
 if(!pronta)return say('A imagem ainda está sendo montada. Toque de novo.');
 const copia=copiar(),d={files:[pronta]};
 // no iPhone, mandar texto junto faz a imagem sumir; lá a legenda vai copiada para colar
 if(!IOS)d.text=text(cur);
 if(!navigator.canShare||!navigator.canShare(d)){baixar(pronta.name,pronta);return say('Imagem salva. Anexe no WhatsApp e cole a legenda.')}
 try{const p=navigator.share(d);if(IOS)say(await copia?'Legenda copiada. No WhatsApp, toque e segure no campo de legenda e escolha Colar.':'Depois de enviar, toque em Copiar legenda.');await p}
 catch(e){if(e.name!='AbortError'){baixar(pronta.name,pronta);say('Não deu para abrir o compartilhamento, então a imagem foi salva.')}}};
$('save').onclick=async()=>{if(!pronta)return say('A imagem ainda está sendo montada. Toque de novo.');const c=copiar();baixar(pronta.name,pronta);say(await c?'Imagem salva e legenda copiada.':'Imagem salva. Toque em Copiar legenda para levar o link da música.')};
$('lote').onclick=async()=>{const fs=[],n=Math.min(14,365-cur);for(let k=0;k<n;k++){say(`Montando ${k+1} de ${n}…`);fs.push([fname(cur+k),new Uint8Array(await(await blob(draw(cur+k,null)[0])).arrayBuffer())])}fs.push(['Legendas.txt',new TextEncoder().encode(Array.from({length:n},(_,k)=>text(cur+k)).join('\n\n----------------\n\n'))]);baixar(`Leituras a partir do dia ${cur+1}.zip`,zip(fs));say(`ZIP com ${n} imagens salvo.`)};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text(cur));say('Legenda copiada, com o link da música.')}catch{say('Não deu para copiar. Use o botão Mandar só o texto.')}};
// login só com o telefone; sem internet as marcações esperam em st.pend
let enviando=false;
async function enviar(){if(enviando||!st.fone)return;enviando=true;
 try{for(let k;(k=Object.keys(st.pend||{})[0]);){const v=st.pend[k];await rpc('biblia_marcar',{p_fone:st.fone,p_marca:k,p_lido:v});if(st.pend[k]===v)delete st.pend[k];keep()}}catch{}
 enviando=false}
const receber=l=>{on.clear();l.forEach(k=>on.add(k));for(const[k,v]of Object.entries(st.pend||{}))v?on.add(k):on.delete(k);st.lido=[...on];keep();paint();months()};
async function buscar(){await enviar();const f=st.fone;try{const l=await rpc('biblia_entrar',{p_fone:f});if(f&&st.fone==f)receber(l)}catch{}}
function tela(){const d=!!st.fone;$('entrar').hidden=d;$('pct').hidden=!d;$('app').hidden=$('plan').hidden=!d||!st.adm;$('membro').hidden=!d||!!st.adm;$('eu2').textContent=d?verFone(st.fone):'';$('eu').textContent=d?verFone(st.fone):'';$('adm').hidden=!st.adm;if(d){const f=st.fone;rpc('biblia_mostra_painel',{p_fone:f}).then(v=>{if(st.fone==f&&!!st.adm!=v){st.adm=v;keep();tela();paint()}},()=>{})}}
$('fone').oninput=e=>{const n=soFone(e.target.value);if(foneOk(n))e.target.value=verFone(n);$('erro').textContent=''};
$('entrar').onsubmit=async e=>{e.preventDefault();const n=soFone($('fone').value),b=e.target.querySelector('button');
 if(!foneOk(n)){$('erro').textContent='Confira o número: DDD e 9 dígitos, como (11) 91234-5678.';$('fone').focus();return}
 b.disabled=true;b.textContent='Entrando…';
 try{const novo=await rpc('biblia_primeiro_acesso',{p_fone:n}),l=await rpc('biblia_entrar',{p_fone:n,p_lido:[...on]});st.adm=await rpc('biblia_mostra_painel',{p_fone:n});st.fone=n;st.pend={};feitos.clear();limite=7;receber(l);tela();scrollTo(0,0);if(novo)abrirGuia(st.adm,true)}
 catch{$('erro').textContent='Não deu para entrar agora. Confira a internet e tente de novo.'}
 b.disabled=false;b.textContent='Entrar'};
$('membro').onclick=e=>{const b=e.target.closest('[data-k]');if(b)marcar(b.dataset.k)};
// leitura dentro do app (Bíblia Livre, um arquivo por livro em textos/)
const livros={};let lk=null;
const livro=c=>livros[c]??=fetch(`textos/${c}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete livros[c];throw e});
function montar(t,a,b){let v=a>1?0:1;const e=x=>x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
 return t.split('\n').map(l=>{const tipo=l[0];let h='';
  for(const s of l.slice(1).split(/(?=\{)/)){const m=s.match(/^\{(\d+)[^}]*\}/);if(m)v=+m[1];if(v<a||v>b)continue;h+=m?`<sup>${m[0].slice(1,-1)}</sup>`+e(s.slice(m[0].length)):e(s)}
  return h.trim()?`<p class="${tipo}">${h.replace(/~(.+?)~/g,'<span class="nd">$1</span>')}</p>`:tipo=='b'&&v>=a&&v<=b?'<div class="b"></div>':''}).join('')}
const prox=()=>{const[i,j]=lk.split('.').map(Number),n=R[i][0].length;for(let x=1;x<n;x++){const k=i+'.'+(j+x)%n;if(!on.has(k))return k}};
function botao(){const ok=on.has(lk),p=prox();$('lok').textContent=!ok?'Marcar como lido':p?'Lido ✓ Próximo: '+R[+p.split('.')[0]][0][p.split('.')[1]][1]:'Lido ✓ Concluir';$('lok').classList.toggle('feito',ok)}
async function abrirLeitor(k){lk=k;const[i,j]=k.split('.'),t=R[i][0][j][1],[c,n,a,b]=onde(t);
 $('ltit').textContent=t;$('ltxt').innerHTML='<p>Abrindo…</p>';$('lfim').hidden=true;
 if(!$('leitor').open){$('leitor').showModal();history.pushState({leitor:1},'')}
 $('lcorpo').scrollTop=0;$('lcorpo').focus();
 try{const l=await livro(c);if(lk!=k)return;$('ltxt').innerHTML=`<h1>${t}</h1>`+montar(l[n-1],a,b);$('lfim').hidden=false;botao()}
 catch{if(lk==k)$('ltxt').innerHTML='<p>Não deu para abrir o capítulo. Confira a internet, feche e toque em Ler de novo.</p>'}}
const fechar=()=>history.state?.leitor?history.back():$('leitor').close();
addEventListener('popstate',e=>{if($('leitor').open&&!e.state?.leitor)$('leitor').close()});
$('lnota').onclick=()=>abrirNotas(st.fone,+lk.split('.')[0]);
addEventListener('notas',()=>{if(st.fone)paint()});
$('leitor').addEventListener('cancel',e=>{e.preventDefault();fechar()});
$('lfecha').onclick=$('lvolta').onclick=fechar;
$('lok').onclick=()=>{if(!on.has(lk)){marcar(lk);return botao()}const p=prox();p?abrirLeitor(p):fechar()};
const letra=d=>{st.tam=Math.min(32,Math.max(16,(st.tam||20)+d));if(d)keep();$('leitor').style.setProperty('--tam',st.tam+'px')};
$('lmais').onclick=()=>letra(2);$('lmenos').onclick=()=>letra(-2);letra(0);
document.addEventListener('click',e=>{const b=e.target.closest('[data-ler]');if(b)abrirLeitor(b.dataset.ler);const n=e.target.closest('[data-nota]');if(n)abrirNotas(st.fone,+n.dataset.nota)});
if(history.state?.leitor||history.state?.notas)history.replaceState(null,'');
document.querySelectorAll('.ajuda').forEach(b=>b.onclick=()=>abrirGuia(st.fone&&st.adm,st.fone));
$('pmais').onclick=()=>{limite+=14;membro()};
$('sair').onclick=$('sair2').onclick=async()=>{await enviar();if(Object.keys(st.pend||{}).length&&!confirm('Há marcações que ainda não foram salvas. Sair mesmo assim?'))return;delete st.fone;delete st.adm;st.pend={};receber([]);$('fone').value='';tela();scrollTo(0,0)};
addEventListener('online',enviar);
tela();go(cur);if(st.fone)buscar();
Promise.all([document.fonts.load('800 40px "Alegreya Sans"','Êã1'),document.fonts.load('500 40px "Alegreya Sans"','Êã1')]).then(paint,()=>{});
// aberto na tela de início de um dia para o outro: volta no dia certo
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&new Date().toDateString()!=now.toDateString())location.reload()});
}
