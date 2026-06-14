const STORAGE_KEY='ifpca_itens_salvos_v5';
const DRAFT_KEY='ifpca_rascunho_item_v5';
const AUTH_PROFILE={nome:'Marcelo Figueiredo Terenciani',email:'marcelo.figterenciani@gmail.com'};

const sampleData=[
{id:'PCA-2026-001',t:'Camiseta em malha penteada 100% algodão',a:'Coord. Eng. Software',s:'changed',sl:'Alteração para validar',r:'Consolidação local',n:'Validar consolidação com demanda do Curso Técnico em Informática.',p:72,u:'Atualizada hoje',q:'150 un.',v:'R$ 2.250,00',risk:'Possível duplicidade',time:[['ok','Item registrado','Descrição e justificativa cadastradas.'],['ok','Grupo vinculado','Uniformes e material de proteção.'],['on','Consolidação em análise','Há item equivalente de outra coordenação.'],['bad','Validação necessária','Confirmar se quantidades devem ser somadas.']]},
{id:'PCA-2026-005',t:'Quadro branco 300 x 120 cm',a:'Coord. Eng. Software',s:'progress',sl:'Em análise',r:'Setor de compras local',n:'Conferir código CAT/SERVICE e descrição detalhada.',p:55,u:'Há 1 dia',q:'4 un.',v:'R$ 1.152,00',risk:'Código divergente',time:[['ok','Item registrado','Necessidade associada aos laboratórios.'],['on','Conferência técnica','Código e descrição sendo revisados.']]},
{id:'PCA-2026-010',t:'Serviço de transporte — ônibus/microônibus',a:'Curso de Informática Integrado',s:'pending',sl:'Pendência',r:'Demandante',n:'Confirmar quilometragem estimada e período da viagem.',p:35,u:'Há 2 dias',q:'1650 km',v:'R$ 16.830,00',risk:'Valor relevante',time:[['ok','Serviço registrado','Objeto e justificativa preenchidos.'],['on','Pendência aberta','Responsável solicitou detalhamento da viagem.']]},
{id:'PCA-2026-024',t:'Pilha alcalina AA, cartela com 2 unidades',a:'Coord. Eng. Software',s:'risk',sl:'Risco',r:'Consolidação local',n:'Verificar se não foi agrupada indevidamente com pilha AAA.',p:45,u:'Há 8 dias',q:'5 un.',v:'R$ 20,52',risk:'Risco de consolidação indevida',time:[['ok','Item registrado','Uso em controles remotos.'],['bad','Sem atualização','Item parado na consolidação.']]},
{id:'PCA-2026-020',t:'Banner 1,2 x 0,9 m com impressão',a:'Cursos de Informática e ES',s:'done',sl:'Lançado',r:'Finalizado',n:'Acompanhar no PGC quando disponibilizado.',p:100,u:'Lançado',q:'10 un.',v:'R$ 456,00',risk:'Sem risco',time:[['ok','Item registrado','Descrição e arte sob demanda informadas.'],['ok','Lançado','Item lançado no planejamento.']]}
];

const hist=[
{term:'camiseta',descS:'Camiseta em malha penteada 100% algodão, cores diversas.',descD:'Camiseta em malha penteada 100% algodão, fio 30.1, gramatura mínima de 160 g/m², manga curta, com logomarca institucional e identificação do evento impressa em silk screen, até 04 cores.',cod:'3023000104639',cat:'Não tem código SIASG',un:'UNIDADE',q:150,v:'12,50',grupo:'UNIFORMES PARA OS JOGOS, OUTROS UNIFORMES, TECIDOS, AVIAMENTOS, BANDEIRAS, MATERIAL DE PROTEÇÃO, SINALIZAÇÃO, SEGURANÇA E SOCORRO – EPI'},
{term:'ônibus',descS:'Serviço de transporte - Locação de veículos pesados.',descD:'Locação de ônibus e microônibus, incluindo motorista habilitado e despesas do condutor quando necessário.',cod:'',cat:'Serviço/consumo',un:'km',q:1000,v:'8,50',grupo:'SERVIÇOS SEM DEDICAÇÃO DE MÃO DE OBRA EXCLUSIVA'},
{term:'quadro',descS:'Quadro branco 300 x 120 cm.',descD:'Quadro branco moldura alumínio 300 x 120 cm, tela em chapa de fibra de madeira, pintura UV de alta durabilidade e porta marcadores.',cod:'5242000496093',cat:'482647',un:'UNIDADE',q:4,v:'240,00',grupo:'MOBILIÁRIO EM GERAL'},
{term:'pilha',descS:'Pilha alcalina AA, embalagem cartela com 2 unidades.',descD:'Pilha AA, tipo alcalina, tamanho pequena, embalagem cartela com 2 unidades.',cod:'3026000000940',cat:'Não tem código SIASG',un:'UNIDADE',q:5,v:'3,42',grupo:'APARELHOS ELETRÔNICOS, DOMÉSTICOS, INDUSTRIAIS E EQUIPAMENTOS DE REFRIGERAÇÃO'},
{term:'mouse pad',descS:'Mouse pad com apoio de pulso em gel, cor preta.',descD:'Mouse pad com apoio de pulso em gelatina de silicone e poliuretano, revestido em tecido lycra ou similar, base antiderrapante, cor preta.',cod:'',cat:'Não tem código SIASG',un:'UNIDADE',q:100,v:'29,75',grupo:'MATERIAL DE EXPEDIENTE'}
];

