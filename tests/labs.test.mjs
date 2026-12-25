import test from "node:test";
import assert from "node:assert/strict";
import {labs,groups,getLab} from "../src/labs.mjs";
import {signDemo,verifyDemo,encodePart,sha256,decodePart} from "../src/crypto.mjs";
test("32 complete unique lessons; all ten OWASP 2025 risks represented",()=>{
 assert.equal(labs.length,32);assert.equal(new Set(labs.map(l=>l.id)).size,32);
 for(const g of groups)assert.ok(labs.some(l=>l.group===g));
 for(let i=1;i<=10;i++)assert.ok(getLab("a"+String(i).padStart(2,"0")));
 for(const l of labs){assert.ok(l.steps.length>=3);assert.ok(l.quiz.question&&l.quiz.answer&&l.quiz.distractors.length===2);assert.ok(l.sources.every(([,url])=>url.startsWith("https://")));assert.equal(l.scenario.length,4);for(const s of l.steps){assert.ok(s.from>=0&&s.from<l.actors.length);assert.ok(s.to>=0&&s.to<l.actors.length)}}
});
const now=1730000000,h={alg:"HS256",typ:"JWT"},p={iss:"https://issuer.example",aud:"demo-api",sub:"example",role:"viewer",exp:now+60};
test("toy JWT accepts correctly signed expected claims, rejects tampered content",async()=>{const t=await signDemo(h,p);assert.equal((await verifyDemo(t,now)).ok,true);const [head,body,sig]=t.split(".");assert.deepEqual(decodePart(body),p);assert.equal((await verifyDemo(head+"."+encodePart({...p,role:"admin"})+"."+sig,now)).ok,false)});
test("toy JWT rejects expired, wrong audience/issuer, bad algorithms or malformed tokens",async()=>{for(const claims of [{...p,exp:now},{...p,aud:"wrong"},{...p,iss:"wrong"}])assert.equal((await verifyDemo(await signDemo(h,claims),now)).ok,false);assert.equal((await verifyDemo(await signDemo({...h,alg:"none"},p),now)).ok,false);assert.equal((await verifyDemo("not-a-token",now)).ok,false)});
test("SHA-256 known sample and changes when input changes",async()=>{assert.equal(await sha256("abc"),"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");assert.notEqual(await sha256("abc"),await sha256("abC"))});

import {modernCases,evaluateModernCase} from "../src/modern.mjs";
test("Six modern security lessons with three interactive decisions each",()=>{
 const ids=["pqc","passkeys","fido2","hybrid-tls","workload-identity","ai-security"];
 assert.deepEqual(labs.filter(l=>l.group==="Modern security").map(l=>l.id),ids);
 for(const id of ids){assert.equal(modernCases[id].options.length,3);for(let i=0;i<3;i++){const r=evaluateModernCase(id,i);assert.ok(r.status&&r.detail)}}
 assert.match(evaluateModernCase("passkeys",2).status,/REJECT/);
 assert.match(evaluateModernCase("hybrid-tls",2).status,/trust failure/);
 assert.match(evaluateModernCase("ai-security",1).status,/DENY/);
 assert.throws(()=>evaluateModernCase("pqc",3),RangeError);
});
