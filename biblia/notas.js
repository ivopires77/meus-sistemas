// Anotações do dia (devocional). Ficam só no aparelho, separadas por telefone: {fone:{dia:{e,v,o}}}
{
const $=i=>document.getElementById(i),d=$('notas'),K='biblia12-notas',CAMPOS=['e','v','o'];
let t={},fone='',dia=0;
try{t=JSON.parse(localStorage.getItem(K))||{}}catch{}
const meu=()=>t[fone]||{},tem=x=>!!x&&CAMPOS.some(c=>x[c]?.trim());
const data=i=>new Date(2027,0,1+i).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
const caps=i=>PLANO[i][0].map(c=>c[1]).join(' · '),esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
function gravar(){const x=Object.fromEntries(CAMPOS.map(c=>[c,$('n'+c).value]));
 if(tem(x))(t[fone]??={})[dia]=x;else if(t[fone])delete t[fone][dia];
 try{localStorage.setItem(K,JSON.stringify(t));$('nst').textContent=tem(x)?'Salvo neste aparelho.':''}catch{$('nst').textContent='Não deu para salvar neste aparelho. Copie o texto antes de fechar.'}
 $('ncopia').hidden=!tem(x)}
function escrever(i){dia=i;const x=meu()[i]||{};$('nlista').hidden=true;$('nform').hidden=false;$('ntodas').hidden=!Object.values(meu()).some(tem);
 $('ntit').textContent='Dia '+(i+1);$('ndata').textContent=data(i);$('ncaps').textContent=caps(i);
 CAMPOS.forEach(c=>$('n'+c).value=x[c]||'');$('nst').textContent='';$('ncopia').hidden=!tem(x);$('ncorpo').scrollTop=0}
function listar(){const a=Object.keys(meu()).map(Number).filter(i=>tem(meu()[i])).sort((x,y)=>y-x);$('nform').hidden=true;$('nlista').hidden=false;$('ntodas').hidden=true;$('ntit').textContent='Minhas anotações';
 $('nlista').innerHTML=a.length?`<ul class="gl">${a.map(i=>{const x=meu()[i],r=CAMPOS.map(c=>x[c]?.trim()).find(Boolean);return`<li><button data-dia="${i}"><b>Dia ${i+1}</b><span>${caps(i)}</span><span class="res">${esc(r.length>90?r.slice(0,90)+'…':r)}</span></button></li>`}).join('')}</ul>`:'<p>Você ainda não escreveu nenhuma anotação.</p>';$('ncorpo').scrollTop=0;$('ncorpo').focus()}
const fechar=()=>history.state?.notas?history.back():d.close();
CAMPOS.forEach(c=>$('n'+c).oninput=gravar);
$('nfecha').onclick=$('npronto').onclick=fechar;$('ntodas').onclick=listar;
$('nlista').onclick=e=>{const b=e.target.closest('[data-dia]');if(b)escrever(+b.dataset.dia)};
$('ncopia').onclick=async()=>{const x=meu()[dia],r=[['e','O que entendi'],['v','Para a minha vida'],['o','Minha oração']];
 const s=[`*Dia ${dia+1}* · ${caps(dia)}`,...r.filter(([c])=>x[c]?.trim()).map(([c,n])=>`*${n}*\n${x[c].trim()}`)].join('\n\n');
 try{await navigator.clipboard.writeText(s);$('nst').textContent='Anotação copiada.'}catch{$('nst').textContent='Não deu para copiar. Selecione o texto e copie.'}};
d.addEventListener('cancel',e=>{e.preventDefault();fechar()});
d.addEventListener('close',()=>dispatchEvent(new Event('notas')));
addEventListener('popstate',e=>{if(d.open&&!e.state?.notas)d.close()});
window.temNota=(f,i)=>tem(t[f]?.[i]);
window.abrirNotas=(f,i)=>{fone=f;d.showModal();history.pushState({...history.state,notas:1},'');escrever(i);$('ncorpo').focus();navigator.storage?.persist?.().catch(()=>{})};
}