let savedItems=loadSavedItems();
let data=[...savedItems,...sampleData];

document.querySelectorAll('.nav[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));

function go(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.go===id));
  let s=document.getElementById(id);
  const titleEl=document.getElementById('title');
  const subtitleEl=document.getElementById('subtitle');
  if(titleEl && s?.dataset?.title) titleEl.textContent=s.dataset.title;
  if(subtitleEl && s?.dataset?.sub) subtitleEl.textContent=s.dataset.sub;
  scrollTo(0,0);
}

function loadSavedItems(){
  try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch(e){return []}
}

function persistItems(){
  localStorage.setItem(STORAGE_KEY,JSON.stringify(savedItems));
}

function clearSavedItems(){
  if(!confirm('Remover apenas os itens cadastrados neste navegador? Os dados de exemplo permanecerão.'))return;
  savedItems=[];
  persistItems();
  data=[...sampleData];
  render();
  db.innerHTML='<div class="empty">Itens salvos removidos. Clique em um item para visualizar detalhes.</div>';
  dt.textContent='Selecione um item';
  ds.textContent='Os detalhes aparecerão aqui.';
  toast('Itens salvos no localStorage foram removidos.');
}

function collectForm(){
  return {
    setor:setor.value.trim(),
    interessado:interessado.value.trim(),
    email:email.value.trim(),
    tipo:tipo.value,
    justificativa:just.value.trim(),
    descS:desc_s.value.trim(),
    descD:desc_d.value.trim(),
    cod:cod.value.trim(),
    cat:cat.value.trim(),
    unid:unid.value.trim(),
    qty:qty.value,
    val:val.value.trim(),
    total:total.value,
    prio:prio.value,
    data:dataInput(),
    dep:dep.value,
    situ:situ.value,
    grupo:grupo.value.trim()
  };
}

function dataInput(){return document.getElementById('data').value.trim()}

function fillForm(d){
  setor.value=d.setor||'';
  interessado.value=AUTH_PROFILE.nome;
  email.value=AUTH_PROFILE.email;
  tipo.value=d.tipo||'Consumo';
  just.value=d.justificativa||'';
  desc_s.value=d.descS||'';
  desc_d.value=d.descD||'';
  cod.value=d.cod||'';
  cat.value=d.cat||'';
  unid.value=d.unid||'';
  qty.value=d.qty||'';
  val.value=d.val||'';
  total.value=d.total||'';
  prio.value=d.prio||'Média';
  document.getElementById('data').value=d.data||'';
  dep.value=d.dep||'Não';
  situ.value=d.situ||'Rascunho';
  grupo.value=d.grupo||'';
  calcTotal();
}

function saveDraft(){
  const d=collectForm();
  localStorage.setItem(DRAFT_KEY,JSON.stringify(d));
  toast('Rascunho salvo no localStorage deste navegador.');
}

function loadDraft(){
  const raw=localStorage.getItem(DRAFT_KEY);
  if(!raw){toast('Nenhum rascunho salvo neste navegador.');return}
  try{fillForm(JSON.parse(raw));step(1);toast('Rascunho carregado.')}catch(e){toast('Não foi possível carregar o rascunho.')}
}

