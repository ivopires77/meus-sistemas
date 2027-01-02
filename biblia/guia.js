// "Como funciona": menu de assuntos com exemplos para tocar. Nada aqui altera as leituras da pessoa.
{
const $=i=>document.getElementById(i),d=$('guia'),corpo=$('gcorpo');
const linha=(t,ok,ler)=>`<div class="lin"><button data-g="marca" aria-pressed="${ok}"><i aria-hidden="true">${ok?'✓':''}</i><span>${t}<br><em>${ok?'Lido':'Pendente'}</em></span></button>${ler?'<button class="ler" data-g="ler" aria-label="Ler, exemplo">Ler</button>':''}</div>`;
const chip=t=>`<div class="chip"><button data-g="chip" aria-pressed="false"><i aria-hidden="true"></i>${t}</button></div>`;
const passos=l=>`<ol>${l.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
// alvo: onde o assunto fica no app, para o botão "Mostrar no app"
const GRUPO=[
{t:'Ler o capítulo',s:'O texto abre aqui mesmo',alvo:'mcap',p:'Ao lado de cada capítulo do dia há um botão Ler.',dica:'Toque em Ler para testar.',
 h:()=>`<div class="palco cap">${linha('Gênesis 1',false,1)}<div id="gtxt" class="papel" hidden><p><sup>1</sup>No princípio criou Deus os céus e a terra.</p></div></div>`,fim:'É assim que o texto abre. No fim dele há um botão para marcar como lido e ir ao próximo capítulo.'},
{t:'Marcar como lido',s:'Um círculo para cada capítulo',alvo:'mcap',p:'Terminou de ler? Toque no círculo do capítulo. Se marcou sem querer, toque de novo.',dica:'Toque nos dois círculos.',
 h:()=>`<div class="palco cap"><p id="gfalta">Faltam 2 capítulos hoje</p>${linha('Gênesis 2',false)}${linha('Mateus 1',false)}</div>`,fim:'O dia só conta como lido quando todos os capítulos dele estão marcados.'},
{t:'Fazer anotações',s:'O seu devocional de cada dia',alvo:'mnota',p:'Cada dia tem um espaço para escrever o que você entendeu, o que leva para a vida e a sua oração.',dica:'Escreva algo para testar. Aqui nada é salvo.',
 h:()=>`<div class="papel"><label>O que entendi<textarea id="gnota" rows="3" placeholder="O que esta leitura mostrou a você?"></textarea></label></div>`,fim:'No app, o texto é salvo enquanto você escreve. Toque em Ver todas para reler as anotações de outros dias. Elas ficam só no aparelho em que foram escritas.'},
{t:'Colocar em dia',s:'O que ficou para trás',alvo:'pt',p:'Os dias anteriores que você não terminou ficam em Pendentes, mais abaixo na tela.',dica:'Marque os dois capítulos atrasados.',
 h:()=>`<div class="papel"><h3 id="gpend">Pendentes <span>1 dia</span></h3><p><b>Dia 12</b> · terça, 12 de janeiro</p><div class="chips">${chip('Gênesis 24')}${chip('Mateus 8')}</div></div>`,fim:'Pronto, o dia saiu dos pendentes. Não precisa seguir a ordem: marque conforme for lendo.'},
{t:'Acompanhar o seu ano',s:'Quantos dos 365 dias você já leu',alvo:'ano',p:'A barra no topo mostra quanto do ano você já leu. Ela sobe quando você completa um dia. Em Seu ano aparecem os dias lidos no total e em cada mês. O sol no alto da tela anda junto com você.',dica:'Arraste para ver o sol andar.',
 h:()=>`<div class="palco ceu"><svg viewBox="0 0 390 130" aria-hidden="true"><path id="garco" d="M30 122Q195 -56 360 122" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 9"/><g id="gsol"><circle r="26" fill="var(--sun)" opacity=".4"/><circle r="17" fill="var(--sun)"/></g></svg></div><p id="gano" class="forte"></p><label class="faixa">Dias lidos<input id="gdias" type="range" min="0" max="365" value="40"></label>`},
{t:'Mudar o tamanho da letra',s:'Para ler com conforto',p:'Com um capítulo aberto, use os botões A− e A+ no alto da tela. O app guarda o tamanho que você escolher.',dica:'Toque em A+ e A−.',
 h:()=>`<div class="papel"><div class="dupla"><button data-g="menos" aria-label="Diminuir letra">A−</button><button data-g="mais" aria-label="Aumentar letra">A+</button></div><p id="gletra" style="font-size:20px">O SENHOR é meu pastor, nada me faltará.</p></div>`},
{t:'Usar como aplicativo',s:'Com ícone na tela do celular',p:'Assim você abre o app com um toque, sem procurar o link.',dica:'Escolha o seu celular.',
 h:()=>`<div class="dupla" id="gcel"><button data-g="ios" aria-pressed="${iphone}">iPhone</button><button data-g="and" aria-pressed="${!iphone}">Android</button></div><div id="gpassos"></div>`},
{t:'Trocar de celular',s:'As leituras marcadas vão junto',alvo:'sair2',p:'Abra o app no outro aparelho e entre com o mesmo número. Tudo o que você marcou aparece lá.',
 h:()=>`<p>As anotações ficam só no aparelho em que foram escritas. Para levar alguma, use Copiar anotação.</p><p>O app não tem senha, então confira bem o número ao entrar. Se entrou com o número errado, toque em Trocar número, no fim da tela.</p>`}];
