(()=>{
const months=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const short=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const teams={
A:{color:'#a47a00',soft:'#fff1bd',name:'Amarelo',days:[[4,9,10,15,20,21,26,27],[1,6,7,12,17,18,23,24],[1,6,7,12,17,18,23,24,29],[3,4,9,14,15,20,21,26],[1,2,7,12,13,18,19,24,29,30],[4,9,10,15,16,21,26,27],[2,7,8,13,14,19,24,25,30],[4,5,10,11,16,21,22,27],[1,2,7,8,13,18,19,24,29,30],[5,6,11,16,17,22,27,28],[2,3,8,13,14,19,24,25,30],[1,6,11,12,17,22,23,28,29]]},
B:{color:'#087eb9',soft:'#d9effb',name:'Azul',days:[[5,6,11,16,17,22,27,28],[2,3,8,13,14,19,24,25],[2,3,8,13,14,19,24,25,30,31],[5,10,11,16,21,22,27,28],[3,8,9,14,19,20,25,26,31],[5,6,11,16,17,22,23,28],[3,4,9,14,15,20,21,26,31],[1,6,11,12,17,18,23,28,29],[3,8,9,14,15,20,25,26],[1,6,7,12,13,18,23,24,29],[3,4,9,10,15,20,21,26],[1,7,8,13,18,19,24,29,30]]},
C:{color:'#c46d32',soft:'#fbe5d6',name:'Laranja',days:[[1,6,7,12,13,18,23,24,29],[3,4,9,10,15,20,21,26],[3,4,9,10,15,20,21,26,31],[1,6,7,12,17,18,23,28,29],[4,5,10,15,16,21,26,27],[1,2,7,12,13,18,23,24,29,30],[5,10,11,16,21,22,27,28],[2,7,8,13,18,19,24,25,30],[4,5,10,15,16,21,22,27],[2,3,8,13,14,19,20,25,30,31],[5,10,11,16,17,22,27,28],[3,8,9,14,15,20,25,26,31]]},
D:{color:'#278449',soft:'#d9f2df',name:'Verde',days:[[2,3,8,13,14,19,20,25,30,31],[5,10,11,16,17,22,27,28],[5,10,11,16,17,22,27,28],[2,7,8,13,14,19,24,25,30],[5,6,11,12,17,22,23,28],[2,3,8,9,14,19,20,25,30],[1,6,7,12,17,18,23,28,29],[3,4,9,14,15,20,25,26,31],[1,6,11,12,17,22,23,28,29],[4,9,10,15,20,21,26,27],[1,6,7,12,17,18,23,24,29],[4,5,10,15,16,21,22,27]]}
};
// Somente datas identificadas como feriados na legenda do arquivo original.
const holidays={'0-1':'Ano Novo','2-9':'Terça de Carnaval','2-10':'Quarta-feira de Cinzas','2-26':'Sexta-feira Santa','3-21':'Tiradentes','4-1':'Dia do Trabalhador','4-27':'Corpus Christi','8-5':'Aniversário do Amazonas','8-7':'Independência do Brasil','9-12':'Nossa Senhora Aparecida','9-24':'Aniversário de Manaus','10-2':'Finados','10-15':'Proclamação da República','10-20':'Dia da Consciência Negra','11-8':'Nossa Senhora da Conceição','11-25':'Natal'};
let team='D',month=0,selected=1;
const $=id=>document.getElementById(id),key=(m,d)=>m+'-'+d;
const isOff=(m,d)=>teams[team].days[m].includes(d);
const roster={
 A:['Liliane','Laís','Hanna','Rita','Rodrigo','Philip'],
 B:['Eila','Fernanda','João','Joyce'],
 C:['Kalenna','Suane','Arianna','Beatriz','Daiana','Rafael'],
 D:['Rose','Flávio','Elias','Janara','Jean','Stefane']
};
const folguistasDoDia=(m,d)=>Object.keys(teams).filter(t=>teams[t].days[m].includes(d)).flatMap(t=>roster[t]);
const hearts={A:'💛',B:'💙',C:'🧡',D:'💚'};
function render(){
 const t=teams[team],root=document.documentElement;
 root.style.setProperty('--team',t.color);root.style.setProperty('--soft',t.soft);
 $('team-name').textContent=`Turma ${team} · ${t.name}`;
 $('year-count').textContent=t.days.reduce((n,a)=>n+a.length,0);
 $('month-title').textContent=months[month];
 const total=new Date(2027,month+1,0).getDate();
 $('month-count').textContent=t.days[month].length;$('days-count').textContent=total;
 $('tabs').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.team===team));
 const cal=$('calendar');cal.innerHTML=['DOM','SEG','TER','QUA','QUI','SEX','SÁB'].map(x=>`<div class="weekday">${x}</div>`).join('');
 for(let i=0;i<new Date(2027,month,1).getDay();i++)cal.append(document.createElement('div'));
 for(let d=1;d<=total;d++){
  const holiday=holidays[key(month,d)],b=document.createElement('button');
  b.className='day'+(isOff(month,d)?' off':'')+(holiday?' holiday':'')+(selected===d?' selected':'');
  b.innerHTML=`${d}${holiday?'<span class="dot"></span>':''}`;
  b.setAttribute('aria-label',`${d} de ${months[month]}${isOff(month,d)?', folga':', trabalho'}${holiday?', '+holiday:''}`);
  b.addEventListener('click',()=>{selected=d;render()});cal.append(b);
 }
 $('selected-date').textContent=new Date(2027,month,selected).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const h=holidays[key(month,selected)],free=isOff(month,selected);
 $('selected-holiday').textContent=h?'Feriado listado: '+h:'Sem feriado listado';
 const nomesDeFolga=folguistasDoDia(month,selected);
 $('folguistas').textContent='Folguistas: '+(nomesDeFolga.length?nomesDeFolga.join(', '):'Nenhuma turma de folga');
 $('status').textContent=free?'FOLGA '+team+' '+hearts[team]:h?'TRABALHO · FERIADO':'TRABALHO';
 $('status').style.background=free?t.soft:'#f1f3f1';$('status').style.color=free?t.color?'var(--team)':'var(--text)':'var(--text)';
 $('months').innerHTML=short.map((n,i)=>`<button class="monthbtn ${i===month?'active':''}" data-m="${i}">${n}</button>`).join('');
 $('months').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{month=+b.dataset.m;selected=1;render()}));
 const now=new Date(),base=new Date(Math.max(now.getTime(),new Date(2027,0,1).getTime()));let next=null;
 for(let m=base.getFullYear()===2027?base.getMonth():12;m<12&&!next;m++)for(const d of t.days[m])if(new Date(2027,m,d)>=base){next=new Date(2027,m,d);break}
 $('next-off').textContent=next?next.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}):'Ano encerrado';
}
$('tabs').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{team=b.dataset.team;render()}));
$('prev').addEventListener('click',()=>{month=(month+11)%12;selected=1;render()});
$('next').addEventListener('click',()=>{month=(month+1)%12;selected=1;render()});
$('install').addEventListener('click',async()=>{if(window.deferredPrompt){window.deferredPrompt.prompt();window.deferredPrompt=null}else alert('No Android, abra o menu do navegador e escolha “Instalar app” ou “Adicionar à tela inicial”. No iPhone, use Compartilhar → Adicionar à Tela de Início no Safari.')});
if('serviceWorker'in navigator && location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.deferredPrompt=e;$('install').style.display='block'});
window.addEventListener('appinstalled',()=>$('install').style.display='none');
render();
})();