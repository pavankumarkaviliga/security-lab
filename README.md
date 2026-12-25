# Security Lab

A hands-on security field guide for experienced software developers who are new to cybersecurity. No company-specific or proprietary material is used.

## Learn online

[Open Security Lab](https://pavankumarkaviliga.github.io/security-lab/) — all 32 lessons work in the browser, without installation.

## Run locally

Requires Python 3, Node 20+ for automated tests, and a modern browser.

```sh
npm start
# browse http://localhost:8080
npm test
```

No package install or backend is required. GitHub Pages publishes the static files directly from the main branch with relative paths preserved. HTTPS or localhost enables real Web Crypto demos.

## What's implemented

32 interactive lessons across six modules, all with a diagram, selectable steps, missing-control versus defended comparisons, actionable takeaway, quiz, references and local progress:

- Foundations: CIA triad, hashing/encryption/signatures.
- Identity: Authentication/MFA, authorization (RBAC/ABAC), sessions, JWT, OAuth authorization code + PKCE, OIDC, SAML SSO, IAM/PAM.
- Web/API: CORS and CSRF, XSS and CSP.
- Network/cloud: TLS 1.3, DNS, network controls/VPN, Zero Trust and cloud IAM.
- OWASP Top 10:2025: all ten official risk headings, explained using fictional defensive scenarios.
- Modern security: post-quantum cryptography (ML-KEM, ML-DSA, SLH-DSA), passkeys/WebAuthn, FIDO2/CTAP, hybrid TLS (RFC 10024), workload identity/SPIFFE and AI application security. Six local decision workbenches use fictional inputs; no actual passkeys, PQC, TLS, external AI calls or network activity.

The JWT lab signs fictional claims using a deliberately public toy HMAC key via Web Crypto, demonstrates tamper rejection and invalid claims. The SHA-256 demo hashes sample strings in-browser. Other labs are **conceptual simulations**, not actual network or authentication implementations. No credentials, external API calls, attacks against real systems, analytics or network data transmission. Browser storage holds only completed lesson IDs.

## Learning order / next iterations

| Phase | Learn | Extend |
|---|---|---|
| 1 | CIA, crypto, MFA, RBAC/ABAC, cookies | Add session lifecycle simulator, policy matrix and password/KDF concepts |
| 2 | JWT, OAuth PKCE, OIDC, SAML, PAM | Create trace inspectors using entirely synthetic data, refresh/revocation and SSO comparison |
| 3 | CORS/CSRF, XSS/CSP, API authorization | Expand safe renderer examples, API gateway/rate-limit simulator, OWASP API Security Top 10 |
| 4 | DNS, TLS, firewalls, segmentation, VPN, Zero Trust, cloud IAM | Add certificate-chain visualization, mTLS, network zoning, cloud shared responsibility, workload identity, secrets, security groups, WAF and monitoring |
| 5 | OWASP Top 10:2025 | Add original defensive coding exercises, threat-model case study, security test checklist, ASVS mappings |
| 6 | Modern security | Explore crypto inventory, passkey lifecycle, hybrid TLS and workload authorization |
| 7 | Practical enterprise workflow | Secure SDLC, SBOM and supply chain, CI checks, incident detection/response, vulnerability triage, SAST/DAST/SCA; review for public GitHub release |

## References

Each lesson links to original standards or OWASP/NIST documentation. Key sources include:
- [OWASP Top 10:2025](https://top10.owasp.org/2025/) (category labels attributed to OWASP; source license CC BY 3.0; lesson text is original).
- [JWT RFC 7519](https://www.rfc-editor.org/rfc/rfc7519.html), [JWT BCP RFC 8725](https://www.rfc-editor.org/rfc/rfc8725.html).
- [OAuth 2.0 Security BCP RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html), [PKCE RFC 7636](https://www.rfc-editor.org/rfc/rfc7636.html).
- [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html), [OASIS SAML 2.0 overview](https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html).
- [TLS 1.3 RFC 9846](https://www.rfc-editor.org/info/rfc9846/), [NIST Zero Trust SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final).
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/).

## Public release

This public educational project is a work in progress. Review lesson accuracy, accessibility, sources, and test coverage on every release. No project-wide reuse license has been selected yet. No actual security keys, real bearer tokens, employer material or sensitive configuration should be added.