const ADMIN=[
{t:'Mandar a imagem do dia',s:'Com o link do app',alvo:'share',p:'O grupo recebe a leitura do dia e o link. Cada pessoa toca no link para ler e marcar no app.',h:()=>passos(iphone?['Toque em <b>Enviar imagem no WhatsApp</b> e escolha o grupo.','Segure o dedo no campo de legenda e toque em <b>Colar</b>. O link já foi copiado.','Envie.']:['Toque em <b>Enviar imagem no WhatsApp</b>.','Escolha o grupo e confira se o link está na legenda. Se não aparecer, segure o dedo no campo e toque em <b>Colar</b>.','Envie.'])},
{t:'Ver o andamento do grupo',s:'Quem está em dia e quem atrasou',alvo:'adm',p:'Só o seu número mostra esse botão.',h:()=>passos(['Toque em <b>Admin: ver andamento do grupo</b>.','Na primeira vez, entre com a conta do Cifras do Louvor.','Busque um número, mude a ordem da lista ou toque no número para abrir a conversa no WhatsApp.'])},
{t:'Ler e marcar os seus capítulos',s:'Nos círculos da imagem',alvo:'card',p:'Na sua tela, os círculos ficam na própria imagem do dia.',h:()=>`<p>Toque no círculo para marcar. Para ler o texto, use os botões <b>Ler</b>, logo abaixo da imagem.</p>`},
{t:'Fazer as suas anotações',s:'O seu devocional de cada dia',alvo:'nvt',p:'O botão fica logo abaixo dos capítulos do dia que estiver aberto.',h:()=>`<p>Toque em <b>Anotações do dia</b> e escreva. O texto é salvo na hora, só no seu aparelho. Em <b>Ver todas</b> você relê os outros dias.</p>`},
{t:'Ouvir a música do dia',s:'Sem sair do app',alvo:'som',p:'A música fica abaixo dos capítulos.',h:()=>`<p>Toque em <b>Ouvir aqui</b>. Se o vídeo não tocar, use <b>Abrir no YouTube</b>.</p>`},
{t:'Mudar o dia, o versículo ou a música',s:'Antes de mandar ao grupo',alvo:'recado',p:'Você pode ajustar cada dia antes de enviar.',h:()=>`<p>Use as setas no alto para trocar de dia. Mais abaixo, mude o versículo, a pergunta e a música. Só o versículo vai na imagem do grupo. A pergunta e a música aparecem na sua tela.</p><p>Essas mudanças ficam só no seu aparelho.</p>`}];
let lista=[],n=-1,admin=false,logado=false;
function menu(){n=-1;$('gtit').textContent='Como funciona';$('gmenu').hidden=true;
 const it=(a,o)=>`<ul class="gl">${a.map((x,i)=>`<li><button data-ir="${i+o}"><b>${x.t}</b><span>${x.s}</span></button></li>`).join('')}</ul>`;
 corpo.innerHTML=admin?`<h2>Sua tela</h2>${it(ADMIN,0)}<h2>A tela do grupo</h2>${it(GRUPO,ADMIN.length)}`:`<h2>O que você quer saber?</h2>${it(GRUPO,0)}`;topo()}
