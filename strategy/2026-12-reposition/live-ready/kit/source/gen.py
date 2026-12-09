#!/usr/bin/env python3
"""Kortex launch-kit images: HTML+SVG -> PNG via the isolated headless shell only.
Motif: messy work streams in from the left, converges through a checkpoint lens, leaves as one clean amber line.
No stock, no AI imagery. Real logo files from public/brand. Fonts: Geist / Geist Mono (local woff2)."""
import math, os, random, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "out")
os.makedirs(OUT, exist_ok=True)
import tempfile
TMP = tempfile.mkdtemp(prefix="kortex-kit-")  # HTML lives outside the kit; the OS clears it
SHELL = os.path.expanduser("~/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell")
assert "Google Chrome.app" not in SHELL

BG, BG2, INK, INK2, AMBER, LINE = "#1C1D1F", "#232528", "#E8E6E1", "#A8A7A3", "#F0A020", "#33353A"

def svg_inner(name):
    s = open(os.path.join(HERE, name)).read()
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    return s.strip()

MARK = svg_inner("kortex-mark-amber.svg")
LOCKUP = svg_inner("kortex-lockup-horizontal-field.svg")  # amber mark + light wordmark

def sized(svg, w=None, h=None):
    svg = re.sub(r'\swidth="[^"]*"', "", svg, count=1)
    svg = re.sub(r'\sheight="[^"]*"', "", svg, count=1)
    attrs = (f' width="{w}"' if w else "") + (f' height="{h}"' if h else "")
    return svg.replace("<svg ", f"<svg{attrs} ", 1)

def flow(W, H, fx, fy, x0=0, r=None, streams=14, spread=None, seed=7, exit_to=None, out_y=None, dots=True, lens_label=True, label="CHECKPOINT"):
    """Streams of dots from the left edge (x0) converge on a lens at (fx,fy); one clean line exits to exit_to."""
    rnd = random.Random(seed)
    r = r or H * 0.09
    spread = spread if spread is not None else H * 0.9
    out_y = fy if out_y is None else out_y
    exit_to = exit_to if exit_to is not None else W
    parts = []
    for i in range(streams):
        t = (i + 0.5) / streams
        y0 = fy - spread / 2 + spread * t + rnd.uniform(-spread * 0.03, spread * 0.03)
        cx = x0 + (fx - x0) * rnd.uniform(0.45, 0.7)
        cy = y0 + (fy - y0) * rnd.uniform(0.0, 0.25)
        n = rnd.randint(26, 40)
        # faint guide line
        parts.append(f'<path d="M{x0:.1f},{y0:.1f} Q{cx:.1f},{cy:.1f} {fx - r:.1f},{fy:.1f}" fill="none" stroke="{AMBER}" stroke-opacity="0.07" stroke-width="1"/>')
        if dots:
            for k in range(n):
                u = (k / n) ** 0.8 * 0.97 + rnd.uniform(0, 0.02)
                px = (1 - u) ** 2 * x0 + 2 * (1 - u) * u * cx + u * u * (fx - r)
                py = (1 - u) ** 2 * y0 + 2 * (1 - u) * u * cy + u * u * fy
                op = 0.12 + 0.75 * u ** 1.6
                rad = 0.8 + 1.5 * u * rnd.uniform(0.6, 1.1)
                parts.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{rad:.2f}" fill="{AMBER}" fill-opacity="{op:.2f}"/>')
    # lens: halo + ring + inner tick
    parts.append(f'<circle cx="{fx}" cy="{fy}" r="{r*2.2:.1f}" fill="url(#halo)"/>')
    parts.append(f'<circle cx="{fx}" cy="{fy}" r="{r:.1f}" fill="{BG}" stroke="{AMBER}" stroke-width="{max(1.5, r*0.06):.1f}"/>')
    parts.append(f'<circle cx="{fx}" cy="{fy}" r="{r*0.72:.1f}" fill="none" stroke="{AMBER}" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 4"/>')
    s = r * 0.42
    parts.append(f'<path d="M{fx - s*0.9:.1f},{fy + s*0.05:.1f} L{fx - s*0.2:.1f},{fy + s*0.7:.1f} L{fx + s*1.0:.1f},{fy - s*0.6:.1f}" fill="none" stroke="{AMBER}" stroke-width="{max(2, r*0.11):.1f}" stroke-linecap="round" stroke-linejoin="round"/>')
    # exit: one clean line
    if exit_to > fx + r + 4:
        parts.append(f'<path d="M{fx + r:.1f},{fy:.1f} L{exit_to:.1f},{fy:.1f}" fill="none" stroke="{AMBER}" stroke-width="{max(2, r*0.07):.1f}" stroke-linecap="round"/>')
        parts.append(f'<circle cx="{exit_to:.1f}" cy="{fy:.1f}" r="{max(3, r*0.1):.1f}" fill="{AMBER}"/>')
    if lens_label:
        fs = max(10, r * 0.28)
        parts.append(f'<text x="{fx}" y="{fy + r + fs*1.9:.1f}" text-anchor="middle" font-family="Geist Mono" font-size="{fs:.1f}" letter-spacing="{fs*0.16:.1f}" fill="{INK2}">{label}</text>')
    defs = f'<defs><radialGradient id="halo"><stop offset="0" stop-color="{AMBER}" stop-opacity="0.22"/><stop offset="1" stop-color="{AMBER}" stop-opacity="0"/></radialGradient></defs>'
    return f'<svg class="flow" width="{W}" height="{H}" viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg">{defs}{"".join(parts)}</svg>'

