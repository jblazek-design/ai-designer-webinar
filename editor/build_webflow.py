#!/usr/bin/env python3
"""Builds the Webflow version of the SVG point editor from index.html.

Output: <repo>/editor/editor.js (one script that mounts the editor in a shadow root),
plus the libraries and default fonts next to it. Run: python3 build_webflow.py <repo dir>
"""
import json, re, shutil, sys, pathlib

SRC = pathlib.Path(__file__).with_name('index.html')
REPO = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ai-designer-webinar')
OUT = REPO / 'editor'

html = SRC.read_text()
body = html[html.index('<body>') + 6: html.index('<script src="opentype.min.js">')]
markup = re.sub(r'<style>.*?</style>', '', body, flags=re.S).strip()
main = html[html.rindex('<script>') + 8: html.rindex('</script>')]

def sub(text, a, b, count=1):
    n = text.count(a)
    if n != count:
        raise SystemExit(f'expected {count}x, found {n}x: {a[:70]}')
    return text.replace(a, b)

# markup: brand header, lime download as the main action
markup = sub(markup, '<h1>Editor bodů SVG</h1>', '<img class="logo" src="__ASSETS__logo-ai.svg" alt="AI Designer"><span class="ttl">Editor bodů</span>')
undo_grp = markup[markup.index('<div class="grp">\n<button id="pe-undo"'):]
undo_grp = undo_grp[:undo_grp.index('</div>')+6]
zoom_grp = markup[markup.index('<div class="grp">\n<button id="pe-zo"'):]
zoom_grp = zoom_grp[:zoom_grp.index('</div>')+6]
markup = markup.replace(undo_grp, '').replace(zoom_grp, '')
fbar = '<div class="fbar">' + undo_grp.replace('class="grp"', 'class="fg"') + '<i class="sep"></i>' + zoom_grp.replace('class="grp"', 'class="fg"') + '</div>'
markup = sub(markup, '<svg id="pe-ov" aria-hidden="true"></svg>', '<svg id="pe-ov" aria-hidden="true"></svg>' + fbar)
markup = sub(markup, '<button id="pe-copy" class="pri">Kopírovat SVG</button>', '<button id="pe-copy">Kopírovat SVG</button>')
markup = sub(markup, '<button id="pe-dl" hidden>Stáhnout SVG</button>', '<button id="pe-dl" class="cta">Stáhnout SVG</button>')

# script: shadow root lookups, own storage key, fonts next to the script, native download
main = sub(main, "const $=id=>document.getElementById(id);", "const $=id=>SR.getElementById(id);\nconst T=e=>(e.composedPath&&e.composedPath()[0])||e.target;")
main = sub(main, "KEY='pe-svg-v1'", "KEY='aid-editor-v1'")
main = sub(main, '(stage.clientHeight-112-nh)', '(stage.clientHeight-148-nh)')
main = sub(main, "url:'fonts/sg.woff'", "url:BASE+'fonts/sg.woff'")
main = sub(main, "url:'fonts/is.woff'", "url:BASE+'fonts/is.woff'")
main = sub(main, "document.querySelectorAll('#pe-list button')", "SR.querySelectorAll('#pe-list button')")
main = main.replace('document.activeElement', 'SR.activeElement')
main = sub(main, "if(e.target.closest&&e.target.closest('textarea,input,select,dialog'))return;",
           "const tg=T(e);if(tg.closest&&tg.closest('textarea,input,select,dialog'))return;")
main = sub(main, "!e.target.closest('button,summary')", "!(tg.closest&&tg.closest('button,summary'))")
main = sub(main, "if(e.target.closest&&e.target.closest('textarea,input'))return;",
           "{const tg=T(e);if(tg.closest&&tg.closest('textarea,input'))return;}")
main = sub(main, "if(typeof opentype==='undefined'){toast(",
           "if(typeof opentype==='undefined'){try{await LIB['opentype.min.js'];}catch(e){}}if(typeof opentype==='undefined'){toast(", count=2)
main = sub(main, "$('pe-dl').onclick=async()=>{\n  if(!dl||!svg)return;",
           "function nativeDl(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svgStr()],{type:'image/svg+xml'}));a.download=(name||'obrazek')+'.svg';SR.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);toast('SVG se stahuje.');}\n$('pe-dl').onclick=async()=>{\n  if(!svg)return;\n  if(!dl){nativeDl();return;}")
