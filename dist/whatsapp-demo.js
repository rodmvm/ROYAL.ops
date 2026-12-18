'use strict';
// Fictional conversations. Added once to both new and existing demo workspaces.
const whatsappDemoThreads=[
 {demoKey:'wa-empty-return',shipment:'RDS-26-02833',contact:'Carolina · Empty depot',priority:'high',messages:[
  {out:false,text:'The empty-return appointment is available at 15:30 PDT. Please share the truck and container references.',es:'La cita para devolución de vacío está disponible a las 15:30 PDT. Comparte las referencias del camión y contenedor.',time:'08:12'},
  {out:true,text:'Container TCLU6833358. We are checking the assigned truck. Please hold the appointment while dispatch confirms.',es:'Contenedor TCLU6833358. Estamos verificando el camión asignado. Favor de mantener la cita mientras confirma despacho.',time:'08:18'},
  {out:false,text:'Noted. The appointment is pending confirmation. We will need the gate receipt after the return.',es:'Enterado. La cita queda pendiente de confirmación. Necesitaremos el comprobante de ingreso después de la devolución.',time:'08:24'}]},
 {demoKey:'wa-terminal-cutoff',shipment:'RDS-26-02648',contact:'Daniela · Terminal desk',priority:'high',messages:[
  {out:true,text:'Could you confirm the last free day and terminal cutoff for EGSU2666522? Our record still needs source verification.',es:'¿Puedes confirmar el último día libre y la hora límite de terminal para EGSU2666522? Nuestro registro aún requiere verificar la fuente.',time:'08:02'},
  {out:false,text:'We are checking the terminal portal. Please keep the current cutoff marked as unverified until we share the confirmation.',es:'Estamos revisando el portal de terminal. Mantén el límite actual como no verificado hasta que compartamos la confirmación.',time:'08:14'}]},
 {demoKey:'wa-ground-linehaul',shipment:'RDS-26-03039',contact:'Roberto · TQL Dispatch',priority:'normal',messages:[
  {out:false,text:'The El Paso–Laredo truck is on schedule. The next driver check-in is planned for 11:00 CDT.',es:'El camión El Paso–Laredo sigue conforme al plan. El próximo reporte del conductor está previsto a las 11:00 CDT.',time:'08:30'},
  {out:true,text:'Thank you. Please include the ETA and flag any changes before the delivery window.',es:'Gracias. Incluye la ETA y avisa de cualquier cambio antes de la ventana de entrega.',time:'08:36'},
  {out:false,text:'Understood. We will send the next update in this thread.',es:'Entendido. Enviaremos la siguiente actualización en esta conversación.',time:'08:40'}]},
 {demoKey:'wa-pickup-documents',shipment:'RDS-26-03030',contact:'Ana · Perrone Operations',priority:'normal',messages:[
  {out:false,text:'We are arranging the Laredo pickup. Is the delivery order ready for review?',es:'Estamos coordinando la recolección en Laredo. ¿La orden de entrega está lista para revisión?',time:'07:48'},
  {out:true,text:'The shipment details are available. We still need to review the delivery order before sharing it with dispatch.',es:'Los datos del embarque están disponibles. Aún debemos revisar la orden de entrega antes de compartirla con despacho.',time:'08:01'},
  {out:false,text:'Please let us know after review so we can finish the pickup coordination.',es:'Avísanos al terminar la revisión para completar la coordinación de recolección.',time:'08:09'}]},
 {demoKey:'wa-return-planning',shipment:'RDS-26-02586',contact:'Miguel · Return coordination',priority:'normal',messages:[
  {out:true,text:'We are planning the empty return for YMMU1279319. Please confirm depot availability for October 22.',es:'Estamos planeando la devolución del vacío YMMU1279319. Confirma disponibilidad de depósito para el 22 de octubre.',time:'07:35'},
  {out:false,text:'The depot is checking availability. We will share the appointment options and required return reference.',es:'El depósito está revisando disponibilidad. Compartiremos las opciones de cita y la referencia requerida para devolución.',time:'07:52'},
  {out:true,text:'Thank you. We will keep the return task open until the event is completed with evidence.',es:'Gracias. Mantendremos abierta la tarea de devolución hasta completar el evento con evidencia.',time:'08:05'}]}
];
function addWhatsappDemoThreads(workspace){
 if(workspace.whatsappConversationVersion===1)return false;
 workspace.threads??=[];
 let nextId=Math.max(0,...workspace.threads.map(t=>Number(t.id)||0))+1;
 for(const thread of whatsappDemoThreads){
  if(!workspace.threads.some(t=>t.demoKey===thread.demoKey))workspace.threads.push({...structuredClone(thread),id:nextId++,channel:'WhatsApp'});
 }
 workspace.whatsappConversationVersion=1;
 return true;
}
