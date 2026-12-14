// Plavební nauka
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{
  id: "nauka-nazvoslovi", s: "nauka", t: "Názvoslovie",
  q: "Popíšte názvoslovie hlavných častí jachty a jej hlavné rozmery.",
  a: `
  <ul>
    <li><b>Trup</b>: príď (bow), záď (stern), pravobok (starboard), ľavobok (port), paluba, kokpit, kýl, kormidlo, podpalubie, priečky.</li>
    <li><b>Oplachtenie a takeláž</b>: stožiar, ráhno (boom), salingy (rozpery), <b>stále lanoví</b> (predný stěh, zadný stěh, vanty) a <b>pohyblivé lanoví</b> (fały = zdvíhacie laná, škoty = otěže, topenant, vang, refovacie laná).</li>
    <li><b>Plachty</b>: hlavná plachta (grot), kosatka alebo genoa (predná), spinaker alebo gennaker.</li>
    <li><b>Časti plachty</b>: predný, zadný a spodný lik. Rohy: hlava (vrchol), čelný roh (tack), škotový roh (clew).</li>
    <li><b>Kovanie</b>: navijaky (winche), rohatinky (cleaty), stopery, kladky, koľajnica škotu (traveller).</li>
  </ul>
  <h3>Hlavné rozmery</h3>
  <ul>
    <li><b>Dĺžka cez všetko (LOA)</b>, dĺžka na vodoryske (LWL),</li>
    <li><b>šírka (beam)</b>, <b>ponor (draft)</b>, výška stožiara nad hladinou (air draft, kvôli mostom),</li>
    <li>výtlak (hmotnosť jachty).</li>
  </ul>`
},
{
  id: "nauka-stabilita", s: "nauka", t: "Stabilita",
  q: "Vysvetlite priečnu a smerovú stabilitu jachty.",
  a: `
  <ul>
    <li><b>Priečna stabilita</b>: schopnosť jachty vrátiť sa po náklone do vzpriamenej polohy.</li>
    <li>Pôsobí <b>ťažisko G</b> (hmotnosť dolu) a <b>vztlakové centrum B</b> (vztlak hore). Pri náklone sa B posunie na naklonený bok a vznikne <b>vzpriamovací moment</b>.</li>
    <li><b>Metacentrum M</b>: priesečník vztlakovej sily so stredovou rovinou. Vzdialenosť <b>GM</b> (metacentrická výška) je mierou počiatočnej stability. Ak je G nad M, loď je nestabilná.</li>
    <li><b>Tvarová stabilita</b> vychádza zo šírky trupu (katamarán, široké lode) a je veľká pri malom náklone. <b>Záťažová stabilita</b> vychádza z ťažkého balastného kýlu (nízke G), pri kýlovej plachetnici rastie s náklonom.</li>
    <li>Stabilitu zhoršuje voda v podpalubí (voľná hladina), ťažké veci vysoko (na palube, na stožiari) a otvorené otvory pri veľkom náklone.</li>
    <li><b>Smerová stabilita</b>: schopnosť jachty držať kurz bez neustálych korekcií kormidlom. Zlepšuje ju dlhý kýl a správne vyvážené plachty.</li>
  </ul>`
},
{
  id: "nauka-sily", s: "nauka", t: "Sily na plachetnici",
  q: "Vysvetlite aerodynamickú a hydrodynamickú silu a rovnováhu síl a momentov na plachetnici. Čo je návetrnosť a závetrnosť?",
  a: `
  <ul>
    <li>Vietor obteká plachtu ako krídlo. Na závetrnej strane je podtlak, na návetrnej pretlak, a tak vzniká <b>aerodynamická sila</b>.</li>
    <li>Tá sa rozkladá na <b>hnaciu silu</b> (dopredu) a <b>bočnú (driftovú) silu</b>, ktorá loď tlačí do boku a nakláňa ju.</li>
    <li>Kýl a kormidlo pri pohybe vytvárajú <b>hydrodynamickú silu</b>, ktorá pôsobí proti bočnej sile. Preto plachetnica môže plávať aj proti vetru (s malým snosom).</li>
    <li><b>Náklonný moment</b> (aerodynamická sila × výška) je v rovnováhe so <b>vzpriamovacím momentom</b> (stabilita).</li>
    <li><b>Centrum plachtovania (CE)</b> a <b>laterálne centrum odporu (CLR)</b>:
      <ul>
        <li>ak je CE <b>za</b> CLR, loď sa stáča do vetra: <b>návetrnosť</b>,</li>
        <li>ak je CE <b>pred</b> CLR, loď odpadá od vetra: <b>závetrnosť</b> (nebezpečné, pri poruche kormidla odpadne).</li>
      </ul>
    </li>
    <li>Mierna návetrnosť je žiaduca. Nadmernú zmenšíš <b>refovaním hlavnej plachty</b>, zmenšením náklonu alebo povolením škotu hlavnej plachty.</li>
  </ul>`
},
{
  id: "nauka-manevrovani", s: "nauka", t: "Manévrovanie",
  q: "Aké sú kurzy voči vetru a hlavné zásady manévrovania plachetnicou? Popíšte obraty.",
  a: `
  <ul>
    <li><b>Kurzy voči vetru</b>: mŕtvy uhol (proti vetru, asi ±40–45°, nedá sa plávať), <b>ostrý kurz</b> (close hauled), <b>polovetr</b> (vietor z boku, beam reach), <b>zadobočák</b> (broad reach), <b>zadný vietor</b> (run).</li>
    <li><b>Stavanie plachiet</b>: proti vetru (príď do vetra) najprv hlavná, potom kosatka. Sťahovanie v opačnom poradí.</li>
    <li><b>Trim</b>: plachta má byť pritiahnutá len tak, aby nekmitala predným likom. Pomôckou sú bavlnky (telltales). Čím ostrejší kurz, tým viac pritiahnuté.</li>
    <li><b>Obrat proti vetru (stáčanie, tack)</b>: „Pripraviť k obratu!“, „Obraciame!“. Príď prejde cez smer vetra a kosatka sa prehodí na druhú stranu.</li>
    <li><b>Obrat po vetre (jibe)</b>: záď prechádza cez vietor. Ráhno <b>kontrolovane pritiahnuť</b> na stred a potom povoliť. Hrozí úder ráhnom a poškodenie takeláže. Pri silnom vetre radšej obrat proti vetru („kuracia otočka“).</li>
    <li>Pri zadnom vetre hrozí nechcený jibe, preto použiť <b>zábranu ráhna</b> (preventer).</li>
  </ul>`
},
{
  id: "nauka-refovani", s: "nauka", t: "Refovanie",
  q: "Kedy a ako refovať plachty za plavby?",
  a: `
  <ul>
    <li><b>Refovať skôr, než je to nutné</b> („ak ťa napadne refovať, je čas“). Spravidla pri 4–5 Bf podľa lode, pri nadmernom náklone, návetrnosti alebo pred noci.</li>
    <li><b>Klasický ref hlavnej plachty</b>:
      <ol>
        <li>loď na ostrý kurz alebo do driftu, kosatka trochu povolená,</li>
        <li>povoliť škot hlavnej plachty a vang, napnúť topenant,</li>
        <li>povoliť fał a zaháknuť refovacie oko predného liku na hák pri ráhne,</li>
        <li>napnúť fał,</li>
        <li>napnúť refovacie lano zadného liku,</li>
        <li>dotiahnuť škot a vang, voľnú plachtu zviazať (refovacie šnúrky).</li>
      </ol>
    </li>
    <li><b>Rolovacia hlavná alebo kosatka (furling)</b>: zrolovať o potrebnú časť, škot povoliť a rolovacie lano držať na winchi. Kosatku rolovať na ostrom kurze s trochu povoleným škotom.</li>
    <li>Pri refovaní mať posádku istenú úvazkami.</li>
  </ul>`
},
{
  id: "nauka-zachranne", s: "nauka", t: "Bezpečnostné vybavenie",
  q: "Aké sú individuálne záchranné prostriedky na jachte a čo predpisuje vyhláška 315/2000?",
  a: `
  <ul>
    <li><b>Záchranné vesty</b>: v počte <b>zodpovedajúcom počtu osôb</b> na palube (§ 9). Pre more ideálne 150 N, automaticky nafukovacie, s úvazkom, svetlom, píšťalkou a reflexnými pásmi. Kontrolovať patróny a spúšťač.</li>
    <li><b>2 záchranné kruhy alebo podkovy</b> s menom jachty a rejstříkovým přístavem, na oboch bokoch. Jeden s <b>plávajúcim lankom aspoň 20 m</b>, druhý so <b>samozažíhacím svetlom</b> alebo svetelno-dymovou bójou.</li>
    <li><b>Bezpečnostné pásy s lanom (úvazky)</b> a bezpečnostné lano na oboch bokoch (jackstays). V oblasti plavby I–III aspoň pre polovicu osôb na palube.</li>
    <li><b>Záchranný vor</b> (oblasť I/II) alebo <b>člun so vztlakovými komorami</b> (oblasť III/IV) pre počet osôb podľa rejstříkového listu. Vor má mať platnú revíziu.</li>
    <li>Ďalej: vrhacie lanko, lekárnička vo vodotesnom obale, VHF.</li>
  </ul>
  <div class="tip">Oblasti vo vyhláške: I bez obmedzenia, II do 200 NM, III do 20 NM (= C), IV do 3 NM, V do 0,75 NM od pobrežia.</div>`
},
{
  id: "nauka-pyro", s: "nauka", t: "Pyrotechnika",
  q: "Aké pyrotechnické prostriedky má jachta mať a ako sa používajú?",
  a: `
  <ul>
    <li>Pyrotechnika s <b>vyznačenou dobou použiteľnosti</b> (vyhl. 315, § 4):
      <ul>
        <li>oblasť I a II: aspoň <b>6 červených svetlíc alebo pochodní + 1 oranžový dymový signál</b>,</li>
        <li>oblasť III, IV a V (aj C): aspoň <b>3 červené svetlice alebo pochodne</b>.</li>
      </ul>
    </li>
    <li><b>Ručná červená svetlica (pochodeň)</b>: horí asi 1 min. Ukazuje presnú polohu, keď je záchranca blízko.</li>
    <li><b>Padáková raketa</b>: vystúpi asi do 300 m, horí asi 40 s. Je viditeľná zďaleka a privoláva pomoc.</li>
    <li><b>Oranžový dym</b>: cez deň, hlavne pre lietadlo alebo vrtuľník.</li>
    <li><b>Biela svetlica</b>: upozornenie na seba (hrozba zrážky), nie núdzový signál.</li>
    <li><b>Zásady</b>: držať na <b>závetrnej strane</b>, ruku natiahnutú nad hladinu, nemieriť na ľudí ani na plachty. Raketu odpaľovať takmer zvislo (pri silnom vetre mierne proti vetru). Pyrotechniku skladovať v suchu, vodotesne, po expirácii odovzdať.</li>
    <li>Používať, až keď je nádej, že ju niekto uvidí. Nepoužívať zbytočne.</li>
  </ul>`
},
{
  id: "nauka-pozar", s: "nauka", t: "Požiar",
  q: "Príčiny požiarov na jachte, prevencia a protipožiarne prostriedky. Ako postupovať pri požiari?",
  a: `
  <ul>
    <li><b>Príčiny</b>: <b>plyn</b> (únik, varič), palivo a výpary benzínu, skrat v elektroinštalácii, prehriatie motora, fajčenie, nabíjanie batérií (vodík).</li>
    <li><b>Prevencia</b>: zatvárať plynový ventil, kontrolovať hadice, vetrať motorový priestor (pri benzíne pred štartom), poistky, nenechávať varič bez dozoru, poriadok.</li>
    <li><b>Vybavenie podľa vyhlášky</b> (§ 5): <b>prenosný hasiaci prístroj</b> (náplň 2–6 kg), <b>požiarne vedro</b> 5–10 l s lankom, <b>požiarna sekera</b>. Jachta bez motoru dlhšia ako 12 m má 2 hasiace prístroje. Pri motore ďalšie podľa výkonu.</li>
    <li><b>Hasivá</b>: <b>práškový (ABC)</b> je univerzálny, <b>CO₂</b> na elektriku a motor (v uzavretom priestore pozor na udusenie), pena na palivá, <b>hasiaca deka</b> na panvicu a oblečenie. <b>Voda</b> sa hodí na drevo a textil, nie na olej a elektriku.</li>
    <li><b>Postup</b>:
      <ol>
        <li>vyhlásiť poplach,</li>
        <li><b>uzavrieť palivo a plyn, vypnúť elektriku</b>,</li>
        <li>natočiť loď tak, aby vietor odnášal oheň a dym <b>od posádky</b> a od zvyšku lode,</li>
        <li>hasiť od základne plameňa,</li>
        <li>motorový priestor neotvárať naplno, hasiaci prístroj vystreliť cez malý otvor,</li>
        <li>pripraviť vesty a vor, podľa situácie MAYDAY alebo PAN-PAN.</li>
      </ol>
    </li>
  </ul>`
},
{
  id: "nauka-lana", s: "nauka", t: "Laná a uzly",
  q: "Aké syntetické laná sa používajú na jachte a aké základné uzly treba ovládať?",
  a: `
  <h3>Laná</h3>
  <ul>
    <li><b>Polyester (dacron)</b>: pevný, málo pružný, odolný voči UV. Fały a škoty.</li>
    <li><b>Polyamid (nylon)</b>: <b>pružný</b>, tlmí trhnutia. Kotevné a vyväzovacie laná.</li>
    <li><b>Polypropylén</b>: ľahký, <b>pláva</b>, menej pevný a citlivý na UV. Záchranné a hádzacie laná, vlečenie člna.</li>
    <li><b>Dyneema / Spectra, aramid</b>: veľmi pevné, takmer bez ťažnosti. Fały na pretekárskych lodiach.</li>
    <li>Konce lán zatavené alebo omotané, laná chrániť pred odieraním.</li>
  </ul>
  <h3>Uzly (praktická ukážka býva povinná)</h3>
  <ul>
    <li><b>Osmičkový</b>: zarážkový na konci škotu.</li>
    <li><b>Plochý (refovací)</b>: spojenie dvoch rovnako hrubých lán, refovacie šnúrky.</li>
    <li><b>Škotový</b>: spojenie lán rôznej hrúbky.</li>
    <li><b>Lodná slučka (clove hitch)</b>: rýchle uviazanie na kolík alebo zábradlie (odrazníky).</li>
    <li><b>Dračia slučka (bowline)</b>: pevné oko, ktoré sa nesťahuje a ľahko sa rozväzuje. Vyväzovanie, záchrana.</li>
    <li><b>Vyviazanie na rohatinku</b>: otáčka okolo, osmička cez rohy, zaistenie spätnou slučkou.</li>
  </ul>`
},
{
  id: "nauka-stale-lanovi", s: "nauka", t: "Stále lanoví",
  q: "Čo je stále lanoví a okutí? Aké druhy oceľových lán poznáte a ako sa laná spájajú s okutím?",
  a: `
  <ul>
    <li><b>Stále lanoví</b> drží stožiar: <b>predný stěh</b>, <b>zadný stěh</b>, <b>vanty</b> (horné a dolné, cez salingy). Väčšinou z nerezových oceľových lán.</li>
    <li><b>Oceľové laná</b>:
      <ul>
        <li><b>1×19</b>: tuhé, malý prieťah, na stále lanoví,</li>
        <li><b>7×7</b>: ohybnejšie,</li>
        <li><b>7×19</b>: najohybnejšie, na pohyblivé laná a cez kladky.</li>
      </ul>
      Alternatívou je tyčové lanoví (rod) alebo syntetické.
    </li>
    <li><b>Okutie</b>: napínáky (turnbuckles), lisované alebo skrutkové terminály, šekle, oká, závlačky.</li>
    <li><b>Spojenie lán s okutím</b>: oko so <b>srdcovkou (kausou)</b> zalisované alebo zaplietané, lisovaný terminál, skrutkový terminál (Sta-Lok, Norseman), lanové svorky (len núdzovo).</li>
    <li><b>Kontrola</b>: prasknuté drôtiky (hlavne pri termináloch), korózia, ohnuté terminály, poistené závlačky na napínákoch, chafing.</li>
  </ul>`
},
{
  id: "nauka-priprava", s: "nauka", t: "Príprava k plavbe",
  q: "Ako pripraviť jachtu na plavbu? Čo skontrolovať pri prevzatí?",
  a: `
  <ul>
    <li><b>Doklady</b>: rejstříkový list, osvedčenie, poistka, crew list, licencia rádiostanice.</li>
    <li><b>Trup a kormidlo</b>: zatekanie, stav ventilov (seacocks), vôľa kormidla, núdzová kormidlová páka.</li>
    <li><b>Motor</b>: olej, chladiaca kvapalina, remeň, palivo, odlučovač vody. Po štarte skontrolovať <b>výtok chladiacej vody</b> z výfuku a nabíjanie.</li>
    <li><b>Elektrika</b>: batérie, navigačné svetlá, prístroje, VHF (rádiová skúška).</li>
    <li><b>Plachty a laná</b>: stav plachiet, fałov, škotov, rolovacieho systému, stálého lanovia.</li>
    <li><b>Kotva a reťaz</b>: naviják, dĺžka reťaze, upevnenie konca reťaze.</li>
    <li><b>Bezpečnostné vybavenie</b>: vesty, kruhy, úvazky, vor (revízia), pyrotechnika (exspirácia), hasiace prístroje, lekárnička, ručná pumpa.</li>
    <li><b>Navigácia</b>: mapy, príručky, kompas, plotter, ručný kompas, ďalekohľad.</li>
    <li><b>Zásoby</b>: voda, palivo, plyn, potraviny.</li>
    <li><b>Inštruktáž posádky</b>: vesty, MOB, hasiace prístroje, plyn, toaleta, rádio, ventily, kto zastúpi velitele.</li>
    <li>Pred vyplávaním si overiť <b>predpoveď počasia</b> a naplánovať trasu.</li>
  </ul>`
},
{
  id: "nauka-vyvazani", s: "nauka", t: "Vyväzovanie a kotvy",
  q: "Ako vyviazať jachtu u brehu? Aké sú druhy kotiev?",
  a: `
  <h3>Vyväzovanie</h3>
  <ul>
    <li><b>Bokom k móle</b>: predné a zadné vyväzovacie lano + <b>springy</b> (predný a zadný), ktoré bránia pohybu dopredu a dozadu. Odrazníky na bok.</li>
    <li><b>Zádou k móle (Stredomorie)</b>: dve záďové laná na mólo, príď drží <b>mooring</b> (lazy line) alebo vlastná kotva spustená z prídy pri cúvaní.</li>
    <li>Na <b>vyväzovaciu bóju</b>: lano cez oko bóje späť na loď (nie natrvalo uviazané), pri dlhšom pobyte dve laná.</li>
    <li>Brať do úvahy príliv, vietor a odiery.</li>
  </ul>
  <h3>Druhy kotiev</h3>
  <ul>
    <li><b>Pluhová (CQR)</b>, <b>Delta</b>: univerzálne, dobré v piesku a bahne.</li>
    <li><b>Bruce</b> (kotva s pazúrmi), <b>Rocna/Spade</b> (moderné, vysoká držnosť).</li>
    <li><b>Danforth</b> (plochá s otočnými ramenami): piesok a bahno, ľahká, druhá kotva.</li>
    <li><b>Skladacia (drapák)</b>: pre člny, kamenité dno.</li>
    <li>Zle držia na tráve (posidónia) a skalách.</li>
  </ul>`
},
{
  id: "nauka-kotveni", s: "nauka", t: "Vyväzovanie a kotvy",
  q: "Ako správne zakotviť jachtu a skontrolovať polohu na kotve?",
  a: `
  <ul>
    <li><b>Výber kotviska</b>: chránené pred vetrom a vlnami (aj pred očakávanou zmenou vetra), vhodné dno (piesok alebo bahno, nie tráva a skaly), dostatok miesta na otáčanie, hĺbka, žiadny zákaz kotvenia, káble ani potrubia na mape.</li>
    <li><b>Dĺžka reťaze</b>: aspoň <b>3–5× hĺbka</b> pri reťazi, <b>5–7×</b> pri lane (+ kúsok reťaze). Pri silnom vetre viac.</li>
    <li><b>Postup</b>:
      <ol>
        <li>priblížiť sa proti vetru, zastaviť,</li>
        <li>spúšťať kotvu, keď loď začne ísť pomaly <b>dozadu</b>,</li>
        <li>vypustiť reťaz, aby sa neukladala na kopu,</li>
        <li>kotvu <b>zatiahnuť motorom vzad</b>,</li>
        <li>skontrolovať, či drží.</li>
      </ol>
    </li>
    <li><b>Kontrola</b>: <b>orientačné body v zákryte</b> alebo náměry, kotvový alarm na GPS, ruka na reťazi (vibrácie znamenajú, že kotva sa smýka).</li>
    <li>Kotevné svetlo v noci, guľa cez deň.</li>
    <li><b>Dve kotvy</b>: pri silnom vetre do V (asi 45°) alebo za sebou. Pri zmenách vetra pozor na zamotanie.</li>
    <li><b>Vytiahnutie</b>: pomaly plávať ku kotve, vyťahovať reťaz, kotvu nad dnom vytrhnúť.</li>
  </ul>`
},
{
  id: "nauka-mob", s: "nauka", t: "Muž cez palubu",
  q: "Popíšte manéver muž cez palubu (MOB).",
  a: `
  <ol>
    <li>Zakričať <b>„Muž cez palubu!“</b> (vpravo / vľavo).</li>
    <li>Okamžite <b>hodiť kruh alebo podkovu</b> a bóju so svetlom.</li>
    <li>Určiť <b>pozorovateľa</b>, ktorý nespustí oči z osoby a ukazuje na ňu rukou.</li>
    <li>Stlačiť <b>MOB na GPS</b>, poznačiť čas a polohu.</li>
    <li><b>Manéver</b>:
      <ul>
        <li><b>Quick stop</b>: okamžite ostro do vetra, obrat proti vetru bez povolenia kosatky, loď sa zastaví a krúži okolo osoby.</li>
        <li>Alebo <b>osmičkový manéver</b>: na polovetr, odplávať asi 3–5 dĺžok lode, obrat proti vetru, späť na zadobočák a priblížiť sa <b>ostrým kurzom</b> s povolenými plachtami tak, aby loď zastala pri osobe na <b>závetrnej strane</b>.</li>
        <li><b>Pod motorom</b>: priblížiť sa proti vetru alebo vlnám. Pri osobe <b>vypnúť vrtuľu (neutrál)</b>, lebo hrozí zranenie.</li>
      </ul>
    </li>
    <li><b>Vytiahnutie</b>: lano, záchranná slučka (Lifesling), kladkostroj na ráhne, plavecké schodíky. Pri hypotermii vyťahovať <b>vodorovne</b>.</li>
    <li>Ak osobu nevidno alebo hrozí ohrozenie života, vyslať <b>MAYDAY</b> (alebo DSC alarm).</li>
  </ol>
  <div class="tip">Prevencia: úvazky v noci, za zlého počasia a pri práci na prove. Nikdy nemočiť cez zábradlie.</div>`
},
{
  id: "nauka-opusteni", s: "nauka", t: "Opustenie jachty",
  q: "Kedy a ako opustiť jachtu?",
  a: `
  <ul>
    <li>Jachtu opúšťame <b>až keď je to nevyhnutné</b> („do voru sa nastupuje smerom hore“). Kým loď pláva, je väčšia a lepšie viditeľná ako vor.</li>
    <li>Velitel opúšťa jachtu <b>posledný</b> (§ 38 zákona 61/2000).</li>
  </ul>
  <h3>Postup</h3>
  <ol>
    <li><b>MAYDAY</b> (VHF 16 / DSC), aktivovať <b>EPIRB</b>,</li>
    <li>obliecť <b>teplé oblečenie a vesty</b>,</li>
    <li>pripraviť <b>grab bag</b>: ručné VHF, pyrotechnika, voda, PLB, SART, lieky, doklady, baterka, jedlo, nôž,</li>
    <li>vor spustiť na lane (lano pevne uviazané na loď), potiahnutím lana ho nafúknuť,</li>
    <li>nastúpiť <b>suchý</b>, ak je to možné, najsilnejší ako prvý,</li>
    <li>odrezať lano a odplávať od lode,</li>
    <li>vyhodiť <b>morskú kotvu</b>, ostať pri sebe, držať hliadky, chrániť sa pred chladom.</li>
  </ol>`
},
{
  id: "nauka-nasednuti", s: "nauka", t: "Nasadnutie na dno",
  q: "Čo robiť, keď jachta nasadne na dno?",
  a: `
  <ol>
    <li>Okamžite skúsiť <b>motor vzad</b>, ak je dno mäkké a loď sa nezatláča ďalej. Plachty povoliť alebo stiahnuť, aby loď nehnali na plytčinu.</li>
    <li><b>Kontrola škôd</b>: zatekanie (podlahy, kýl, kormidlo), zranenia posádky.</li>
    <li><b>Zistiť hĺbku</b> okolo lode (olovnica, hĺbkomer), kde je hlbšia voda.</li>
    <li><b>Zmenšiť ponor</b>: <b>naklonenie</b> (posádka na bok, ráhno vytočené s človekom alebo ťarchou), odľahčenie lode.</li>
    <li><b>Vyniesť kotvu</b> člnom do hlbšej vody a sťahovať sa na nej navijakom.</li>
    <li>Pomoc inej lode (vlečenie). Dohodnúť podmienky, aby nešlo o záchranu majetku (salvage).</li>
    <li>V prílivových vodách počkať na príliv a pripraviť loď, aby sa pri odlive nepreklopila nevhodne.</li>
    <li>Za plavby signalizovať <b>nasadnutie</b> (2 červené + kotevné, cez deň 3 gule). Urobiť zápis do lodného denníka a po uvoľnení skontrolovať kýl, kormidlo a vrtuľu.</li>
  </ol>`
},
{
  id: "nauka-motor", s: "nauka", t: "Motor",
  q: "Aké motory sa používajú na jachtách, ako sa chladia a ako vyzerá palivová sústava a údržba?",
  a: `
  <ul>
    <li><b>Diesel (vznetový)</b>: štandard pre vstavané motory. Bezpečnejšie palivo, bez zapaľovania.</li>
    <li><b>Benzínový</b>: hlavne prívesné motory. Výpary sú ťažšie ako vzduch a výbušné, preto vetrať.</li>
    <li><b>Chladenie</b>:
      <ul>
        <li><b>priame</b>: morská voda prechádza motorom (koroduje, staršie a prívesné motory),</li>
        <li><b>nepriame</b>: uzavretý okruh s chladiacou kvapalinou a výmenníkom, ktorý chladí morská voda.</li>
      </ul>
      Morskú vodu ženie <b>impeler</b>. Kontrolovať <b>výtok vody z výfuku</b> a filter morskej vody, ventil morskej vody musí byť otvorený.
    </li>
    <li><b>Palivová sústava</b>: nádrž → <b>odlučovač vody (sedimentér)</b> → podávacie čerpadlo → <b>jemný filter</b> → vstrekovacie čerpadlo a vstrekovače. Po zavzdušnení treba <b>odvzdušniť</b>.</li>
    <li><b>Údržba</b>: výmena oleja a filtrov podľa motohodín (spravidla 100–250 h), impeler, remeň, chladiaca kvapalina, anóda.</li>
    <li><b>Kontrolné prístroje</b>: tlak oleja, teplota, nabíjanie (kontrolky), otáčkomer, motohodiny. Ak sa rozsvieti tlak oleja alebo teplota, <b>motor okamžite vypnúť</b>.</li>
  </ul>`
},
{
  id: "nauka-vrtule", s: "nauka", t: "Vrtuľa",
  q: "Aké druhy lodných vrtúľ poznáte a aký majú vplyv na plavbu?",
  a: `
  <ul>
    <li><b>Pevná</b>: jednoduchá, ale pod plachtami brzdí.</li>
    <li><b>Sklopná</b> a <b>natáčacia (feathering)</b>: pod plachtami malý odpor.</li>
    <li>Podľa smeru otáčania (pri pohľade zozadu pri chode vpred) <b>pravotočivá</b> a <b>ľavotočivá</b>.</li>
    <li><b>Vrtuľový efekt (prop walk)</b>: vrtuľa ťahá záď do strany, najsilnejšie pri <b>chode vzad</b>. Pravotočivá vrtuľa ťahá pri cúvaní záď <b>doľava</b>. Treba ho poznať a využiť pri pristávaní (zistiť na mieste krátkym spätným chodom).</li>
    <li><b>Kormidlo</b> je účinné len pri prúdení vody. Pri chode vpred ho ofukuje vrtuľa, pri chode vzad je slabé, kým loď nenaberie rýchlosť.</li>
    <li>Pozor na laná vo vode (namotanie na vrtuľu) a na osoby vo vode.</li>
  </ul>`
},
{
  id: "nauka-elektro", s: "nauka", t: "Elektroinštalácia",
  q: "Popíšte elektrickú inštaláciu na jachte, akumulátory, ich kapacitu, nabíjanie a údržbu.",
  a: `
  <ul>
    <li><b>12 V (24 V) DC</b>: svetlá, prístroje, čerpadlá, chladnička. <b>Štartovacia batéria</b> je oddelená od <b>servisnej</b> (domácej), hlavné vypínače a poistky.</li>
    <li><b>230 V AC</b> z brehovej prípojky alebo z meniča (invertora). Pozor na korózne prúdy a uzemnenie.</li>
    <li><b>Akumulátory</b>: olovené (zaplavené, AGM, gélové), lítiové (LiFePO₄, ľahké, hlbšie vybíjanie).</li>
    <li><b>Kapacita</b> v Ah. Olovené vybíjať <b>najviac do asi 50 %</b>, inak sa ničia. Spotreba = prúd (A) × čas (h). Napríklad chladnička 4 A × 12 h = 48 Ah.</li>
    <li><b>Nabíjanie</b>: alternátor motora, nabíjačka z brehu, solárny panel, veterná turbína. Plne nabitá olovená batéria má asi 12,7 V v pokoji, 12,0 V znamená asi vybitá.</li>
    <li><b>Údržba</b>: čisté a dotiahnuté svorky, elektrolyt (pri zaplavených), <b>vetranie</b> (pri nabíjaní vzniká vodík), batérie pevne uchytené.</li>
  </ul>`
},
{
  id: "nauka-plyn", s: "nauka", t: "Plyn",
  q: "Aké variče sa používajú na jachte a ako kontrolovať a udržiavať plynovú inštaláciu?",
  a: `
  <ul>
    <li><b>Variče</b>: na <b>propán-bután</b> (najbežnejšie), liehové, petrolejové, elektrické a indukčné. Kardanovo zavesené (gimbal) kvôli náklonu, so zábradlím a úchytmi na hrnce.</li>
    <li><b>Nebezpečenstvo</b>: plyn je <b>ťažší ako vzduch</b>, hromadí sa v podpalubí a v žľabe a hrozí <b>výbuch</b>.</li>
    <li><b>Fľaša</b> v samostatnej odvetrávanej skrinke s odtokom von cez palubu (v kokpite).</li>
    <li><b>Zásady</b>:
      <ul>
        <li>po použití zatvoriť <b>ventil na fľaši</b> (alebo elektromagnetický ventil), aj na noc,</li>
        <li>varič s <b>poistkou plameňa</b> (termočlánok),</li>
        <li>kontrolovať <b>hadice</b> (vek, praskliny) a spoje <b>mydlovou vodou</b> (nikdy plameňom),</li>
        <li><b>detektor plynu</b> pri dne,</li>
        <li>pri úniku: zavrieť ventil, neiskriť (vypínače), vetrať a vypumpovať.</li>
      </ul>
    </li>
  </ul>`
},
{
  id: "nauka-rizika", s: "nauka", t: "Riziká",
  q: "Aké sú zdroje nebezpečenstva a riziká na jachte a pri plavbe?",
  a: `
  <ul>
    <li><b>Ráhno</b> pri nechcenom obrate po vetre: úder do hlavy, pád cez palubu.</li>
    <li><b>Navijaky a laná pod ťahom</b>: prsty, popálenie dlaní, prasknutie lana. Lano nikdy nedržať okolo ruky.</li>
    <li><b>Kotevný naviják a reťaz</b>: prsty, nohy.</li>
    <li><b>Pád cez palubu</b>: šmykľavá paluba, noc, zlé počasie, alkohol. Používať úvazky, mať jednu ruku pre loď.</li>
    <li><b>Pád do podpalubia</b> a zranenia pri náklone, varič a horúce tekutiny.</li>
    <li><b>Plyn, palivo, CO</b> z motora alebo kúrenia, <b>vodík</b> z batérií.</li>
    <li><b>Vrtuľa</b> pri osobách vo vode.</li>
    <li><b>Únava, podchladenie, úžeh, dehydratácia, morská nemoc</b>.</li>
    <li>Pri plavbe: počasie, plytčiny, premávka, noc, hmla. Velitel posudzuje riziká a <b>inštruuje posádku</b>.</li>
  </ul>`
}
);
