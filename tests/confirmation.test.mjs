import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source = await readFile(new URL('../script.js', import.meta.url), 'utf8');
async function submit(intentValue, response, valid = true) {
  let ready, onSubmit, redirect = null;
  const status = {textContent:'',classList:{toggle(){}},focus(){}};
  const button = {};
  const intent = {value:intentValue,addEventListener(){}};
  const form = {elements:{intent},querySelector:()=>button,addEventListener:(type,handler)=>{onSubmit=handler;},reportValidity:()=>valid,setAttribute(){},removeAttribute(){}};
  const nodes = {'enquiry-form':form,'event-details':{},'updates-consent':{checked:intentValue!=='quote'},'enquiry-status':status};
  const document = {addEventListener:(type,handler)=>{if(type==='DOMContentLoaded')ready=handler;},querySelector:()=>null,querySelectorAll:()=>[],getElementById:id=>nodes[id]};
  const values = {intent:intentValue,firstName:'Guest',email:'guest@example.com',comments:'Please keep my details.'};
  const context = {document,window:{turnstile:{render:(target,options)=>{options.callback('token');return 0;},reset(){}},location:{assign:url=>{redirect=url;}}},FormData:class{get(key){return values[key]??'';}},AbortController,setTimeout,clearTimeout,fetch:async()=>{if(response instanceof Error)throw response;return response;}};
  vm.runInNewContext(source,context);ready();await onSubmit({preventDefault(){}});
  return {redirect,status:status.textContent,values};
}
for(const intent of ['quote','both'])assert.equal((await submit(intent,{ok:true,json:async()=>({ok:true})})).redirect,'/thank-you.html');
const updates=await submit('updates',{ok:true,json:async()=>({ok:true})});assert.equal(updates.redirect,null);assert.match(updates.status,/update signup/);
for(const response of [{ok:false,json:async()=>({error:'Delivery failed'})},{ok:true,json:async()=>({ok:false})},new Error('Network failed')]){const result=await submit('quote',response);assert.equal(result.redirect,null);assert.match(result.status,/details are still here/);assert.equal(result.values.comments,'Please keep my details.');}
assert.equal((await submit('quote',{ok:true,json:async()=>({ok:true})},false)).redirect,null);
const page=await readFile(new URL('../thank-you.html',import.meta.url),'utf8');assert.ok(page.includes('<h1>Thank you, we will contact you shortly about your event</h1>'));assert.ok(page.includes('noindex, nofollow'));
console.log('Confirmation flow checks passed: quote, both, updates-only, server failure, rejected response, network failure, invalid form, and exact page text. No external requests sent.');
