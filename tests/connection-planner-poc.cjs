'use strict';
// Fixture-only candidate planner. No hardware discovery, pairing, playback, or permission grant.
function planConnection(goal, routes) {
  if (!["play","stereo","group"].includes(goal) || !Array.isArray(routes)) return {status:"invalid",reason:"unsupported request"};
  const compatible=routes.filter(r=>r && Array.isArray(r.goals) && r.goals.includes(goal));
  const usable=compatible.filter(r=>r.evidence==="verified" && r.available===true && r.authorized===true && typeof r.id==="string" && ["direct","buttons","official-app"].includes(r.method));
  const rank={"direct":0,"buttons":1,"official-app":2};
  usable.sort((a,b)=>rank[a.method]-rank[b.method] || (a.id<b.id?-1:a.id>b.id?1:0));
  if(usable.length) return {status:"candidate",id:usable[0].id,method:usable[0].method,requiresOutcomeVerification:true};
  if(compatible.some(r=>r.evidence!=="verified" || r.available==null || r.authorized==null)) return {status:"unknown",reason:"confirm actual capabilities or permission"};
  return {status:"unavailable",reason:"no verified authorized available route for requested goal"};
}
function runTests(assert){
 const base={id:"classic",method:"direct",evidence:"verified",available:true,authorized:true,goals:["play"]};
 const stereo={...base,id:"stereo-buttons",method:"buttons",goals:["stereo"]};
 const lan={...base,id:"lan",goals:["play","group"]};
 const app={...stereo,id:"vendor",method:"official-app"};
 const le={...stereo,id:"le",method:"direct"};
 const cases=[
 ["legacy play","play",[base],"candidate","classic"],
 ["no invented stereo","stereo",[base],"unavailable"],
 ["physical controls before app","stereo",[app,stereo],"candidate","stereo-buttons"],
 ["verified direct first","stereo",[app,stereo,le],"candidate","le"],
 ["LAN group","group",[base,lan],"candidate","lan"],
 ["unverified capability","stereo",[{...le,evidence:"inferred"}],"unknown"],
 ["permission denied","stereo",[{...le,authorized:false}],"unavailable"],
 ["permission missing","stereo",[{...le,authorized:null}],"unknown"],
 ["offline endpoint fallback","stereo",[{...le,available:false},stereo],"candidate","stereo-buttons"],
 ["party not stereo","stereo",[lan],"unavailable"],
 ["unrecognized method","play",[{...base,method:"unsupported"}],"unavailable"],
 ["invalid goal","surround",[base],"invalid"],
 ["stable tie break","stereo",[{...le,id:"z"},{...le,id:"a"}],"candidate","a"],
 ["malformed route","play",[null,{}],"unavailable"]
 ];
 for(const [name,goal,routes,status,id] of cases){
 const result=planConnection(goal,routes);
 assert(result.status===status,name+": status");
 if(id) {assert(result.id===id,name+": selected route");assert(result.requiresOutcomeVerification===true,name+": verify outcome");}
 }
 return cases.length;
}
if(require.main===module){const assert=require('node:assert/strict');console.log(runTests(assert.ok)+' fixture tests passed');}
module.exports={planConnection,runTests};
