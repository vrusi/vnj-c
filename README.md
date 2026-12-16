# VNJ C – zbierka na skúšku

Web (GitHub Pages) so všetkým na jednom mieste. Stránky sú statické, bez buildu.

| Stránka | Čo to je |
|---|---|
| `index.html` | **Domov**: vyhľadávanie naprieč otázkami, pomôckami a ťahákom, rozcestník, pokrok, ťahák |
| `otazky.html` | cvičné otázky (Učenie) a Skúška nanečisto. Hash: `#skuska`, `#zopakovat`, `#predmet-<kľúč>`, `#q-<id>` |
| `postup.html` | trenažér navigačného príkladu: postup (20 krokov), z pamäti, poradie, schody DVSP, príklady 1–9 na mape. Taby cez hash: `#postup`, `#pamat`, `#poradie`, `#schody`, `#priklady` |
| `trojuholnik.html` | interaktívny navigačný trojuholník s uhlomerom |
| `map.jpg` | fotka cvičnej mapy (kalibrovaná v `postup.html`, konštanta `FIT`) |
| `nav.js` | spoločné menu, vkladá sa do každej stránky |
| `q-*.js` | texty otázok podľa predmetov (`window.QUESTIONS`) |

## Pridanie otázky
Pridaj objekt do príslušného `q-*.js` (polia `id`, `s`, `t`, `q`, `a`). Vyhľadávanie ju nájde automaticky.

## Pridanie novej stránky
1. Vlož `<script src="nav.js"></script>` pred `</body>`.
2. Pridaj ju do poľa `links` v `nav.js` a do poľa `PAGES` v `index.html` (aby sa dala nájsť vyhľadávaním).

## Poznámky
- `postup.html` je jeden samostatný súbor (HTML, CSS aj JS), len s `map.jpg` navyše.
- Mapa je fotka, takže presnosť odčítania súradníc je asi ±0,2 NM.
