"""Chromium regression checks against the local baseline and candidate HTML."""
import os, re
from playwright.sync_api import sync_playwright
URL = "http://127.0.0.1:8783/"
SELECTORS = "#projects .project-card, #contact a"
def count_drawn(page):
    return page.locator(SELECTORS).evaluate_all("""els => els.filter(el => {
      for(let n=el; n; n=n.parentElement) {
        const s = getComputedStyle(n);
        if(s.opacity === "0" || s.display === "none" || s.visibility === "hidden") return false;
      }
      return el.getClientRects().length > 0;
    }).length""")
def rgb(color):
    def linear(n):
        n = int(n) / 255
        return n / 12.92 if n <= 0.04045 else ((n + 0.055) / 1.055) ** 2.4
    return sum(linear(n) * k for n,k in zip(re.findall(r'\d+',color),[.2126,.7152,.0722]))
def ratio(fg,bg):
    a,b = sorted([rgb(fg),rgb(bg)])
    return (b+.05)/(a+.05)
def pair(page, fg, bg):
    return ratio(page.locator(fg).first.evaluate("e=>getComputedStyle(e).color"),
                 page.locator(bg).first.evaluate("e=>getComputedStyle(e).backgroundColor"))
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"), args=["--no-sandbox"])
    def new(width=1440, js=True, reduced="reduce", blocked=False):
        c=browser.new_context(viewport={"width":width,"height":900},java_script_enabled=js,reduced_motion=reduced)
        c.route("https://**/*", lambda req: req.abort())
        if blocked:
            c.add_init_script("""Object.defineProperty(window, 'localStorage', {
              get() { throw new DOMException('Blocked for regression test', 'SecurityError') }
            })""")
        return c.new_page()
    for js, blocked in [(False,False),(True,True)]:
        for width in (360,1440):
            page=new(width,js,blocked=blocked)
            page.goto(URL+"baseline.html#contact")
            assert count_drawn(page)==0
            page.goto(URL+"index.html#contact")
            assert count_drawn(page)==7
            assert page.locator("#contact a[href^='mailto:']").count()==2
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
            toggle=page.get_by_role("button",name="Dark theme")
            if blocked:
                assert toggle.get_attribute("aria-pressed")=="false"
                toggle.click()
                assert page.locator("html").get_attribute("data-theme")=="dark"
                assert toggle.get_attribute("aria-pressed")=="true"
                toggle.click()
                assert toggle.get_attribute("aria-pressed")=="false"
            else:
                assert toggle.count()==0
            print(f"{width}px, {'storage blocked' if blocked else 'JS disabled'}: 0 → 7 drawn project cards and contact links")
            page.context.close()
    for width in (360,1440):
        page=new(width)
        page.goto(URL)
        page.keyboard.press("Tab")
        assert page.evaluate("document.activeElement.className")=="skip-link"
        assert page.locator(".skip-link").evaluate("e=>e.getBoundingClientRect().top")>=0
        assert page.locator(".skip-link").evaluate("e=>getComputedStyle(e).outlineStyle")=="solid"
        page.keyboard.press("Enter")
        assert page.evaluate("document.activeElement.id")=="main"
        page.keyboard.press("Tab")
        assert page.evaluate("document.activeElement.getAttribute('href')")=="#projects"
        page.keyboard.press("Enter")
        assert page.evaluate("location.hash")=="#projects"
        assert page.locator("#projects").evaluate("e=>e.getBoundingClientRect().top")>=64
        page.get_by_role("link",name="Get in touch").click()
        assert page.evaluate("location.hash")=="#contact"
        assert page.locator("#contact h2").evaluate("e=>e.getBoundingClientRect().top")>=64
        assert page.locator(".status-dot").evaluate("e=>getComputedStyle(e).animationName")=="none"
        card=page.locator(".project-card").first
        card.hover()
        assert card.evaluate("e=>getComputedStyle(e).transform")=="none"
        toggle=page.get_by_role("button",name="Dark theme")
        for theme in ("light","dark"):
            assert page.locator("html").get_attribute("data-theme")==theme
            ratios=[pair(page,".proj-year",".project-card"),pair(page,".hero-chip",".hero-chip"),pair(page,".btn-primary",".btn-primary")]
            cta=page.locator(".btn-primary").first
            cta.hover()
            ratios.append(pair(page,".btn-primary",".btn-primary"))
            assert min(ratios)>=4.5, ratios
            print(f"{width}px {theme}: metadata, hero chip, button, hover = " + ", ".join(f"{r:.2f}:1" for r in ratios))
            if theme=="light": toggle.click()
        page.reload()
        assert toggle.get_attribute("aria-pressed")=="true"
        assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
        print(f"{width}px: skip link, visible focus, Projects/Contact offsets, reduced motion and persisted theme passed")
        page.context.close()
    browser.close()
