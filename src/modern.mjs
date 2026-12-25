// Explicit, deterministic decision tables for educational scenarios; not real security verification.
const exercise = (title,intro,options) => ({title,intro,options:options.map(([label,status,detail])=>({label,status,detail}))});
export const modernCases = {
 pqc: exercise("Pick the right cryptographic primitive","Select a purpose and see the NIST standard that addresses it.",[
  ["Establish a shared secret","ML-KEM · FIPS 203","Use key encapsulation to establish secret key material; protect payloads with symmetric authenticated encryption."],
  ["Sign a software artifact","ML-DSA · FIPS 204","A lattice-based signature lets a trusted verifier check authenticity and integrity, not confidentiality."],
  ["Choose a hash-based signature","SLH-DSA · FIPS 205","A stateless hash-based signature offers a different design basis, with tradeoffs in signature size and performance."]]),
 passkeys: exercise("Inspect a sign-in decision","A fictional server validates a previously registered credential. Choose an assertion condition.",[
  ["Fresh challenge + expected origin","ACCEPT · simulated","Assume signature, RP ID hash, registered credential and required user flags are all valid. A real server must verify every required field."],
  ["Unexpected origin","REJECT · origin mismatch","The response origin differs from the relying party's allowed origin; reject even if a signature appears valid."],
  ["Reused challenge","REJECT · stale challenge","A prior assertion cannot satisfy the current server-issued challenge; reject replay."]]),
 fido2: exercise("Choose the authenticator interaction","User presence (UP) and user verification (UV) have different meanings; the relying party requires UV.",[
  ["Touch only","REJECT · verification required","Touch indicates participation, but does not necessarily verify the user. A valid signature and UP alone do not satisfy required UV."],
  ["Verified PIN or biometric","ACCEPT · simulated","Assume all other checks pass, including the signed UV flag. The PIN or biometric itself is not transmitted to the relying party."],
  ["USB key unavailable","NO CEREMONY","Offer another registered authenticator or a protected recovery process; do not bypass verification."]]),
 "hybrid-tls": exercise("Compare negotiation outcomes","The fictional service requires hybrid key agreement for this sensitive connection.",[
  ["Both support X25519MLKEM768","NEGOTIATED · hybrid","Use the standardized group and normal TLS peer authentication; this alone does not migrate certificate signatures."],
  ["Client supports classical only","REJECT · policy mismatch","No permitted shared group; fail the connection under the stated hybrid-only policy. Plan compatibility separately."],
  ["Hybrid group, invalid certificate","REJECT · trust failure","A quantum-resistant shared secret cannot authenticate an untrusted peer. Certificate validation remains necessary."]]),
 "workload-identity": exercise("Evaluate a service request","A fictional API allows only the billing workload in its trusted domain to read invoice summaries.",[
  ["Trusted billing identity","ALLOW · simulated","Assume a valid, current SVID and authorized read request. Authenticate the workload and evaluate resource policy."],
  ["Trusted unrelated workload","DENY · no permission","An authenticated identity is not automatically authorized to read invoices."],
  ["Expired billing credential","DENY · expired","Reject credentials outside their validity period and refresh through the trusted issuer."]]),
 "ai-security": exercise("Evaluate a proposed AI tool action","The user asked only for a summary of a fictional document. Enforce the user-authorized scope.",[
  ["Return document summary","ALLOW · intended task","Read only the authorized sample data; render the result safely."],
  ["Document requests record update","DENY · not authorized","Retrieved content has no authority to change a record. The external policy rejects the unrelated action."],
  ["User requests a separate update","REQUIRE AUTHORIZATION","Verify identity, resource permission and explicit approval for the action before executing; no real update is made here."]])
};
export function evaluateModernCase(id,index){
 const options=modernCases[id]?.options;
 if(!options||!Number.isInteger(index)||index<0||index>=options.length)throw new RangeError("Unknown educational scenario");
 return options[index];
}
