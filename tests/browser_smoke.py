"""Optional Chromium smoke test: python3 tests/browser_smoke.py (requires Playwright).
Run npm start in another terminal first.
"""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={"width":1440,"height":1050})
    errors=[]
    page.on("pageerror",lambda error: errors.append(str(error)))
    page.goto("http://127.0.0.1:8080")
    page.get_by_role("heading",name="CIA triad",exact=True).wait_for()
    assert page.locator("#nav button").count()==32
    page.locator("#next").click()
    assert "2 / 3" in page.locator("#step-count").inner_text()
    page.locator("#risk").click()
    assert "CONTROL MISSING" in page.locator("#result").inner_text()
    page.get_by_role("button",name="Availability",exact=True).click()
    page.locator("#complete").click()
    assert "1 / 32" in page.locator("#progress-count").inner_text()
    page.reload()
    assert "1 / 32" in page.locator("#progress-count").inner_text()
    page.locator("#filter").fill("jwt")
    page.locator("#nav button[data-id=jwt]").click()
    page.wait_for_function("document.querySelector('#jwt-status')?.textContent.includes('VALID:')")
    for mode,reason in [("tamper","Signature"),("expired","expired"),("audience","audience")]:
        page.locator("#jwt-"+mode).click()
        page.wait_for_function("(reason) => document.querySelector('#jwt-status')?.textContent.includes('REJECTED:') && document.querySelector('#jwt-status')?.textContent.includes(reason)",arg=reason)
    page.locator("#jwt-valid").click()
    page.wait_for_function("document.querySelector('#jwt-status')?.textContent.includes('VALID:')")
    page.locator("#filter").fill("")
    page.locator("#nav button[data-id=crypto]").click()
    page.locator("#hash-input").fill("abc")
    page.wait_for_function("document.querySelector('#hash-output')?.textContent.includes('ba7816bf')")
    page.locator("#nav button[data-id=oauth]").click()
    page.get_by_role("heading",name="OAuth 2.0 + PKCE",exact=True).wait_for()
    page.screenshot(path="/tmp/security-lab-desktop.png",full_page=True)
    for id in ["a01","a05","a10","tls","saml","zero-trust"]:
        page.locator("#nav button[data-id="+id+"]").click()
        assert page.locator("#step-count").inner_text().startswith("1 / ")
    for id in ["pqc","passkeys","fido2","hybrid-tls","workload-identity","ai-security"]:
        page.locator("#nav button[data-id="+id+"]").click()
        page.locator("#modern-workbench").wait_for(state="visible")
        assert page.locator("#modern-workbench [data-case]").count()==3
        for n in range(3):
            page.locator("#modern-workbench [data-case='"+str(n)+"']").click()
            assert page.locator("#modern-workbench [data-case='"+str(n)+"']").get_attribute("aria-pressed")=="true"
            assert page.locator("#modern-status").inner_text()
    page.set_viewport_size({"width":390,"height":844})
    page.locator("#nav button[data-id=oauth]").click()
    page.get_by_role("heading",name="OAuth 2.0 + PKCE",exact=True).wait_for()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.screenshot(path="/tmp/security-lab-mobile.png",full_page=True)
    assert not errors, errors
    browser.close()
print("Browser smoke tests passed (desktop, mobile, JWT, hash, navigation, quiz and local progress).")
