# Security Lab project context

Purpose: help software developers deepen cybersecurity knowledge through public, fictional visual labs. Keep examples employer-neutral and independent of other projects.

## Design
- Desktop/mobile responsive visual labs, each with actor flow, step explanation, defensive scenario, practice, quiz and primary source links.
- Use plain English and concrete developer examples. Start at fundamentals, then identity/protocols, web/API and network/cloud, then OWASP 2025.
- OWASP Top 10 2025 official labels; verify against official site for future versions. Use RFCs, standards and official security documentation. Distinguish protocol requirements, simplified models and recommendations; avoid claiming a full implementation.
- No actual tokens, access credentials, company code or live-target exercises. Use fictional .example domains, toy local simulations and publicly known demo keys only, never implement production auth from this code. Distinguish decoding versus verification; access tokens versus ID tokens; authentication versus authorization.
- Source code is static ESM JS/CSS/HTML. No dependencies for runtime, npm test uses Node built-in tests. Prefer data-driven additions in src/labs.mjs; keep Web Crypto demonstrations in src/crypto.mjs. UI is in src/app.mjs and src/styles.css.
- Ensure keyboard navigation, focus visibility, responsive layout, meaningful status text, no color-only indication, no real secrets.
- Verify on localhost using browser, then npm test. Add regression test for each logic change.
- Never connect to company or real target systems. Use local fictional demonstrations and review changes before publishing.
- Current release: 32 labs; all 10 OWASP 2025 risks; six fictional modern security decision workbenches, two practical Web Crypto workbenches for hashes and fictional JWT; local progress tracking. Further topic depth and React migration optional, only after review.

- Visual preference: charcoal black dark mode with warm yellow/amber accents, no mint/green theme. Preserve red/worded negative state and clear status text.
