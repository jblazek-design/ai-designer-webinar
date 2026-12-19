/* AI Designer · Editor bodů SVG. Generováno z build_webflow.py, needitovat ručně. */
(function(){
if(window.__aidEditor)return;window.__aidEditor=1;
var SRC=(document.currentScript&&document.currentScript.src)||'https://jblazek-design.github.io/ai-designer-webinar/editor/editor.js';
var BASE=SRC.replace(/[?#].*$/,'').replace(/[^/]*$/,''),ASSETS=new URL('../assets/',BASE).href;
var fill=function(s){return s.split('__ASSETS__').join(ASSETS);};
var fs=document.createElement('style');fs.textContent=fill("@font-face{font-family:AIDHead;font-display:swap;src:url(__ASSETS__fonts/aidhead.woff2) format(\"woff2\"),local(\"PP Pangram Sans Semibold\");font-weight:400 700;font-style:normal}\n@font-face{font-family:\"Plus Jakarta Sans\";font-display:swap;font-weight:500;src:url(__ASSETS__fonts/jak5-l.woff2) format(\"woff2\");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:\"Plus Jakarta Sans\";font-display:swap;font-weight:500;src:url(__ASSETS__fonts/jak5-x.woff2) format(\"woff2\");unicode-range:U+0100-017F}\n@font-face{font-family:\"IBM Plex Mono\";font-display:swap;font-weight:400;src:url(__ASSETS__fonts/plex-l.woff2) format(\"woff2\");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:\"IBM Plex Mono\";font-display:swap;font-weight:400;src:url(__ASSETS__fonts/plex-x.woff2) format(\"woff2\");unicode-range:U+0100-017F}\n");document.head.appendChild(fs);
var LIB={};
['opentype.min.js','paper-core.min.js'].forEach(function(f){LIB[f]=new Promise(function(ok,no){var s=document.createElement('script');s.src=BASE+f;s.onload=ok;s.onerror=no;document.head.appendChild(s);});LIB[f].catch(function(){});});
function start(){
var host=document.createElement('div');host.id='aid-editor';document.body.appendChild(host);
if(innerWidth>820)document.documentElement.style.overflow='hidden';
var SR=host.attachShadow({mode:'open'}),CSS=fill("\n:host{all:initial;position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;box-sizing:border-box;background:#fff;color:#1d1d1d;font:500 15px/1.5 AIDHead,\"Plus Jakarta Sans\",Inter,system-ui,sans-serif;letter-spacing:-.04em;color-scheme:light;-webkit-font-smoothing:antialiased;\n--mono:\"IBM Plex Mono\",ui-monospace,Menlo,monospace;--ink:#1d1d1d;--mute:rgba(29,29,29,.62);--tile:#f2f2f2;--line:#e6e6e6;--panel:#fff;--hover:#e9e9e9;--acc:#3367ce;--accbg:#cfe0f5;--lime:#d5ff2c;--err:#c4161c;--gd:#e0249a;--warn:#ff7a00;--chk:#efefef;--paper:#fff;--bg:#f2f2f2;--stage:#f4f4f4;--hair:rgba(29,29,29,.12)}\n*{box-sizing:border-box;min-width:0}\n[hidden]{display:none!important}\nbutton{font:inherit;font-size:14px;letter-spacing:-.03em;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:99px;height:40px;padding:0 14px;cursor:pointer;white-space:nowrap;transition:background .2s,filter .2s,transform .15s}\nbutton:hover:not(:disabled){background:var(--tile)}\nbutton:active:not(:disabled){transform:translateY(1px)}\nbutton:disabled{opacity:.4;cursor:default}\n:focus-visible{outline:2px solid #2563eb;outline-offset:2px}\n.mut{color:var(--mute)}\nkbd{font:400 12px var(--mono);letter-spacing:0;padding:1px 6px;border-radius:4px;background:var(--tile)}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n\nheader{position:relative;flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:12px 16px;background:#fff;border-bottom:1px solid var(--hair)}\n.logo{display:block;height:30px;width:auto;filter:brightness(0) opacity(.88)}\n.ttl{font-size:14px;color:var(--mute);margin-right:8px;padding-left:12px;border-left:1px solid var(--hair);line-height:24px}\n.grp{display:flex;align-items:center;gap:4px}\n.end{margin-left:auto}\n.seg{display:flex;gap:2px;padding:3px;border-radius:99px;border:1px solid var(--hair)}\n.seg button{border:0;background:transparent;color:var(--mute);height:32px;padding:0 14px}\n.seg button:hover:not(:disabled){background:var(--tile);color:var(--ink)}\n.seg button[aria-pressed=true]{background:var(--ink);color:#fff}\n.cta,header .grp button.cta{background:var(--lime);color:#1c1c1e;border:0;padding:0 24px;box-shadow:inset 0 8px 8px rgba(255,255,255,.16),inset 0 1px 2px rgba(255,255,255,.5),inset 0 -1px 2px rgba(110,140,0,.55),0 1px 2px rgba(80,100,0,.18)}\n.cta:hover:not(:disabled),header .grp button.cta:hover:not(:disabled){background:var(--lime);filter:brightness(.97)}\n.pri{background:var(--ink);color:#fff;border-color:var(--ink)}\n.pri:hover:not(:disabled){background:#000}\n#pe-zl{min-width:64px}\n.fbar{position:absolute;z-index:5;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:3px;border-radius:99px;background:#fff;border:1px solid var(--hair);box-shadow:0 8px 24px -12px rgba(20,30,50,.18)}\n.fg{display:flex;gap:2px}\n.fbar button{height:34px;padding:0 14px;border:0;background:transparent;color:var(--ink)}\n.fbar button:hover:not(:disabled){background:var(--tile)}\n.fbar .sep{width:1px;height:20px;background:var(--hair);margin:0 4px}\n\nmain{flex:1;display:grid;grid-template-columns:minmax(0,1fr) 340px;min-height:0;user-select:none;-webkit-user-select:none}\n#pe-wrap{position:relative;overflow:hidden;background:var(--stage)}\n#pe-stage{position:absolute;inset:0;overflow:auto}\n#pe-pad{display:grid;place-items:center;min-width:100%;min-height:100%;width:max-content;height:max-content;padding:56px 56px 92px}\n#pe-wrap.note #pe-pad{padding-top:104px}\n#pe-paper{position:relative;isolation:isolate;overflow:hidden;background:var(--paper) conic-gradient(var(--chk) 25%,transparent 0 50%,var(--chk) 0 75%,transparent 0) 0 0/16px 16px;box-shadow:0 1px 2px rgba(20,30,50,.04),0 16px 40px -18px rgba(20,30,50,.16);touch-action:none}\n#pe-paper>svg{position:relative;z-index:1;display:block;width:100%!important;height:100%!important}\n#pe-under{position:absolute;z-index:0;pointer-events:none;max-width:none}\n#pe-paper :is(path,rect,circle,ellipse,line,polyline,polygon){cursor:pointer}\n#pe-wrap.penm #pe-paper,#pe-wrap.penm #pe-paper *{cursor:crosshair}\n#pe-wrap.pan,#pe-wrap.pan *{cursor:grab!important}\n#pe-ov{position:absolute;z-index:3;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}\n#pe-ov .ol{fill:none;stroke:var(--acc);stroke-width:1.5;vector-effect:non-scaling-stroke}\n#pe-ov .hov{fill:none;stroke:var(--acc);stroke-width:1;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}\n#pe-ov .hl{stroke:var(--acc);stroke-width:1}\n#pe-ov [data-k]{pointer-events:all;cursor:move;touch-action:none}\n#pe-ov.pen [data-k]{pointer-events:none}\n#pe-ov .hit{fill:transparent}\n#pe-ov .h{fill:#fff;stroke:var(--acc);stroke-width:1.5}\n#pe-ov .a{fill:#fff;stroke:var(--acc);stroke-width:1.5}\n#pe-ov .on .a{fill:var(--acc)}\n#pe-ov .grid{fill:none;stroke:var(--acc);stroke-opacity:.18;stroke-width:1}\n#pe-ov .gl{stroke:var(--gd);stroke-width:1}\n#pe-ov .hitl{stroke:transparent;stroke-width:12}\n#pe-ov .gd.v{cursor:col-resize}#pe-ov .gd.h{cursor:row-resize}\n#pe-ov .tp{stroke:var(--acc);stroke-width:1;vector-effect:non-scaling-stroke}\n#pe-ov .kl{stroke:var(--gd);stroke-width:2}\n#pe-ov .pp{fill:none;stroke:var(--acc);stroke-width:1.5;vector-effect:non-scaling-stroke}\n#pe-ov .pa{fill:#fff;stroke:var(--acc);stroke-width:1.5}\n#pe-ov .pa.first{fill:var(--acc)}\n#pe-ov .padd{fill:var(--acc)}\n#pe-ov .paddp{stroke:#fff;stroke-width:2}\n#pe-ov .cm{fill:none;stroke:var(--warn);stroke-width:2.5}\n#pe-ov .cs{fill:none;stroke:var(--warn);stroke-width:2}\n#pe-ov .ck{fill:none;stroke:#e5243b;stroke-width:2}\n#pe-note{position:absolute;left:16px;top:16px;right:16px;max-width:520px;margin:0;padding:10px 14px;background:#fff;border:1px solid var(--hair);border-radius:8px;font-size:14px;color:var(--mute)}\n#pe-wrap.drop::after{content:\"Pusť SVG sem\";position:absolute;inset:16px;display:grid;place-items:center;border:2px dashed var(--acc);border-radius:12px;background:rgba(242,242,242,.88);font-size:20px;color:var(--ink);pointer-events:none}\n\naside{background:#fff;border-left:1px solid var(--hair);overflow:auto;padding:18px 20px 24px}\naside h2{margin:0 0 4px;font-size:16px;font-weight:500}\naside p{margin:0}\n.sm{font-size:14px}\n.top{padding-bottom:16px}\ndetails{border-top:1px solid var(--hair)}\nsummary{list-style:none;display:flex;align-items:center;justify-content:space-between;min-height:52px;font-size:16px;cursor:pointer}\nsummary::-webkit-details-marker{display:none}\nsummary::after{content:\"+\";font-size:20px;color:var(--mute)}\ndetails[open]>summary::after{content:\"−\"}\ndetails>:not(summary){margin-bottom:12px}\ndetails[open]{padding-bottom:8px}\n.row{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}\n.hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}\n.chk{display:flex;align-items:center;gap:10px;min-height:40px;cursor:pointer;font-size:14px}\n.chk input{width:18px;height:18px;accent-color:var(--acc);margin:0;flex:none}\n.fld{display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--mute)}\n.fld b{color:var(--ink);font-weight:500}\n.fld input[type=range]{width:100%;accent-color:var(--acc);height:28px;margin:0}\ninput[type=text],input[type=number],select{font:inherit;font-size:16px;letter-spacing:-.02em;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:8px;height:44px;padding:0 12px;width:100%}\n.clr{display:flex;align-items:center;gap:8px;font-size:14px}\ninput[type=color]{width:40px;height:40px;padding:4px;border:1px solid var(--hair);border-radius:99px;background:#fff;cursor:pointer}\ninput[type=color]::-webkit-color-swatch-wrapper{padding:0}\ninput[type=color]::-webkit-color-swatch{border:0;border-radius:99px}\ninput[type=color]::-moz-color-swatch{border:0;border-radius:99px}\ninput[type=color]:disabled{opacity:.4;cursor:default}\ntextarea{width:100%;font:400 13px/1.55 var(--mono);letter-spacing:0;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:8px;padding:10px 12px;resize:vertical;user-select:text;-webkit-user-select:text}\ntextarea:disabled{opacity:.6}\ntextarea.bad{box-shadow:inset 0 0 0 1px var(--err)}\n@media(pointer:coarse){textarea{font-size:16px}}\n.err{color:var(--err);font-size:14px}\n.pairs{display:flex;flex-wrap:wrap;gap:4px}\n.pairs button{height:32px;padding:0 10px;border:0;border-radius:4px;background:var(--accbg);color:var(--acc);font:400 13px var(--mono);letter-spacing:0}\n.pairs button:hover:not(:disabled){background:#bcd3f0}\n.pairs button.cur{background:var(--acc);color:#fff}\n.pairs i{font-style:normal;opacity:.7;margin-left:6px}\n.legend{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:14px}\n.legend li{display:flex;align-items:center;gap:10px}\n.lg{width:14px;height:14px;flex:none;display:inline-block}\n.lg.miss{background:linear-gradient(45deg,transparent 42%,var(--warn) 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,var(--warn) 42% 58%,transparent 58%)}\n.lg.slant{border:2px solid var(--warn);border-radius:50%}\n.lg.kink{border:2px solid #e5243b;border-radius:50%}\n#pe-cres{margin-top:8px}\n.sz{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;padding:12px;border-radius:8px;margin-top:8px}\n.sz.lt{background:#fff;box-shadow:inset 0 0 0 1px var(--line)}.sz.dk{background:#1d1d1d}\n.sz img{display:block;width:auto;max-width:100%}\n#pe-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px;max-height:248px;overflow:auto}\n#pe-list button{width:100%;text-align:start;background:transparent;border:0;border-radius:8px;padding:0 10px;overflow:hidden;text-overflow:ellipsis}\n#pe-list button:hover{background:var(--tile)}\n#pe-list button.cur{background:var(--accbg);color:var(--acc)}\n.keys{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px 12px;margin:0;font-size:14px}\n.keys dd{margin:0;color:var(--mute)}\n\n#pe-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);max-width:calc(100% - 32px);padding:10px 18px;border-radius:99px;background:#1d1d1d;color:#fff;font-size:14px;opacity:0;pointer-events:none;transition:opacity .15s;z-index:10}\n#pe-toast.on{opacity:1}\ndialog{border:0;padding:24px;background:#f7f7f7;border-radius:22px;box-shadow:0 30px 80px rgba(29,29,29,.1);color:var(--ink);font:inherit;width:min(640px,calc(100% - 32px))}\ndialog::backdrop{background:rgba(244,244,244,.62);backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px)}\ndialog h2{margin:0 0 4px;font-size:20px;font-weight:500}\ndialog p{margin:0 0 12px}\ndialog textarea{background:#fff}\n@media(max-width:820px){:host{display:block;overflow:auto}main{display:block}#pe-wrap{height:62vh}aside{border-left:0;border-top:1px solid var(--hair)}.end{margin-left:0}}\n"),HASH='c92b3631ac91e27e5df535c19f343eb280e578c696325a6b7ff57ca4b82b32c1';
var ok=false;try{ok=localStorage.getItem('aid-editor-ok')===HASH;}catch(e){}
if(ok)run();else gate();
function gate(){
SR.innerHTML='<style>'+CSS+fill("\n.gate{position:absolute;inset:0;display:grid;place-items:center;padding:16px;background:#fff}\n.gcard{width:min(400px,100%);display:flex;flex-direction:column;gap:12px;padding:32px;border:1px solid var(--hair);border-radius:16px}\n.glogo{display:block;height:40px;width:auto;align-self:flex-start;filter:brightness(0) opacity(.88);margin-bottom:8px}\n.gcard h1{margin:0;font-size:24px;line-height:32px;font-weight:500}\n.gcard p{margin:0;font-size:15px}\n.gcard input{font:inherit;font-size:16px;letter-spacing:-.02em;color:var(--ink);background:#fff;border:1px solid var(--hair);border-radius:8px;height:48px;padding:0 14px;width:100%;margin-top:8px}\n.gcard input:focus{outline:2px solid #2563eb;outline-offset:1px}\n.gcard .cta{height:48px;font-size:16px;width:100%}\n")+'</style>'+fill("<div class=\"gate\"><form class=\"gcard\" id=\"g-f\"><img class=\"glogo\" src=\"__ASSETS__logo-ai.svg\" alt=\"AI Designer\"><h1>Editor bodů</h1><p class=\"mut\">Nástroj pro studenty programu AI Designer. Zadej heslo z lekce.</p><input type=\"password\" id=\"g-p\" autocomplete=\"off\" placeholder=\"Heslo\" aria-label=\"Heslo\" required><p class=\"err\" id=\"g-e\" hidden>Tohle heslo nesedí, zkus to znovu.</p><button class=\"cta\" type=\"submit\">Vstoupit</button></form></div>");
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
SR.innerHTML='<style>'+CSS+'</style>'+fill("<header>\n<img class=\"logo\" src=\"__ASSETS__logo-ai.svg\" alt=\"AI Designer\"><span class=\"ttl\">Editor bodů</span>\n<div class=\"seg\" role=\"group\" aria-label=\"Nástroj\">\n<button id=\"pe-t-sel\" aria-pressed=\"true\" title=\"Výběr a úprava bodů (V)\">Výběr</button>\n<button id=\"pe-t-pen\" aria-pressed=\"false\" title=\"Pero (P)\">Pero</button>\n<button id=\"pe-t-txt\" aria-pressed=\"false\" title=\"Text (T)\">Text</button>\n</div>\n<div class=\"grp\">\n<button id=\"pe-new\">Nové</button>\n<button id=\"pe-open\">Otevřít SVG</button>\n<button id=\"pe-paste\">Vložit kód</button>\n<button id=\"pe-sample\">Ukázka</button>\n<input type=\"file\" id=\"pe-file\" accept=\".svg,image/svg+xml\" hidden>\n</div>\n\n\n<div class=\"grp end\">\n<button id=\"pe-copy\">Kopírovat SVG</button>\n<button id=\"pe-dl\" class=\"cta\">Stáhnout SVG</button>\n</div>\n</header>\n\n\n<main>\n<div id=\"pe-wrap\">\n<div id=\"pe-stage\"><div id=\"pe-pad\"><div id=\"pe-paper\"><img id=\"pe-under\" alt=\"\" hidden></div></div></div>\n<svg id=\"pe-ov\" aria-hidden=\"true\"></svg><div class=\"fbar\"><div class=\"fg\">\n<button id=\"pe-undo\" title=\"Zpět (⌘Z / Ctrl+Z)\" disabled>Zpět</button>\n<button id=\"pe-redo\" title=\"Znovu (⇧⌘Z / Ctrl+Y)\" disabled>Znovu</button>\n</div><i class=\"sep\"></i><div class=\"fg\">\n<button id=\"pe-zo\" aria-label=\"Oddálit\">−</button>\n<button id=\"pe-zl\" title=\"Zobrazit ve 100 %\">100 %</button>\n<button id=\"pe-zi\" aria-label=\"Přiblížit\">+</button>\n<button id=\"pe-fit\" title=\"Přizpůsobit oknu\">Celé</button>\n</div></div>\n<p id=\"pe-note\" hidden>Ukázkové SVG. Přetáhni sem vlastní soubor, otevři ho tlačítkem, vlož kód zkratkou ⌘V / Ctrl+V nebo začni s prázdným plátnem přes Nové.</p>\n</div>\n<aside>\n<section class=\"top\">\n<h2 id=\"pe-sn\">Nic nevybráno</h2>\n<p class=\"mut sm\" id=\"pe-si\">Klikni na tvar v obrázku nebo ho vyber v seznamu prvků.</p>\n<div class=\"row\">\n<button id=\"pe-del\" disabled>Smazat bod</button>\n<button id=\"pe-tog\" disabled>Ostrý / hladký roh</button>\n<button id=\"pe-join\" disabled>Spojit body</button>\n</div>\n<div class=\"row\" id=\"pe-bool\" hidden>\n<button id=\"pe-b-uni\">Sjednotit</button>\n<button id=\"pe-b-sub\">Odečíst</button>\n<button id=\"pe-b-int\">Průnik</button>\n<button id=\"pe-b-exc\">Vyloučit</button>\n</div>\n<div class=\"row\">\n<label class=\"clr\"><input type=\"color\" id=\"pe-fill\" value=\"#111111\" disabled> Výplň</label>\n<button id=\"pe-dels\" disabled>Smazat tvar</button>\n</div>\n<label class=\"chk\"><input type=\"checkbox\" id=\"pe-all\"> Ukázat úchyty u všech bodů</label>\n</section>\n\n<details id=\"pe-sec-txt\"><summary>Text a kerning</summary>\n<label class=\"fld\">Text<input type=\"text\" id=\"pe-tx\" value=\"Tvar\" autocomplete=\"off\" spellcheck=\"false\"></label>\n<div class=\"row\" style=\"margin-top:8px\">\n<label class=\"fld\" style=\"flex:1\">Písmo<select id=\"pe-tf\"><option value=\"sg\">Space Grotesk Bold</option><option value=\"is\">Instrument Serif</option></select></label>\n<label class=\"clr\" style=\"align-self:flex-end\"><input type=\"color\" id=\"pe-tcol\" value=\"#111111\"> Barva</label>\n</div>\n<div class=\"row\" style=\"margin-top:8px\"><button id=\"pe-tfu\">Nahrát vlastní font</button><input type=\"file\" id=\"pe-tff\" accept=\".ttf,.otf,.woff,font/ttf,font/otf,font/woff\" hidden></div>\n<p class=\"mut sm\" style=\"margin-top:4px\">Soubor .ttf, .otf nebo .woff. Zůstane jen v tvém prohlížeči.</p>\n<label class=\"fld\" style=\"margin-top:12px\">Velikost <b id=\"pe-tsv\">30 %</b><input type=\"range\" id=\"pe-ts\" min=\"5\" max=\"90\" value=\"30\"></label>\n<label class=\"fld\">Prostrkání (tracking) <b id=\"pe-ttv\">0</b><input type=\"range\" id=\"pe-tt\" min=\"-150\" max=\"400\" step=\"5\" value=\"0\"></label>\n<p class=\"sm\" style=\"margin:8px 0 6px;font-weight:600\">Kerning dvojic</p>\n<div id=\"pe-pairs\" class=\"pairs\"></div>\n<div id=\"pe-kbox\" hidden>\n<label class=\"fld\" style=\"margin-top:8px\">Dvojice <b id=\"pe-kp\"></b> <b id=\"pe-kv\">0</b><input type=\"range\" id=\"pe-k\" min=\"-300\" max=\"300\" value=\"0\"></label>\n<div class=\"row\" style=\"margin-top:4px\"><button id=\"pe-k0\">Vrátit kerning fontu</button></div>\n</div>\n<div class=\"row\"><button id=\"pe-tins\" class=\"pri\">Převést na křivky</button></div>\n<p class=\"mut sm\" style=\"margin-top:8px\">Náhled posuneš tažením na plátně. Hodnoty jsou v tisícinách velikosti písma, stejně jako v Illustratoru. U převodu cizích fontů na křivky v logu zkontroluj licenci, fonty z Google Fonts jsou v pořádku.</p>\n</details>\n\n<details id=\"pe-sec-und\"><summary>Podklad pro obkreslení</summary>\n<p class=\"mut sm\">Vyfoť skicu z papíru, nahraj ji a obkresli perem.</p>\n<div class=\"row\"><button id=\"pe-uup\">Nahrát obrázek</button><button id=\"pe-urm\" disabled>Odebrat</button><input type=\"file\" id=\"pe-uf\" accept=\"image/png,image/jpeg,image/webp,image/gif\" hidden></div>\n<label class=\"fld\" style=\"margin-top:12px\">Průhlednost<input type=\"range\" id=\"pe-uo\" min=\"5\" max=\"100\" value=\"40\" disabled></label>\n<label class=\"fld\">Velikost<input type=\"range\" id=\"pe-us\" min=\"20\" max=\"300\" value=\"100\" disabled></label>\n<label class=\"fld\">Posun vodorovně<input type=\"range\" id=\"pe-ux\" min=\"-100\" max=\"100\" value=\"0\" disabled></label>\n<label class=\"fld\">Posun svisle<input type=\"range\" id=\"pe-uy\" min=\"-100\" max=\"100\" value=\"0\" disabled></label>\n<label class=\"chk\"><input type=\"checkbox\" id=\"pe-ut\" disabled> Podklad nad kresbou</label>\n</details>\n\n<details id=\"pe-sec-grid\"><summary>Mřížka a vodítka</summary>\n<label class=\"chk\"><input type=\"checkbox\" id=\"pe-gon\"> Ukázat mřížku</label>\n<label class=\"fld\">Krok mřížky<input type=\"number\" id=\"pe-gs\" min=\"0.5\" step=\"0.5\" value=\"8\"></label>\n<label class=\"chk\" style=\"margin-top:4px\"><input type=\"checkbox\" id=\"pe-gsn\"> Přichytávat k mřížce a vodítkům</label>\n<div class=\"row\"><button id=\"pe-gv\">+ Svislé</button><button id=\"pe-gh\">+ Vodorovné</button><button id=\"pe-gc\">Osy středu</button><button id=\"pe-gx\">Smazat vodítka</button></div>\n<p class=\"mut sm\" style=\"margin-top:8px\">Vodítko posuneš tažením a smažeš tak, že ho vytáhneš mimo plátno.</p>\n</details>\n\n<details id=\"pe-sec-chk\"><summary>Kontrola křivek</summary>\n<label class=\"chk\"><input type=\"checkbox\" id=\"pe-con\"> Zvýraznit problémy na vybrané cestě</label>\n<p id=\"pe-cres\" class=\"sm\" hidden></p>\n<ul class=\"legend\">\n<li><i class=\"lg miss\"></i>Chybí bod v krajní poloze křivky</li>\n<li><i class=\"lg slant\"></i>Hladký bod se šikmými úchyty</li>\n<li><i class=\"lg kink\"></i>Skoro hladký bod se zlomem</li>\n</ul>\n<p class=\"mut sm\" style=\"margin-top:8px\">Body patří na krajní místa tvaru (nahoře, dole, vlevo, vpravo) a jejich úchyty vodorovně nebo svisle. Tvar pak potřebuje méně bodů a křivky jsou plynulejší.</p>\n</details>\n\n<details id=\"pe-sec-size\"><summary>Test malé velikosti</summary>\n<div id=\"pe-sizes\"></div>\n<p class=\"mut sm\" style=\"margin-top:8px\">Výška 16, 32, 64 a 128 px. Logo by mělo fungovat i ve 16 px, třeba jako favicon.</p>\n</details>\n\n<details id=\"pe-sec-code\"><summary>Kód cesty</summary>\n<div class=\"hd\"><span class=\"mut sm\">Atribut d vybrané cesty</span><button id=\"pe-cd\" disabled>Kopírovat</button></div>\n<textarea id=\"pe-d\" rows=\"6\" spellcheck=\"false\" disabled aria-label=\"Atribut d vybrané cesty\" placeholder=\"Tady se ukáže kód vybrané cesty.\"></textarea>\n<p class=\"err\" id=\"pe-de\" hidden>V kódu je chyba, změna se zatím nepoužila.</p>\n</details>\n\n<details open><summary>Prvky</summary>\n<ul id=\"pe-list\"></ul>\n</details>\n\n<details><summary>Ovládání</summary>\n<dl class=\"keys\">\n<dt><kbd>V</kbd> <kbd>P</kbd> <kbd>T</kbd></dt><dd>výběr, pero, text</dd>\n<dt>Klik</dt><dd>vybere tvar nebo bod</dd>\n<dt>Tažení</dt><dd>posune bod, úchyt nebo celý tvar</dd>\n<dt>Shift</dt><dd>při tažení jen vodorovně nebo svisle, při kliku přidá do výběru bod nebo další tvar</dd>\n<dt>Víc tvarů</dt><dd>Shift+klikem je vyber a pak sjednoť, odečti, protni nebo vyluč. Odečítá se od nejspodnějšího tvaru</dd>\n<dt>Spojit body</dt><dd>dva sousední body sloučí do jednoho, oba konce otevřené čáry spojí a tvar uzavře</dd>\n<dt>Alt</dt><dd>při tažení úchytu zruší symetrii</dd>\n<dt>Dvojklik</dt><dd>na obrysu přidá bod, na bodu přepne ostrý a hladký roh</dd>\n<dt>Pero</dt><dd>klik na obrys tvaru přidá bod, který můžeš hned táhnout. Klik do prázdna začne nový tvar: klik udělá ostrý bod, tažení hladký, klik na první bod tvar uzavře, <kbd>Enter</kbd> nebo dvojklik ukončí čáru</dd>\n<dt><kbd>Delete</kbd></dt><dd>smaže vybrané body, bez vybraných bodů celý tvar</dd>\n<dt>Šipky</dt><dd>posun o 1, se Shiftem o 10</dd>\n<dt><kbd>⌘Z</kbd></dt><dd>zpět, <kbd>⇧⌘Z</kbd> znovu</dd>\n<dt>⌘ + kolečko</dt><dd>zoom, mezerník a tažení posouvá plátno</dd>\n</dl>\n<p class=\"mut sm\" style=\"margin-top:12px\">Na Windows místo ⌘ použij Ctrl.</p>\n</details>\n</aside>\n</main>\n\n\n<div id=\"pe-toast\" role=\"status\" aria-live=\"polite\"></div>\n<dialog id=\"pe-dlg\" aria-labelledby=\"pe-dt\">\n<h2 id=\"pe-dt\">Vložit kód SVG</h2>\n<p class=\"mut\" id=\"pe-dn\">Vlož celý kód, který začíná &lt;svg. Funguje i Copy as SVG z Figmy.</p>\n<textarea id=\"pe-dx\" rows=\"12\" spellcheck=\"false\" aria-label=\"Kód SVG\"></textarea>\n<div class=\"row\" style=\"justify-content:flex-end\">\n<button id=\"pe-dc\">Zrušit</button>\n<button id=\"pe-dok\" class=\"pri\">Načíst</button>\n</div>\n</dialog>");

{
const $=id=>SR.getElementById(id);
const T=e=>(e.composedPath&&e.composedPath()[0])||e.target;
const NS='http://www.w3.org/2000/svg', KEY='aid-editor-v1';
const SHAPES='path,rect,circle,ellipse,line,polyline,polygon';
const SKIPS=new Set(['defs','clippath','mask','symbol','marker','pattern']);
const TAG={path:'Cesta',rect:'Obdélník',circle:'Kruh',ellipse:'Elipsa',line:'Čára',polyline:'Lomená čára',polygon:'Mnohoúhelník'};
const GEO=['x','y','width','height','rx','ry','cx','cy','r','x1','y1','x2','y2','points','d'];
const SAMPLE='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 300"><path id="listek" d="M150 250C110 210 100 140 140 90C180 40 250 40 270 50C280 110 260 180 210 220C190 236 170 246 150 250Z" fill="#2f9e44"/><polygon id="hvezda" points="400,62 420,112.5 474.2,115.9 432.3,150.5 445.8,203.1 400,174 354.2,203.1 367.7,150.5 325.8,115.9 380,112.5" fill="#ff6a3d"/><circle id="slunce" cx="60" cy="70" r="36" fill="#ffc21a"/></svg>';
const BLANK='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"></svg>';
const FONTS={sg:{name:'Space Grotesk Bold',url:BASE+'fonts/sg.woff'},is:{name:'Instrument Serif',url:BASE+'fonts/is.woff'}};

const wrap=$('pe-wrap'), stage=$('pe-stage'), paper=$('pe-paper'), ov=$('pe-ov'), dta=$('pe-d'), uimg=$('pe-under');
const coarse=matchMedia('(pointer:coarse)').matches;
const R=coarse?7:4.5, HIT=coarse?20:11;

let svg=null, name='obrazek', isSample=false;
let sel=null, model=[], nodes=[], selA=new Set(), cache=[];
let hoverEl=null, natW=100, natH=100, zoom=1, showAll=false, needFit=true;
let hist=[], fut=[], drag=null, space=false, last={t:0,i:-1}, dl=null;
let tool='sel', pen=null, penAdd=null, chkOn=false, group=[], pp=false;
let grid={on:false,size:8,snap:false}, guides=[];
let und={src:'',w:0,h:0,op:.4,sc:1,x:0,y:0,top:false};
let ts={txt:'Tvar',fk:'sg',pct:30,track:0,kern:{},pair:-1,dx:0,dy:0};
const fonts={};

/* helpers */
const f=v=>{let r=Math.round(v*100)/100;if(Object.is(r,-0))r=0;return String(r);};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const near=(a,b,e=0.01)=>Math.abs(a.x-b.x)<e&&Math.abs(a.y-b.y)<e;
const lerp=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const end=c=>c.c==='C'?c.p[2]:c.p[0];
const pl=(n,a,b,c)=>n===1?a:(n>=2&&n<=4?b:c);
const bez=(a,[b,c,d],t)=>{const u=1-t;return{x:u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*d.x,y:u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*d.y};};
const clampZ=z=>Math.min(64,Math.max(0.05,isFinite(z)&&z>0?z:1));
const inDefs=e=>{for(let p=e.parentElement;p&&p!==svg;p=p.parentElement)if(SKIPS.has(p.localName.toLowerCase()))return true;return false;};
const shapeAt=t=>{const s=t&&t.closest?t.closest(SHAPES):null;return s&&svg&&svg.contains(s)&&!inDefs(s)?s:null;};
const shapes=()=>svg?[...svg.querySelectorAll(SHAPES)].filter(e=>!inDefs(e)):[];
const isSel=n=>n.a.some(p=>selA.has(p));
const label=el=>{const id=el.getAttribute('id'),cl=el.getAttribute('class');return (TAG[el.localName]||el.localName)+(id?' #'+id:cl?' .'+cl.trim().split(/\s+/)[0]:'');};
const VB=()=>{const v=svg&&svg.viewBox.baseVal;return v&&v.width?{x:v.x,y:v.y,w:v.width,h:v.height}:{x:0,y:0,w:natW,h:natH};};
const hex=c=>{const m=/rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c||'');return m?'#'+[m[1],m[2],m[3]].map(v=>(+v).toString(16).padStart(2,'0')).join(''):null;};
let tT;function toast(m){const t=$('pe-toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),3400);}

/* path parsing: everything becomes absolute M, L, C, Z */
function arc(x1,y1,rx,ry,phi,fa,fs,x2,y2){
  const rad=phi*Math.PI/180,co=Math.cos(rad),si=Math.sin(rad);
  const dx=(x1-x2)/2,dy=(y1-y2)/2,xp=co*dx+si*dy,yp=-si*dx+co*dy;
  rx=Math.abs(rx);ry=Math.abs(ry);
  const lam=xp*xp/(rx*rx)+yp*yp/(ry*ry);
  if(lam>1){const s=Math.sqrt(lam);rx*=s;ry*=s;}
  const rx2=rx*rx,ry2=ry*ry;
  let num=rx2*ry2-rx2*yp*yp-ry2*xp*xp;if(num<0)num=0;
  let k=Math.sqrt(num/(rx2*yp*yp+ry2*xp*xp))||0;if(fa===fs)k=-k;
  const cxp=k*rx*yp/ry,cyp=-k*ry*xp/rx;
  const cx=co*cxp-si*cyp+(x1+x2)/2,cy=si*cxp+co*cyp+(y1+y2)/2;
  const ang=(ux,uy,vx,vy)=>Math.atan2(ux*vy-uy*vx,ux*vx+uy*vy);
  const ux=(xp-cxp)/rx,uy=(yp-cyp)/ry,vx=(-xp-cxp)/rx,vy=(-yp-cyp)/ry;
  const th=ang(1,0,ux,uy);let dth=ang(ux,uy,vx,vy);
  if(!fs&&dth>0)dth-=2*Math.PI;else if(fs&&dth<0)dth+=2*Math.PI;
  const n=Math.max(1,Math.ceil(Math.abs(dth)/(Math.PI/2)-1e-9)),d=dth/n,t=4/3*Math.tan(d/4);
  const map=(a,b)=>({x:cx+co*rx*a-si*ry*b,y:cy+si*rx*a+co*ry*b});
  const out=[];
  for(let i=0;i<n;i++){
    const a1=th+i*d,a2=a1+d,c1=Math.cos(a1),s1=Math.sin(a1),c2=Math.cos(a2),s2=Math.sin(a2);
    out.push([map(c1-t*s1,s1+t*c1),map(c2+t*s2,s2-t*c2),map(c2,s2)]);
  }
  return out;
}
function parsePath(s){
  s=s||'';let i=0;const n=s.length,out=[];let cmd=null,cx=0,cy=0,sx=0,sy=0,lc=null,err=false;
  const NR=/[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/y;
  const ws=()=>{while(i<n&&/[\s,]/.test(s[i]))i++;};
  const num=()=>{ws();NR.lastIndex=i;const m=NR.exec(s);if(!m)throw 0;i=NR.lastIndex;return +m[0];};
  const flag=()=>{ws();const c=s[i];if(c!=='0'&&c!=='1')throw 0;i++;return c==='1';};
  const push=c=>{const l=out[out.length-1];if(!l)throw 0;if(l.c==='Z')out.push({c:'M',p:[{x:sx,y:sy}]});out.push(c);};
  try{
    while(true){
      ws();if(i>=n)break;
      if(/[A-Za-z]/.test(s[i])){cmd=s[i++];if(!/[MLHVCSQTAZ]/i.test(cmd))throw 0;}
      else if(!cmd||cmd==='Z'||cmd==='z')throw 0;
      const rel=cmd>='a',C=cmd.toUpperCase(),cur={x:cx,y:cy};
      const P=(x,y)=>rel?{x:cx+x,y:cy+y}:{x,y};
      if(C==='Z'){
        const l=out[out.length-1];if(!l)throw 0;
        if(l.c!=='Z'){if(!near(cur,{x:sx,y:sy}))push({c:'L',p:[{x:sx,y:sy}]});out.push({c:'Z'});}
        cx=sx;cy=sy;lc=null;continue;
      }
      if(C==='M'){const p=P(num(),num());out.push({c:'M',p:[p]});cx=sx=p.x;cy=sy=p.y;lc=null;cmd=rel?'l':'L';continue;}
      if(C==='L'){const p=P(num(),num());push({c:'L',p:[p]});cx=p.x;cy=p.y;lc=null;}
      else if(C==='H'){let x=num();if(rel)x+=cx;push({c:'L',p:[{x,y:cy}]});cx=x;lc=null;}
      else if(C==='V'){let y=num();if(rel)y+=cy;push({c:'L',p:[{x:cx,y}]});cy=y;lc=null;}
      else if(C==='C'||C==='S'){
        const a=C==='C'?P(num(),num()):(lc&&lc.t==='C'?{x:2*cx-lc.x,y:2*cy-lc.y}:{x:cx,y:cy});
        const b=P(num(),num()),p=P(num(),num());
        push({c:'C',p:[a,b,p]});lc={t:'C',x:b.x,y:b.y};cx=p.x;cy=p.y;
      }
      else if(C==='Q'||C==='T'){
        const q=C==='Q'?P(num(),num()):(lc&&lc.t==='Q'?{x:2*cx-lc.x,y:2*cy-lc.y}:{x:cx,y:cy});
        const p=P(num(),num());
        push({c:'C',p:[lerp(cur,q,2/3),lerp(p,q,2/3),p]});lc={t:'Q',x:q.x,y:q.y};cx=p.x;cy=p.y;
      }
      else if(C==='A'){
        const rx=num(),ry=num(),ph=num(),fa=flag(),fs=flag(),p=P(num(),num());
        if(!near(cur,p,1e-9)){
          if(!rx||!ry)push({c:'L',p:[p]});
          else{const segs=arc(cx,cy,rx,ry,ph,fa,fs,p.x,p.y);segs.forEach((g,k)=>push({c:'C',p:[g[0],g[1],k===segs.length-1?p:g[2]]}));}
        }
        lc=null;cx=p.x;cy=p.y;
      }
    }
  }catch(e){err=true;}
  return{cmds:out,err};
}
const ser=cmds=>cmds.map(c=>c.c==='Z'?'Z':c.c+c.p.map(p=>f(p.x)+' '+f(p.y)).join(' ')).join(' ');

/* nodes: anchors with their in/out handles; a closed path's start and end share one node */
function buildNodes(cmds){
  const ns=[];let s=-1,mk=-1;
  cmds.forEach((c,k)=>{
    if(c.c==='M'){ns.push({a:[c.p[0]],in:null,out:null,ci:k,sub:k});s=ns.length-1;mk=k;}
    else if(c.c==='L'||c.c==='C'){const pv=ns[ns.length-1];if(c.c==='C')pv.out=c.p[0];ns.push({a:[end(c)],in:c.c==='C'?c.p[1]:null,out:null,ci:k,sub:mk});}
    else if(c.c==='Z'&&s>=0){const st=ns[s],lt=ns[ns.length-1];if(lt!==st&&near(lt.a[0],st.a[0])){st.a.push(lt.a[0]);st.in=lt.in;st.ci2=lt.ci;ns.pop();}st.closed=true;}
  });
  return ns;
}
function nb(i){
  const n=nodes[i],r=[],same=j=>nodes[j]&&nodes[j].sub===n.sub;
  if(same(i-1))r.push(i-1);else if(n.closed){let j=i;while(same(j+1))j++;if(j!==i)r.push(j);}
  if(same(i+1))r.push(i+1);else{let j=i;while(same(j-1))j--;if(nodes[j].closed&&j!==i)r.push(j);}
  return r;
}

/* shapes to path */
const U={px:1,mm:3.7795,cm:37.795,in:96,pt:4/3,pc:16};
const len=v=>{const m=/^\s*([\d.]+)\s*(px|mm|cm|in|pt|pc)?\s*$/.exec(v||'');return m?+m[1]*(U[m[2]||'px']):NaN;};
function shapeD(el){
  const g=a=>parseFloat(el.getAttribute(a))||0,t=el.localName;
  if(t==='path')return el.getAttribute('d')||'';
  if(t==='rect'){
    const x=g('x'),y=g('y'),w=g('width'),h=g('height');
    let rx=el.hasAttribute('rx')?g('rx'):null,ry=el.hasAttribute('ry')?g('ry'):null;
    if(rx===null)rx=ry===null?0:ry;if(ry===null)ry=rx;
    rx=Math.min(Math.abs(rx),w/2);ry=Math.min(Math.abs(ry),h/2);
    if(!rx||!ry)return`M${x} ${y}H${x+w}V${y+h}H${x}Z`;
    const A=`A${rx} ${ry} 0 0 1 `;
    return`M${x+rx} ${y}H${x+w-rx}${A}${x+w} ${y+ry}V${y+h-ry}${A}${x+w-rx} ${y+h}H${x+rx}${A}${x} ${y+h-ry}V${y+ry}${A}${x+rx} ${y}Z`;
  }
  if(t==='circle'||t==='ellipse'){
    const cx=g('cx'),cy=g('cy'),rx=t==='circle'?g('r'):g('rx'),ry=t==='circle'?g('r'):g('ry');
    return`M${cx-rx} ${cy}A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}A${rx} ${ry} 0 0 1 ${cx-rx} ${cy}Z`;
  }
  if(t==='line')return`M${g('x1')} ${g('y1')}L${g('x2')} ${g('y2')}`;
  if(t==='polyline'||t==='polygon'){
    const v=(el.getAttribute('points')||'').trim().split(/[\s,]+/).map(Number).filter(x=>!isNaN(x));
    let d='';for(let k=0;k+1<v.length;k+=2)d+=(k?'L':'M')+v[k]+' '+v[k+1];
    return d+(t==='polygon'&&d?'Z':'');
  }
  return'';
}
function toPath(el){
  if(el.localName==='path')return el;
  const p=document.createElementNS(NS,'path');
  for(const a of el.attributes)if(!GEO.includes(a.name))p.setAttributeNS(a.namespaceURI,a.name,a.value);
  p.setAttribute('d',shapeD(el));
  el.replaceWith(p);return p;
}

/* loading */
function parseSvg(text){
  let root=null;
  try{const doc=new DOMParser().parseFromString(text,'image/svg+xml');if(!doc.getElementsByTagName('parsererror').length&&doc.documentElement.localName==='svg')root=doc.documentElement;}catch(e){}
  if(!root){const hd=new DOMParser().parseFromString(text,'text/html');root=hd.querySelector('svg');}
  if(!root)return null;
  root.querySelectorAll('script,foreignObject,foreignobject,iframe,object,embed').forEach(n=>n.remove());
  root.querySelectorAll('set,animate').forEach(n=>{if(/href/i.test(n.getAttribute('attributeName')||''))n.remove();});
  for(const el of[root,...root.querySelectorAll('*')])for(const a of[...el.attributes])
    if(/^on/i.test(a.name)||(/href$/i.test(a.name)&&/^\s*(javascript|data:text\/html)/i.test(a.value)))el.removeAttribute(a.name);
  return document.importNode(root,true);
}
const STEPS=[0.5,1,2,4,5,8,10,16,20,25,32,50,64,100,128,200];
function mountStr(text,keep){
  const el=parseSvg(text);if(!el)return false;
  if(svg)svg.remove();
  paper.appendChild(el);svg=el;hoverEl=null;
  if(!svg.getAttribute('viewBox')){
    const w=len(svg.getAttribute('width')),h=len(svg.getAttribute('height'));
    if(w>0&&h>0)svg.setAttribute('viewBox',`0 0 ${f(w)} ${f(h)}`);
    else{let b=null;try{b=svg.getBBox();}catch(e){}svg.setAttribute('viewBox',b&&b.width?`${f(b.x)} ${f(b.y)} ${f(b.width)} ${f(b.height)}`:'0 0 100 100');}
  }
  const vb=svg.viewBox.baseVal;natW=vb&&vb.width||100;natH=vb&&vb.height||100;
  if(!keep){grid.size=STEPS.find(s=>s>=natW/48)||200;$('pe-gs').value=grid.size;}
  if(keep)setZoom(zoom);else{needFit=true;fit();}
  return true;
}
function loadText(text,nm,sample=false){
  const prev=svg?snap():null,was=isSample;
  isSample=sample;wrap.classList.toggle('note',sample);
  if(!mountStr(text,false)){isSample=was;wrap.classList.toggle('note',was);toast('Tohle nevypadá jako SVG. Kód musí obsahovat <svg …>.');return false;}
  if(prev)pushHist(prev);
  name=nm||'obrazek';$('pe-note').hidden=!sample;pen=null;
  select(null);save();return true;
}
function loadSample(){
  if(!loadText(SAMPLE,'ukazka',true))return;
  const el=shapes()[0];if(el){select(el,false);if(nodes[1])selA.add(nodes[1].a[0]);draw();ui();}
}
function readFile(fl){
  if(!/svg/i.test(fl.type)&&!/\.svg$/i.test(fl.name)){toast('Tohle není soubor SVG.');return;}
  fl.text().then(t=>{if(loadText(t,fl.name.replace(/\.svg$/i,'')||'obrazek'))toast('Načteno: '+fl.name+'. Klikni na tvar, který chceš upravit.');});
}

/* view */
function setZoom(z){zoom=z;paper.style.width=natW*z+'px';paper.style.height=natH*z+'px';$('pe-zl').textContent=Math.round(z*100)+'\u00a0%';placeUnder();draw();}
function fit(){
  if(!stage.clientWidth){needFit=true;return;}
  needFit=false;
  const nh=isSample?80:0;
  setZoom(clampZ(Math.min((stage.clientWidth-112)/natW,(stage.clientHeight-148-nh)/natH)));
  requestAnimationFrame(()=>{stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;draw();});
}
function zoomAt(k,cx,cy){
  const r=paper.getBoundingClientRect(),fx=r.width?(cx-r.left)/r.width:.5,fy=r.height?(cy-r.top)/r.height:.5;
  setZoom(clampZ(zoom*k));
  const n=paper.getBoundingClientRect();
  stage.scrollLeft+=n.left+fx*n.width-cx;stage.scrollTop+=n.top+fy*n.height-cy;draw();
}
const mid=()=>{const r=stage.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];};
const mat=el=>{const a=el&&el.getScreenCTM(),b=ov.getScreenCTM();return a&&b?b.inverse().multiply(a):null;};
const ap=(m,p)=>({x:m.a*p.x+m.c*p.y+m.e,y:m.b*p.x+m.d*p.y+m.f});
const local=e=>{const m=sel&&sel.getScreenCTM();return m?ap(m.inverse(),{x:e.clientX,y:e.clientY}):{x:0,y:0};};
const toRoot=e=>{const m=svg&&svg.getScreenCTM();return m?ap(m.inverse(),{x:e.clientX,y:e.clientY}):{x:0,y:0};};
const l2r=()=>svg.getScreenCTM().inverse().multiply(sel.getScreenCTM());
const mtx=m=>`matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`;

/* snapping, in the svg's own units */
function snapRoot(p){
  if(!grid.snap||!svg)return p;
  const m=mat(svg),th=8/(m?Math.hypot(m.a,m.b):1);
  let x=p.x,y=p.y,bx=th,by=th,gx=null,gy=null;
  guides.forEach(g=>{if(g.o==='v'){const d=Math.abs(p.x-g.v);if(d<bx){bx=d;gx=g.v;}}else{const d=Math.abs(p.y-g.v);if(d<by){by=d;gy=g.v;}}});
  const s=grid.size>0?grid.size:0;
  x=gx!==null?gx:s?Math.round(p.x/s)*s:p.x;
  y=gy!==null?gy:s?Math.round(p.y/s)*s:p.y;
  return{x,y};
}
function snapLocal(p){if(!grid.snap||!sel)return p;const M=l2r();return ap(M.inverse(),snapRoot(ap(M,p)));}

/* curve check */
function checkPath(){
  const miss=[],slant=[],kink=[];
  for(let k=1;k<model.length;k++){
    const c=model[k];if(c.c!=='C')continue;
    const P0=end(model[k-1]),[P1,P2,P3]=c.p,span=Math.hypot(P3.x-P0.x,P3.y-P0.y)||1;
    for(const ax of['x','y']){
      const A=P1[ax]-P0[ax],B=P2[ax]-P1[ax],C=P3[ax]-P2[ax],a=A-2*B+C,b=2*(B-A),cc=A,rs=[];
      if(Math.abs(a)<1e-9){if(Math.abs(b)>1e-9)rs.push(-cc/b);}
      else{const D=b*b-4*a*cc;if(D>=0){const s=Math.sqrt(D);rs.push((-b+s)/(2*a),(-b-s)/(2*a));}}
      rs.forEach(t=>{if(t>0.04&&t<0.96){const q=bez(P0,c.p,t);if(Math.min(Math.abs(q[ax]-P0[ax]),Math.abs(q[ax]-P3[ax]))>span*0.015)miss.push(q);}});
    }
  }
  nodes.forEach(n=>{
    const A=n.a[0];if(!n.in||!n.out||near(n.in,A)||near(n.out,A))return;
    const ux=n.in.x-A.x,uy=n.in.y-A.y,vx=n.out.x-A.x,vy=n.out.y-A.y;
    const ang=Math.acos(Math.max(-1,Math.min(1,(ux*vx+uy*vy)/(Math.hypot(ux,uy)*Math.hypot(vx,vy)))))*180/Math.PI;
    if(ang>178){const d=((Math.atan2(vy,vx)*180/Math.PI)%90+90)%90;if(Math.min(d,90-d)>1.5)slant.push(A);}
    else if(ang>155)kink.push(A);
  });
  return{miss,slant,kink};
}

/* text */
async function getFont(k){
  if(fonts[k])return fonts[k];
  const d=FONTS[k];if(!d)return null;
  if(typeof opentype==='undefined'){try{await LIB['opentype.min.js'];}catch(e){}}if(typeof opentype==='undefined'){toast('Knihovna pro písmo se nenačetla. Zkus stránku obnovit.');return null;}
  try{const r=await fetch(d.url);fonts[k]=opentype.parse(await r.arrayBuffer());}catch(e){toast('Písmo se nepodařilo načíst.');return null;}
  return fonts[k];
}
const ch=g=>g&&g.unicode?String.fromCodePoint(g.unicode):'?';
function textLayout(){
  const F=fonts[ts.fk];if(!F||!svg||!ts.txt)return null;
  const v=VB(),S=v.h*ts.pct/100,sc=S/F.unitsPerEm,gl=F.stringToGlyphs(ts.txt),xs=[];
  let x=0;
  gl.forEach((g,i)=>{xs.push(x);x+=(g.advanceWidth||0)*sc;if(i<gl.length-1)x+=F.getKerningValue(g,gl[i+1])*sc+((ts.kern[i]||0)+ts.track)/1000*S;});
  const cap=(F.tables.os2&&F.tables.os2.sCapHeight)||F.ascender*0.7;
  const x0=v.x+(v.w-x)/2+ts.dx,y0=v.y+v.h/2+cap*sc/2+ts.dy;
  let d='';gl.forEach((g,i)=>{d+=g.getPath(x0+xs[i],y0,S).toPathData(2);});
  return{d,gl,xs:xs.map(a=>a+x0),y0,top:y0-cap*sc,S,F};
}
function fontKern(i){const F=fonts[ts.fk];if(!F)return 0;const gl=F.stringToGlyphs(ts.txt);return gl[i+1]?Math.round(F.getKerningValue(gl[i],gl[i+1])/F.unitsPerEm*1000):0;}
function pairsUI(){
  const F=fonts[ts.fk],box=$('pe-pairs');
  if(!F){box.innerHTML='<span class="mut sm">Načítám písmo…</span>';$('pe-kbox').hidden=true;return;}
  const gl=F.stringToGlyphs(ts.txt);
  if(ts.pair>=gl.length-1)ts.pair=-1;
  let h='';
  for(let i=0;i<gl.length-1;i++){const t=fontKern(i)+(ts.kern[i]||0);h+=`<button data-p="${i}"${i===ts.pair?' class="cur"':''}>${esc(ch(gl[i])+ch(gl[i+1]))}${t?`<i>${t>0?'+':''}${t}</i>`:''}</button>`;}
  box.innerHTML=h||'<span class="mut sm">Napiš aspoň dvě písmena.</span>';
  const miss=gl.filter(g=>!g.index).length;
  if(miss)toast('Tohle písmo nemá '+pl(miss,'jeden znak','některé znaky','některé znaky')+' z textu.');
  $('pe-kbox').hidden=ts.pair<0;
  if(ts.pair>=0){const t=fontKern(ts.pair)+(ts.kern[ts.pair]||0);$('pe-kp').textContent=ch(gl[ts.pair])+ch(gl[ts.pair+1]);$('pe-kv').textContent=t;$('pe-k').value=t;}
}
function refreshText(){getFont(ts.fk).then(()=>{pairsUI();draw();});}
function insertText(){
  const L=textLayout();if(!L||!L.d){toast('Nejdřív napiš text.');return;}
  pushHist(snap());
  const p=document.createElementNS(NS,'path');
  p.setAttribute('d',L.d);p.setAttribute('fill',$('pe-tcol').value);
  svg.appendChild(p);setTool('sel');select(p,false);save();
  toast('Text je převedený na křivky. Teď můžeš upravovat body.');
}

/* pen */
function penSeg(a,b,F){return near(a.o,a.p)&&near(b.i,b.p)?`L${F(b.p.x)} ${F(b.p.y)}`:`C${F(a.o.x)} ${F(a.o.y)} ${F(b.i.x)} ${F(b.i.y)} ${F(b.p.x)} ${F(b.p.y)}`;}
function penD(pts,cur,close,F=v=>v){
  if(!pts.length)return'';
  let d=`M${F(pts[0].p.x)} ${F(pts[0].p.y)}`;
  for(let i=1;i<pts.length;i++)d+=penSeg(pts[i-1],pts[i],F);
  if(cur)d+=penSeg(pts[pts.length-1],{p:cur,i:cur},F);
  if(close)d+=penSeg(pts[pts.length-1],pts[0],F)+'Z';
  return d;
}
function penFinish(close){
  if(!pen)return;const pts=pen.pts;pen=null;
  if(pts.length<2){draw();return;}
  pushHist(snap());
  const p=document.createElementNS(NS,'path');
  p.setAttribute('d',penD(pts,null,close,f));
  if(close)p.setAttribute('fill','#111111');
  else{p.setAttribute('fill','none');p.setAttribute('stroke','#111111');p.setAttribute('stroke-width',f(Math.max(1,VB().w/128)));p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');}
  svg.appendChild(p);setTool('sel');select(p,false);save();
}
function penHit(e){
  if(!svg)return null;
  const cands=[];if(sel)cands.push(sel);const t=shapeAt(e.target);if(t&&t!==sel)cands.push(t);
  for(const el of cands){
    const mdl=el===sel?model:parsePath(shapeD(el)).cmds,ctm=el.getScreenCTM();
    if(!ctm||mdl.length<2)continue;
    const b=nearestSeg(ap(ctm.inverse(),{x:e.clientX,y:e.clientY}),mdl);
    if(b&&b.d*Math.hypot(ctm.a,ctm.b)<10&&b.t>0.01&&b.t<0.99){
      const c=mdl[b.k],P0=end(mdl[b.k-1]),q=c.c==='L'?lerp(P0,c.p[0],b.t):bez(P0,c.p,b.t);
      return{el,b,q};
    }
  }
  return null;
}
function penDown(e){
  if(!svg)return;
  if(!pen||!pen.pts.length){
    const hit=penHit(e);
    if(hit){
      penAdd=null;
      if(hit.el!==sel)select(hit.el);
      const b=nearestSeg(local(e));if(!b||b.t<0.01||b.t>0.99)return;
      addNode(b);
      const q=[...selA][0],pts=selPts();
      drag={type:'a',cx0:e.clientX,cy0:e.clientY,p0:local(e),hist:snap(),moved:false,grab:q,orig:new Map([...pts].map(p=>[p,{x:p.x,y:p.y}]))};
      bind();return;
    }
  }
  if(!pen)pen={pts:[],cur:null};
  const ctm=svg.getScreenCTM();
  if(pen.pts.length>=2&&ctm){const q=ap(ctm,pen.pts[0].p);if(Math.hypot(q.x-e.clientX,q.y-e.clientY)<10){penFinish(true);return;}}
  const p=snapRoot(toRoot(e)),pt={p,i:{...p},o:{...p}};
  pen.pts.push(pt);pen.cur=null;
  drag={type:'pen',pt,cx0:e.clientX,cy0:e.clientY};bind();draw();
}

/* tools */
function setTool(t){
  if(t===tool)return;
  if(tool==='pen'&&pen)penFinish(false);
  tool=t;
  ['sel','pen','txt'].forEach(k=>$('pe-t-'+k).setAttribute('aria-pressed',String(k===t)));
  wrap.classList.toggle('penm',t==='pen');penAdd=null;
  if(t==='txt'){$('pe-sec-txt').open=true;refreshText();}
  else if($('pe-sec-txt').open)$('pe-sec-txt').open=false;
  if(t==='pen')toast('Pero: klik do prázdna začne nový tvar, klik na obrys vybraného tvaru do něj přidá bod.');
  draw();ui();
}

/* underlay */
function placeUnder(){
  if(!und.src){uimg.hidden=true;return;}
  uimg.hidden=false;
  const pw=natW*zoom,ph=natH*zoom,s=Math.min(pw/und.w,ph/und.h)*und.sc,w=und.w*s,h=und.h*s;
  Object.assign(uimg.style,{width:w+'px',height:h+'px',left:((pw-w)/2+und.x/100*pw)+'px',top:((ph-h)/2+und.y/100*ph)+'px',opacity:und.op,zIndex:und.top?2:0});
}

/* drawing the overlay */
function draw(){
  let h='';
  const m0=svg?mat(svg):null,W=wrap.clientWidth,H=wrap.clientHeight;
  if(m0&&grid.on&&grid.size>0){
    const v=VB(),s=grid.size,k=Math.hypot(m0.a,m0.b);
    if(s*k>=6){let d='',n=0;
      for(let x=Math.ceil(v.x/s)*s;x<=v.x+v.w+1e-9&&n<800;x+=s,n++){const a=ap(m0,{x,y:v.y}),b=ap(m0,{x,y:v.y+v.h});d+=`M${a.x} ${a.y}L${b.x} ${b.y}`;}
      for(let y=Math.ceil(v.y/s)*s;y<=v.y+v.h+1e-9&&n<1600;y+=s,n++){const a=ap(m0,{x:v.x,y}),b=ap(m0,{x:v.x+v.w,y});d+=`M${a.x} ${a.y}L${b.x} ${b.y}`;}
      h+=`<path class="grid" d="${d}"/>`;}
  }
  if(m0)guides.forEach((g,i)=>{
    if(g.o==='v'){const X=ap(m0,{x:g.v,y:0}).x;h+=`<g data-k="guide" data-i="${i}" class="gd v"><line class="hitl" x1="${X}" y1="0" x2="${X}" y2="${H}"/><line class="gl" x1="${X}" y1="0" x2="${X}" y2="${H}"/></g>`;}
    else{const Y=ap(m0,{x:0,y:g.v}).y;h+=`<g data-k="guide" data-i="${i}" class="gd h"><line class="hitl" x1="0" y1="${Y}" x2="${W}" y2="${Y}"/><line class="gl" x1="0" y1="${Y}" x2="${W}" y2="${Y}"/></g>`;}
  });
  const outl=(el,cls)=>{const m=mat(el);if(!m)return'';const d=el.localName==='path'?el.getAttribute('d'):shapeD(el);return`<path class="${cls}" d="${esc(d||'')}" transform="${mtx(m)}"/>`;};
  if(hoverEl&&hoverEl!==sel&&!group.includes(hoverEl)&&hoverEl.isConnected&&tool!=='pen')h+=outl(hoverEl,'hov');
  if(group.length>1)group.forEach(el=>{if(el.isConnected)h+=outl(el,'ol');});
  if(sel&&sel.isConnected){
    const m=mat(sel);
    if(m){
      h+=outl(sel,'ol');
      const vis=new Set();
      nodes.forEach((n,i)=>{if(showAll||isSel(n)){vis.add(i);nb(i).forEach(j=>vis.add(j));}});
      let hl='',hc='',an='';
      vis.forEach(i=>{const n=nodes[i],A=ap(m,n.a[0]);for(const k of['in','out']){const q=n[k];if(!q||near(q,n.a[0]))continue;const Q=ap(m,q);
        hl+=`<line x1="${A.x}" y1="${A.y}" x2="${Q.x}" y2="${Q.y}"/>`;
        hc+=`<g data-i="${i}" data-k="${k}"><circle class="hit" cx="${Q.x}" cy="${Q.y}" r="${HIT}"/><circle class="h" cx="${Q.x}" cy="${Q.y}" r="${R}"/></g>`;}});
      nodes.forEach((n,i)=>{const A=ap(m,n.a[0]);
        an+=`<g data-i="${i}" data-k="a"${isSel(n)?' class="on"':''}><rect class="hit" x="${A.x-HIT}" y="${A.y-HIT}" width="${HIT*2}" height="${HIT*2}"/><rect class="a" x="${A.x-R}" y="${A.y-R}" width="${R*2}" height="${R*2}"/></g>`;});
      h+=`<g class="hl">${hl}</g>${hc}${an}`;
      if(chkOn){
        const r=checkPath();
        r.miss.forEach(p=>{const P=ap(m,p);h+=`<path class="cm" d="M${P.x-5} ${P.y-5}L${P.x+5} ${P.y+5}M${P.x+5} ${P.y-5}L${P.x-5} ${P.y+5}"/>`;});
        r.slant.forEach(p=>{const P=ap(m,p);h+=`<circle class="cs" cx="${P.x}" cy="${P.y}" r="11"/>`;});
        r.kink.forEach(p=>{const P=ap(m,p);h+=`<circle class="ck" cx="${P.x}" cy="${P.y}" r="11"/>`;});
        const n=r.miss.length+r.slant.length+r.kink.length,c=$('pe-cres');c.hidden=false;
        c.textContent=n?[r.miss.length&&`${r.miss.length} ${pl(r.miss.length,'chybějící krajní bod','chybějící krajní body','chybějících krajních bodů')}`,r.slant.length&&`${r.slant.length}× šikmé úchyty`,r.kink.length&&`${r.kink.length}× zlom`].filter(Boolean).join(', ')+'.':'Křivky vypadají čistě.';
      }
    }
  }
  if(!(chkOn&&sel))$('pe-cres').hidden=true;
  if(m0&&tool==='txt'){
    const L=textLayout();
    if(L&&L.d){
      h+=`<path data-k="txt" class="tp" fill="${esc($('pe-tcol').value)}" d="${esc(L.d)}" transform="${mtx(m0)}"/>`;
      if(ts.pair>=0&&L.xs[ts.pair+1]!==undefined){const X=L.xs[ts.pair+1],a=ap(m0,{x:X,y:L.top-L.S*.12}),b=ap(m0,{x:X,y:L.y0+L.S*.12});h+=`<line class="kl" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;}
    }
  }
  if(m0&&pen&&pen.pts.length){
    h+=`<path class="pp" d="${penD(pen.pts,drag&&drag.type==='pen'?null:pen.cur,false)}" transform="${mtx(m0)}"/>`;
    const lp=pen.pts[pen.pts.length-1];
    if(!near(lp.o,lp.p)){const A=ap(m0,lp.p),I=ap(m0,lp.i),O=ap(m0,lp.o);h+=`<g class="hl"><line x1="${I.x}" y1="${I.y}" x2="${O.x}" y2="${O.y}"/></g><circle class="h" cx="${I.x}" cy="${I.y}" r="${R}"/><circle class="h" cx="${O.x}" cy="${O.y}" r="${R}"/>`;}
    pen.pts.forEach((pt,i)=>{const A=ap(m0,pt.p),r=i?R:R+1.5;h+=`<rect class="pa${i?'':' first'}" x="${A.x-r}" y="${A.y-r}" width="${r*2}" height="${r*2}"/>`;});
  }
  if(tool==='pen'&&penAdd&&!(pen&&pen.pts.length)){const{x,y}=penAdd;h+=`<circle class="padd" cx="${x}" cy="${y}" r="8"/><path class="paddp" d="M${x-4} ${y}H${x+4}M${x} ${y-4}V${y+4}"/>`;}
  ov.classList.toggle('pen',!!(pen&&pen.pts.length));
  ov.innerHTML=h;
}
function ui(){
  $('pe-undo').disabled=!hist.length&&!(pen&&pen.pts.length);$('pe-redo').disabled=!fut.length;
  const has=!!sel,multi=group.length>1,N=nodes.length,S=nodes.filter(isSel).length,b=`${N} ${pl(N,'bod','body','bodů')}`;
  $('pe-sn').textContent=multi?`Vybrané tvary: ${group.length}`:has?label(sel):tool==='pen'?'Pero':tool==='txt'?'Text':'Nic nevybráno';
  $('pe-si').textContent=multi?'Sjednoť je, odečti horní tvary od nejspodnějšího, nech jen průnik, nebo vyřízni překryv. Shift+klik tvar z výběru zase odebere.'
    :has?(S?`${b}, vybrané: ${S}. Táhni je myší nebo šipkami.`+(S===2?' Dva body můžeš spojit.':''):`${b}. Klikni na bod, dvojklikem na obrys přidáš nový. Shift+klikem přidáš do výběru další tvar.`)
    :tool==='pen'?'Klikej do plátna. Tažením uděláš hladký bod, klikem na první bod tvar uzavřeš. Klik na obrys tvaru do něj přidá bod.'
    :tool==='txt'?'Napiš text v panelu Text a kerning, dolaď mezery a převeď ho na křivky.'
    :'Klikni na tvar v obrázku, vyber ho v seznamu prvků, nebo kresli perem.';
  $('pe-del').disabled=!S;$('pe-tog').disabled=!S;$('pe-join').disabled=S!==2;$('pe-cd').disabled=!has;
  $('pe-dels').disabled=!has&&!multi;$('pe-dels').textContent=multi?'Smazat tvary':'Smazat tvar';$('pe-bool').hidden=!multi;
  const fi=$('pe-fill'),fe=sel||group[0];fi.disabled=!fe;
  if(fe&&fe.isConnected&&SR.activeElement!==fi){const c=hex(getComputedStyle(fe).fill);if(c)fi.value=c;}
  $('pe-copy').disabled=!svg;$('pe-dl').disabled=!svg;
  dta.disabled=!has;
  if(SR.activeElement!==dta){dta.value=has?(sel.getAttribute('d')||''):'';dta.classList.remove('bad');$('pe-de').hidden=true;}
  ['pe-urm','pe-uo','pe-us','pe-ux','pe-uy','pe-ut'].forEach(id=>$(id).disabled=!und.src);
  SR.querySelectorAll('#pe-list button').forEach(x=>x.classList.toggle('cur',group.includes(cache[+x.dataset.x])));
}
function list(){
  cache=shapes();const ul=$('pe-list');
  if(!cache.length){ul.innerHTML='<li class="mut sm">Zatím tu nic není. Kresli perem nebo napiš text.</li>';ui();return;}
  ul.innerHTML=cache.slice(0,300).map((el,i)=>`<li><button data-x="${i}">${esc(label(el))}</button></li>`).join('')+(cache.length>300?`<li class="mut">a dalších ${cache.length-300}</li>`:'');
  ui();
}

/* state */
const svgStr=()=>svg?new XMLSerializer().serializeToString(svg):'';
const snap=()=>({svg:svgStr(),idx:shapes().indexOf(sel),name,sample:isSample});
let sT,zT;
function save(){
  clearTimeout(sT);sT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify({svg:svgStr(),name,sample:isSample,guides,grid}));}catch(e){}},400);
  sizes();
}
function sizes(){
  clearTimeout(zT);zT=setTimeout(()=>{
    if(!$('pe-sec-size').open||!svg)return;
    const u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgStr());
    $('pe-sizes').innerHTML=['lt','dk'].map(c=>`<div class="sz ${c}">${[16,32,64,128].map(s=>`<img src="${u}" alt="" style="height:${s}px">`).join('')}</div>`).join('');
  },250);
}
function pushHist(s){hist.push(s);if(hist.length>80)hist.shift();fut=[];ui();}
function restore(s){mountStr(s.svg,true);name=s.name;isSample=s.sample;$('pe-note').hidden=!isSample;wrap.classList.toggle('note',isSample);select(shapes()[s.idx]||null,false);save();}
function undo(){if(pen&&pen.pts.length){pen.pts.pop();if(!pen.pts.length)pen=null;draw();ui();return;}if(!hist.length)return;fut.push(snap());restore(hist.pop());ui();}
function redo(){if(!fut.length)return;hist.push(snap());restore(fut.pop());ui();}

function select(el,h=true){
  hoverEl=null;selA.clear();
  if(!el){sel=null;model=[];nodes=[];group=[];list();draw();ui();return;}
  if(el.localName!=='path'){if(h)pushHist(snap());el=toPath(el);toast('Tvar jsem převedl na cestu, aby šly upravovat body.');save();}
  sel=el;group=[el];const r=parsePath(el.getAttribute('d'));model=r.cmds;nodes=buildNodes(model);
  if(r.err)toast('Část kódu cesty je chybná, upravuješ jen to, co se načetlo.');
  list();draw();ui();
}
function commit(rebuild=true){
  if(!sel)return;
  sel.setAttribute('d',ser(model));
  if(rebuild)nodes=buildNodes(model);
  draw();ui();save();
}
function delShape(){const els=group.length>1?group.slice():sel?[sel]:[];if(!els.length)return;pushHist(snap());select(null);els.forEach(e=>e.remove());list();save();}
function toggleGroup(el){
  const g=group.length?group.slice():sel?[sel]:[],i=g.indexOf(el);
  if(i>=0)g.splice(i,1);else g.push(el);
  if(g.length<2){select(g[0]||null);return;}
  sel=null;model=[];nodes=[];selA.clear();group=g;hoverEl=null;list();draw();ui();
}
function boolOp(op){
  if(group.length<2)return;
  const PJ=window.paper;
  if(!PJ||!PJ.PathItem){toast('Knihovna pro operace s tvary se nenačetla. Zkus stránku obnovit.');return;}
  if(!pp){PJ.setup(new PJ.Size(1,1));pp=true;}
  const els=group.filter(e=>e.isConnected).sort((a,b)=>a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
  const base=els[0],par=base.parentNode,pm=par&&par.getScreenCTM&&par.getScreenCTM();
  if(!pm){toast('Tyhle tvary se nepodařilo zkombinovat.');return;}
  const inv=pm.inverse();let d='';
  try{
    const items=els.map(el=>{
      const m=inv.multiply(el.getScreenCTM()),it=PJ.PathItem.create(el.localName==='path'?(el.getAttribute('d')||''):shapeD(el));
      it.transform(new PJ.Matrix(m.a,m.b,m.c,m.d,m.e,m.f));
      if(getComputedStyle(el).fillRule==='evenodd')it.fillRule='evenodd';
      return it;
    });
    let res=items[0];for(let i=1;i<items.length;i++)res=res[op](items[i],{insert:false});
    d=res?res.getPathData(null,2):'';
  }catch(e){d=null;}
  if(PJ.project)PJ.project.activeLayer.removeChildren();
  if(d===null){toast('Tyhle tvary se nepodařilo zkombinovat.');return;}
  if(!d){toast(op==='intersect'?'Tvary se nepřekrývají, průnik je prázdný.':'Výsledek je prázdný.');return;}
  pushHist(snap());
  const p=document.createElementNS(NS,'path');
  for(const a of base.attributes)if(!GEO.includes(a.name)&&a.name!=='transform')p.setAttributeNS(a.namespaceURI,a.name,a.value);
  p.setAttribute('d',d);p.setAttribute('fill-rule','evenodd');
  par.insertBefore(p,base);els.forEach(e=>e.remove());
  select(p,false);save();
  toast({unite:'Tvary jsou sjednocené.',subtract:'Horní tvary jsou odečtené od spodního.',intersect:'Zůstal jen společný průnik.',exclude:'Překryv je vyříznutý.'}[op]);
}

/* edits */
function curve(i){const c=model[i];if(c.c==='L'){const P=end(model[i-1]),E=c.p[0];c.c='C';c.p=[lerp(P,E,1/3),lerp(P,E,2/3),E];}}
function flat(i){const c=model[i];if(c.c==='C'&&near(c.p[0],end(model[i-1]))&&near(c.p[1],c.p[2])){c.c='L';c.p=[c.p[2]];}}
function toggle(){
  if(!sel||!selA.size)return;pushHist(snap());
  for(const A0 of[...selA]){
    nodes=buildNodes(model);const n=nodes.find(x=>x.a.includes(A0));if(!n)continue;
    const A=n.a[0];
    const bi=n.ci2!=null?n.ci2:(model[n.ci].c!=='M'?n.ci:-1);
    const nx=model[n.ci+1],ai=nx&&(nx.c==='L'||nx.c==='C')?n.ci+1:-1;
    if((n.in&&!near(n.in,A))||(n.out&&!near(n.out,A))){
      if(n.in){n.in.x=A.x;n.in.y=A.y;}if(n.out){n.out.x=A.x;n.out.y=A.y;}
      if(bi>=0)flat(bi);if(ai>=0)flat(ai);
    }else{
      const P=bi>=0?end(model[bi-1]):null,N=ai>=0?end(model[ai]):null;
      if(!P&&!N)continue;
      let tx,ty;if(P&&N){tx=N.x-P.x;ty=N.y-P.y;}else if(N){tx=N.x-A.x;ty=N.y-A.y;}else{tx=A.x-P.x;ty=A.y-P.y;}
      const L=Math.hypot(tx,ty)||1;tx/=L;ty/=L;
      if(bi>=0){curve(bi);const l=Math.hypot(A.x-P.x,A.y-P.y)/3;model[bi].p[1]={x:A.x-tx*l,y:A.y-ty*l};}
      if(ai>=0){curve(ai);const l=Math.hypot(N.x-A.x,N.y-A.y)/3;model[ai].p[0]={x:A.x+tx*l,y:A.y+ty*l};}
    }
  }
  commit();
}
function clean(){
  const ns=buildNodes(model),cnt={};ns.forEach(n=>cnt[n.sub]=(cnt[n.sub]||0)+1);
  const starts=[...new Set(ns.map(n=>n.sub))];
  for(let s=starts.length-1;s>=0;s--){const st=starts[s];if(cnt[st]>=2)continue;let e=st+1;while(e<model.length&&model[e].c!=='M')e++;model.splice(st,e-st);}
}
function delCore(list){
  for(const A of list){
    nodes=buildNodes(model);const n=nodes.find(x=>x.a.includes(A));if(!n)continue;
    const k=n.ci,c=model[k];
    if(c.c==='M'){
      const nx=model[k+1];
      if(nx&&(nx.c==='L'||nx.c==='C')){
        const ns=end(nx);
        if(n.ci2!=null){const cl=model[n.ci2],np={x:ns.x,y:ns.y};if(cl.c==='C')cl.p[2]=np;else cl.p[0]=np;}
        c.p=[ns];model.splice(k+1,1);
      }else model.splice(k,nx&&nx.c==='Z'?2:1);
    }else model.splice(k,1);
  }
  clean();
}
function delNodes(){
  if(!sel||!selA.size)return;pushHist(snap());
  delCore([...selA]);selA.clear();
  if(!model.length){const el=sel;select(null);el.remove();list();save();toast('Cestě nezůstaly žádné body, tak jsem ji odstranil.');return;}
  commit();
}
function joinNodes(){
  if(!sel||selA.size!==2)return;
  nodes=buildNodes(model);
  const ss=nodes.filter(isSel),msg='Spojit jde dva sousední body, nebo oba konce otevřené čáry.';
  if(ss.length!==2){toast(msg);return;}
  const[n1,n2]=ss,i1=nodes.indexOf(n1),i2=nodes.indexOf(n2);
  if(n1.sub!==n2.sub){toast(msg);return;}
  const sub=nodes.filter(n=>n.sub===n1.sub),first=sub[0],lastN=sub[sub.length-1];
  if(!first.closed&&sub.length>=3&&((n1===first&&n2===lastN)||(n2===first&&n1===lastN))){
    pushHist(snap());
    const S=first.a[0],k=lastN.ci;
    if(near(lastN.a[0],S,0.5)){const E=lastN.a[0],dx=S.x-E.x,dy=S.y-E.y;E.x=S.x;E.y=S.y;if(lastN.in){lastN.in.x+=dx;lastN.in.y+=dy;}model.splice(k+1,0,{c:'Z'});}
    else model.splice(k+1,0,{c:'L',p:[{x:S.x,y:S.y}]},{c:'Z'});
    selA.clear();selA.add(S);commit();toast('Cesta je uzavřená.');return;
  }
  if(nb(i1).includes(i2)){
    pushHist(snap());
    const A=n1.a[0],B=n2.a[0],dx=(B.x-A.x)/2,dy=(B.y-A.y)/2;
    new Set([...n1.a,n1.in,n1.out].filter(Boolean)).forEach(p=>{p.x+=dx;p.y+=dy;});
    delCore([B]);selA.clear();selA.add(A);commit();toast('Body jsou spojené do jednoho.');return;
  }
  toast(msg);
}
function nearestSeg(p,mdl=model){
  let best=null;const take=(d,k,t)=>{if(!best||d<best.d)best={d,k,t};};
  for(let k=1;k<mdl.length;k++){
    const c=mdl[k];if(c.c!=='L'&&c.c!=='C')continue;const P0=end(mdl[k-1]);
    if(c.c==='L'){const dx=c.p[0].x-P0.x,dy=c.p[0].y-P0.y,L2=dx*dx+dy*dy;let t=L2?((p.x-P0.x)*dx+(p.y-P0.y)*dy)/L2:0;t=Math.max(0,Math.min(1,t));take(Math.hypot(P0.x+dx*t-p.x,P0.y+dy*t-p.y),k,t);}
    else{let bt=0,bd=Infinity;const tr=t=>{const q=bez(P0,c.p,t),d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;bt=t;}};
      for(let s=0;s<=64;s++)tr(s/64);const b0=bt;for(let s=-32;s<=32;s++)tr(Math.max(0,Math.min(1,b0+s/2048)));take(bd,k,bt);}
  }
  return best;
}
function addNode({k,t}){
  if(t<0.01||t>0.99)return;
  pushHist(snap());
  const c=model[k],P0=end(model[k-1]);let q;
  if(c.c==='L'){q=lerp(P0,c.p[0],t);model.splice(k,0,{c:'L',p:[q]});}
  else{const[b,cc,d]=c.p,p01=lerp(P0,b,t),p12=lerp(b,cc,t),p23=lerp(cc,d,t),p012=lerp(p01,p12,t),p123=lerp(p12,p23,t);q=lerp(p012,p123,t);
    model.splice(k,1,{c:'C',p:[p01,p012,q]},{c:'C',p:[p123,p23,d]});}
  selA.clear();selA.add(q);commit();
}
const selPts=()=>{const s=new Set();nodes.forEach(n=>{if(isSel(n)){n.a.forEach(p=>s.add(p));if(n.in)s.add(n.in);if(n.out)s.add(n.out);}});return s;};

/* pointer */
function startPan(e){drag={type:'pan',cx0:e.clientX,cy0:e.clientY,sl:stage.scrollLeft,st:stage.scrollTop};bind();}
function bind(){addEventListener('pointermove',onMove);addEventListener('pointerup',onUp);addEventListener('pointercancel',onUp);}
function onUp(e){
  removeEventListener('pointermove',onMove);removeEventListener('pointerup',onUp);removeEventListener('pointercancel',onUp);
  const d=drag;drag=null;
  if(d&&d.type==='move'&&!d.moved&&d.wasSel&&selA.size){selA.clear();draw();}
  if(d&&d.type==='guide'){
    const r=paper.getBoundingClientRect(),g=guides[d.i];
    if(g&&e&&(g.o==='v'?(e.clientX<r.left-8||e.clientX>r.right+8):(e.clientY<r.top-8||e.clientY>r.bottom+8)))guides.splice(d.i,1);
    save();draw();
  }
  if(d&&d.type==='pen')draw();
  ui();
}
function onMove(e){
  const d=drag;if(!d)return;
  if(d.type==='pan'){stage.scrollLeft=d.sl-(e.clientX-d.cx0);stage.scrollTop=d.st-(e.clientY-d.cy0);return;}
  if(d.type==='guide'){const r=toRoot(e),g=guides[d.i];if(!g)return;let v=g.o==='v'?r.x:r.y;if(grid.snap&&grid.size>0)v=Math.round(v/grid.size)*grid.size;g.v=v;draw();return;}
  if(d.type==='txt'){const r=toRoot(e);ts.dx=d.dx0+r.x-d.r0.x;ts.dy=d.dy0+r.y-d.r0.y;draw();return;}
  if(d.type==='pen'){if(Math.hypot(e.clientX-d.cx0,e.clientY-d.cy0)<3)return;const q=toRoot(e),pt=d.pt;pt.o=q;pt.i={x:2*pt.p.x-q.x,y:2*pt.p.y-q.y};draw();return;}
  if(!d.moved){if(Math.hypot(e.clientX-d.cx0,e.clientY-d.cy0)<3)return;d.moved=true;pushHist(d.hist);}
  const p=local(e);let dx=p.x-d.p0.x,dy=p.y-d.p0.y;
  if(d.type==='h'){
    const s=snapLocal({x:d.orig.x+dx,y:d.orig.y+dy});d.q.x=s.x;d.q.y=s.y;
    if(e.altKey)d.smooth=false;
    if(d.smooth){const vx=d.q.x-d.A.x,vy=d.q.y-d.A.y,L=Math.hypot(vx,vy);if(L>1e-9){d.o.x=d.A.x-vx/L*d.len;d.o.y=d.A.y-vy/L*d.len;}}
  }else{
    if(e.shiftKey){if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0;}
    if(d.type==='a'&&grid.snap){const o=d.orig.get(d.grab);if(o){const s=snapLocal({x:o.x+dx,y:o.y+dy});dx=s.x-o.x;dy=s.y-o.y;}}
    for(const[pt,o]of d.orig){pt.x=o.x+dx;pt.y=o.y+dy;}
  }
  commit(false);
}
ov.addEventListener('pointerdown',e=>{
  const t=e.target.closest('[data-k]');if(!t)return;
  e.preventDefault();e.stopPropagation();
  if(space||e.button===1){startPan(e);return;}
  if(e.button!==0)return;
  const k=t.dataset.k;
  if(k==='guide'){drag={type:'guide',i:+t.dataset.i};bind();return;}
  if(k==='txt'){drag={type:'txt',r0:toRoot(e),dx0:ts.dx,dy0:ts.dy};bind();return;}
  if(!sel)return;
  const i=+t.dataset.i,n=nodes[i];if(!n)return;
  const base={cx0:e.clientX,cy0:e.clientY,p0:local(e),hist:snap(),moved:false};
  if(k==='a'){
    const now=performance.now();
    if(now-last.t<350&&last.i===i&&!e.shiftKey){last={t:0,i:-1};selA.clear();selA.add(n.a[0]);toggle();return;}
    last={t:now,i};
    if(e.shiftKey){if(isSel(n))n.a.forEach(p=>selA.delete(p));else selA.add(n.a[0]);}
    else if(!isSel(n)){selA.clear();selA.add(n.a[0]);}
    const pts=selPts();
    drag={...base,type:'a',grab:n.a[0],orig:new Map([...pts].map(p=>[p,{x:p.x,y:p.y}]))};
  }else{
    const q=n[k],o=n[k==='in'?'out':'in'],A=n.a[0];let smooth=false,len=0;
    if(o&&!near(o,A)&&!near(q,A)){const ax=q.x-A.x,ay=q.y-A.y,bx=o.x-A.x,by=o.y-A.y;len=Math.hypot(bx,by);smooth=(ax*bx+ay*by)/(Math.hypot(ax,ay)*len)<-0.995;}
    if(!isSel(n)){selA.clear();selA.add(A);}
    drag={...base,type:'h',q,o,A,smooth,len,orig:{x:q.x,y:q.y}};
  }
  draw();ui();bind();
});
function nearSel(e){
  if(!sel||!model.length)return null;
  const b=nearestSeg(local(e)),m=mat(sel),k=m?Math.hypot(m.a,m.b):1;
  return b&&b.d*k<14?b:null;
}
stage.addEventListener('pointerdown',e=>{
  if(space||e.button===1){e.preventDefault();startPan(e);return;}
  if(e.button!==0)return;
  if(tool==='pen'){e.preventDefault();penDown(e);return;}
  const el=shapeAt(e.target);
  if(!el&&nearSel(e))return;
  if(!el){
    const o=e.target.closest&&e.target.closest('text,image,use');
    if(o&&svg&&svg.contains(o))toast(o.localName==='text'?'Text v SVG nejde upravovat po bodech. Napiš ho tady nástrojem Text, nebo ho v Illustratoru či Figmě převeď na křivky.':o.localName==='use'?'Tohle je odkaz <use> na jiný prvek. Uprav původní tvar v seznamu prvků.':'Tohle je vložený obrázek, ne vektor.');
    if(selA.size){selA.clear();draw();ui();}else if(sel)select(null);
    return;
  }
  if(e.shiftKey&&(sel||group.length)){toggleGroup(el);return;}
  const wasSel=el===sel;
  if(!wasSel)select(el);
  const pts=new Set();model.forEach(c=>c.p&&c.p.forEach(p=>pts.add(p)));
  drag={type:'move',cx0:e.clientX,cy0:e.clientY,p0:local(e),hist:snap(),moved:false,wasSel,orig:new Map([...pts].map(p=>[p,{x:p.x,y:p.y}]))};
  bind();
});
stage.addEventListener('dblclick',e=>{
  if(tool==='pen'){
    if(pen&&pen.pts.length>1){const a=pen.pts[pen.pts.length-1],b=pen.pts[pen.pts.length-2],ctm=svg.getScreenCTM();if(ctm){const A=ap(ctm,a.p),B=ap(ctm,b.p);if(Math.hypot(A.x-B.x,A.y-B.y)<6)pen.pts.pop();}}
    penFinish(false);return;
  }
  const b=nearSel(e);if(b)addNode(b);
});
stage.addEventListener('pointermove',e=>{
  if(drag)return;
  if(tool==='pen'){
    if(pen&&pen.pts.length){pen.cur=snapRoot(toRoot(e));draw();return;}
    const hit=penHit(e),m=hit&&mat(hit.el),v=m?ap(m,hit.q):null;
    if(!!v!==!!penAdd||(v&&(v.x!==penAdd.x||v.y!==penAdd.y))){penAdd=v;draw();}
    return;
  }
  const el=shapeAt(e.target);if(el!==hoverEl){hoverEl=el;draw();}
});
stage.addEventListener('pointerleave',()=>{if((hoverEl||penAdd)&&!drag){hoverEl=null;penAdd=null;draw();}});
stage.addEventListener('scroll',draw,{passive:true});
wrap.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey){e.preventDefault();zoomAt(Math.exp(-Math.max(-50,Math.min(50,e.deltaY))*0.006),e.clientX,e.clientY);}
  else if(ov.contains(e.target)){e.preventDefault();stage.scrollBy(e.deltaX,e.deltaY);}
},{passive:false});
const ro=new ResizeObserver(()=>{if(needFit)fit();else draw();});ro.observe(wrap);

/* keyboard, paste, drop */
const ARR={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
addEventListener('keydown',e=>{
  const tg=T(e);if(tg.closest&&tg.closest('textarea,input,select,dialog'))return;
  const mod=e.metaKey||e.ctrlKey,key=e.key.toLowerCase();
  if(mod&&key==='z'){e.preventDefault();e.shiftKey?redo():undo();}
  else if(mod&&key==='y'){e.preventDefault();redo();}
  else if(pen&&(e.key==='Enter'||e.key==='Escape')){e.preventDefault();penFinish(false);}
  else if(pen&&e.key==='Backspace'){e.preventDefault();undo();}
  else if(e.key==='Delete'||e.key==='Backspace'){if(selA.size){e.preventDefault();delNodes();}else if(sel||group.length){e.preventDefault();delShape();}}
  else if(e.key==='Escape'){if(tool!=='sel')setTool('sel');else if(selA.size){selA.clear();draw();ui();}else if(sel||group.length)select(null);}
  else if(ARR[e.key]&&sel&&selA.size){
    e.preventDefault();if(!e.repeat)pushHist(snap());
    const s=e.shiftKey?10:1,[dx,dy]=ARR[e.key];selPts().forEach(p=>{p.x+=dx*s;p.y+=dy*s;});commit(false);
  }
  else if(!mod&&!e.altKey&&(key==='v'||key==='p'||key==='t')){setTool(key==='v'?'sel':key==='p'?'pen':'txt');if(key==='t')setTimeout(()=>$('pe-tx').focus(),0);}
  else if(e.key===' '&&!(tg.closest&&tg.closest('button,summary'))){e.preventDefault();if(!space){space=true;wrap.classList.add('pan');}}
});
addEventListener('keyup',e=>{if(e.key===' '){space=false;wrap.classList.remove('pan');}});
addEventListener('blur',()=>{space=false;wrap.classList.remove('pan');});
document.addEventListener('paste',e=>{
  {const tg=T(e);if(tg.closest&&tg.closest('textarea,input'))return;}
  const cd=e.clipboardData;if(!cd)return;
  const fl=[...cd.files].find(x=>/svg/i.test(x.type));if(fl){e.preventDefault();readFile(fl);return;}
  const t=cd.getData('image/svg+xml')||cd.getData('text/plain')||'';
  if(/<svg[\s>]/i.test(t)){e.preventDefault();if(loadText(t,'obrazek'))toast('SVG vloženo. Klikni na tvar, který chceš upravit.');}
  else if(t.trim())toast('Ve schránce není kód SVG.');
});
addEventListener('dragover',e=>{e.preventDefault();if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files'))wrap.classList.add('drop');});
addEventListener('dragleave',e=>{if(!e.relatedTarget)wrap.classList.remove('drop');});
addEventListener('drop',e=>{
  e.preventDefault();wrap.classList.remove('drop');
  const fl=e.dataTransfer.files[0];
  if(fl){if(/^image\/(png|jpeg|webp|gif)$/.test(fl.type)){loadUnder(fl);return;}if(/\.(ttf|otf|woff2?)$/i.test(fl.name)){loadFont(fl);return;}readFile(fl);return;}
  const t=e.dataTransfer.getData('text/plain');if(/<svg[\s>]/i.test(t))loadText(t,'obrazek');
});

/* selection panel */
$('pe-list').addEventListener('click',e=>{const b=e.target.closest('button[data-x]');if(!b)return;const el=cache[+b.dataset.x];if(e.shiftKey&&(sel||group.length))toggleGroup(el);else select(el);});
$('pe-list').addEventListener('pointerover',e=>{const b=e.target.closest('button[data-x]'),el=b?cache[+b.dataset.x]:null;if(el!==hoverEl){hoverEl=el;draw();}});
$('pe-list').addEventListener('pointerleave',()=>{hoverEl=null;draw();});
$('pe-del').onclick=delNodes;
$('pe-tog').onclick=toggle;
$('pe-dels').onclick=delShape;
$('pe-join').onclick=joinNodes;
$('pe-b-uni').onclick=()=>boolOp('unite');
$('pe-b-sub').onclick=()=>boolOp('subtract');
$('pe-b-int').onclick=()=>boolOp('intersect');
$('pe-b-exc').onclick=()=>boolOp('exclude');
$('pe-all').onchange=e=>{showAll=e.target.checked;draw();};
let fH=false;
$('pe-fill').addEventListener('input',e=>{const els=group.length?group:sel?[sel]:[];if(!els.length)return;if(!fH){pushHist(snap());fH=true;}els.forEach(x=>x.style.fill=e.target.value);save();});
$('pe-fill').addEventListener('change',()=>{fH=false;});

/* text panel */
$('pe-t-sel').onclick=()=>setTool('sel');
$('pe-t-pen').onclick=()=>setTool('pen');
$('pe-t-txt').onclick=()=>{setTool('txt');$('pe-tx').focus();};
$('pe-sec-txt').addEventListener('toggle',e=>{if(e.target.open)setTool('txt');else if(tool==='txt')setTool('sel');});
$('pe-tx').addEventListener('input',e=>{ts.txt=e.target.value;pairsUI();draw();});
$('pe-tf').onchange=e=>{ts.fk=e.target.value;ts.kern={};ts.pair=-1;refreshText();};
$('pe-tcol').addEventListener('input',draw);
$('pe-ts').addEventListener('input',e=>{ts.pct=+e.target.value;$('pe-tsv').textContent=ts.pct+'\u00a0%';draw();});
$('pe-tt').addEventListener('input',e=>{ts.track=+e.target.value;$('pe-ttv').textContent=ts.track;draw();});
$('pe-pairs').addEventListener('click',e=>{const b=e.target.closest('button[data-p]');if(!b)return;const i=+b.dataset.p;ts.pair=ts.pair===i?-1:i;pairsUI();draw();});
$('pe-k').addEventListener('input',e=>{if(ts.pair<0)return;ts.kern[ts.pair]=+e.target.value-fontKern(ts.pair);pairsUI();draw();});
$('pe-k0').onclick=()=>{if(ts.pair<0)return;delete ts.kern[ts.pair];pairsUI();draw();};
$('pe-tins').onclick=insertText;
$('pe-tfu').onclick=()=>$('pe-tff').click();
$('pe-tff').onchange=e=>{const fl=e.target.files[0];if(fl)loadFont(fl);e.target.value='';};
async function loadFont(fl){
  if(typeof opentype==='undefined'){try{await LIB['opentype.min.js'];}catch(e){}}if(typeof opentype==='undefined'){toast('Knihovna pro písmo se nenačetla. Zkus stránku obnovit.');return;}
  const b=await fl.arrayBuffer(),sig=String.fromCharCode(...new Uint8Array(b.slice(0,4)));
  if(sig==='wOF2'){toast('Formát WOFF2 tu nejde načíst. Použij .ttf nebo .otf, třeba stažený z Google Fonts.');return;}
  let F;try{F=opentype.parse(b);}catch(err){toast('Tenhle soubor se nepodařilo přečíst jako font.');return;}
  if(!F||F.supported===false){toast('Tenhle font neumím přečíst. Zkus jiný soubor.');return;}
  const k='u'+Date.now(),nm=(F.names.fullName&&(F.names.fullName.en||Object.values(F.names.fullName)[0]))||fl.name;
  fonts[k]=F;FONTS[k]={name:nm};
  const o=document.createElement('option');o.value=k;o.textContent=nm;$('pe-tf').appendChild(o);$('pe-tf').value=k;
  ts.fk=k;ts.kern={};ts.pair=-1;setTool('txt');refreshText();toast('Font '+nm+' je připravený.');
}

/* underlay panel */
$('pe-uup').onclick=()=>$('pe-uf').click();
$('pe-uf').onchange=e=>{const fl=e.target.files[0];if(fl)loadUnder(fl);e.target.value='';};
function loadUnder(fl){
  const r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{und={...und,src:r.result,w:im.naturalWidth,h:im.naturalHeight};uimg.src=r.result;placeUnder();ui();$('pe-sec-und').open=true;toast('Podklad je nahraný. Obkresli ho perem (P).');};im.onerror=()=>toast('Tenhle obrázek se nepodařilo načíst. Zkus PNG nebo JPG.');im.src=r.result;};
  r.readAsDataURL(fl);
}
$('pe-urm').onclick=()=>{und.src='';uimg.removeAttribute('src');placeUnder();ui();};
[['pe-uo','op',v=>v/100],['pe-us','sc',v=>v/100],['pe-ux','x',v=>v],['pe-uy','y',v=>v]].forEach(([id,k,fn])=>$(id).addEventListener('input',e=>{und[k]=fn(+e.target.value);placeUnder();}));
$('pe-ut').onchange=e=>{und.top=e.target.checked;placeUnder();};

/* grid and guides panel */
$('pe-gon').onchange=e=>{grid.on=e.target.checked;draw();save();};
$('pe-gsn').onchange=e=>{grid.snap=e.target.checked;save();};
$('pe-gs').addEventListener('input',e=>{const v=parseFloat(e.target.value);if(v>0){grid.size=v;draw();save();}});
const vc=()=>{const v=VB();return{x:v.x+v.w/2,y:v.y+v.h/2};};
$('pe-gv').onclick=()=>{guides.push({o:'v',v:vc().x});$('pe-sec-grid').open=true;draw();save();};
$('pe-gh').onclick=()=>{guides.push({o:'h',v:vc().y});draw();save();};
$('pe-gc').onclick=()=>{const c=vc();guides.push({o:'v',v:c.x},{o:'h',v:c.y});draw();save();};
$('pe-gx').onclick=()=>{guides=[];draw();save();};

/* check and size panels */
$('pe-con').onchange=e=>{chkOn=e.target.checked;if(chkOn&&!sel)toast('Vyber cestu, kterou chceš zkontrolovat.');draw();};
$('pe-sec-size').addEventListener('toggle',sizes);

/* code panel */
let dT,dHist=false;
dta.addEventListener('focus',()=>{dHist=false;});
dta.addEventListener('input',()=>{clearTimeout(dT);dT=setTimeout(()=>{
  if(!sel)return;const r=parsePath(dta.value);
  dta.classList.toggle('bad',r.err);$('pe-de').hidden=!r.err;if(r.err)return;
  if(!dHist){pushHist(snap());dHist=true;}
  sel.setAttribute('d',dta.value.trim());model=r.cmds;nodes=buildNodes(model);selA.clear();draw();ui();save();
},250);});

/* toolbar */
async function copyText(t,msg){try{await navigator.clipboard.writeText(t);toast(msg);}catch(e){openDlg('copy',t);}}
$('pe-cd').onclick=()=>copyText(dta.value,'Kód cesty je ve schránce.');
$('pe-copy').onclick=()=>svg&&copyText(svgStr(),'SVG je ve schránce.');
function nativeDl(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svgStr()],{type:'image/svg+xml'}));a.download=(name||'obrazek')+'.svg';SR.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);toast('SVG se stahuje.');}
$('pe-dl').onclick=async()=>{
  if(!svg)return;
  if(!dl){nativeDl();return;}
  try{await dl.save({filename:(name||'obrazek')+'.svg',data:svgStr()});}
  catch(e){const c=e&&e.code;toast(c==='declined'?'Stahování zrušeno.':c==='rate_limited'?'Chvilku počkej a zkus to znovu.':'Stáhnout tady nejde, použij Kopírovat SVG.');}
};
$('pe-new').onclick=()=>{if(loadText(BLANK,'logo'))toast('Prázdné plátno 512 × 512. Kresli perem (P) nebo napiš text (T).');};
$('pe-open').onclick=()=>$('pe-file').click();
$('pe-file').onchange=e=>{const fl=e.target.files[0];if(fl)readFile(fl);e.target.value='';};
$('pe-sample').onclick=loadSample;
$('pe-undo').onclick=undo;$('pe-redo').onclick=redo;
$('pe-zi').onclick=()=>zoomAt(1.25,...mid());
$('pe-zo').onclick=()=>zoomAt(0.8,...mid());
$('pe-zl').onclick=()=>zoomAt(1/zoom,...mid());
$('pe-fit').onclick=fit;

const dlg=$('pe-dlg');let dMode='paste';
function openDlg(mode,text=''){
  dMode=mode;const x=$('pe-dx'),p=mode==='paste';
  $('pe-dt').textContent=p?'Vložit kód SVG':'Zkopíruj kód';
  $('pe-dn').textContent=p?'Vlož celý kód, který začíná <svg. Funguje i Copy as SVG z Figmy.':'Schránka tady není dostupná. Kód je označený, zkopíruj ho zkratkou ⌘C nebo Ctrl+C.';
  x.readOnly=!p;x.value=p?'':text;$('pe-dok').textContent=p?'Načíst':'Hotovo';$('pe-dc').hidden=!p;
  try{dlg.showModal();}catch(e){dlg.setAttribute('open','');}
  x.focus();if(!p)x.select();
}
$('pe-paste').onclick=()=>openDlg('paste');
$('pe-dc').onclick=()=>dlg.close();
$('pe-dok').onclick=()=>{if(dMode==='paste'){if(loadText($('pe-dx').value,'obrazek')){dlg.close();toast('SVG načteno. Klikni na tvar, který chceš upravit.');}}else dlg.close();};

/* downloads capability, if this view has it */
try{const u=window.claude&&window.claude.use&&window.claude.use('downloads');if(u&&u.then)u.then(x=>{dl=x;if(x){}}).catch(()=>{});}catch(e){}

/* boot, keeping the drawing across reloads */
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({svg:svgStr(),name,sample:isSample,guides,grid}));
const boot=d=>{
  let s=d&&d.svg?d:null;
  if(!s){try{s=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}}
  if(s&&s.svg){isSample=!!s.sample;wrap.classList.toggle('note',isSample);}
  if(s&&s.svg&&mountStr(s.svg,false)){
    name=s.name||'obrazek';$('pe-note').hidden=!isSample;
    if(Array.isArray(s.guides))guides=s.guides.filter(g=>g&&(g.o==='v'||g.o==='h')&&isFinite(g.v));
    if(s.grid&&typeof s.grid==='object'){grid={on:!!s.grid.on,size:+s.grid.size>0?+s.grid.size:grid.size,snap:!!s.grid.snap};$('pe-gon').checked=grid.on;$('pe-gsn').checked=grid.snap;$('pe-gs').value=grid.size;}
    list();
    if(isSample){const el=shapes()[0];if(el){select(el,false);if(nodes[1])selA.add(nodes[1].a[0]);}}
    draw();ui();
  }
  else loadSample();
};
if(hot&&hot.ready)hot.ready(boot);else boot((hot&&hot.data)||{});
}

}
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
