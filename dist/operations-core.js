'use strict';
globalThis.RoyalOperationsCore=(()=>{
 const stages=[['pickup','Awaiting pickup','Espera recolección','pickup'],['origin_port','At origin port','En puerto de origen','water'],['water','At sea','En alta mar','water'],['destination_port','At destination port','En puerto de destino','port'],['cfs','At CFS','En CFS','port'],['loading','Loading','Cargando','transit'],['air_transit','Air transit','Tránsito aéreo','transit'],['linehaul','Ground transit','Tránsito terrestre','transit'],['delivery','Out for delivery','En reparto','delivery'],['delivered','Delivered','Entregado','delivered']];
 const lifecycle=[['open','Open','Abierto'],['to_invoice','To invoice','Por facturar'],['invoiced','Invoiced','Facturado'],['closed','Closed','Cerrado'],['cancelled','Cancelled','Cancelado']];
 const dateFields=[['pickupPlanned','Pickup planned','Recolección prevista'],['pickupActual','Pickup actual','Recolección real'],['departurePlanned','Departure planned','Salida prevista'],['departureActual','Departure actual','Salida real'],['portPlanned','Destination port ETA','ETA puerto de destino'],['portActual','Destination port arrival','Llegada real a puerto'],['deliveryPlanned','Delivery planned','Entrega prevista'],['deliveryActual','Delivery actual','Entrega real'],['returnPlanned','Empty return planned','Devolución prevista'],['returnActual','Empty return actual','Devolución real']];
 const documentTypes=[['bol','BOL','BOL'],['deliveryOrder','Delivery order','Orden de entrega'],['pod','Proof of delivery','Comprobante de entrega'],['isf','ISF','ISF'],['customs','Customs documentation','Documentación aduanal']];
 const normalize=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const defaults=s=>({stage:s.status==='transit'&&s.mode.startsWith('Air')?'air_transit':({pickup:'pickup',water:'water',port:'destination_port',transit:'linehaul',delivery:'delivery',delivered:'delivered'})[s.status]||'pickup',lifecycle:'open',office:'',equipmentNote:'',houseBill:'',internalNote:'',customerNote:'',created:s.created||'2026-10-16',dates:{deliveryPlanned:s.eta?.slice(0,16)||''},invoiceReference:'',invoiceDate:'',evidence:''});
 const availableStages=s=>stages.filter(x=>!(['origin_port','water','destination_port','cfs'].includes(x[0])&&!s.mode.startsWith('Ocean'))&&!(x[0]==='air_transit'&&!s.mode.startsWith('Air')));
 function record(s,records={}){const saved=records[s.id]||{},base=defaults(s),r={...base,...saved,dates:{...base.dates,...saved.dates}};if(stages.find(x=>x[0]===r.stage)?.[3]!==s.status)r.stage=base.stage;if(s.eta)r.dates.deliveryPlanned=s.eta.slice(0,16);return r}
 function filter(shipments,records,customers,filters,query=''){
  const q=normalize(query);
  return shipments.filter(s=>{const r=record(s,records),customer=customers[s.customer]||{};
   if(filters.work==='active'&&(r.stage==='delivered'||['closed','cancelled'].includes(r.lifecycle)))return false;
   if(!filters.includeInactive&&customer.active===false)return false;
   if(filters.customer&&s.customer!==filters.customer||filters.carrier&&s.carrier!==filters.carrier||filters.owner&&s.owner!==filters.owner||filters.office&&r.office!==filters.office)return false;
   if(filters.service&&!s.mode.startsWith(filters.service))return false;
   if(filters.lifecycle&&r.lifecycle!==filters.lifecycle||filters.stage&&r.stage!==filters.stage)return false;
   if(filters.from&&(!r.created||r.created<filters.from)||filters.to&&(!r.created||r.created>filters.to))return false;
   if(q&&!normalize([s.id,s.reference,s.customer,s.carrier,s.owner,s.container,s.origin,s.destination,r.houseBill,r.equipmentNote].join(' ')).includes(q))return false;
   return true;
  });
 }
 function validate(s,r){
  if(!availableStages(s).some(x=>x[0]===r.stage)||!lifecycle.some(x=>x[0]===r.lifecycle))return 'invalid_stage';
  for(const [key,,] of dateFields){const value=r.dates[key];if(value&&(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))))return 'invalid_date'}
  const actuals=['pickupActual','departureActual','portActual','deliveryActual','returnActual'].map(k=>r.dates[k]).filter(Boolean);
  if(actuals.some((value,i)=>i>0&&value<actuals[i-1]))return 'date_order';
  if(r.stage==='delivered'&&(!r.dates.deliveryActual||!r.evidence?.trim()))return 'delivery_evidence';
  if(['invoiced','closed'].includes(r.lifecycle)&&(!r.invoiceReference?.trim()||!r.invoiceDate))return 'invoice_reference';
  if(r.lifecycle==='closed'&&r.stage!=='delivered')return 'close_delivery';
  if(r.houseBill&&s.mode.startsWith('Ground'))return 'ground_bill';
  if(Object.values(r.documents||{}).some(d=>d.status==='received'&&!d.reference?.trim()))return 'document_reference';
  return null;
 }
 function customerRows(shipments,records){return shipments.map(s=>{const r=record(s,records);return {shipment:s.id,customer:s.customer,origin:s.origin,destination:s.destination,stage:r.stage,estimatedDelivery:r.dates.deliveryPlanned||'',actualDelivery:r.dates.deliveryActual||'',update:r.customerNote||''}})}
 const customerOrder=(shipments,customers)=>[...new Set(shipments.map(s=>s.customer))].sort((a,b)=>Number(customers[b]?.favorite===true)-Number(customers[a]?.favorite===true)||shipments.filter(s=>s.customer===b&&s.status!=='delivered').length-shipments.filter(s=>s.customer===a&&s.status!=='delivered').length||a.localeCompare(b));
 return Object.freeze({stages,availableStages,lifecycle,dateFields,documentTypes,defaults,record,filter,validate,customerRows,customerOrder});
})();