main = sub(main, "$('pe-dl').hidden=false;$('pe-dl').classList.add('pri');$('pe-copy').classList.remove('pri');", "")

CSS = r'''
:host{all:initial;position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;box-sizing:border-box;background:#fff;color:#1d1d1d;font:500 15px/1.5 AIDHead,"Plus Jakarta Sans",Inter,system-ui,sans-serif;letter-spacing:-.04em;color-scheme:light;-webkit-font-smoothing:antialiased;
--mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;--ink:#1d1d1d;--mute:rgba(29,29,29,.62);--tile:#f2f2f2;--line:#e6e6e6;--panel:#fff;--hover:#e9e9e9;--acc:#3367ce;--accbg:#cfe0f5;--lime:#d5ff2c;--err:#c4161c;--gd:#e0249a;--warn:#ff7a00;--chk:#efefef;--paper:#fff;--bg:#f2f2f2;--stage:#f4f4f4;--hair:rgba(29,29,29,.12)}
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
button{font:inherit;font-size:14px;letter-spacing:-.03em;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:99px;height:40px;padding:0 14px;cursor:pointer;white-space:nowrap;transition:background .2s,filter .2s,transform .15s}
button:hover:not(:disabled){background:var(--tile)}
button:active:not(:disabled){transform:translateY(1px)}
button:disabled{opacity:.4;cursor:default}
:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
.mut{color:var(--mute)}
kbd{font:400 12px var(--mono);letter-spacing:0;padding:1px 6px;border-radius:4px;background:var(--tile)}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}

header{position:relative;flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:12px 16px;background:#fff;border-bottom:1px solid var(--hair)}
.logo{display:block;height:30px;width:auto;filter:brightness(0) opacity(.88)}
.ttl{font-size:14px;color:var(--mute);margin-right:8px;padding-left:12px;border-left:1px solid var(--hair);line-height:24px}
.grp{display:flex;align-items:center;gap:4px}
.end{margin-left:auto}
.seg{display:flex;gap:2px;padding:3px;border-radius:99px;border:1px solid var(--hair)}
.seg button{border:0;background:transparent;color:var(--mute);height:32px;padding:0 14px}
.seg button:hover:not(:disabled){background:var(--tile);color:var(--ink)}
.seg button[aria-pressed=true]{background:var(--ink);color:#fff}
.cta,header .grp button.cta{background:var(--lime);color:#1c1c1e;border:0;padding:0 24px;box-shadow:inset 0 8px 8px rgba(255,255,255,.16),inset 0 1px 2px rgba(255,255,255,.5),inset 0 -1px 2px rgba(110,140,0,.55),0 1px 2px rgba(80,100,0,.18)}
.cta:hover:not(:disabled),header .grp button.cta:hover:not(:disabled){background:var(--lime);filter:brightness(.97)}
.pri{background:var(--ink);color:#fff;border-color:var(--ink)}
.pri:hover:not(:disabled){background:#000}
#pe-zl{min-width:64px}
.fbar{position:absolute;z-index:5;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:3px;border-radius:99px;background:#fff;border:1px solid var(--hair);box-shadow:0 8px 24px -12px rgba(20,30,50,.18)}
.fg{display:flex;gap:2px}
.fbar button{height:34px;padding:0 14px;border:0;background:transparent;color:var(--ink)}
.fbar button:hover:not(:disabled){background:var(--tile)}
.fbar .sep{width:1px;height:20px;background:var(--hair);margin:0 4px}

main{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 340px;min-height:0;user-select:none;-webkit-user-select:none}
#pe-wrap{position:relative;overflow:hidden;background:var(--stage)}
#pe-stage{position:absolute;inset:0;overflow:auto}
#pe-pad{display:grid;place-items:center;min-width:100%;min-height:100%;width:max-content;height:max-content;padding:56px 56px 92px}
#pe-wrap.note #pe-pad{padding-top:104px}
#pe-paper{position:relative;isolation:isolate;overflow:hidden;background:var(--paper) conic-gradient(var(--chk) 25%,transparent 0 50%,var(--chk) 0 75%,transparent 0) 0 0/16px 16px;box-shadow:0 1px 2px rgba(20,30,50,.04),0 16px 40px -18px rgba(20,30,50,.16);touch-action:none}
#pe-paper>svg{position:relative;z-index:1;display:block;width:100%!important;height:100%!important}
#pe-under{position:absolute;z-index:0;pointer-events:none;max-width:none}
#pe-paper :is(path,rect,circle,ellipse,line,polyline,polygon){cursor:pointer}
#pe-wrap.penm #pe-paper,#pe-wrap.penm #pe-paper *{cursor:crosshair}
#pe-wrap.pan,#pe-wrap.pan *{cursor:grab!important}
#pe-ov{position:absolute;z-index:3;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
#pe-ov .ol{fill:none;stroke:var(--acc);stroke-width:1.5;vector-effect:non-scaling-stroke}
#pe-ov .hov{fill:none;stroke:var(--acc);stroke-width:1;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
#pe-ov .hl{stroke:var(--acc);stroke-width:1}
#pe-ov [data-k]{pointer-events:all;cursor:move;touch-action:none}
#pe-ov.pen [data-k]{pointer-events:none}
#pe-ov .hit{fill:transparent}
#pe-ov .h{fill:#fff;stroke:var(--acc);stroke-width:1.5}
#pe-ov .a{fill:#fff;stroke:var(--acc);stroke-width:1.5}
#pe-ov .on .a{fill:var(--acc)}
#pe-ov .grid{fill:none;stroke:var(--acc);stroke-opacity:.18;stroke-width:1}
#pe-ov .gl{stroke:var(--gd);stroke-width:1}
#pe-ov .hitl{stroke:transparent;stroke-width:12}
#pe-ov .gd.v{cursor:col-resize}#pe-ov .gd.h{cursor:row-resize}
#pe-ov .tp{stroke:var(--acc);stroke-width:1;vector-effect:non-scaling-stroke}
#pe-ov .kl{stroke:var(--gd);stroke-width:2}
#pe-ov .pp{fill:none;stroke:var(--acc);stroke-width:1.5;vector-effect:non-scaling-stroke}
#pe-ov .pa{fill:#fff;stroke:var(--acc);stroke-width:1.5}
#pe-ov .pa.first{fill:var(--acc)}
#pe-ov .padd{fill:var(--acc)}
#pe-ov .paddp{stroke:#fff;stroke-width:2}
#pe-ov .cm{fill:none;stroke:var(--warn);stroke-width:2.5}
#pe-ov .cs{fill:none;stroke:var(--warn);stroke-width:2}
#pe-ov .ck{fill:none;stroke:#e5243b;stroke-width:2}
#pe-note{position:absolute;left:16px;top:16px;right:16px;max-width:520px;margin:0;padding:10px 14px;background:#fff;border:1px solid var(--hair);border-radius:8px;font-size:14px;color:var(--mute)}
#pe-wrap.drop::after{content:"Pusť SVG sem";position:absolute;inset:16px;display:grid;place-items:center;border:2px dashed var(--acc);border-radius:12px;background:rgba(242,242,242,.88);font-size:20px;color:var(--ink);pointer-events:none}

aside{background:#fff;border-left:1px solid var(--hair);overflow:auto;padding:18px 20px 24px}
aside h2{margin:0 0 4px;font-size:16px;font-weight:500}
aside p{margin:0}
.sm{font-size:14px}
.top{padding-bottom:16px}
details{border-top:1px solid var(--hair)}
summary{list-style:none;display:flex;align-items:center;justify-content:space-between;min-height:52px;font-size:16px;cursor:pointer}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-size:20px;color:var(--mute)}
details[open]>summary::after{content:"−"}
details>:not(summary){margin-bottom:12px}
details[open]{padding-bottom:8px}
.row{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.chk{display:flex;align-items:center;gap:10px;min-height:40px;cursor:pointer;font-size:14px}
.chk input{width:18px;height:18px;accent-color:var(--acc);margin:0;flex:none}
.fld{display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--mute)}
.fld b{color:var(--ink);font-weight:500}
.fld input[type=range]{width:100%;accent-color:var(--acc);height:28px;margin:0}
input[type=text],input[type=number],select{font:inherit;font-size:16px;letter-spacing:-.02em;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:8px;height:44px;padding:0 12px;width:100%}
.clr{display:flex;align-items:center;gap:8px;font-size:14px}
input[type=color]{width:40px;height:40px;padding:4px;border:1px solid var(--hair);border-radius:99px;background:#fff;cursor:pointer}
input[type=color]::-webkit-color-swatch-wrapper{padding:0}
input[type=color]::-webkit-color-swatch{border:0;border-radius:99px}
input[type=color]::-moz-color-swatch{border:0;border-radius:99px}
input[type=color]:disabled{opacity:.4;cursor:default}
textarea{width:100%;font:400 13px/1.55 var(--mono);letter-spacing:0;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:8px;padding:10px 12px;resize:vertical;user-select:text;-webkit-user-select:text}
textarea:disabled{opacity:.6}
textarea.bad{box-shadow:inset 0 0 0 1px var(--err)}
@media(pointer:coarse){textarea{font-size:16px}}
.err{color:var(--err);font-size:14px}
.pairs{display:flex;flex-wrap:wrap;gap:4px}
.pairs button{height:32px;padding:0 10px;border:0;border-radius:4px;background:var(--accbg);color:var(--acc);font:400 13px var(--mono);letter-spacing:0}
.pairs button:hover:not(:disabled){background:#bcd3f0}
.pairs button.cur{background:var(--acc);color:#fff}
.pairs i{font-style:normal;opacity:.7;margin-left:6px}
.legend{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:14px}
.legend li{display:flex;align-items:center;gap:10px}
.lg{width:14px;height:14px;flex:none;display:inline-block}
.lg.miss{background:linear-gradient(45deg,transparent 42%,var(--warn) 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,var(--warn) 42% 58%,transparent 58%)}
.lg.slant{border:2px solid var(--warn);border-radius:50%}
.lg.kink{border:2px solid #e5243b;border-radius:50%}
#pe-cres{margin-top:8px}
.sz{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;padding:12px;border-radius:8px;margin-top:8px}
.sz.lt{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}.sz.dk{background:#1d1d1d}
.sz img{display:block;width:auto;max-width:100%}
#pe-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;max-height:248px;overflow:auto}
#pe-list button{width:100%;text-align:start;background:transparent;border:0;border-radius:8px;padding:0 10px;overflow:hidden;text-overflow:ellipsis}
#pe-list button:hover{background:var(--tile)}
#pe-list button.cur{background:var(--accbg);color:var(--acc)}
.keys{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px 12px;margin:0;font-size:14px}
.keys dd{margin:0;color:var(--mute)}

#pe-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:calc(100% - 32px);padding:10px 18px;border-radius:99px;background:#1d1d1d;color:#fff;font-size:14px;opacity:0;pointer-events:none;transition:opacity .15s;z-index:10}
#pe-toast.on{opacity:1}
dialog{border:0;padding:24px;background:#f7f7f7;border-radius:22px;box-shadow:0 30px 80px rgba(29,29,29,.1);color:var(--ink);font:inherit;width:min(640px,calc(100% - 32px))}
dialog::backdrop{background:rgba(244,244,244,.62);backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px)}
dialog h2{margin:0 0 4px;font-size:20px;font-weight:500}
dialog p{margin:0 0 12px}
dialog textarea{background:#fff}
@media(max-width:820px){:host{display:block;overflow:auto}main{display:block}#pe-wrap{height:62vh}aside{border-left:0;border-top:1px solid var(--hair)}.end{margin-left:0}}
'''

