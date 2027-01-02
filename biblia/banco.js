// Banco (Supabase). A chave "publishable" é pública por natureza: as tabelas são fechadas e só as funções biblia_* respondem.
const BANCO={url:'https://wgdgshomihroojvphycv.supabase.co',key:'sb_publishable_FNAmpp2JlGt8Kgn-mW9Eog_6BmCMUuh'};
async function rpc(fn,body={},token){
 const r=await fetch(`${BANCO.url}/rest/v1/rpc/${fn}`,{method:'POST',headers:{apikey:BANCO.key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body)});
 const t=await r.text(),j=t?JSON.parse(t):null;
 if(!r.ok)throw Object.assign(new Error(j?.message||'erro'),{status:r.status});
 return j}
// só os 11 dígitos: DDD + 9 + número. Aceita +55 na frente.
const soFone=s=>{let n=s.replace(/\D/g,'');if(n.length>11&&n.startsWith('55'))n=n.slice(2);return n.replace(/^0/,'')};
const foneOk=n=>/^[1-9][1-9]9\d{8}$/.test(n);
// porcentagem do ano com uma casa: 1 dia = 0,3%
const pctAno=n=>(n/3.65).toFixed(1).replace('.0','').replace('.',',')+'%';
const verFone=n=>n.replace(/^(\d{2})(\d{5})(\d{4})$/,'($1) $2-$3');
