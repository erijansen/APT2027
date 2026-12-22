/* Aba Saúde · Moradia RJ 2027. Dados públicos, sem informações pessoais. */
(function(){
'use strict';
const points=[{"id":"a1","name":"Estrelas Full","address":"Av. Jaime Poggi, 99, Barra Olímpica, Rio de Janeiro, RJ, Brasil","lat":-22.96857,"lng":-43.391863,"kind":"apt","region":"barra","short":"A1"},{"id":"a2","name":"Pan Privilege","address":"Rua Aroazes, 260, Barra Olímpica, Rio de Janeiro, RJ, Brasil","lat":-22.970495,"lng":-43.391206,"kind":"apt","region":"barra","short":"A2"},{"id":"a3","name":"Jardim da Barra","address":"Rua Francisco de Paula, 630, Barra Olímpica, Rio de Janeiro, RJ, Brasil","lat":-22.968893,"lng":-43.394726,"kind":"apt","region":"barra","short":"A3"},{"id":"a4","name":"Tramandaí","address":"Rua Mariz e Barros, 138, Icaraí, Niterói, RJ, Brasil","lat":-22.90824,"lng":-43.106888,"kind":"apt","region":"nkt","short":"A4"},{"id":"a5","name":"Comendador Moutinho","address":"Rua Domingues de Sá, 274, Icaraí, Niterói, RJ, Brasil","lat":-22.904145,"lng":-43.105512,"kind":"apt","region":"nkt","short":"A5"},{"id":"a6","name":"Privilege Residencial","address":"Rua Nossa Senhora Auxiliadora, 25, Santa Rosa, Niterói, RJ, Brasil","lat":-22.899563,"lng":-43.098128,"kind":"apt","region":"nkt","short":"A6"},{"id":"a7","name":"Calle Florida","address":"Rua Santa Rosa, 134, Santa Rosa, Niterói, RJ, Brasil","lat":-22.900724,"lng":-43.101067,"kind":"apt","region":"nkt","short":"A7"},{"id":"m1","name":"Ambulatório Naval da Penha","address":"Av. Brasil, 10946, Penha, Rio de Janeiro, RJ, Brasil","lat":-22.827015,"lng":-43.273344,"kind":"naval","region":"rio","short":"ANP","details":"Assistência ambulatorial do Sistema de Saúde da Marinha. Denominação oficial: Ambulatório Naval da Penha.","phone":"(21) 2584-0078","source":"https://www.marinha.mil.br/saudenaval/ambulat%C3%B3rio-naval-da-penha-anp-0","status":"Saúde Naval"},{"id":"m2","name":"Policlínica Naval de Niterói","address":"Rua Barão de Jaceguai, 289, Ponta d'Areia, Niterói, RJ, Brasil","lat":-22.883741,"lng":-43.129986,"kind":"naval","region":"nkt","short":"PNN","details":"Policlínica Naval · Ponta d’Areia. Atendimento e agendamento conforme especialidade.","phone":"(21) 2189-3159","source":"https://www.marinha.mil.br/saudenaval/policl%C3%ADnica-naval-de-niter%C3%B3i-pnn-0","status":"Saúde Naval"},{"id":"m3","name":"Policlínica Naval Nossa Senhora da Glória","address":"Rua Conde de Bonfim, 54, Tijuca, Rio de Janeiro, RJ, Brasil","lat":-22.923683,"lng":-43.223551,"kind":"naval","region":"rio","short":"PNNSG","details":"Policlínica Naval · Tijuca. Central de agendamento: (21) 2565-0096.","phone":"(21) 2566-1200","source":"https://www.marinha.mil.br/saudenaval/node/4971","status":"Saúde Naval"},{"id":"m4","name":"Hospital Naval Marcílio Dias","address":"Rua César Zama, 185, Lins de Vasconcelos, Rio de Janeiro, RJ, Brasil","lat":-22.913944,"lng":-43.283451,"kind":"naval","region":"rio","short":"HNMD","details":"Hospital naval de referência. Consultas e internações conforme fluxos do SSM.","phone":"(21) 2599-5599","source":"https://www.marinha.mil.br/hnmd/telefone-e-endereco","status":"Saúde Naval"},{"id":"c1","name":"CBTEA Link Mall","address":"Av. Ayrton Senna, 2600, Barra da Tijuca, Rio de Janeiro, RJ, Brasil","lat":-22.988158,"lng":-43.362604,"kind":"clinic","region":"barra","short":"CBTEA Link","details":"Avaliação neurológica e terapias multiprofissionais: fonoaudiologia, terapia ocupacional, psicologia e outras. Bloco 4, loja 105.","phone":"(21) 4000-2891","wa":"552140002891","source":"https://cbtea.com.br/","guide":"https://guia.unimedrj.coop.br/impressao-rede/","status":"Prime APT listado; NA05/AMN a confirmar"},{"id":"c2","name":"CBTEA Città","address":"Av. das Américas, 700, Barra da Tijuca, Rio de Janeiro, RJ, Brasil","lat":-23.003307,"lng":-43.321941,"kind":"clinic","region":"barra","short":"CBTEA Città","details":"Terapias multiprofissionais · Città Office Mall, bloco 8, loja 308A, 3º andar.","phone":"(21) 4000-2891","wa":"552140002891","source":"https://cbtea.com.br/","guide":"https://guia.unimedrj.coop.br/impressao-rede/","status":"Prime APT listado; NA05/AMN a confirmar"},{"id":"c3","name":"CBTEA Ingá","address":"Rua Presidente Domiciano, 167, Ingá, Niterói, RJ, Brasil","lat":-22.903814,"lng":-43.128555,"kind":"clinic","region":"nkt","short":"CBTEA Ingá","details":"Unidade especializada em neurodesenvolvimento. Confirmar rede específica, terapias e vagas.","phone":"(21) 4000-2891","wa":"552140002891","source":"https://cbtea.com.br/","status":"Cobertura a confirmar"},{"id":"c4","name":"CATEA Icaraí","address":"Rua Presidente Backer, 289, Icaraí, Niterói, RJ, Brasil","lat":-22.901543,"lng":-43.107983,"kind":"clinic","region":"nkt","short":"CATEA","details":"Centro de terapias especializadas indicado pela Unimed Leste Fluminense. Confirmar intercâmbio e autorização Ferj.","phone":"(21) 3514-9559","source":"https://www.unimed.coop.br/site/web/lestefluminense/novas-aquisicoes/-/asset_publisher/kAzJgZ6cJH2O/content/descredenciamento?_com_liferay_asset_publisher_web_portlet_AssetPublisherPortlet_INSTANCE_kAzJgZ6cJH2O_assetEntryId=95478677","status":"Intercâmbio a confirmar"},{"id":"h1","name":"Hospital Unimed Ferj Barra","address":"Av. Ayrton Senna, 2550, Barra da Tijuca, Rio de Janeiro, RJ, Brasil","lat":-22.98899,"lng":-43.363871,"kind":"hospital","region":"barra","short":"Unimed","details":"Hospital geral da rede Unimed. Não identificado como clínica de terapias continuadas.","phone":"(21) 3883-1000","source":"https://hospital.unimedrj.coop.br/o-hospital-unimed/","status":"Hospital; produto e rede a confirmar"}];
const byId=Object.fromEntries(points.map(p=>[p.id,p]));
const apts=points.filter(p=>p.kind==='apt'), units=points.filter(p=>p.kind!=='apt');
const cat={apt:'Apartamentos',naval:'Saúde Naval',clinic:'Terapias',hospital:'Hospital Unimed'};
const color={apt:'#2466aa',naval:'#98601b',clinic:'#087f75',hospital:'#a94766'};
const reg={barra:'Barra Olímpica / Barra',nkt:'Niterói',rio:'Rio de Janeiro'};
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mapUrl=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.address);
const dir=(a,b,mode)=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a.address)+'&destination='+encodeURIComponent(b.address)+'&travelmode='+encodeURIComponent(mode);
const label=p=>p.kind==='apt'?p.id.slice(1)+' · '+p.name:p.name;
const link=(url,txt,cls='')=>'<a class="'+cls+'" href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(txt)+' ↗</a>';
const opts=(arr)=>arr.map(p=>'<option value="'+p.id+'">'+e(label(p))+'</option>').join('');
const root=document.createElement('div');root.id='health-view';root.setAttribute('role','tabpanel');root.setAttribute('aria-labelledby','tab-health');root.hidden=true;
document.getElementById('transport-view').after(root);
document.querySelector('.tabbar').insertAdjacentHTML('beforeend','<button type="button" role="tab" id="tab-health" data-view="health" aria-selected="false" aria-controls="health-view">✚ Saúde</button>');
document.querySelector('.hero-links').insertAdjacentHTML('beforeend','<button type="button" class="map-quick" data-jump="health">Saúde</button>');
const css=document.createElement('style');css.textContent=`
#health-view[hidden]{display:none!important}
#health-view{--hm-blue:#2466aa;--hm-naval:#98601b;--hm-clinic:#087f75;--hm-hospital:#a94766;}
.hm-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:14px 0 20px}
.hm-stat{background:#f3f7fa;border:1px solid var(--line,#d6e0e9);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:4px}
.hm-stat strong{font-size:26px;line-height:1.1;color:#15354c}
.hm-stat span{font-size:12px;color:#536879}
.hm-toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
.hm-toolbar button{background:#fff;color:#26455d;border:1px solid #cbd8e5;padding:9px 13px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:700}
.hm-toolbar button[aria-pressed=true]{background:#173c58;border-color:#173c58;color:#fff}
.hm-filters{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:10px 0 14px;font-size:13px}
.hm-filters label{display:flex;align-items:center;gap:6px;cursor:pointer;font-weight:700;color:#24435b}
.hm-filters input{accent-color:#176c72;width:17px;height:17px}
.hm-dot{display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--c);flex-shrink:0}
.hm-map-shell{position:relative;border:1px solid #c9d8e3;border-radius:13px;overflow:hidden;background:#eaf1f6}
#hm-map{height:610px;min-height:320px;z-index:1;position:relative}
.hm-map-note{font-size:12px;color:#506c80;margin-top:8px;line-height:1.5}
.hm-pin{display:grid;place-items:center;border:2px solid white;border-radius:50%;background:var(--c);color:#fff;font-size:12px;font-weight:900;box-shadow:0 2px 6px #12253666;width:29px;height:29px;line-height:1;padding:0}
.hm-pin.active{outline:3px solid #122c47;outline-offset:1px}
.hm-fallback{height:100%;position:relative;background:linear-gradient(115deg,#e4ece7 0 54%,#d5e9f0 54% 69%,#e4ece7 69%);overflow:hidden}
.hm-fallback .hm-pin{position:absolute;transform:translate(-50%,-50%);cursor:pointer;z-index:3}
.hm-fallback .hm-pin:focus-visible{outline:3px solid #173c58}
.hm-fallback-label{position:absolute;bottom:7px;left:8px;background:#fff;padding:5px 7px;border-radius:5px;font-size:11px;font-weight:700;color:#43596b;z-index:4}
.hm-route{background:#f1f7fb;border:1px solid #cadce7;border-radius:12px;padding:16px;margin-top:16px}
.hm-route-grid{display:grid;grid-template-columns:1fr 1fr 170px;gap:10px;margin:12px 0}
.hm-route-grid label{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:800;color:#264862}
.hm-route-grid select{width:100%;padding:11px 9px;background:#fff;color:#15354c;border:1px solid #b9cbd9;border-radius:7px;min-width:0;font-size:14px}
.hm-route-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.hm-route-actions label{font-size:13px}
.hm-route-info{color:#344d67;font-weight:700;font-size:13px;margin:10px 0}
.hm-provider-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.hm-unit{border:1px solid var(--line,#d7e2ed);border-top:4px solid var(--c);border-radius:12px;padding:15px;background:#fff;display:flex;flex-direction:column;gap:7px}
.hm-unit h3{font-size:16px;line-height:1.3;margin:0;color:#173b56}
.hm-unit p{margin:0;font-size:13px;line-height:1.46;color:#3d5366}
.hm-unit small{font-size:12px;color:#536879}
.hm-status{font-size:11px;font-weight:800;align-self:flex-start;background:#fff3db;color:#855000;padding:5px 8px;border-radius:5px}
.hm-status.naval{color:#774b14;background:#f6e8d4}
.hm-unit .hm-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:8px;align-items:center}
.hm-unit .hm-actions a,.hm-unit .hm-actions button{font-size:12px}
.hm-unit .hm-actions button{cursor:pointer}
.hm-unit .hm-source{font-size:11px;color:#526a7d}
.hm-table{width:100%;border-collapse:collapse;font-size:12px}
.hm-table td,.hm-table th{padding:11px 8px;text-align:left;border-bottom:1px solid #e1e9f0;vertical-align:top}
.hm-table th{background:#f1f5f9;white-space:nowrap}
.hm-table a{font-weight:700;white-space:nowrap;}
.hm-table tr:last-child td{border-bottom:none}
.hm-tablewrap{overflow:auto;border:1px solid #d8e4eb;border-radius:10px}
.hm-description{font-size:13px;line-height:1.6;color:#40566a}
.hm-section-title{margin:24px 0 12px;font-size:18px;color:#18374f}
.hm-popup{font-family:system-ui,sans-serif;font-size:13px;line-height:1.45}
.hm-popup p{margin:5px 0!important}
.hm-popup button{background:#244d6c;color:#fff;border:0;border-radius:5px;padding:6px 9px;cursor:pointer;font-weight:700}
.hm-google-logo{font-weight:800;letter-spacing:-.4px}
@media(max-width:820px){.hm-route-grid{grid-template-columns:1fr 1fr}.hm-route-grid label:last-child{grid-column:span 2}.hm-stats{grid-template-columns:repeat(2,minmax(0,1fr))}#hm-map{height:500px}.hm-table th,.hm-table td{padding:9px 7px}}
@media(max-width:550px){.hm-route-grid,.hm-provider-grid{grid-template-columns:1fr}.hm-route-grid label:last-child{grid-column:auto}#hm-map{height:440px}.hm-stats{gap:7px}.hm-stat{padding:10px}.hm-unit{padding:12px}.hm-toolbar{gap:6px}.hm-toolbar button{font-size:12px;padding:8px 10px}}
`;
document.head.appendChild(css);
const card=p=>'<article class="hm-unit" style="--c:'+color[p.kind]+'" id="hm-unit-'+p.id+'"><small>'+e(cat[p.kind])+' · '+e(reg[p.region])+'</small><h3>'+e(p.name)+'</h3><span class="hm-status '+p.kind+'">'+e(p.status)+'</span><p>'+e(p.address.replace(', Brasil',''))+'</p><p>'+e(p.details)+'</p><p><b>Telefone:</b> <a href="tel:'+p.phone.replace(/\D/g,'')+'">'+e(p.phone)+'</a></p><div class="hm-actions"><button type="button" class="secondary" data-hm-dest="'+p.id+'">Selecionar rota</button>'+link(mapUrl(p),'Google Maps','button secondary')+(p.wa?link('https://wa.me/'+p.wa,'WhatsApp','button secondary'):'')+'</div><div class="hm-source">'+link(p.source,'Fonte oficial / institucional')+(p.guide?' · '+link(p.guide,'Guia de rede'):'')+'</div></article>';
root.innerHTML='<section class="panel"><div class="section-title"><div><h2>Saúde · rede de atendimento e moradia</h2><p>Organizações militares de saúde, clínicas multiprofissionais e hospitais próximos dos imóveis selecionados.</p></div></div><div class="hm-stats">'+[['7','Apartamentos'],['4','Organizações militares'],['4','Clínicas especializadas'],['1','Hospital Unimed']].map(x=>'<div class="hm-stat"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>').join('')+'</div><p class="hm-description">Plano de referência da pesquisa: Unimed Nacional Prime AMN, rede NA05 Básico. As unidades CBTEA Barra constam na categoria Prime APT do guia da operadora; a cobertura exata do produto, as vagas e as autorizações ainda precisam de confirmação. As organizações militares integram o Sistema de Saúde da Marinha, sujeito às regras próprias de atendimento.</p></section>'+
'<section class="panel"><div class="section-title"><div><h2>Mapa geral · imóveis e serviços de saúde</h2><p>Mapa Google My Maps com 16 locais. Abra a legenda no mapa para ativar ou desativar as quatro camadas e selecione os marcadores para ver os endereços.</p></div><a href="https://www.google.com/maps/d/embed?mid=1Hfl66sgC8-rqbROg19B9nqvsjVMY_lc&ehbc=2E312F" class="button secondary" target="_blank" rel="noopener noreferrer">Abrir mapa em nova guia ↗</a></div><div class="hm-map-shell"><div id="hm-map" aria-label="Mapa dos apartamentos e serviços de saúde"></div></div><p id="hm-map-note" class="hm-map-note">Google My Maps · Coordenadas aproximadas. Os percursos e endereços devem ser confirmados nos links de rotas. Se o mapa não carregar, use o botão Abrir mapa em nova guia.</p>'+
'<div class="hm-route" id="hm-route"><h3 style="margin:0">Consultar itinerário no Google Maps</h3><div class="hm-route-grid"><label>Imóvel de origem<select id="hm-origin">'+opts(apts)+'</select></label><label>Destino de saúde<select id="hm-destination">'+opts(units)+'</select></label><label>Meio de transporte<select id="hm-mode"><option value="driving">Carro</option><option value="transit">Transporte público</option><option value="walking">A pé</option></select></label></div><div class="hm-route-actions"><label><input type="checkbox" id="hm-return"> Inverter trajeto (retorno)</label><a id="hm-route-link" class="button" target="_blank" rel="noopener noreferrer">Abrir rota no Google Maps ↗</a></div><p class="hm-route-info" id="hm-route-info"></p><p class="hm-map-note">Distância e duração reais são calculadas pelo Google Maps quando a rota é aberta, considerando o meio de transporte escolhido. Não há estimativa fictícia de tempo de trânsito no site.</p></div><div class="hm-toolbar"><button type="button" id="hm-export">Baixar os 16 pontos para Google My Maps (.csv)</button>'+link('https://www.google.com/maps/d/embed?mid=1Hfl66sgC8-rqbROg19B9nqvsjVMY_lc&ehbc=2E312F','Abrir Google My Maps','button secondary')+'</div><p class="hm-map-note">O mapa integrado utiliza o Google My Maps, com camadas de apartamentos, Saúde Naval, clínicas e hospital. O CSV permanece disponível para consulta ou importação.</p></section>'+
'<section class="panel"><div class="section-title"><div><h2>Organizações Militares de Saúde</h2><p>Endereços e contatos institucionais da Marinha. Confirme a especialidade e o fluxo antes de se deslocar.</p></div></div><div class="hm-provider-grid">'+units.filter(p=>p.kind==='naval').map(card).join('')+'</div></section>'+
'<section class="panel"><div class="section-title"><div><h2>Rede privada · terapias e hospital</h2><p>Unidades identificadas para consulta e confirmação de cobertura.</p></div></div><h3 class="hm-section-title">Barra da Tijuca</h3><div class="hm-provider-grid">'+units.filter(p=>p.region==='barra').map(card).join('')+'</div><h3 class="hm-section-title">Niterói</h3><div class="hm-provider-grid">'+units.filter(p=>p.region==='nkt'&&p.kind==='clinic').map(card).join('')+'</div><p class="hm-description">Central assistencial Unimed: <a href="tel:08005170517">0800 517 0517</a>. Confirme a unidade, o atendimento de adolescentes, a autorização para cada terapia e a disponibilidade de horários. Consulta às fontes em 22/12/2026.</p></section>'+
'<section class="panel"><div class="section-title"><div><h2>Rotas dos sete apartamentos</h2><p>Atalhos para consultar os trajetos de cada imóvel até as quatro organizações militares de saúde. Selecione o imóvel para comparar também todas as clínicas.</p></div></div><div class="hm-tablewrap"><table class="hm-table"><thead><tr><th>Imóvel / região</th>'+units.filter(p=>p.kind==='naval').map(p=>'<th>'+e(p.short)+'</th>').join('')+'<th>Terapias e hospital</th></tr></thead><tbody>'+apts.map(a=>'<tr><td><b>'+e(a.name)+'</b><br><small>'+e(reg[a.region])+'</small></td>'+units.filter(p=>p.kind==='naval').map(p=>'<td>'+link(dir(a,p,'driving'),'Rota')+'</td>').join('')+'<td><button class="secondary" data-hm-origin="'+a.id+'" type="button">Comparar</button></td></tr>').join('')+'</tbody></table></div></section>';
const $=id=>document.getElementById(id);
let started=false;
const current=()=>{const a=byId[$('hm-origin').value],u=byId[$('hm-destination').value],rev=$('hm-return').checked;return {a,u,from:rev?u:a,to:rev?a:u,mode:$('hm-mode').value}};
function update(){const {from,to,mode}=current();$('hm-route-link').href=dir(from,to,mode);$('hm-route-info').textContent=from.name+' → '+to.name;}
function select(which,id){const s=$(which==='origin'?'hm-origin':'hm-destination');s.value=id;update();$('hm-route').scrollIntoView({behavior:'smooth',block:'nearest'});}
root.addEventListener('click',ev=>{const b=ev.target.closest('[data-hm-origin],[data-hm-dest]');if(!b)return;if(b.dataset.hmOrigin)select('origin',b.dataset.hmOrigin);if(b.dataset.hmDest)select('dest',b.dataset.hmDest);});
root.addEventListener('change',ev=>{if(ev.target.matches('#hm-origin,#hm-destination,#hm-mode,#hm-return'))update();});
$('hm-export').addEventListener('click',()=>{const q=s=>'"'+String(s).replace(/"/g,'""')+'"';const csv='\uFEFFNome,Tipo,Regiao,Endereco,Latitude,Longitude\r\n'+points.map(p=>[p.name,cat[p.kind],reg[p.region],p.address,p.lat,p.lng].map(q).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='Moradia_RJ_2027_saude_mapa.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);});
function startMap(){if(started)return;started=true;const frame=document.createElement('iframe');frame.id='hm-google-map';frame.src='https://www.google.com/maps/d/embed?mid=1Hfl66sgC8-rqbROg19B9nqvsjVMY_lc&ehbc=2E312F';frame.title='Google My Maps — imóveis e serviços de saúde';frame.style.cssText='display:block;width:100%;height:100%;border:0';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allowFullscreen=true;$('hm-map').replaceChildren(frame);}
$('hm-destination').value='c1';update();
const old=openView;
openView=function(v,scroll=true){
 if(String(v)!=='health'){root.hidden=true;return old(v,scroll);}
 view='health';
 for(const id of ['compare-view','detail-view','school-view','video-view','transport-view','map-view','nkt-map-view']){const node=$(id);if(node)node.hidden=true}
 root.hidden=false;document.querySelectorAll('.tabbar button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.view==='health')));
 startMap();if(scroll)window.scrollTo({top:0,behavior:'smooth'});
 try{history.replaceState(null,'','#saude')}catch(err){}
};
if(location.hash==='#saude')openView('health',false);
})();