FONTS = r'''@font-face{font-family:AIDHead;font-display:swap;src:url(__ASSETS__fonts/aidhead.woff2) format("woff2"),local("PP Pangram Sans Semibold");font-weight:400 700;font-style:normal}
@font-face{font-family:"Plus Jakarta Sans";font-display:swap;font-weight:500;src:url(__ASSETS__fonts/jak5-l.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Plus Jakarta Sans";font-display:swap;font-weight:500;src:url(__ASSETS__fonts/jak5-x.woff2) format("woff2");unicode-range:U+0100-017F}
@font-face{font-family:"IBM Plex Mono";font-display:swap;font-weight:400;src:url(__ASSETS__fonts/plex-l.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"IBM Plex Mono";font-display:swap;font-weight:400;src:url(__ASSETS__fonts/plex-x.woff2) format("woff2");unicode-range:U+0100-017F}
'''

HASH = 'c92b3631ac91e27e5df535c19f343eb280e578c696325a6b7ff57ca4b82b32c1'  # SHA-256 of the access word (lowercase); change it to change the password
GATE = '<div class="gate"><form class="gcard" id="g-f"><img class="glogo" src="__ASSETS__logo-ai.svg" alt="AI Designer"><h1>Editor bodů</h1><p class="mut">Nástroj pro studenty programu AI Designer. Zadej heslo z lekce.</p><input type="password" id="g-p" autocomplete="off" placeholder="Heslo" aria-label="Heslo" required><p class="err" id="g-e" hidden>Tohle heslo nesedí, zkus to znovu.</p><button class="cta" type="submit">Vstoupit</button></form></div>'
GCSS = r"""
.gate{position:absolute;inset:0;display:grid;place-items:center;padding:16px;background:#fff}
.gcard{width:min(400px,100%);display:flex;flex-direction:column;gap:12px;padding:32px;border:1px solid var(--hair);border-radius:16px}
.glogo{display:block;height:40px;width:auto;align-self:flex-start;filter:brightness(0) opacity(.88);margin-bottom:8px}
.gcard h1{margin:0;font-size:24px;line-height:32px;font-weight:500}
.gcard p{margin:0;font-size:15px}
.gcard input{font:inherit;font-size:16px;letter-spacing:-.02em;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:8px;height:48px;padding:0 14px;width:100%;margin-top:8px}
.gcard input:focus{outline:2px solid #2563eb;outline-offset:1px}
.gcard .cta{height:48px;font-size:16px;width:100%}
"""