BASE_CSS = f"""
@font-face{{font-family:'Geist';src:url('file://{HERE}/fonts/geist.woff2') format('woff2');font-weight:100 900}}
@font-face{{font-family:'Geist Mono';src:url('file://{HERE}/fonts/geistmono.woff2') format('woff2');font-weight:100 900}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{background:{BG};color:{INK};font-family:'Geist',system-ui,sans-serif;-webkit-font-smoothing:antialiased}}
.c{{position:relative;overflow:hidden;background:{BG}}}
.flow{{position:absolute;left:0;top:0}}
.grid{{position:absolute;inset:0;background-image:linear-gradient({LINE}55 1px,transparent 1px),linear-gradient(90deg,{LINE}55 1px,transparent 1px);background-size:48px 48px;opacity:.35}}
.mono{{font-family:'Geist Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:{INK2}}}
.amber{{color:{AMBER}}}
h1{{font-weight:600;letter-spacing:-.03em;line-height:1.04}}
.safe{{position:absolute;outline:2px dashed #ff3b3b;outline-offset:-2px;pointer-events:none}}
"""

def page(W, H, body, extra_css=""):
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>{BASE_CSS}{extra_css}
body{{width:{W}px;height:{H}px}} .c{{width:{W}px;height:{H}px}}</style></head><body><div class="c">{body}</div></body></html>"""

def render(name, W, H, body, extra_css="", guides=None):
    variants = [(name, body)]
    if guides:
        variants.append((name + "__safe-area-guide", body + "".join(f'<div class="safe" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px"></div>' for x, y, w, h in guides)))
    for nm, b in variants:
        html = os.path.join(TMP, f"_{nm}.html")
        open(html, "w").write(page(W, H, b, extra_css))
        png = os.path.join(OUT, f"{nm}.png")
        subprocess.run([SHELL, "--headless", "--use-mock-keychain", "--password-store=basic", "--hide-scrollbars",
                        f"--window-size={W},{H}", "--virtual-time-budget=3000", "--force-device-scale-factor=1", "--allow-file-access-from-files",
                        f"--screenshot={png}", "file://" + html], check=True, capture_output=True)
        print("rendered", nm, W, H)

# ---------- 1. Profile / logo squares (circle-safe) ----------
def avatar(size, name):
    m = int(size * 0.74)  # mark art fills 75% of its box -> ~56% of canvas; corners stay inside a circle crop
    body = f'<div style="position:absolute;inset:0;display:grid;place-items:center">{sized(MARK, m, m)}</div>'
    render(name, size, size, body)

avatar(800, "profile-mark-800")
avatar(400, "linkedin-company-logo-400")
avatar(400, "x-avatar-400")
avatar(320, "instagram-avatar-320")
avatar(640, "whatsapp-facebook-avatar-640")
avatar(720, "google-business-logo-720")

# circle-crop check sheet (preview only, shows what platforms do to it)
render("_check_circle_crop", 400, 400, f'<div style="position:absolute;inset:0;display:grid;place-items:center">{sized(MARK,296,296)}</div><div style="position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 400px rgba(255,0,0,.35)"></div>')

# ---------- 2. Banners ----------
def lockup(h):
    return sized(LOCKUP, None, h)

# LinkedIn company cover 1128x191. Logo overlaps lower-left (~x 16-180). Keep words right of center.
W, H = 1128, 191
body = (f'<div class="grid"></div>' + flow(W, H, fx=560, fy=96, r=24, streams=12, spread=170, seed=3, exit_to=600, lens_label=False) +
        f'<div style="position:absolute;left:640px;top:44px;width:460px">'
        f'<h1 style="font-size:27px">AI + Automation that knows your business. <span class="amber">Built as a platform you own.</span></h1>'
        f'<p class="mono" style="font-size:11px;margin-top:12px">kortexconsulting.com</p></div>')
render("linkedin-company-cover-1128x191", W, H, body, guides=[(0, 95, 220, 96)])

# LinkedIn personal banner 1584x396. Photo overlaps lower-left (~x 40-420, y 170-396 on desktop; centered on mobile).
W, H = 1584, 396
body = (f'<div class="grid"></div>' + flow(W, H, fx=780, fy=200, r=40, streams=16, spread=360, seed=11, exit_to=850, lens_label=False) +
        f'<div style="position:absolute;left:900px;top:92px;width:620px">'
        f'<p class="mono" style="font-size:14px;margin-bottom:18px">Kortex Consulting</p>'
        f'<h1 style="font-size:40px">Custom AI + Automation platforms, <span class="amber">built around your business and owned by you.</span></h1>'
        f'<p class="mono" style="font-size:13px;margin-top:20px">kortexconsulting.com</p></div>')
render("linkedin-personal-banner-1584x396", W, H, body, guides=[(0, 160, 460, 236), (560, 0, 1024, 396)])

# X header 1500x500. Avatar overlaps lower-left; top/bottom can crop on some screens (keep words in y 80-420).
W, H = 1500, 500
body = (f'<div class="grid"></div>' + flow(W, H, fx=700, fy=250, r=46, streams=18, spread=470, seed=5, exit_to=790) +
        f'<div style="position:absolute;left:830px;top:130px;width:600px">'
        f'<h1 style="font-size:46px">AI + Automation that knows your business. <span class="amber">Built as a platform you own.</span></h1>'
        f'<p class="mono" style="font-size:14px;margin-top:24px">Automation where it works · AI where it earns its place</p></div>')
render("x-header-1500x500", W, H, body, guides=[(0, 300, 380, 200), (0, 80, 1500, 340)])

# Facebook cover 1640x624. Desktop shows full ratio; phones crop the sides to ~1110 wide center. Keep words in the center ~1000x440.
W, H = 1640, 624
body = (f'<div class="grid"></div>' + flow(W, H, fx=520, fy=312, r=56, streams=20, spread=600, seed=9, exit_to=600, lens_label=False) +
        f'<div style="position:absolute;left:640px;top:190px;width:540px">'
        f'<h1 style="font-size:48px;white-space:nowrap">AI + Automation that knows</h1><h1 style="font-size:48px;white-space:nowrap">your business.</h1>'
        f'<h1 class="amber" style="font-size:48px;margin-top:4px;white-space:nowrap">Built as a platform you own.</h1>'
        f'<p class="mono" style="font-size:15px;margin-top:26px">kortexconsulting.com</p></div>')
render("facebook-cover-1640x624", W, H, body, guides=[(265, 92, 1110, 440)])

# ---------- 3. Post templates (3 launch posts) x (1080x1080, 1200x627) ----------
POST_CSS = f"""
.hdr{{position:absolute;display:flex;justify-content:space-between;align-items:center}}
.tag{{display:inline-block;border:1px solid {LINE};border-radius:999px;padding:6px 14px}}
.node{{border:1px solid {LINE};background:{BG2};border-radius:14px;padding:16px 18px}}
.node .k{{font-family:'Geist Mono';font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:{INK2};margin-bottom:8px}}
.node .v{{font-size:21px;line-height:1.3}}
.node.ai{{border-color:#7FC4E866}} .node.ai .k{{color:#7FC4E8}}
.node.cp{{border-color:{AMBER};box-shadow:0 0 0 4px {AMBER}22}} .node.cp .k{{color:{AMBER}}}
.node.out{{background:{AMBER};color:{BG};border-color:{AMBER}}} .node.out .k{{color:{BG}aa}}
.arrow{{font-family:'Geist Mono';color:{AMBER};text-align:center;font-size:22px}}
"""

def header(W, pad):
    return (f'<div class="hdr" style="left:{pad}px;right:{pad}px;top:{pad}px">{lockup(34)}'
            f'<span class="mono" style="font-size:13px">kortexconsulting.com</span></div>')

def footer_label(W, H, pad, text):
    return f'<p class="mono" style="position:absolute;left:{pad}px;bottom:{pad}px;font-size:13px">{text}</p>'

# Post A: the frame + real Hot & Cold check (from the home hero: automation, no AI)
A_H = 'Automation where it works. <span class="amber">AI where it earns its place.</span> You where it matters.'
A_STEPS = [("node", "In", "Job ticket · 2 labor lines"), ("node", "Automation · no AI", "Checks each line has a customer rate"),
           ("node cp", "Checkpoint · a rule", "Missing rate flagged before invoicing"), ("node out", "Outcome", "The office fixes it before the invoice goes out")]
A_LABEL = "Client · Hot &amp; Cold · workflow diagram · sample data"

# Post B: Hot & Cold quote (permitted quote; before-burden numbers are the client's own, not a saving)
B_Q = "“We were running a multimillion dollar business on spreadsheets, which is insane.”"
B_WHO = "COO, Hot &amp; Cold Corporation · union mechanical contractor"
B_AFTER = "Now each job is typed once: field tickets, union payroll and the books in one system they own."

# Post C: finance approvals (built and tested, not yet released)
C_H = 'No one approves <span class="amber">their own request.</span>'
C_STEPS = [("node ai", "AI", "Reads invoices and contracts and takes out the facts"), ("node", "Automation · no AI", "Fixed checks find the gaps. The approval packet assembles itself"),
           ("node cp", "Checkpoint · the approver", "Signs exactly the packet shown. A self-approval is refused and logged"), ("node out", "Outcome", "Each figure your controller signs leads back to its document")]
C_LABEL = "Workflow diagram · sample data · built and tested, not yet released"

def steps_col(steps, gap=12, vfs=21):
    out = []
    for i, (cls, k, v) in enumerate(steps):
        if i: out.append(f'<div class="arrow" style="margin:{gap//2}px 0">↓</div>')
        out.append(f'<div class="{cls}"><div class="k">{k}</div><div class="v" style="font-size:{vfs}px">{v}</div></div>')
    return "".join(out)

def steps_row(steps, vfs=17):
    out = []
    for i, (cls, k, v) in enumerate(steps):
        if i: out.append('<div class="arrow" style="align-self:center;padding:0 6px">→</div>')
        out.append(f'<div class="{cls}" style="flex:1"><div class="k" style="font-size:11px">{k}</div><div class="v" style="font-size:{vfs}px">{v}</div></div>')
    return f'<div style="display:flex;align-items:stretch">{"".join(out)}</div>'

# Square 1080
S = 1080; P = 72
render("post-A-frame-1080x1080", S, S,
       flow(S, S, fx=900, fy=250, r=40, streams=12, spread=300, x0=690, seed=21, exit_to=1080, lens_label=False) + header(S, P) +
       f'<div style="position:absolute;left:{P}px;top:170px;width:640px"><h1 style="font-size:52px">{A_H}</h1></div>'
       f'<div style="position:absolute;left:{P}px;right:{P}px;top:470px">{steps_col(A_STEPS, 8, 22)}</div>' + footer_label(S, S, P, A_LABEL), POST_CSS)
render("post-B-hot-and-cold-1080x1080", S, S,
       flow(S, S, fx=860, fy=880, r=44, streams=14, spread=320, x0=300, seed=4, exit_to=1080, lens_label=False) + header(S, P) +
       f'<div style="position:absolute;left:{P}px;top:200px;width:900px"><p class="mono amber" style="font-size:14px;margin-bottom:28px">Client story · live today</p>'
       f'<h1 style="font-size:60px;line-height:1.08">{B_Q}</h1><p class="mono" style="font-size:15px;margin-top:30px">{B_WHO}</p>'
       f'<p style="font-size:24px;color:{INK2};margin-top:40px;width:640px;line-height:1.4">{B_AFTER}</p></div>' + footer_label(S, S, P, "Read the story · kortexconsulting.com"), POST_CSS)
render("post-C-finance-approvals-1080x1080", S, S,
       flow(S, S, fx=900, fy=250, r=40, streams=12, spread=300, x0=690, seed=31, exit_to=1080, lens_label=False) + header(S, P) +
       f'<div style="position:absolute;left:{P}px;top:180px;width:620px"><p class="mono amber" style="font-size:14px;margin-bottom:22px">Finance &amp; approvals</p><h1 style="font-size:60px">{C_H}</h1></div>'
       f'<div style="position:absolute;left:{P}px;right:{P}px;top:440px">{steps_col(C_STEPS, 6, 21)}</div>' + footer_label(S, S, P, C_LABEL), POST_CSS)

# Landscape 1200x627
W, H = 1200, 627; P = 56
render("post-A-frame-1200x627", W, H,
       flow(W, H, fx=1060, fy=200, r=34, streams=12, spread=240, x0=740, seed=21, exit_to=1200, lens_label=False) + header(W, P) +
       f'<div style="position:absolute;left:{P}px;top:128px;width:680px"><h1 style="font-size:40px">Automation where it works.<br><span class="amber">AI where it earns its place.</span><br>You where it matters.</h1></div>'
       f'<div style="position:absolute;left:{P}px;right:{P}px;top:370px">{steps_row(A_STEPS, 17)}</div>' + footer_label(W, H, P, A_LABEL), POST_CSS)
render("post-B-hot-and-cold-1200x627", W, H,
       flow(W, H, fx=1060, fy=470, r=36, streams=12, spread=240, x0=760, seed=4, exit_to=1200, lens_label=False) + header(W, P) +
       f'<div style="position:absolute;left:{P}px;top:140px;width:900px"><p class="mono amber" style="font-size:13px;margin-bottom:20px">Client story · live today</p>'
       f'<h1 style="font-size:42px;line-height:1.1">“We were running a multimillion<br>dollar business on spreadsheets,<br>which is insane.”</h1><p class="mono" style="font-size:13px;margin-top:22px">{B_WHO}</p>'
       f'<p style="font-size:20px;color:{INK2};margin-top:26px;width:600px;line-height:1.4">{B_AFTER}</p></div>' + footer_label(W, H, P, "Read the story · kortexconsulting.com"), POST_CSS)
render("post-C-finance-approvals-1200x627", W, H,
       flow(W, H, fx=1060, fy=200, r=34, streams=12, spread=240, x0=790, seed=31, exit_to=1200, lens_label=False) + header(W, P) +
       f'<div style="position:absolute;left:{P}px;top:140px;width:820px"><p class="mono amber" style="font-size:13px;margin-bottom:16px">Finance &amp; approvals</p><h1 style="font-size:48px">{C_H}</h1></div>'
       f'<div style="position:absolute;left:{P}px;right:{P}px;top:330px">{steps_row(C_STEPS, 16)}</div>' + footer_label(W, H, P, C_LABEL), POST_CSS)
