const assert=require('node:assert/strict');
const fs=require('node:fs');
const G=require('../dist/globe-math.js');
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
// Shortest route crosses the date line instead of traversing Greenwich.
const dateLine=G.center([0,179],[0,-179]);
near(dateLine[0],0);near(Math.abs(dateLine[1]),180);
near(G.distance([0,0],[0,90]),Math.PI*6371/2);
// The selected city projects onto the centre when the camera focuses it.
for(const [lat,lon] of [[31.762,-106.485],[22.543,114.058],[-40,170],[80,-179]]){
  const v=G.vector(lat,lon),p=G.project(v,lat,lon,400,250,190);
  near(p.x,400);near(p.y,250);near(p.z,1);assert.equal(p.visible,true);
  const inverse=G.latlon(v);near(inverse[0],lat);near(inverse[1],lon);
  const back=G.project(v.map(x=>-x),lat,lon,400,250,190);
  assert.equal(back.visible,false);
}
const a=G.vector(22.543,114.058),b=G.vector(31.762,-106.485);
for(const t of [0,.25,.5,.75,1])near(Math.hypot(...G.interpolate(a,b,t)),1);
G.interpolate(a,b,0).forEach((x,i)=>near(x,a[i]));
G.interpolate(a,b,1).forEach((x,i)=>near(x,b[i]));
// Degenerate routes stay finite, including antipodes and identical cities.
for(const pair of [[a,a],[G.vector(0,0),G.vector(0,180)],[G.vector(90,0),G.vector(-90,0)]]){
  for(const t of [0,.5,1]){const p=G.interpolate(...pair,t);assert.ok(p.every(Number.isFinite));near(Math.hypot(...p),1);}
}
const earth=JSON.parse(fs.readFileSync(require.resolve('../dist/assets/earth-land.json'),'utf8'));
assert.ok(earth.rings.length>250);
assert.ok(earth.rings.flat().every(([lon,lat])=>Math.abs(lon)<=180&&Math.abs(lat)<=90));
console.log('Globe geometry checks passed: date line, distance, projection, occlusion, interpolation, degenerate routes and world bounds.');

const vm=require('node:vm');
const demo=[{id:'known',origin:'El Paso, TX',destination:'Laredo, TX',mode:'Ground · FTL',status:'transit'},{id:'unknown',origin:'Berlin, DE',destination:'El Paso, TX',mode:'Air · Express',status:'transit'},{id:'delivered',origin:'Yantian, CN',destination:'El Paso, TX',mode:'Ocean · FCL',status:'delivered'}];
const sandbox=vm.createContext({RoyalGlobeMath:G,matchMedia:()=>({matches:true}),document:{addEventListener(){}},filteredShips:()=>demo});
vm.runInContext(fs.readFileSync(require.resolve('../dist/demo-workload.js'),'utf8'),sandbox);
vm.runInContext(fs.readFileSync(require.resolve('../dist/shipment-globe.js'),'utf8'),sandbox);
assert.equal(vm.runInContext('atlasRoute(filteredShips()[1])',sandbox),null);
assert.equal(vm.runInContext('atlasRecords().length',sandbox),2);
assert.equal(vm.runInContext('atlasFlow',sandbox),false);
assert.equal(vm.runInContext('atlasIncludeDelivered=true;atlasRecords().length',sandbox),3);
assert.equal(vm.runInContext("atlasMode='Ground';atlasRecords().length",sandbox),1);
console.log('Globe data checks passed: unknown cities are not guessed, delivered and mode filters, reduced-motion default.');

// Selecting a route changes emphasis, never the camera, spin, flow or runtime.
sandbox.document.querySelectorAll=()=>[];
sandbox.document.getElementById=()=>null;
vm.runInContext("atlasMode='all';atlasDetail=()=>'';atlasRotation={lat:37,lon:16,zoom:1.6};atlasSpin=true;atlasFlow=false;let selectedRequests=0;const existingRuntime={routes:atlasRecords().map(atlasRoute).filter(Boolean),dirty:false,request(){selectedRequests++}};const existingRoutes=existingRuntime.routes;atlasRuntime=existingRuntime;atlasSelect('known')",sandbox);
assert.equal(vm.runInContext('JSON.stringify(atlasRotation)',sandbox),JSON.stringify({lat:37,lon:16,zoom:1.6}));
assert.equal(vm.runInContext('atlasSpin',sandbox),true);
assert.equal(vm.runInContext('atlasFlow',sandbox),false);
assert.equal(vm.runInContext('atlasRuntime===existingRuntime && atlasRuntime.routes===existingRoutes',sandbox),true);
assert.equal(vm.runInContext('selectedRequests',sandbox),1);
vm.runInContext("atlasSpin=false;atlasSelect('unknown')",sandbox);
assert.equal(vm.runInContext('atlasSpin',sandbox),false);
assert.equal(vm.runInContext('JSON.stringify(atlasRotation)',sandbox),JSON.stringify({lat:37,lon:16,zoom:1.6}));
assert.equal(vm.runInContext('atlasSelected',sandbox),'unknown');
console.log('Selection continuity checks passed: camera, zoom, running/paused rotation, flow and the existing runtime survive route selection, including unmapped shipments.');
