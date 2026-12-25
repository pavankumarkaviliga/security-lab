import {labs,groups,getLab} from "./labs.mjs?v=modern-1";
import {signDemo,verifyDemo,decodePart,encodePart,sha256} from "./crypto.mjs";
import {modernCases, evaluateModernCase} from "./modern.mjs?v=modern-1";
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let completed=new Set();try{completed=new Set(JSON.parse(localStorage.getItem("security-lab-completed")||"[]").filter(id=>getLab(id)))}catch{}
let active=getLab(location.hash.slice(1))||labs[0],step=0,defended=true,correct=false;
function renderNav(){
 const search=$("filter").value.trim().toLowerCase();
 $("nav").innerHTML=groups.map(group=>{
 const matches=labs.filter(l=>l.group===group&&[l.title,l.subtitle,l.id].join(" ").toLowerCase().includes(search));
 return matches.length?'<div class="nav-group">'+esc(group)+'</div>'+matches.map(l=>'<button class="nav-item '+(l===active?"active":"")+'" data-id="'+l.id+'" '+(l===active?'aria-current="page"':'')+'><span>'+esc(l.title)+'</span><span class="num">'+(completed.has(l.id)?"✓":String(labs.indexOf(l)+1).padStart(2,"0"))+'</span></button>').join(""):"";
 }).join("")||'<p class="muted">No matching lessons.</p>';
 $("progress").max=labs.length;$("progress").value=completed.size;$("progress-count").textContent=completed.size+" / "+labs.length;
 $("nav").querySelectorAll("button").forEach(b=>b.onclick=()=>navigate(b.dataset.id));
}
function navigate(id){if(!getLab(id))return;if(location.hash.slice(1)===id){select(id);return}location.hash=id}
window.addEventListener("hashchange",()=>select(location.hash.slice(1)));
function select(id){active=getLab(id)||labs[0];step=0;defended=true;correct=false;render();if(innerWidth<680)$("main").scrollIntoView({block:"start"})}
function render(){
 renderNav();$("crumb").textContent=active.group.toUpperCase()+" / LEARNING LAB";
 $("intro").innerHTML='<span class="lesson-index">LESSON '+String(labs.indexOf(active)+1).padStart(2,"0")+' / '+labs.length+'</span><h1>'+esc(active.title)+'</h1><p>'+esc(active.subtitle)+'</p>';
 $("scenario").textContent=active.scenario[0];$("explain").textContent=active.scenario[3];$("practice").textContent=active.practice;
 $("question").textContent=active.quiz.question;$("feedback").textContent="";
 const answers=[active.quiz.answer,...active.quiz.distractors];const k=labs.indexOf(active)%answers.length;answers.push(...answers.splice(0,k));
 $("answers").innerHTML=answers.map(a=>'<button>'+esc(a)+'</button>').join("");
 $("answers").querySelectorAll("button").forEach(btn=>btn.onclick=()=>{
 $("answers").querySelectorAll("button").forEach(b=>b.classList.remove("correct","incorrect"));
 correct=btn.textContent===active.quiz.answer;btn.classList.add(correct?"correct":"incorrect");$("feedback").textContent=correct?"Correct! "+active.practice:"Not quite. Revisit the flow and try again.";renderCompletion();
 });
 $("sources").innerHTML=active.sources.map(([label,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a></li>').join("");
 $("jwt-workbench").hidden=active.id!=="jwt";if(active.id==="jwt")initJwt();
 $("hash-workbench").hidden=active.id!=="crypto";if(active.id==="crypto")initHash();
 $("modern-workbench").hidden=!modernCases[active.id];if(modernCases[active.id])initModern();
 renderFlow();renderScenario();renderCompletion();
}
function diagram(s){
 const xs=active.actors.map((_,i)=>86+ i*(420/(active.actors.length-1)));
 const label=s.label.length>29?s.label.slice(0,28)+"…":s.label;
 const same=s.from===s.to, from=xs[s.from],to=xs[s.to], y=118;
 const way=same?'M '+from+' '+y+' c -67 74 67 74 0 0':'M '+from+' '+y+' L '+to+' '+y;
 const nodes=active.actors.map((a,i)=>{
  const words=a.split(" ");let lines=[""];for(const w of words){if((lines.at(-1)+" "+w).trim().length>19)lines.push(w);else lines[lines.length-1]+=(lines.at(-1)?" ":"")+w}
  return '<g><rect x="'+(xs[i]-77)+'" y="18" width="154" height="76" rx="11" fill="'+(i===s.from||i===s.to?'#45351c':'#282a2d')+'" stroke="'+(i===s.from||i===s.to?'#f7c65a':'#57595d')+'"/><circle cx="'+xs[i]+'" cy="38" r="7" fill="'+(i===s.from||i===s.to?'#ffdc91':'#a4a6ab')+'"/>'+lines.map((l,j)=>'<text x="'+xs[i]+'" y="'+(61+j*16)+'" text-anchor="middle" fill="#f1eee7" font-size="12" font-weight="600">'+esc(l)+'</text>').join("")+'<path d="M '+xs[i]+' 94 V 185" stroke="#66605a" stroke-dasharray="4 5"/></g>'
 }).join("");
 return '<svg viewBox="0 0 592 205" role="img" aria-label="'+esc(active.actors[s.from]+" to "+active.actors[s.to]+": "+s.label)+'"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#f9cc67"/></marker></defs>'+nodes+'<path class="packet" d="'+way+'" fill="none" stroke="#f9cc67" stroke-width="3" marker-end="url(#arrow)"/><rect x="108" y="174" width="376" height="24" rx="12" fill="#3b2c17"/><text x="296" y="190" text-anchor="middle" fill="#ffe0a0" font-size="12" font-weight="600">'+esc(label)+'</text></svg>'
}
function renderFlow(){const s=active.steps[step];$("step-count").textContent=(step+1)+" / "+active.steps.length;$("diagram").innerHTML=diagram(s);$("steps").innerHTML=active.steps.map((_,i)=>'<button '+(step===i?'aria-current="step"':'')+' data-step="'+i+'">'+(i+1)+'</button>').join("");$("steps").querySelectorAll("button").forEach(b=>b.onclick=()=>{step=Number(b.dataset.step);renderFlow()});
 $("step-detail").innerHTML='<h3>'+esc(s.label)+'</h3><p>'+esc(s.detail)+'</p>';$("previous").disabled=step===0;$("next").disabled=step===active.steps.length-1}
function renderScenario(){$("risk").setAttribute("aria-pressed",String(!defended));$("safe").setAttribute("aria-pressed",String(defended));$("result").className="result "+(defended?"":"danger");$("result").innerHTML='<strong>'+(defended?"✓ CONTROL APPLIED":"! CONTROL MISSING")+'</strong><p>'+esc(active.scenario[defended?2:1])+'</p>'}
function renderCompletion(){$("complete").disabled=!correct||completed.has(active.id);$("done-label").textContent=completed.has(active.id)?"✓ Lesson completed":correct?"Ready to complete":"Answer correctly to complete";$("next-lab").disabled=labs.indexOf(active)===labs.length-1}
$("filter").addEventListener("input",renderNav);$("previous").onclick=()=>{if(step>0){step--;renderFlow()}};$("next").onclick=()=>{if(step<active.steps.length-1){step++;renderFlow()}};$("risk").onclick=()=>{defended=false;renderScenario()};$("safe").onclick=()=>{defended=true;renderScenario()};$("complete").onclick=()=>{if(correct){completed.add(active.id);try{localStorage.setItem("security-lab-completed",JSON.stringify([...completed]))}catch{}renderCompletion();renderNav()}};$("next-lab").onclick=()=>{const n=labs[labs.indexOf(active)+1];if(n)navigate(n.id)};
let jwtRun=0;
async function initJwt(){
 const serial=++jwtRun;
 $("jwt-workbench").innerHTML='<p class="eyebrow">PRACTICAL / REAL WEB CRYPTO</p><h2>Inspect a fictional JWT</h2><p class="muted">Uses a public, fixed demonstration key. Only generated fictional tokens; never use this key or validator in production.</p><div class="demo-controls"><button id="jwt-valid">Valid token</button><button class="secondary" id="jwt-tamper">Change role without signing</button><button class="secondary" id="jwt-expired">Expired token</button><button class="secondary" id="jwt-audience">Wrong audience</button></div><code id="jwt-token" class="token"></code><div class="workbench-grid"><div><h3>Header</h3><pre id="jwt-header"></pre></div><div><h3>Payload</h3><pre id="jwt-claims"></pre></div></div><div class="demo-status" id="jwt-status" aria-live="polite">Generating…</div>';
 async function show(mode){
 const req=++jwtRun;
 try {const now=Math.floor(Date.now()/1000), h={alg:"HS256",typ:"JWT"},p={iss:"https://issuer.example",sub:"demo-user",aud:mode==="audience"?"other-api":"demo-api",role:"viewer",iat:now,exp:now+(mode==="expired"?-10:600)};
 let token=await signDemo(h,p);if(mode==="tamper"){const [a,_,c]=token.split(".");token=a+"."+encodePart({...p,role:"admin"})+"."+c}
 const result=await verifyDemo(token,now);
 if(req!==jwtRun||active.id!=="jwt")return;
 $("jwt-token").textContent=token;$("jwt-header").textContent=JSON.stringify(decodePart(token.split(".")[0]),null,2);$("jwt-claims").textContent=JSON.stringify(decodePart(token.split(".")[1]),null,2);$("jwt-status").textContent=(result.ok?"✓ VALID: ":"✕ REJECTED: ")+result.reason+". A valid token still needs authorization.";
 }catch{if(req===jwtRun&&active.id==="jwt")$("jwt-status").textContent="Web Crypto requires a secure context. Run on localhost or HTTPS."}}
 ["valid","tamper","expired","audience"].forEach(mode=>$("jwt-"+mode).onclick=()=>show(mode));if(serial===jwtRun)await show("valid")
}
function initHash(){$("hash-workbench").innerHTML='<p class="eyebrow">PRACTICAL / REAL WEB CRYPTO</p><h2>Hash a sample message</h2><p class="muted">Change one character. Compare deterministic SHA-256 digests; this is not password hashing. Use only sample text.</p><label for="hash-input">Sample text</label><input class="hash-input" id="hash-input" value="hello security lab" maxlength="400"><div class="demo-status"><code id="hash-output"></code></div>';
 let tick=0;async function recalc(){const id=++tick;try{let result=await sha256($("hash-input").value);if(active.id==="crypto"&&tick===id)$("hash-output").textContent=result}catch{if(active.id==="crypto"&&tick===id)$("hash-output").textContent="Use localhost or HTTPS for Web Crypto."}}$("hash-input").addEventListener("input",recalc);recalc()}
function initModern(){
 const exercise=modernCases[active.id], panel=$("modern-workbench");
 panel.innerHTML='<p class="eyebrow">PRACTICAL / LOCAL SIMULATION</p><h2>'+esc(exercise.title)+'</h2><p class="muted">'+esc(exercise.intro)+'</p><div class="demo-controls" role="group" aria-label="Choose a scenario">'+exercise.options.map((o,i)=>'<button class="secondary" data-case="'+i+'" aria-pressed="false">'+esc(o.label)+'</button>').join("")+'</div><div class="demo-status" id="modern-status" aria-live="polite"></div>';
 function choose(i){
   const result=evaluateModernCase(active.id,i);
   panel.querySelectorAll("[data-case]").forEach((b,n)=>b.setAttribute("aria-pressed",String(n===i)));
   $("modern-status").innerHTML='<strong>'+esc(result.status)+'</strong><p>'+esc(result.detail)+'</p>';
 }
 panel.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>choose(Number(b.dataset.case)));choose(0);
}
render();
