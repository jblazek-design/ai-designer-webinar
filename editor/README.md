# Editor bodů SVG – AI Designer

Nástroj pro studenty AI Designera: úprava bodů SVG, pero, text s kerningem a převodem na křivky,
podklad pro obkreslení, mřížka a vodítka, kontrola křivek, test malé velikosti, sjednocení
a odečítání tvarů, spojování bodů.

## Jak se načítá

Webflow stránka (kurzy/ai-designer/…) má v patičce jediný řádek. Heslo hlídá vstupní obrazovka v editor.js (HASH v build_webflow.py).

```html
<script src="https://jblazek-design.github.io/ai-designer-webinar/editor/editor.js"></script>
```

`editor.js` si vytvoří celoobrazovkovou vrstvu (shadow DOM, takže se nepere se styly Webflow),
dotáhne `opentype.min.js`, `paper-core.min.js` a výchozí fonty z této složky a písmo AIDHead
z `../assets/fonts/`.

## Úpravy

`editor.js` je generovaný – needitovat ručně. Zdroj je Claude artifact „Editor bodů SVG“
(index.html), build: `python3 build_webflow.py <cesta k repu>` (index.html musí ležet vedle skriptu).

## Licence

- opentype.js 1.3.4 – MIT (Frederik De Bleser)
- paper.js 0.12.18 (paper-core) – MIT (Jürg Lehni, Jonathan Puckey)
- Space Grotesk Bold, Instrument Serif – SIL Open Font License 1.1 (zúžené na latinku a češtinu)