function render(){
  data=[...savedItems,...sampleData];
  let q=document.getElementById('q')?.value.toLowerCase()||'',st=document.getElementById('st')?.value||'all';
  let arr=data.filter(x=>(x.t+x.a+x.id).toLowerCase().includes(q)&&(st==='all'||x.s===st));
  list.innerHTML=arr.length?arr.map(x=>`<article class="row" onclick="detail('${x.id}')" tabindex="0"><div><h4>${x.t}</h4><div class="meta">${x.id} · ${x.a}</div></div><span class="status ${x.s}">${x.sl}</span><div><b style="font-size:13px">${x.q}</b><div class="meta">${x.v}</div></div><div><b style="font-size:13px">${x.r}</b><div class="meta">${x.u}</div></div><div><div class="bar"><span style="width:${x.p}%"></span></div><div class="meta">${x.p}% local</div></div><button class="btn small">Detalhes</button></article>`).join(''):'<div class="empty">Nenhum item encontrado.</div>';
}

function detail(id){
  let x=data.find(y=>y.id===id);
  dt.textContent=x.t;
  ds.textContent=x.id+' · '+x.a;
  db.innerHTML=`<p><span class="status ${x.s}">${x.sl}</span></p><p><b>Quantidade e valor:</b> ${x.q} · ${x.v}</p><p><b>Responsável atual:</b> ${x.r}</p><p><span class="priority-callout">5. Atualização rápida do andamento</span></p><p><b>Próximo passo explícito:</b> ${x.n}</p><p><b>Atenção:</b> ${x.risk}</p><h4 style="color:var(--blue)">Histórico do item <span class="priority-callout purple">6. Histórico estruturado de alterações</span></h4><ul class="time">${x.time.map(t=>`<li class="${t[0]}"><span class="dot"></span><div><h4>${t[1]}</h4><p>${t[2]}</p></div></li>`).join('')}</ul><p><button class="btn primary" onclick="go('cons')">Ver consolidação</button> <button class="btn" onclick="toast('Comentário registrado no histórico do item.')">Comentar</button></p>`;
}

function step(n){
  document.querySelectorAll('.formstep').forEach(f=>f.classList.toggle('active',+f.dataset.s===n));
  document.querySelectorAll('.step').forEach((e,i)=>e.classList.toggle('active',i+1===n));
  if(n===4){
    needSummary.textContent=just.value || 'Justificativa ainda não informada.';
    review.innerHTML=[
      ['Setor',setor.value||'Não informado'],
      ['Interessado',interessado.value||'Não informado'],
      ['Descrição sucinta',desc_s.value||'Não informada'],
      ['Unidade',unid.value||'Não informada'],
      ['Quantidade',qty.value||'Não informada'],
      ['Valor total',total.value||'R$ 0,00'],
      ['Prioridade',prio.value],
      ['Data desejada',dataInput()||'Não informada'],
      ['Grupo',grupo.value||'Não informado'],
      ['Situação',situ.value]
    ].map(x=>`<div class="rev"><span>${x[0]}</span><p>${x[1]}</p></div>`).join('');
  }
}

function parseBR(v){return Number(String(v).replace(/[R$\s.]/g,'').replace(',','.'))||0}
function money(v){return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})}
function calcTotal(){total.value=money((Number(qty.value)||0)*parseBR(val.value))}

function suggest(){
  let q=prod.value.toLowerCase().trim();
  if(!q){sug.classList.remove('show');return}
  let m=hist.filter(h=>h.term.includes(q)||h.descS.toLowerCase().includes(q));
  sug.classList.add('show');
  sug.innerHTML=m.length?m.map(h=>`<button type="button" onclick="pick('${h.term}')"><b>${h.descS}</b><br><span class="meta">Histórico: ${h.q} ${h.un}, valor ${h.v}. Clique para preencher.</span></button>`).join(''):`<button type="button" onclick="desc_s.value=prod.value;sug.classList.remove('show')">Registrar como novo item.</button>`;
}

function pick(term){
  let h=hist.find(x=>x.term===term);
  desc_s.value=h.descS;
  desc_d.value=h.descD;
  cod.value=h.cod;
  cat.value=h.cat;
  unid.value=h.un;
  qty.value=h.q;
  val.value=h.v;
  grupo.value=h.grupo;
  calcTotal();
  sug.classList.remove('show');
  toast('Item preenchido com base no histórico. Atualize quantidade, valor e prioridade.');
}

