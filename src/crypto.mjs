const encoder = new TextEncoder();
export const b64url = bytes => btoa(String.fromCharCode(...bytes)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
export const encodePart = value => b64url(encoder.encode(JSON.stringify(value)));
const input = new Uint8Array(32).fill(17); // explicitly public toy key, deterministic for the demonstration only
const demoKey = async()=>crypto.subtle.importKey("raw",input,{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);
export async function signDemo(header,claims){
 const body=encodePart(header)+"."+encodePart(claims);
 const sig=await crypto.subtle.sign("HMAC",await demoKey(),encoder.encode(body));
 return body+"."+b64url(new Uint8Array(sig));
}
export function decodePart(part){
 const padded=part.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(part.length/4)*4,"=");
 return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(padded),c=>c.charCodeAt(0))));
}
export async function verifyDemo(token,now=Math.floor(Date.now()/1000)){
 try{
  const parts=token.split(".");
  if(parts.length!==3)return {ok:false,reason:"Malformed compact token"};
  const [h,p,s]=parts, header=decodePart(h), claims=decodePart(p);
  if(header.alg!=="HS256"||header.typ!=="JWT")return {ok:false,reason:"Unexpected algorithm or type"};
  const sig=Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(s.length/4)*4,"=")), c=>c.charCodeAt(0));
  if(!await crypto.subtle.verify("HMAC",await demoKey(),sig,encoder.encode(h+"."+p)))return {ok:false,reason:"Signature does not match"};
  if(claims.iss!=="https://issuer.example"||claims.aud!=="demo-api")return {ok:false,reason:"Unexpected issuer or audience"};
  if(typeof claims.exp!=="number"||claims.exp<=now)return {ok:false,reason:"Token expired"};
  return {ok:true,reason:"Signature, issuer, audience and expiry pass this limited toy profile"};
 }catch{return {ok:false,reason:"Invalid token format"}}
}
export async function sha256(text){return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(text))),x=>x.toString(16).padStart(2,"0")).join("")}
