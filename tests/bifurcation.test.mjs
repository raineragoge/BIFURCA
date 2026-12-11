import test from 'node:test';
import assert from 'node:assert/strict';
import {validateInput,validateOutput,handleBifurcate} from '../worker.mjs';

const base={count:2,mode:'alternatives',tree:'Prueba',kind:'decision',path:[{title:'Empresa',notes:'Presupuesto limitado'},{title:'Software'}],existing:['Agencia']};
const proposals=[{title:'SaaS',description:'Producto recurrente',example:'',notes:''},{title:'Consultoría',description:'Servicios técnicos',example:'',notes:''}];
test('número de caminos: entre 2 y 6',()=>{
 for(const count of [2,3,4,5,6])assert.equal(validateInput({...base,count}).count,count);
 for(const count of [1,7,2.5,'2'])assert.throws(()=>validateInput({...base,count}));
});
test('contexto heredado y modo válido',()=>{
 assert.equal(validateInput(base).path[0].notes,'Presupuesto limitado');
 assert.throws(()=>validateInput({...base,mode:'invalid'}));
 assert.throws(()=>validateInput({...base,path:[]}));
});
test('exactitud, duplicados y contenido',()=>{
 const ctx=validateInput(base);
 assert.equal(validateOutput({proposals},ctx).length,2);
 assert.throws(()=>validateOutput({proposals:proposals.slice(0,1)},ctx));
 for(const title of ['saas','Agéncia','Empresa'])assert.throws(()=>validateOutput({proposals:[proposals[0],{...proposals[1],title}]},ctx));
 assert.throws(()=>validateOutput({proposals:[proposals[0],{...proposals[1],description:''}]},ctx));
});
const env={OPENAI_API_KEY:'fake-provider-key',BIFURCA_ACCESS_TOKEN:'test-private-token'};
const request=(token='test-private-token',body=base)=>new Request('https://bifurca.example/api/bifurcate',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(body)});
test('sin configuración o sin autorización no llama a la API',async()=>{
 const never=()=>{throw Error('No debe llamar al proveedor')};
 assert.equal((await handleBifurcate(request(),{},never)).status,503);
 assert.equal((await handleBifurcate(request('incorrecto'),env,never)).status,401);
 assert.equal((await handleBifurcate(request(undefined,{...base,count:7}),env,never)).status,400);
});
test('generación con proveedor simulado',async()=>{
 const fake=async(url,options)=>{
  assert.equal(url,'https://api.openai.com/v1/chat/completions');
  const sent=JSON.parse(options.body);
  assert.equal(sent.store,false);
  assert.match(sent.messages[0].content,/exactamente 2/);
  assert.equal(JSON.parse(sent.messages[1].content).path[0].notes,'Presupuesto limitado');
  return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify({proposals})}}]});
 };
 const response=await handleBifurcate(request(),env,fake);
 assert.equal(response.status,200);
 assert.deepEqual((await response.json()).proposals,proposals);
});
test('error del proveedor o salida inválida no produce ramas',async()=>{
 const invalid=async()=>Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify({proposals:[]})}}]});
 assert.equal((await handleBifurcate(request(),env,invalid)).status,502);
 assert.equal((await handleBifurcate(request(),env,async()=>new Response('',{status:429}))).status,429);
});