WRAP = '''/* AI Designer · Editor bodů SVG. Generováno z build_webflow.py, needitovat ručně. */
(function(){
if(window.__aidEditor)return;window.__aidEditor=1;
var SRC=(document.currentScript&&document.currentScript.src)||'https://jblazek-design.github.io/ai-designer-webinar/editor/editor.js';
var BASE=SRC.replace(/[?#].*$/,'').replace(/[^/]*$/,''),ASSETS=new URL('../assets/',BASE).href;
var fill=function(s){return s.split('__ASSETS__').join(ASSETS);};
var fs=document.createElement('style');fs.textContent=fill(%(fonts)s);document.head.appendChild(fs);
var LIB={};
['opentype.min.js','paper-core.min.js'].forEach(function(f){LIB[f]=new Promise(function(ok,no){var s=document.createElement('script');s.src=BASE+f;s.onload=ok;s.onerror=no;document.head.appendChild(s);});LIB[f].catch(function(){});});
function start(){
var host=document.createElement('div');host.id='aid-editor';document.body.appendChild(host);
if(innerWidth>820)document.documentElement.style.overflow='hidden';
var SR=host.attachShadow({mode:'open'}),CSS=fill(%(css)s),HASH='__HASH__';
var ok=false;try{ok=localStorage.getItem('aid-editor-ok')===HASH;}catch(e){}
if(ok)run();else gate();
function gate(){
SR.innerHTML='<style>'+CSS+fill(%(gcss)s)+'</style>'+fill(%(gate)s);
var f=SR.getElementById('g-f'),p=SR.getElementById('g-p'),er=SR.getElementById('g-e');
setTimeout(function(){p.focus();},50);
f.addEventListener('submit',function(e){e.preventDefault();
crypto.subtle.digest('SHA-256',new TextEncoder().encode(p.value.trim().toLowerCase())).then(function(b){
var h=Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0');}).join('');
if(h===HASH){try{localStorage.setItem('aid-editor-ok',HASH);}catch(e){}run();}
else{er.hidden=false;p.select();}
});});
}
function run(){
SR.innerHTML='<style>'+CSS+'</style>'+fill(%(markup)s);
%(main)s
}
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
'''

js = WRAP.replace('__HASH__', HASH) % {'fonts': json.dumps(FONTS, ensure_ascii=False), 'css': json.dumps(CSS, ensure_ascii=False), 'gcss': json.dumps(GCSS, ensure_ascii=False), 'gate': json.dumps(GATE, ensure_ascii=False),
             'markup': json.dumps(markup, ensure_ascii=False), 'main': main}
OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'fonts').mkdir(exist_ok=True)
(OUT / 'editor.js').write_text(js)
here = SRC.parent
for f in ['opentype.min.js', 'paper-core.min.js']:
    shutil.copy(here / f, OUT / f)
for f in ['sg.woff', 'is.woff']:
    shutil.copy(here / 'fonts' / f, OUT / 'fonts' / f)
print('built', OUT / 'editor.js', len(js), 'chars')
