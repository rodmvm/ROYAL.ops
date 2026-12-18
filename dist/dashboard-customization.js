'use strict';
const dashboardCatalog=[
 ['kpis','Key indicators','Indicadores clave','Active shipments, deadlines, exposure and follow-ups.','Embarques, plazos, exposición y seguimientos.','.studio-kpis','wide'],
 ['throughput','Shipment completions','Embarques completados','Completion trend and current stages.','Tendencia de completados y etapas actuales.','.tower-throughput','half'],
 ['activity','Recent activity','Actividad reciente','Demo events linked to shipments.','Eventos demo vinculados a embarques.','.tower-activity','half'],
 ['arrivals','Expected arrivals','Llegadas previstas','Upcoming arrivals by day.','Próximas llegadas por día.','.tower-arrivals','half'],
 ['owners','Team workload','Carga del equipo','Active work assigned to each owner.','Trabajo activo por responsable.','.tower-owners','half'],
 ['modes','Shipments by mode','Embarques por modalidad','Ocean, ground and air distribution.','Distribución marítima, terrestre y aérea.','.pulse-card','half'],
 ['health','Status health','Salud del seguimiento','Freshness of shipment updates.','Vigencia de las actualizaciones.','.freshness-card','half'],
 ['deadlines','Priority deadlines','Plazos prioritarios','Verified cutoffs and dates to review.','Límites verificados y fechas por revisar.','.deadline-widget','half'],
 ['insights','Copilot insights','Ideas de Copilot','Suggested operational next steps.','Siguientes pasos de operación sugeridos.','.insight-widget','half'],
 ['shipments','Shipment table','Tabla de embarques','Shipment details and next checkpoints.','Detalles de embarques y próximos controles.','.shipment-widget','wide'],
 ['documents','Document tools','Herramientas documentales','Document preparation shortcuts.','Accesos a preparación documental.','.tool-widget:not(.communication-widget)','half'],
 ['communications','Communication channels','Canales de comunicación','Open shipment conversations.','Conversaciones vinculadas a embarques.','.communication-widget','half'],
 ['attention','Follow-up queue','Cola de seguimiento','Shipments with outdated status updates.','Embarques con actualizaciones pendientes.',null,'half'],
 ['mine','My shipments','Mis embarques','Active shipments assigned to Alex Rivera.','Embarques activos asignados a Alex Rivera.',null,'half']
];
const dashboardDefaults=()=>dashboardCatalog.map(([id,,,,,,size])=>({id,visible:!['attention','mine'].includes(id),size}));
function dashboardLayout(){
 const prefs=workspacePrefs.dashboard||(workspacePrefs.dashboard={layout:dashboardDefaults(),density:'comfortable',views:[]});
 const stored=Array.isArray(prefs.layout)?prefs.layout:[],seen=new Set();
 prefs.layout=stored.filter(x=>dashboardCatalog.some(c=>c[0]===x.id)&&!seen.has(x.id)&&seen.add(x.id)).map(x=>({id:x.id,visible:x.visible!==false,size:x.size==='wide'?'wide':'half'}));
 for(const item of dashboardDefaults())if(!seen.has(item.id))prefs.layout.push(item);
 if(!Array.isArray(prefs.views))prefs.views=[];
 return prefs;
}
let dashboardEditing=false;
const customizableBaseOverview=dashboardOverview;
dashboardOverview=function(){
 const previous=workspacePrefs.widgets;let original;
 try{workspacePrefs.widgets={analytics:true,pulse:true,deadlines:true,shipments:true,tools:true};original=customizableBaseOverview()}finally{workspacePrefs.widgets=previous}
 const template=document.createElement('template');template.innerHTML=original;
 const prefs=dashboardLayout(),head=template.content.querySelector('.studio-heading')?.outerHTML||'';
 const cards=prefs.layout.filter(x=>x.visible).map(item=>{
  const entry=dashboardCatalog.find(c=>c[0]===item.id),title=tr(entry[1],entry[2]);
  let body=entry[5]?template.content.querySelector(entry[5])?.outerHTML:dashboardQueue(item.id);
  return body?`<section class="dashboard-widget dashboard-${item.size}" data-dashboard-card="${item.id}" aria-label="${title}">${dashboardEditing?`<div class="dashboard-editbar"><b>${title}</b>${dashboardMoveButtons(item.id)}<button data-dashboard-remove="${item.id}" aria-label="${tr('Hide','Ocultar')} ${title}">${icon('close')}</button></div>`:''}${body}</section>`:'';
 }).join('');
 return head+`<div class="dashboard-viewbar"><label>${tr('My views','Mis vistas')}<select data-dashboard-view aria-label="${tr('Saved dashboard views','Vistas guardadas del tablero')}"><option value="">${tr('Current layout','Diseño actual')}</option>${prefs.views.map((v,i)=>`<option value="${i}">${esc(v.name)}</option>`).join('')}</select></label><button class="btn small" data-dashboard-edit>${icon(dashboardEditing?'check':'settings')}${dashboardEditing?tr('Finish arranging','Terminar de organizar'):tr('Arrange widgets','Organizar widgets')}</button><span>${tr('Saved on this browser','Guardado en este navegador')}</span></div><div class="dashboard-grid dashboard-density-${prefs.density==='compact'?'compact':'comfortable'}">${cards||`<div class="empty dashboard-wide"><h2>${tr('Build your control tower','Configura tu torre de control')}</h2>${btn(tr('Add widgets','Añadir widgets'),'data-workspace="customize"','primary','plus')}</div>`}</div>`;
};
function dashboardQueue(id){
 const records=state.shipments.filter(s=>s.status!=='delivered'&&(id==='mine'?s.owner==='Alex Rivera':stale(s)));
 const title=id==='mine'?tr('My shipments','Mis embarques'):tr('Follow-up queue','Cola de seguimiento');
 return `<section class="tower-card dashboard-queue"><header><h2>${title}</h2><span class="tower-chip">${records.length}</span></header><div class="tower-records">${records.slice(0,5).map(s=>`<button data-shipment="${s.id}"><span><b>${s.id}</b><small>${esc(s.customer)} · ${esc(s.origin)} → ${esc(s.destination)}</small></span>${statusBadge(s)}${icon('arrow')}</button>`).join('')||`<p class="empty">${tr('No pending shipments.','No hay embarques pendientes.')}</p>`}</div>${btn(tr('Review all','Revisar todos'),`data-dashboard-queue="${id}"`,'small','arrow')}</section>`;
}
function dashboardMoveButtons(id){const list=dashboardLayout().layout,index=list.findIndex(x=>x.id===id);return `<button data-dashboard-move="${id}" data-direction="-1" ${index===0?'disabled':''} aria-label="${tr('Move up','Mover arriba')}">↑</button><button data-dashboard-move="${id}" data-direction="1" ${index===list.length-1?'disabled':''} aria-label="${tr('Move down','Mover abajo')}">↓</button>`}
customizeWorkspace=function(){
 const prefs=dashboardLayout();
 openOverlay(`${modalhead(tr('Customize control tower','Personalizar torre de control'))}<div class="modalbody dashboard-settings"><p class="muted">${tr('Choose, resize and reorder each widget. Changes are saved automatically on this browser.','Elige, ajusta el tamaño y ordena cada widget. Los cambios se guardan automáticamente en este navegador.')}</p><div class="dashboard-presets">${[['balanced','Balanced','General'],['operations','Operations','Operaciones'],['priority','Priorities','Prioridades']].map(([id,en,es])=>btn(tr(en,es),`data-dashboard-preset="${id}"`,'small','grid')).join('')}</div><label class="dashboard-density">${tr('Density','Densidad')}<select data-dashboard-density><option value="comfortable" ${prefs.density!=='compact'?'selected':''}>${tr('Comfortable','Cómoda')}</option><option value="compact" ${prefs.density==='compact'?'selected':''}>${tr('Compact','Compacta')}</option></select></label><h3>${tr('Widget library','Biblioteca de widgets')} · ${dashboardCatalog.length}</h3><p class="muted">${tr('Half width or full width on desktop; stacked automatically on small screens.','Media anchura o anchura completa en escritorio; se apilan automáticamente en pantallas pequeñas.')}</p><div class="dashboard-catalog">${prefs.layout.map(item=>{const c=dashboardCatalog.find(c=>c[0]===item.id);return `<article><label><input type="checkbox" data-dashboard-visible="${item.id}" ${item.visible?'checked':''}><span><b>${tr(c[1],c[2])}</b><small>${tr(c[3],c[4])}</small></span></label><div class="dashboard-catalog-controls"><select data-dashboard-size="${item.id}" aria-label="${tr('Width','Anchura')} ${tr(c[1],c[2])}"><option value="half" ${item.size==='half'?'selected':''}>${tr('Half','Media')}</option><option value="wide" ${item.size==='wide'?'selected':''}>${tr('Full','Completa')}</option></select>${dashboardMoveButtons(item.id)}</div></article>`}).join('')}</div><h3>${tr('Save a named view','Guardar una vista')}</h3><div class="dashboard-save-view"><input id="dashboard-view-name" maxlength="40" placeholder="${tr('e.g. Morning review','Ej. Revisión de la mañana')}" aria-label="${tr('View name','Nombre de la vista')}">${btn(tr('Save view','Guardar vista'),'data-dashboard-save','small','plus')}</div>${prefs.views.map((v,i)=>`<div class="dashboard-saved-view"><button data-dashboard-load="${i}">${esc(v.name)}</button><button data-dashboard-delete="${i}" aria-label="${tr('Delete view','Eliminar vista')} ${esc(v.name)}">${icon('trash')}</button></div>`).join('')}</div><div class="modalfoot">${btn(tr('Restore defaults','Restaurar diseño'),'data-dashboard-preset="balanced"')}${btn(tr('Done','Listo'),'data-close','primary','check')}</div>`,true);
 document.querySelector('.dashboard-settings')?.closest('.modal')?.classList.add('dashboard-settings-modal');
};
function dashboardRefresh(editor=false){const top=document.querySelector('.dashboard-settings')?.scrollTop||0;saveWorkspace();render();if(editor){customizeWorkspace();const body=document.querySelector('.dashboard-settings');if(body)body.scrollTop=top}}
function dashboardLoadView(index){const p=dashboardLayout(),v=p.views[index];if(v){p.layout=JSON.parse(JSON.stringify(v.layout));p.density=v.density;dashboardRefresh(!!document.querySelector('.dashboard-settings'))}}
document.addEventListener('change',e=>{
 const el=e.target,p=dashboardLayout();
 if(el.hasAttribute('data-dashboard-view')){if(el.value!=='')dashboardLoadView(Number(el.value));return}
 if(el.hasAttribute('data-dashboard-density')){p.density=el.value;dashboardRefresh();return}
 const id=el.dataset.dashboardVisible||el.dataset.dashboardSize,item=p.layout.find(x=>x.id===id);if(!item)return;
 if(el.dataset.dashboardVisible)item.visible=el.checked;else item.size=el.value==='wide'?'wide':'half';dashboardRefresh();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const p=dashboardLayout(),editor=!!document.querySelector('.dashboard-settings');
 if(b.hasAttribute('data-dashboard-edit')){dashboardEditing=!dashboardEditing;render();return}
 if(b.dataset.dashboardMove){const i=p.layout.findIndex(x=>x.id===b.dataset.dashboardMove),j=i+Number(b.dataset.direction);if(j>=0&&j<p.layout.length){[p.layout[i],p.layout[j]]=[p.layout[j],p.layout[i]];dashboardRefresh(editor)}return}
 if(b.dataset.dashboardRemove){p.layout.find(x=>x.id===b.dataset.dashboardRemove).visible=false;dashboardRefresh();return}
 if(b.dataset.dashboardPreset){const kind=b.dataset.dashboardPreset,ids=kind==='priority'?['kpis','deadlines','attention','health','insights','communications']:kind==='operations'?['kpis','activity','arrivals','owners','mine','shipments','modes']:dashboardDefaults().filter(x=>x.visible).map(x=>x.id);p.layout=ids.map(id=>({...dashboardDefaults().find(x=>x.id===id),visible:true})).concat(dashboardDefaults().filter(x=>!ids.includes(x.id)).map(x=>({...x,visible:false})));dashboardRefresh(editor);return}
 if(b.hasAttribute('data-dashboard-save')){const input=document.querySelector('#dashboard-view-name'),name=input.value.trim();if(!name){input.focus();return}const v={name,layout:JSON.parse(JSON.stringify(p.layout)),density:p.density},existing=p.views.findIndex(v=>v.name.toLowerCase()===name.toLowerCase());if(existing>=0)p.views[existing]=v;else p.views.push(v);dashboardRefresh(true);toast(tr('View saved on this browser.','Vista guardada en este navegador.'));return}
 if(b.hasAttribute('data-dashboard-load')){dashboardLoadView(Number(b.dataset.dashboardLoad));return}
 if(b.hasAttribute('data-dashboard-delete')){p.views.splice(Number(b.dataset.dashboardDelete),1);dashboardRefresh(true);return}
 if(b.dataset.dashboardQueue){const mine=b.dataset.dashboardQueue==='mine';towerShowRecords(state.shipments.filter(s=>s.status!=='delivered'&&(mine?s.owner==='Alex Rivera':stale(s))),mine?tr('My shipments','Mis embarques'):tr('Follow-up queue','Cola de seguimiento'),'');}
});