const topo=()=>{corpo.scrollTop=0;corpo.focus()};
function ir(i){n=i;const x=lista[i],ult=i==lista.length-1,mostra=logado&&x.alvo&&admin==ADMIN.includes(x);$('gtit').textContent=`${i+1} de ${lista.length}`;$('gmenu').hidden=false;
 corpo.innerHTML=`<h2>${x.t}</h2><p>${x.p}</p>${x.dica?`<p class="dica">${x.dica}</p>`:''}<div id="gdemo">${x.h()}</div><p id="gfim" role="status"${x.fim?' class="cabe"':''}></p>
 <div class="gnav"><button class="main" data-ir="${ult?-1:i+1}">${ult?'Voltar ao menu':'Próximo: '+lista[i+1].t}</button>${mostra?'<button data-mostra>Mostrar no app</button>':''}</div>`;
 if($('gdias')){$('gdias').oninput=ano;ano()}if($('gcel'))celular(iphone);if($('gnota'))$('gnota').oninput=e=>$('gfim').textContent=e.target.value.trim()?x.fim:'';topo()}
function ano(){const v=+$('gdias').value,a=$('garco'),q=a.getPointAtLength(a.getTotalLength()*(.08+.84*v/365));$('gsol').setAttribute('transform',`translate(${q.x} ${q.y})`);$('gano').textContent=`${v} de 365 dias (${pctAno(v)})`}
function celular(ios){for(const[b,v]of[['ios',ios],['and',!ios]])corpo.querySelector(`[data-g=${b}]`).setAttribute('aria-pressed',v);
 $('gpassos').innerHTML=passos(ios?['Abra o app no <b>Safari</b>.','Toque em <b>Compartilhar</b>, o quadrado com a seta para cima.','Role e toque em <b>Adicionar à Tela de Início</b>.','Toque em <b>Adicionar</b>. Ao abrir pelo ícone, entre com o seu número mais uma vez. Anotações feitas no Safari não passam para o ícone.']:['Abra o app no <b>Chrome</b>.','Toque nos <b>três pontinhos</b>, no alto.','Toque em <b>Adicionar à tela inicial</b> ou <b>Instalar app</b>.','Confirme. O ícone aparece junto dos outros aplicativos.'])}
function demo(b){const g=b.dataset.g,x=lista[n];
 if(g=='marca'||g=='chip'){const ok=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',ok);b.querySelector('i').textContent=ok?'✓':'';const e=b.querySelector('em');if(e)e.textContent=ok?'Lido':'Pendente';
  const f=corpo.querySelectorAll(`[data-g=${g}][aria-pressed=false]`).length;
  if($('gfalta')){$('gfalta').textContent=f?(f==1?'Falta 1 capítulo hoje':`Faltam ${f} capítulos hoje`):'Leitura de hoje concluída';$('gfim').textContent=f?'':x.fim}
  if($('gpend')){$('gpend').innerHTML=f?'Pendentes <span>1 dia</span>':'Nenhum dia atrasado';$('gfim').textContent=f?'':x.fim}}
 if(g=='ler'){$('gtxt').hidden=false;$('gfim').textContent=x.fim}
 if(g=='mais'||g=='menos'){const p=$('gletra');p.style.fontSize=Math.min(32,Math.max(16,parseInt(p.style.fontSize)+(g=='mais'?2:-2)))+'px'}
 if(g=='ios'||g=='and')celular(g=='ios')}
const fechar=()=>history.state?.guia?history.back():d.close();
function mostrar(){const a=$(lista[n].alvo);addEventListener('popstate',()=>setTimeout(()=>{a.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});a.classList.add('aqui');setTimeout(()=>a.classList.remove('aqui'),3500)},60),{once:true});fechar()}
d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ir)+b.dataset.ir<0?menu():ir(+b.dataset.ir);else if(b.dataset.g)demo(b);else if('mostra'in b.dataset)mostrar()};
$('gfecha').onclick=fechar;$('gmenu').onclick=menu;
d.addEventListener('cancel',e=>{e.preventDefault();fechar()});
addEventListener('popstate',()=>{if(d.open)d.close()});
if(history.state?.guia)history.replaceState(null,'');
window.abrirGuia=(adm,dentro)=>{admin=!!adm;logado=!!dentro;lista=admin?[...ADMIN,...GRUPO]:GRUPO;d.showModal();history.pushState({guia:1},'');menu()};
}
