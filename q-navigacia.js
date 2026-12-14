// Námořní navigace
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{
  id: "nav-zem", s: "navigacia", t: "Zem",
  q: "Základné informácie o Zemi: os, póly, rovník, rovnobežka, poludník, zemepisná šírka a dĺžka.",
  a: `
  <ul>
    <li><b>Zemská os</b>: priamka, okolo ktorej sa Zem otáča. Pretína povrch v <b>severnom a južnom póle</b>.</li>
    <li><b>Rovník</b>: hlavná kružnica kolmá na os, rovnako vzdialená od oboch pólov.</li>
    <li><b>Rovnobežky</b>: kružnice rovnobežné s rovníkom. Smerom k pólom sa zmenšujú.</li>
    <li><b>Poludníky</b>: polkružnice od pólu k pólu. <b>Nultý poludník</b> prechádza Greenwichom.</li>
    <li><b>Zemepisná šírka (φ, Lat)</b>: uhol od rovníka, <b>0–90° N alebo S</b>.</li>
    <li><b>Zemepisná dĺžka (λ, Lon)</b>: uhol od nultého poludníka, <b>0–180° E alebo W</b>.</li>
    <li>Zápis: napríklad 43°30,5' N, 016°26,2' E (stupne, minúty a desatiny minúty).</li>
  </ul>`
},
{
  id: "nav-suradnice", s: "navigacia", t: "Zem",
  q: "Ako sa prevádzajú súradnice medzi tvarmi D,M,S (stupne, minúty, sekundy), D,M (stupne a desatinné minúty) a D (desatinné stupne)?",
  a: `
  <ul>
    <li><b>1° = 60'</b> a <b>1' = 60"</b>, rovnako ako pri čase (1,5 h = 1 h 30 min, nie 1 h 50 min).</li>
    <li><b>Do menšej jednotky</b> (D na D,M, D,M na D,M,S): desatinnú časť <b>vynásobiť 60</b>.</li>
    <li><b>Do väčšej jednotky</b> (D,M,S na D,M, D,M na D): menšiu jednotku <b>vydeliť 60</b> a pripočítať. Sekundy priamo na stupne: <b>vydeliť 3600</b>.</li>
    <li><b>Pozor na desatinnú čiarku</b>: 09,5' nie je 09' 05". Číslo za čiarkou sú desatiny minúty, nie sekundy.</li>
    <li><b>Kontrola</b>: 50° 09,5' nie je 50,095°. Desatinná časť stupňa je vždy menšia, než bolo číslo minút (9,5' je menej ako 1/6 stupňa).</li>
  </ul>
  <h3>D,M na D,M,S</h3>
  <ul class="calc">
    <li>N50° 09,5' → 0,5' × 60 = 30" → <b>N50° 09' 30"</b></li>
    <li>E015° 02,4' → 0,4' × 60 = 24" → <b>E015° 02' 24"</b></li>
  </ul>
  <h3>D,M,S na D,M</h3>
  <ul class="calc">
    <li>N50° 09' 30" → 30 / 60 = 0,5' → <b>N50° 09,5'</b></li>
    <li>E015° 02' 24" → 24 / 60 = 0,4' → <b>E015° 02,4'</b></li>
  </ul>
  <h3>D,M na D</h3>
  <ul class="calc">
    <li>N50° 09,5' → 9,5 / 60 = 0,158° → <b>N50,158°</b></li>
    <li>E015° 02,4' → 2,4 / 60 = 0,04° → <b>E015,04°</b></li>
  </ul>
  <h3>D,M,S na D</h3>
  <ul class="calc">
    <li>N50° 09' 30" → 50 + 9/60 + 30/3600 = 50 + 0,15 + 0,0083 → <b>N50,158°</b></li>
  </ul>
  <h3>D na D,M</h3>
  <ul class="calc">
    <li>N50,25° → 0,25 × 60 = 15' → <b>N50° 15'</b></li>
    <li>N50,158° → 0,158 × 60 = 9,48' ≈ <b>N50° 09,5'</b></li>
  </ul>`
},
{
  id: "nav-datova-hranica", s: "navigacia", t: "Zem",
  q: "Čo je dátumová hranica a kade vedie? Čo sa deje s dátumom pri jej prekročení?",
  a: `
  <ul>
    <li><b>Dátumová hranica</b> (International Date Line, IDL) je <b>jedna</b>. Vedie približne po <b>180° poludníku</b> (antimeridian), na opačnej strane Zeme než nultý poludník.</li>
    <li><b>180° E a 180° W je ten istý poludník.</b> „Rozhranie medzi E180 a W180“ je teda jedna čiara, kde sa východná dĺžka mení na západnú (E179,9° → W179,9°).</li>
    <li><b>Prečo sa tam mení dátum</b>: na východ od Greenwichu každé časové pásmo pridá 1 h, na 180° je to +12 h. Na západ každé uberie 1 h, na 180° je to −12 h. Na 180° sa tieto strany stretnú s rozdielom <b>24 h</b>, teda celého dňa.</li>
    <li><b>Prekročenie</b>:
      <ul>
        <li>plavba <b>na západ</b> (z W do E dĺžky): dátum sa <b>posunie o deň dopredu</b> (pridá sa deň),</li>
        <li>plavba <b>na východ</b> (z E do W dĺžky): dátum sa <b>posunie o deň späť</b> (uberie sa deň).</li>
      </ul>
    </li>
    <li><b>Hranice časových pásiem</b> menia len <b>hodinu</b>, nie dátum. Dátum mení iba dátumová hranica (a polnoc).</li>
    <li><b>Priebeh</b>: väčšinou cez otvorený Tichý oceán. Odkláňa sa od 180°, aby nedelila štáty:
      <ul>
        <li>okolo <b>Čukotky</b> (Rusko) na východ, aby celé Rusko malo rovnaký dátum,</li>
        <li>okolo <b>Aleút</b> (Aljaška) na západ,</li>
        <li>okolo <b>Fidži</b> a <b>Tongy</b>,</li>
        <li>veľký výbežok na východ pri <b>Kiribati</b> (pásmo až UTC+14).</li>
      </ul>
    </li>
  </ul>
  <h3>Príklady</h3>
  <ul class="calc">
    <li>Londýn pondelok 12:00 → Fidži (UTC+12) utorok 00:00, Samoa americká (UTC−11) pondelok 01:00.</li>
    <li>Kiribati, Line Islands (UTC+14) a Havaj (UTC−10): rovnaký čas na hodinách, ale dátum sa líši o 1 deň.</li>
  </ul>`
},
{
  id: "nav-jednotky", s: "navigacia", t: "Jednotky a smery",
  q: "Vzdialenosti v navigácii, jednotka rýchlosti, meranie rýchlosti a hĺbky, kruhový a rumbový systém smerov.",
  a: `
  <ul>
    <li><b>Námorná míľa (NM)</b> = <b>1852 m</b> = 1 oblúková minúta zemepisnej šírky. <b>Kábel</b> = 0,1 NM (asi 185 m).</li>
    <li><b>Uzol (kn)</b> = 1 NM za hodinu (asi 1,85 km/h).</li>
    <li><b>Meranie rýchlosti</b>: <b>log</b> (lopatkový, ultrazvukový) meria rýchlosť <b>vodou</b> (STW). <b>GPS</b> meria rýchlosť <b>nad dnom</b> (SOG).</li>
    <li><b>Meranie hĺbky</b>: <b>echolot</b> (hĺbkomer, pozor, či ukazuje hĺbku pod kýlom alebo pod hladinou), <b>ručná olovnica</b> (aj vzorka dna).</li>
    <li><b>Kruhový systém</b>: 000° až 359° v smere hodinových ručičiek od severu, vždy tromi číslicami (045°).</li>
    <li><b>Rumbový systém</b>: 32 rumbov po 11,25° (N, NtE, NNE, NEtN, NE...). Dnes sa používa najmä pri smere vetra (8 alebo 16 smerov).</li>
  </ul>`
},
{
  id: "nav-deklinacia", s: "navigacia", t: "Kompas",
  q: "Vysvetlite deklináciu a deviáciu a prepočítajte kompasový kurz na skutočný.",
  a: `
  <ul>
    <li><b>Deklinácia (variation)</b>: uhol medzi zemepisným a magnetickým severom. Závisí od miesta a mení sa v čase. Na mape je udaná hodnota, rok a ročná zmena (v kompasovej ružici).</li>
    <li><b>Deviácia</b>: odchýlka kompasu spôsobená železom a elektrikou na lodi. Mení sa s kurzom lode, číta sa z <b>deviačnej tabuľky</b>.</li>
    <li><b>Poradie kurzov</b>: KK (kompasový) → MK (magnetický) → ZK (zemepisný / skutočný).</li>
    <li><b>Pravidlo</b>: z kompasového na skutočný sa <b>východné (E) pripočítava, západné (W) odpočítava</b>. Pomôcka: <i>CADET – Compass ADd East = True</i>.</li>
  </ul>
  <h3>Príklad</h3>
  <ul class="calc">
    <li>Mapa: 4°30'E (2015), ročná zmena +8'E. Za 11 rokov: 11 × 8' = 88' ≈ 1°28'. V roku 2026 je deklinácia ≈ 6°E.</li>
    <li>KK 090°, deviácia +2° (E): MK = 092°, ZK = 092 + 6 = 098°.</li>
    <li>Opačne: chcem ZK 200°, deklinácia 6°E, deviácia −3° (W): MK = 200 − 6 = 194°, KK = 194 + 3 = 197°.</li>
  </ul>`
},
{
  id: "nav-kompasy", s: "navigacia", t: "Kompas",
  q: "Aký je rozdiel medzi magnetickým (kormidelným) a náměrovým kompasom?",
  a: `
  <ul>
    <li><b>Kormidelný magnetický kompas</b>: pevne zabudovaný, <b>osvetlený</b>, s <b>tabuľkou deviácie</b> (vyhl. 315). Podľa neho sa kormidluje kompasovým kurzom. Ovplyvňuje ho železo a elektrika v okolí (deviácia).</li>
    <li><b>Ručný náměrový kompas</b>: slúži na <b>zameranie smeru na objekty</b> (náměry) pre určenie polohy alebo kontrolu nebezpečenstva zrážky. Pri použití ďaleko od kovových častí lode je deviácia zanedbateľná, takže sa opravuje <b>len o deklináciu</b>.</li>
    <li>Do blízkosti kompasu nedávať kovy, elektroniku, reproduktory ani mobil.</li>
    <li>Kompas je nezávislý od elektriny, preto je záloha za GPS.</li>
  </ul>`
},
{
  id: "nav-snos", s: "navigacia", t: "Snos a prúd",
  q: "Ako pôsobí vietor na jachtu za plavby? Ako sa počíta kurz vodou a kompasový kurz s ohľadom na snos?",
  a: `
  <ul>
    <li>Bočná zložka vetra spôsobuje <b>snos (drift, leeway)</b>. Loď sa pohybuje vodou mierne na závetrie od smeru prídy.</li>
    <li><b>Uhol snosu</b> sa odhaduje podľa brázdy za loďou (uhol medzi osou lode a brázdou), typicky 3–10° podľa lode, kurzu a sily vetra.</li>
    <li><b>Kurz vodou (KV)</b> = skutočný kurz lode (ZK) ± snos:
      <ul>
        <li>vietor z <b>ľavoboku</b> tlačí loď doprava, snos je <b>+</b>,</li>
        <li>vietor z <b>pravoboku</b> tlačí loď doľava, snos je <b>−</b>.</li>
      </ul>
    </li>
    <li><b>Reťazec</b>: KK → (deviácia) MK → (deklinácia) ZK → (snos) KV → (prúd) kurz nad dnom.</li>
    <li><b>Opačne</b> (chcem plávať po čiare na mape): od požadovaného KV odpočítam snos (kurz natočím proti vetru), potom deklináciu a deviáciu.</li>
    <li><b>Prúd</b> sa rieši vektorovo: z polohy sa vynesie vektor prúdu za 1 h, z jeho konca kružidlom rýchlosť lode na požadovanú trať. Smer tejto úsečky je kurz, ktorým treba plávať.</li>
  </ul>
  <h3>Príklad</h3>
  <ul class="calc">
    <li>ZK 100°, vietor z ľavoboku, snos 5° → KV = 105°.</li>
    <li>Chcem KV 105°, vietor z ľavoboku, snos 5° → ZK = 100°.</li>
  </ul>`
},
{
  id: "nav-poloha", s: "navigacia", t: "Poloha",
  q: "Čo je pozičná línia? Ako určiť polohu jachty z dvoch náměrov, z nesúčasných náměrov, z náměru a hĺbky a z náměru a svetla na obzore?",
  a: `
  <ul>
    <li><b>Pozičná línia (LOP)</b>: čiara, na ktorej sa loď v danom okamihu nachádza (náměr, vzdialenosť, izobata, zákryt).</li>
    <li><b>Náměr</b>: smer z lode na objekt, zameraný ručným kompasom. Na mapu sa vynáša <b>skutočný</b> smer (opravený o deklináciu).</li>
    <li><b>Dva (tri) súčasné náměry</b>: objekty, ktoré sú na mape jednoznačné, s rozdielom náměrov ideálne asi <b>90°</b> (pri troch asi 60°). Najprv zamerať objekt pri boku (náměr sa mení rýchlejšie). Pri troch vznikne trojuholník chýb, poloha je v ňom (pri nebezpečenstve uvažovať najnebezpečnejší roh).</li>
    <li><b>Dva nesúčasné náměry na jeden objekt (running fix)</b>: prvú LOP <b>posunúť</b> o kurz a uplávanú vzdialenosť medzi meraniami. Jej priesečník s druhou LOP je poloha. Presnosť závisí od kurzu, rýchlosti a prúdu.</li>
    <li><b>Náměr a hĺbka</b>: priesečník náměru s izobatou (hĺbku opraviť o príliv a polohu sondy). Hodí sa pri výraznom svahu dna.</li>
    <li><b>Náměr a svetlo na obzore</b>: keď sa svetlo majáka <b>objaví alebo zmizne</b> na obzore, loď je vo vzdialenosti jeho <b>geografického dosahu</b>. Kružnica tejto vzdialenosti a náměr dajú polohu.</li>
    <li>Polohu zapísať s časom a logom do mapy (krúžok s bodkou) a do lodného denníka.</li>
  </ul>`
},
{
  id: "nav-dr", s: "navigacia", t: "Poloha",
  q: "Čo je výpočtová poloha (DR) a odhadovaná poloha (EP)? Vzťah rýchlosť, čas, vzdialenosť.",
  a: `
  <ul>
    <li><b>Výpočtová poloha (dead reckoning, DR)</b>: od poslednej istej polohy podľa kurzu a uplávanej vzdialenosti (log). Bez vplyvu vetra a prúdu.</li>
    <li><b>Odhadovaná poloha (EP)</b>: DR opravená o <b>snos vetrom a prúd</b>. Na mape trojuholník.</li>
    <li><b>Vzdialenosť = rýchlosť × čas</b>. Šesťminútové pravidlo: za 6 minút uplávaš 1/10 rýchlosti (6 kn → 0,6 NM).</li>
  </ul>
  <h3>Príklady</h3>
  <ul class="calc">
    <li>12 NM pri 5 kn → 12 / 5 = 2,4 h = <b>2 h 24 min</b>.</li>
    <li>Vyplávanie o 09:40, 16,5 NM pri 5,5 kn → 3 h → príchod (ETA) <b>12:40</b>.</li>
    <li>40 min pri 6 kn → 6 × 40/60 = <b>4 NM</b>.</li>
  </ul>`
},
{
  id: "nav-mapy", s: "navigacia", t: "Mapy",
  q: "Rozdelenie námorných máp, titul mapy (mierka, dátum, číslo) a značenie hĺbok, kontúr dna a znakov na mape.",
  a: `
  <ul>
    <li><b>Rozdelenie podľa použitia a mierky</b>: generálne a prehľadové (malá mierka, plánovanie), plavebné, <b>pobrežné</b>, <b>prístavné plány</b> (veľká mierka, detail). Na navigáciu pri pobreží používať mapu s <b>najväčšou mierkou</b>.</li>
    <li><b>Titul mapy</b>: názov oblasti, <b>číslo mapy</b>, <b>mierka</b> (napr. 1:100 000), projekcia (Mercator), <b>geodetický dátum</b> (WGS84, aby sa zhodoval s GPS), jednotky hĺbok a výšok (metre), <b>nulová úroveň hĺbok (chart datum)</b>, dátum vydania a posledných opráv (Notices to Mariners).</li>
    <li><b>Hĺbky</b>: čísla v metroch (a decimetroch) od nulovej úrovne mapy. <b>Izobaty</b> spájajú rovnaké hĺbky. Plytká voda je farebne (modrá). Podčiarknuté čísla znamenajú vysychajúce výšky v prílivových oblastiach.</li>
    <li><b>Výšky</b> (majáky, mosty) sa udávajú od úrovne vysokej vody (MHWS).</li>
    <li><b>Znaky a skratky</b> (katalóg INT 1 / Chart 5011): vraky, skaly (pod vodou, vysychajúce), kotvisko a zákaz kotvenia, káble, potrubia, prúd, druh dna (S piesok, M bahno, R skala, Wd tráva, Sh mušle).</li>
  </ul>`
},
{
  id: "nav-znacky", s: "navigacia", t: "Mapy",
  q: "Mapové značky nebezpečenstiev: útes nad hladinou, útes vysychajúci pri odlive, útes v úrovni hladiny pri odlive, útes pod hladinou, vraky a prekážky.",
  a: `
  <h3>Skaly podľa výšky voči vode</h3>
  <svg viewBox="0 0 640 350" role="img" aria-label="Profil štyroch skál: nad vysokou vodou, medzi vysokou vodou a nulou mapy, v úrovni nuly mapy a pod ňou, s mapovou značkou pod každou.">
    <rect x="0" y="90" width="640" height="160" style="fill:#7fb8e0;opacity:.3"/>
    <rect x="0" y="160" width="640" height="90" style="fill:#3f8cc9;opacity:.35"/>
    <line x1="0" x2="640" y1="90" y2="90" stroke="currentColor" stroke-dasharray="6 4"/>
    <line x1="0" x2="640" y1="160" y2="160" stroke="currentColor" stroke-width="1.5"/>
    <text x="6" y="84" font-size="12" fill="currentColor">vysoká voda (MHWS)</text>
    <text x="6" y="154" font-size="12" fill="currentColor">nula mapy = najnižší odliv</text>
    <polygon points="180,250 202,75 215,50 230,56 242,90 260,250" style="fill:#8a7a5a"/>
    <polygon points="300,250 322,150 335,125 350,131 362,165 380,250" style="fill:#8a7a5a"/>
    <polygon points="420,250 442,185 455,160 470,166 482,200 500,250" style="fill:#8a7a5a"/>
    <polygon points="540,250 562,230 575,205 590,211 602,240 620,250" style="fill:#8a7a5a"/>
    <rect x="0" y="250" width="640" height="4" style="fill:#8a7a5a"/>
    <line x1="252" x2="252" y1="90" y2="54" stroke="currentColor" marker-end="url(#zn-ar)"/>
    <text x="258" y="72" font-size="12" fill="currentColor">(4)</text>
    <line x1="372" x2="372" y1="160" y2="129" stroke="currentColor"/>
    <text x="378" y="148" font-size="12" fill="currentColor" text-decoration="underline">2₁</text>
    <line x1="612" x2="612" y1="160" y2="207" stroke="currentColor"/>
    <text x="604" y="186" font-size="12" fill="currentColor" text-anchor="end">4₈</text>
    <g font-size="12" fill="currentColor" text-anchor="middle">
      <text x="220" y="272">vždy nad vodou</text>
      <text x="340" y="272">vysychá pri odlive</text>
      <text x="460" y="272">v úrovni hladiny</text><text x="460" y="286">pri najnižšom odlive</text>
      <text x="580" y="272">pod hladinou</text>
    </g>
    <path d="M204 322 q4 -14 16 -12 q14 -2 16 10 q-2 10 -16 8 q-12 2 -16 -6z" style="fill:#f2dd9c;stroke:#6b5a2a"/>
    <text x="242" y="324" font-size="12" fill="currentColor">(4)</text>
    <g stroke="currentColor" stroke-width="2"><line x1="340" x2="340" y1="306" y2="330"/><line x1="329.6" x2="350.4" y1="312" y2="324"/><line x1="329.6" x2="350.4" y1="324" y2="312"/></g>
    <text x="356" y="324" font-size="12" fill="currentColor" text-decoration="underline">2₁</text>
    <g stroke="currentColor" stroke-width="2"><line x1="460" x2="460" y1="306" y2="330"/><line x1="448" x2="472" y1="318" y2="318"/></g>
    <g fill="currentColor"><circle cx="453" cy="311" r="2"/><circle cx="467" cy="311" r="2"/><circle cx="453" cy="325" r="2"/><circle cx="467" cy="325" r="2"/></g>
    <circle cx="580" cy="318" r="18" style="fill:#7fb8e0;fill-opacity:.45" stroke="currentColor" stroke-dasharray="2 3"/>
    <g stroke="currentColor" stroke-width="2"><line x1="580" x2="580" y1="308" y2="328"/><line x1="570" x2="590" y1="318" y2="318"/></g>
    <defs><marker id="zn-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
  </svg>
  <ul>
    <li><b>Skala vždy nad vodou</b> (aj pri vysokej vode): nakreslená ako malý ostrov (farba pevniny). Číslo v <b>zátvorke</b> je výška nad <b>vysokou vodou (MHWS)</b>, napr. (4) = 4 m.</li>
    <li><b>Skala vysychajúca pri odlive</b> (pri prílive zaplavená, pri odlive vyčnieva): <b>hviezdička</b>. <b>Podčiarknuté</b> číslo je vysychajúca výška nad nulou mapy, napr. <u>2₁</u> = pri najnižšom odlive vyčnieva 2,1 m.</li>
    <li><b>Skala v úrovni hladiny pri najnižšom odlive</b> (awash, vrchol je presne na nule mapy): <b>krížik so štyrmi bodkami</b>.</li>
    <li><b>Skala pod hladinou</b> (aj pri najnižšom odlive), nebezpečná pre plavbu: <b>krížik v bodkovanom krúžku</b> s modrým podkladom. Ak je hĺbka známa, je v krúžku namiesto krížika číslo, napr. 4₈ = 4,8 m pod nulou mapy.</li>
  </ul>
  <h3>Vraky a prekážky</h3>
  <div class="syms">
    <figure><svg viewBox="0 0 90 60"><line x1="8" x2="82" y1="40" y2="40" stroke="currentColor" stroke-dasharray="3 3"/><path d="M18 34 L72 34 L64 46 L26 46 Z" fill="currentColor"/><line x1="45" x2="45" y1="34" y2="14" stroke="currentColor" stroke-width="2"/></svg>Vrak, časť trupu alebo nadstavby je nad vodou</figure>
    <figure><svg viewBox="0 0 90 60"><ellipse cx="45" cy="30" rx="36" ry="22" style="fill:#7fb8e0;fill-opacity:.45" stroke="currentColor" stroke-dasharray="2 3"/><g stroke="currentColor" stroke-width="2"><line x1="24" x2="66" y1="30" y2="30"/><line x1="35" x2="35" y1="23" y2="37"/><line x1="45" x2="45" y1="23" y2="37"/><line x1="55" x2="55" y1="23" y2="37"/></g></svg>Nebezpečný vrak, hĺbka neznáma</figure>
    <figure><svg viewBox="0 0 90 60"><g stroke="currentColor" stroke-width="2"><line x1="24" x2="66" y1="30" y2="30"/><line x1="35" x2="35" y1="23" y2="37"/><line x1="45" x2="45" y1="23" y2="37"/><line x1="55" x2="55" y1="23" y2="37"/></g></svg>Vrak, ktorý nie je nebezpečný pre plavbu (hlboko)</figure>
    <figure><svg viewBox="0 0 90 60"><ellipse cx="45" cy="30" rx="36" ry="22" style="fill:#7fb8e0;fill-opacity:.45" stroke="currentColor" stroke-dasharray="2 3"/><text x="45" y="35" font-size="14" text-anchor="middle" fill="currentColor">4₂ Wk</text></svg>Vrak so známou hĺbkou (4,2 m)</figure>
    <figure><svg viewBox="0 0 90 60"><ellipse cx="45" cy="30" rx="36" ry="22" style="fill:#7fb8e0;fill-opacity:.45" stroke="currentColor" stroke-dasharray="2 3"/><text x="45" y="35" font-size="14" text-anchor="middle" fill="currentColor">Obstn</text></svg>Prekážka (obstruction), napr. kotva, ruiny</figure>
  </div>
  <h3>Prílivový prúd (tidal diamond)</h3>
  <div class="syms">
    <figure><svg viewBox="0 0 90 60"><path d="M45 8 L65 30 L45 52 L25 30 Z" style="fill:#fff;stroke:#c4007a" stroke-width="2"/><text x="45" y="36" font-size="16" font-weight="700" text-anchor="middle" style="fill:#c4007a">J</text></svg>Kosoštvorec s písmenom</figure>
  </div>
  <ul>
    <li>Fialový <b>kosoštvorec</b> označuje miesto, kde sa merali prílivové prúdy.</li>
    <li>Písmeno (A, B, C … J … T) <b>nie je svetová strana</b>. Je to len <b>označenie miesta</b>, písmená idú po abecede.</li>
    <li>V <b>tabuľke na okraji mapy</b> nájdeš stĺpec s tým písmenom. V ňom je <b>smer a rýchlosť prúdu</b> pre každú hodinu pred a po vysokej vode v referenčnom prístave (skočný a hluchý príliv).</li>
  </ul>
  <div class="tip">
    <b>Pomôcka:</b> <b>bodkovaný krúžok</b> s modrým podkladom = nebezpečenstvo pod hladinou, ktoré treba obísť.
    Podčiarknuté číslo = vyčnieva pri odlive (nad nulou mapy). Číslo v zátvorke = výška nad vysokou vodou. Obyčajné číslo = hĺbka pod nulou mapy. Malé číslo dole sú decimetre (4₈ = 4,8 m).
  </div>`
},
{
  id: "nav-majaky", s: "navigacia", t: "Svetlá a majáky",
  q: "Charakteristiky svetiel majákov, ich skratky a práca so Zoznamom svetiel (List of Lights).",
  a: `
  <ul>
    <li><b>F</b>: stále svetlo.</li>
    <li><b>Fl</b>: záblesky (svetlo kratšie ako tma). <b>Fl(3)</b> je skupina 3 zábleskov. <b>LFl</b> je dlhý záblesk (aspoň 2 s).</li>
    <li><b>Oc</b>: zákryt (svetlo dlhšie ako tma). <b>Iso</b>: izofázne (svetlo a tma rovnako dlho).</li>
    <li><b>Q</b>: rýchle (50–60/min), <b>VQ</b>: veľmi rýchle (100–120/min).</li>
    <li><b>Mo(A)</b>: Morseovka. <b>Al</b>: striedavé farby.</li>
    <li>Farby: W biela, R červená, G zelená, Y žltá.</li>
  </ul>
  <h3>Príklad zápisu na mape</h3>
  <p class="calc">Fl(3) WR 15s 21m 18/14M</p>
  <p>Skupina 3 zábleskov, biele a červené sektory, perióda 15 s, výška svetla 21 m, dosah bieleho 18 NM a červeného 14 NM.</p>
  <h3>Zoznam svetiel (List of Lights)</h3>
  <p>Rubriky: medzinárodné číslo, názov a poloha, charakteristika a perióda, výška, dosah, popis veže, sektory, hmlový signál a poznámky. Charakteristiku overiť <b>stopkami</b>.</p>`
},
{
  id: "nav-dosah", s: "navigacia", t: "Svetlá a majáky",
  q: "Nominálny, geografický a skutočný dosah svetla. Sektory svetiel a náběžníková svetlá.",
  a: `
  <ul>
    <li><b>Nominálny dosah</b>: dosah pri meteorologickej dohľadnosti 10 NM. Závisí od intenzity svetla a udáva sa na mape.</li>
    <li><b>Svetelný (optický) dosah</b>: dosah pri skutočnej dohľadnosti.</li>
    <li><b>Geografický dosah</b>: daný zakrivením Zeme, výškou svetla H a výškou oka h:
      <div class="calc">D [NM] ≈ 2,08 × (√H + √h), H a h v metroch</div>
    </li>
    <li><b>Skutočný dosah</b> je <b>menší</b> z geografického a svetelného.</li>
    <li><b>Sektory</b>: farebné sektory (často červené a zelené) kryjú nebezpečenstvo, biely sektor je bezpečný. Hranice sektorov sa udávajú ako <b>skutočné náměry z mora na svetlo</b>.</li>
    <li><b>Náběžníková svetlá (leading lights)</b>: dve svetlá, <b>predné nižšie, zadné vyššie</b>. Keď sú v zákryte (nad sebou), loď je na osi bezpečného vplávania. Ak sa horné posunie doprava, treba ísť doprava.</li>
  </ul>
  <h3>Príklad</h3>
  <div class="calc">Svetlo 36 m, oko 2,5 m: 2,08 × (6,0 + 1,58) ≈ 15,8 NM.<br>Nominálny dosah 18 NM → v dobrej dohľadnosti sa svetlo objaví na obzore asi na 15,8 NM.</div>`
},
{
  id: "nav-iala", s: "navigacia", t: "IALA",
  q: "Popíšte bójkový systém IALA (oblasť A).",
  a: `
  <ul>
    <li><b>Oblasť A</b>: Európa, Afrika, väčšina Ázie, Austrália. <b>Oblasť B</b>: Amerika, Japonsko, Kórea, Filipíny (laterálne farby opačne).</li>
    <li><b>Laterálne značky</b> (v smere do prístavu, proti prúdu):
      <ul>
        <li><b>ľavá strana: červená</b>, tvar valec, svetlo Fl R,</li>
        <li><b>pravá strana: zelená</b>, tvar kužeľ, svetlo Fl G.</li>
      </ul>
    </li>
    <li><b>Kardinálne značky</b> (čierno-žlté, dva kužele, biele svetlo Q alebo VQ). Bezpečná voda je na strane podľa názvu značky:
      <ul>
        <li><b>N</b>: kužele hore, čierna nad žltou, nepretržité záblesky,</li>
        <li><b>E</b>: kužele od seba (základňami k sebe), čierna-žltá-čierna, 3 záblesky,</li>
        <li><b>S</b>: kužele dole, žltá nad čiernou, 6 zábleskov + dlhý,</li>
        <li><b>W</b>: kužele k sebe (vrcholmi), žltá-čierna-žltá, 9 zábleskov.</li>
      </ul>
      Pomôcka: záblesky ako ciferník (E = 3, S = 6, W = 9).
    </li>
    <li><b>Osamelé nebezpečenstvo</b>: čierna s červeným pásom, <b>2 čierne gule</b>, Fl(2) biele.</li>
    <li><b>Bezpečná voda</b>: červeno-biele zvislé pruhy, červená guľa, biele Iso, Oc, LFl 10s alebo Mo(A).</li>
    <li><b>Špeciálne značky</b>: žlté, žltý kríž X, žlté svetlo.</li>
    <li><b>Nové nebezpečenstvo (vrak)</b>: modro-žlté zvislé pruhy, žltý kríž, striedavé modro-žlté svetlo.</li>
  </ul>`
},
{
  id: "nav-pobrezi", s: "navigacia", t: "Plavba",
  q: "Zásady plavby v blízkosti pevniny, za zníženej viditeľnosti a v noci.",
  a: `
  <h3>Pri pobreží</h3>
  <ul>
    <li>Plán trasy s bezpečnou vzdialenosťou od nebezpečenstiev a bezpečnou izobatou.</li>
    <li><b>Hraničné (kontrolné) náměry</b> („NMT 045°“ alebo „NLT 120°“), ktoré udržia loď mimo nebezpečenstva.</li>
    <li>Časté určovanie polohy a sledovanie hĺbky. Pozor na prúdy a na nárazy vetra z pevniny.</li>
  </ul>
  <h3>Znížená viditeľnosť</h3>
  <ul>
    <li><b>Bezpečná rýchlosť</b>, zvukové signály (pravidlo 35), <b>radarový odražeč</b>, hliadka na prove (počúvať), navigačné svetlá, vesty.</li>
    <li>Presne určiť polohu pred zhoršením. Zvážiť plavbu v plytšej vode mimo trás veľkých lodí.</li>
    <li>Počúvať VHF, použiť radar alebo AIS.</li>
  </ul>
  <h3>Noc</h3>
  <ul>
    <li>Skontrolovať svetlá, chrániť nočné videnie (<b>červené svetlo</b> v kokpite a pri mape).</li>
    <li>Úvazky a vesty, organizácia hliadok.</li>
    <li>Identifikovať svetlá majákov <b>stopkami</b> a určovať polohu podľa nich. Opatrne s odhadom vzdialenosti svetiel.</li>
    <li>Do neznámeho prístavu v noci radšej nevplávať.</li>
  </ul>`
},
{
  id: "nav-mapa-dennik", s: "navigacia", t: "Mapa a denník",
  q: "Ako pracovať na mape a ako viesť lodný denník?",
  a: `
  <h3>Práca na mape</h3>
  <ul>
    <li><b>Pomôcky</b>: paralelné pravítko alebo navigačné trojuholníky (Breton plotter), kružidlo, mäkká ceruzka, guma. <a href="trojuholnik.html">Vyskúšaj si navigačný trojuholník interaktívne.</a></li>
    <li><b>Vzdialenosť</b> sa meria na <b>bočnom (šírkovom) okraji mapy</b> v úrovni meranej oblasti. 1' šírky = 1 NM. Nikdy nie na stupnici dĺžky (hore a dole).</li>
    <li><b>Značky</b>: poloha z pozorovania krúžok s bodkou a časom, DR čiarka na kurze, EP trojuholník, waypoint štvorec. Kurz vodou má jednu šípku, kurz nad dnom dve, prúd tri.</li>
    <li>Kurzy sa vynášajú ako skutočné (od zemepisného severu).</li>
  </ul>
  <h3>Lodný denník (povinný doklad, § 26)</h3>
  <ul>
    <li>Zápis <b>pravidelne</b> (napr. každú hodinu) a pri každej udalosti: čas, poloha, kurz, rýchlosť a stav logu, vietor (smer a sila), tlak, počasie a more, motohodiny, zmeny plachiet.</li>
    <li>Do denníka sa zapisujú aj <b>udalosti</b> (nehoda, MOB, pomoc v núdzi, nasadnutie) a <b>všetky osoby na palube</b>.</li>
    <li>Píše sa perom, neprepisuje sa. Vlastník ho <b>uchováva 3 roky</b>.</li>
  </ul>`
},
{
  id: "nav-gps", s: "navigacia", t: "GPS",
  q: "Základy GPS a plavebné body (waypointy). Aké sú riziká spoliehania sa na GPS?",
  a: `
  <ul>
    <li><b>GPS (GNSS)</b>: poloha zo signálov satelitov (na 3D polohu treba aspoň 4). Presnosť je asi do 10 m.</li>
    <li>Dátum <b>WGS84</b>: mapa musí byť v rovnakom dátume, inak hrozí posun polohy.</li>
    <li><b>Waypoint</b>: plavebný bod zadaný súradnicami. Z waypointov sa skladá <b>trasa (route)</b>.</li>
    <li><b>Údaje</b>:
      <ul>
        <li><b>COG/SOG</b>: kurz a rýchlosť nad dnom,</li>
        <li><b>BRG/DTW</b>: smer a vzdialenosť k waypointu,</li>
        <li><b>XTE</b>: odchýlka od trasy,</li>
        <li><b>ETA/TTG</b>: čas príchodu a čas do cieľa,</li>
        <li>tlačidlo <b>MOB</b>.</li>
      </ul>
    </li>
    <li><b>Riziká</b>: výpadok napájania alebo signálu, rušenie, chybné alebo nepresné elektronické mapy, waypoint zadaný na súš, malá mierka plottra skryje nebezpečenstvá.</li>
    <li>Preto pravidelne <b>zapisovať polohu do denníka</b>, mať papierovú mapu a overovať polohu inými metódami (náměry, hĺbka).</li>
  </ul>`
},
{
  id: "nav-priklad-1", s: "navigacia", t: "Písomný príklad", type: "priklad",
  q: "Príklad: Plávate kompasovým kurzom KK 235°. Deviácia pre tento kurz je −2°, deklinácia 3°E. Vietor fúka z ľavoboku, odhadovaný snos 4°. Vypočítajte magnetický kurz, skutočný kurz a kurz vodou.",
  a: `
  <div class="calc">
    MK = KK + dev = 235 + (−2) = <b>233°</b><br>
    ZK = MK + dekl = 233 + 3 = <b>236°</b><br>
    KV = ZK + snos (vietor z ľavoboku = +) = 236 + 4 = <b>240°</b>
  </div>
  <div class="tip">Na mapu sa vynáša KV 240° (bez prúdu je to aj trať nad dnom).</div>`
},
{
  id: "nav-priklad-2", s: "navigacia", t: "Písomný príklad", type: "priklad",
  q: "Príklad: Na mape ste odmerali požadovaný kurz vodou KV 060° do cieľa. Vietor fúka z pravoboku, snos 5°. Deklinácia 3°E, deviácia pre kurz okolo 060° je +1°. Aký kompasový kurz dáte kormidelníkovi?",
  a: `
  <div class="calc">
    Vietor z pravoboku tlačí loď doľava → KV = ZK − 5 → ZK = KV + 5 = <b>065°</b><br>
    MK = ZK − dekl(E) = 065 − 3 = <b>062°</b><br>
    KK = MK − dev = 062 − 1 = <b>061°</b>
  </div>
  <div class="tip">Kontrola späť: 061 + 1 = 062, +3 = 065, −5 (snos doľava) = 060 ✓</div>`
},
{
  id: "nav-priklad-3", s: "navigacia", t: "Písomný príklad", type: "priklad",
  q: "Príklad: Na mape je deklinácia 2°10'E (2018), ročná zmena 7'E. O 10:15 ste v polohe A, plávate 5 kn a vzdialenosť do bodu B je 8,5 NM. Aká je deklinácia v roku 2026 a kedy budete v bode B?",
  a: `
  <div class="calc">
    Rokov: 2026 − 2018 = 8 → 8 × 7' = 56'<br>
    Deklinácia = 2°10' + 0°56' = <b>3°06'E ≈ 3°E</b><br><br>
    Čas = 8,5 / 5 = 1,7 h = 1 h 42 min<br>
    ETA = 10:15 + 1:42 = <b>11:57</b>
  </div>`
},
{
  id: "nav-priklad-4", s: "navigacia", t: "Písomný príklad", type: "priklad",
  q: "Príklad (postup): Určite polohu z dvoch náměrov ručným kompasom: maják 312°, kostolná veža 047°. Deklinácia 3°E. Ako budete postupovať a potom pokračovať kompasovým kurzom 150° pri 6 kn 1,5 hodiny (deviácia 0°, bez vetra)?",
  a: `
  <ol>
    <li>Náměry ručného kompasu opraviť o deklináciu (deviácia sa pri ručnom kompase neuvažuje):
      <div class="calc">maják 312 + 3 = <b>315°</b>, veža 047 + 3 = <b>050°</b></div>
    </li>
    <li>Na mape z objektov vyniesť <b>opačné smery</b> (od objektu k lodi): 315 − 180 = 135° od majáka, 050 + 180 = 230° od veže. Priesečník je <b>poloha</b>. Zapísať čas a log.</li>
    <li>Kurz: KK 150° → MK 150° → ZK 150 + 3 = <b>153°</b>.</li>
    <li>Vzdialenosť: 6 kn × 1,5 h = <b>9 NM</b>. Odmerať na šírkovej stupnici.</li>
    <li>Z polohy vyniesť 153° a odmerať 9 NM. To je <b>výpočtová poloha (DR)</b> po 1,5 h.</li>
  </ol>`
}
);