function submitReq(e){
  e.preventDefault();
  if(!ok.checked){toast('Confirme que o item representa a necessidade original.');return}
  const d=collectForm();
  const id='PCA-2026-LS-'+String(Date.now()).slice(-5);
  const title=d.descS || 'Item sem descrição sucinta';
  const saved={
    id:id,
    t:title,
    a:d.setor || 'Setor não informado',
    s:'pending',
    sl:'Pendente',
    r:'Análise local',
    n:'Conferir dados do item, descrição sucinta, valores e grupo de vinculação.',
    p:20,
    u:'Salvo agora no navegador',
    q:(d.qty||'0')+' '+(d.unid||'un.'),
    v:d.total || 'R$ 0,00',
    risk:'Item recém-cadastrado precisa de conferência',
    original:d,
    time:[
      ['ok','Item salvo no localStorage','Registro criado neste navegador.'],
      ['on','Aguardando análise local','Campos principais serão conferidos antes do lançamento.']
    ]
  };
  savedItems.unshift(saved);
  persistItems();
  localStorage.removeItem(DRAFT_KEY);
  toast('Item salvo no localStorage. Protocolo simulado: '+id+'.');
  clearForm();
  go('dash');
  render();
  detail(id);
}

function clearForm(){
  document.querySelector('form').reset();
  setor.value='';
  interessado.value=AUTH_PROFILE.nome;
  email.value=AUTH_PROFILE.email;
  just.value='';
  desc_s.value='';
  desc_d.value='';
  cod.value='';
  cat.value='';
  unid.value='';
  qty.value='';
  val.value='';
  total.value='';
  grupo.value='';
  prod.value='';
  ok.checked=false;
  sug.classList.remove('show');
  step(1);
}

function resetForm(){
  clearForm();
  toast('Formulário em branco para novo cadastro.');
}

function selDem(el,type){
  document.querySelectorAll('.demand').forEach(d=>d.classList.remove('selected'));
  el.classList.add('selected');
  let c={A:['Camiseta em malha penteada 100% algodão','há duas solicitações equivalentes, com mesma descrição, mesmo valor e grupos compatíveis.','Engenharia de Software: 150 unidades para SETIF.','Técnico em Informática: 150 unidades para evento estudantil.','Consolidar somando quantidades e preservando os interessados.'],B:['Quadro branco 300 x 120 cm','há duas versões com descrições próximas e códigos diferentes. A consolidação exige conferir código correto.','Quadro branco moldura alumínio 300 x 120 cm, sem CAT/SERVICE.','Quadro branco liso 300 x 120 cm, CAT/SERVICE 482647.','Consolidar apenas após validação técnica da descrição e do código.'],C:['Pilha alcalina AA e AAA','itens parecidos, mas não substituíveis entre si. A consolidação apagaria a especificação de tamanho.','Pilha AA, cartela com 2 unidades.','Pilha AAA, cartela com 2 unidades.','Não consolidar: manter itens separados por especificação.']}[type];
  cd.innerHTML=`<p><b>Item em análise:</b> ${c[0]}</p><p><b>Alerta:</b> ${c[1]}</p><div class="compare"><div class="box"><h4>Demanda original A</h4><p>${c[2]}</p></div><div class="box"><h4>Demanda original B</h4><p>${c[3]}</p></div></div><p class="summary"><b>Sugestão:</b> ${c[4]}</p>`;
}

function decision(mode){
  deci.classList.add('show');
  why.value=mode==='nao'?'Decisão de não consolidar: apesar da similaridade administrativa, os itens possuem especificações distintas. A consolidação poderia gerar compra incompatível com a necessidade original.':'Decisão de consolidar: itens possuem descrição, finalidade, unidade de fornecimento e grupo compatíveis. A consolidação deve preservar interessados, quantidades e justificativas originais.';
}

function toast(msg){
  let t=document.getElementById('toast');
  t.textContent=msg;
  t.classList.add('show');
  clearTimeout(window.tt);
  window.tt=setTimeout(()=>t.classList.remove('show'),3500);
}

selDem(document.querySelector('.demand'),'A');
render();
clearForm();