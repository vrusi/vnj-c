// Základy angličtiny
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{
  id: "en-cislovky", s: "anglictina", t: "Číslovky",
  q: "Ako sa v námornej komunikácii vyslovujú čísla, čas, kurzy a ako sa hláskuje?",
  a: `
  <ul>
    <li><b>Číslice</b>: zero, one (wun), two (too), three (tree), four (fower), five (fife), six, seven, eight (ait), nine (niner).</li>
    <li>Čísla sa hovoria <b>po cifrách</b>: kurz 150° = „one five zero degrees“, kanál 72 = „seven two“.</li>
    <li><b>Čas</b> 24-hodinovo: 14:30 = „one four three zero“ (UTC alebo local time).</li>
    <li><b>Poloha</b>: „four three degrees three zero decimal five minutes North, zero one six degrees two six decimal two minutes East“.</li>
    <li><b>Hláskovanie (NATO abeceda)</b>: Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu. „I spell...“</li>
    <li>Ďalšie: decimal (desatinná čiarka), hundred, thousand, „Say again“, „Over“, „Out“.</li>
  </ul>`
},
{
  id: "en-marina", s: "anglictina", t: "Prístav",
  q: "Ako si cez VHF vypýtať miesto v maríne? Uveďte základné frázy.",
  a: `
  <p class="calc">
  „Marina Split, Marina Split, this is sailing yacht Aurora, Aurora, over.“<br>
  „Aurora, this is Marina Split, go ahead, over.“<br>
  „Good afternoon. We are a twelve-metre sailing yacht with six persons on board. We would like a berth for one night. Our ETA is one six three zero. Over.“<br>
  „Aurora, proceed to pontoon Charlie, berth one five. Moor stern-to, the marinero will assist you with the lazy line. Over.“<br>
  „Pontoon Charlie, berth one five, stern-to. Thank you, Aurora, out.“
  </p>
  <h3>Slovná zásoba</h3>
  <ul>
    <li><b>berth</b> (miesto), <b>pontoon</b>, <b>pier / quay</b> (mólo), <b>stern-to / bow-to / alongside</b> (zádou / prídou / bokom),</li>
    <li><b>mooring line / lazy line</b>, <b>fender</b> (odrazník), <b>bow line / stern line / spring</b>,</li>
    <li><b>fuel dock</b>, <b>shore power</b> (elektrina), <b>water</b>, <b>reception</b>,</li>
    <li><b>harbour master</b> (prístavný kapitán), <b>customs</b> (colnica), <b>immigration / border police</b>.</li>
  </ul>`
},
{
  id: "en-urady", s: "anglictina", t: "Prístav",
  q: "Komunikácia s prístavnými orgánmi pri príchode (check-in, clearance). Aké otázky a odpovede očakávať?",
  a: `
  <ul>
    <li><b>„We would like to clear in / check in.“</b> (pri odchode: „clear out / check out“)</li>
    <li><b>„Here are the ship's papers:</b> registration certificate, skipper's licence, crew list, insurance, radio licence and our passports.“</li>
  </ul>
  <h3>Otázky úradníka</h3>
  <ul>
    <li>„Where are you coming from?“ (Odkiaľ prichádzate?) → „We are coming from Ancona, Italy.“</li>
    <li>„What is your next port of call?“ (Ďalší prístav?) → „Our next port is Hvar.“</li>
    <li>„How many persons are on board?“ → „Six persons including the skipper.“</li>
    <li>„How long are you staying?“ → „One week.“</li>
    <li>„Do you have anything to declare?“ → „No, nothing to declare.“</li>
    <li>„Who is the skipper / owner?“ → „I am the skipper. The owner is the charter company.“</li>
  </ul>
  <p>Ďalšie: <b>fee</b> (poplatok), <b>vignette / sojourn tax</b>, <b>stamp</b>, <b>port of entry</b>.</p>`
},
{
  id: "en-meteo-terminy", s: "anglictina", t: "Počasie",
  q: "Anglická terminológia meteorologických správ: vietor, more, dohľadnosť, časové výrazy a tlak.",
  a: `
  <ul>
    <li><b>Vietor</b>: „North-westerly 4 to 5, increasing 6 later“. <b>Increasing / decreasing</b> (silnie / slabne), <b>veering</b> (stáča sa v smere hodín), <b>backing</b> (proti smeru hodín), <b>gusts</b> (nárazy), <b>squall</b> (húlava), <b>variable</b> (premenlivý).</li>
    <li><b>Výstrahy</b>: <b>gale</b> = 8 Bf, <b>severe gale</b> = 9, <b>storm</b> = 10, violent storm = 11, hurricane force = 12. <b>Gale warning</b>, <b>small craft warning</b>.</li>
    <li><b>More (sea state)</b>: calm, smooth, slight, moderate, rough, very rough, high. <b>Swell</b> (vlnenie zo vzdialeného vetra).</li>
    <li><b>Dohľadnosť</b>: good (viac ako 5 NM), moderate (2–5 NM), poor (1 000 m až 2 NM), <b>fog</b> (menej ako 1 000 m), mist / haze (opar).</li>
    <li><b>Čas</b>: <b>imminent</b> (do 6 h), <b>soon</b> (6–12 h), <b>later</b> (viac ako 12 h). Ďalej occasionally (občas), locally (miestami), becoming (prechádzajúci na), at first (najprv).</li>
    <li><b>Tlak</b>: rising / falling slowly / quickly / very rapidly, steady. <b>Low / high / ridge / trough / front</b>.</li>
    <li><b>Štruktúra správy</b>: warnings, <b>synopsis</b> (situácia), <b>forecast</b> (predpoveď) pre oblasti, <b>outlook</b> (výhľad), valid until (platí do).</li>
  </ul>`
},
{
  id: "en-meteo-preklad", s: "anglictina", t: "Počasie",
  q: "Preložte predpoveď: „Gale warning. Synopsis: a low 998 hPa over the northern Adriatic, moving east. Forecast: wind NE 5 to 6, locally 7 near the coast, gusts up to 40 knots, decreasing 3 to 4 later. Sea moderate, locally rough. Visibility good.“",
  a: `
  <p>„<b>Výstraha pred búrlivým vetrom (8 Bf).</b> Situácia: tlaková níž 998 hPa nad severným Jadranom, postupuje na východ. Predpoveď: vietor zo severovýchodu 5 až 6 Bf, miestami pri pobreží 7 Bf, nárazy do 40 uzlov, neskôr (o viac ako 12 h) slabnúci na 3 až 4 Bf. More mierne rozbúrené, miestami rozbúrené. Dohľadnosť dobrá.“</p>
  <div class="tip">NE vietor na Jadrane s nárazmi znamená <b>bóru</b>. Pre preukaz C (do 6 Bf) je to dôvod ostať v prístave.</div>`
},
{
  id: "en-tiesen", s: "anglictina", t: "Rádio",
  q: "Ako znie v angličtine tiesňové volanie MAYDAY a správa PAN-PAN?",
  a: `
  <p class="calc">
  MAYDAY, MAYDAY, MAYDAY<br>
  This is sailing yacht Aurora, Aurora, Aurora, call sign OK1234, MMSI 270 123 456<br>
  MAYDAY Aurora, call sign OK1234, MMSI 270 123 456<br>
  My position is four three degrees one two decimal five minutes North, zero one six degrees two zero decimal three minutes East<br>
  I am on fire and sinking / taking water / man overboard<br>
  I require immediate assistance<br>
  Six persons on board, we are abandoning to the life raft<br>
  Over
  </p>
  <ul>
    <li><b>MAYDAY</b>: bezprostredné ohrozenie života alebo lode.</li>
    <li><b>PAN-PAN</b>: naliehavá situácia bez bezprostredného ohrozenia (porucha motora pri pobreží, zranený člen posádky, „PAN-PAN medico“).</li>
    <li><b>SECURITE</b>: bezpečnostná správa (navigačné nebezpečenstvo, meteo).</li>
    <li>Ďalej: <b>MAYDAY RELAY</b> (odovzdanie cudzej tiesne), <b>SEELONCE MAYDAY</b> (ticho na kanáli), <b>SEELONCE FEENEE</b> (koniec ticha), „Received MAYDAY“.</li>
  </ul>`
},
{
  id: "en-slovnik", s: "anglictina", t: "Slovník",
  q: "Preložte základné námorné výrazy: príď, záď, pravobok, ľavobok, stožiar, ráhno, hlavná plachta, kosatka, škot, fał, navijak, rohatinka, kotva, reťaz, kormidlo, kýl, záchranná vesta, záchranný vor, svetlica, podpalubná pumpa.",
  a: `
  <ul class="calc">
    <li>príď = <b>bow</b>, záď = <b>stern</b>, pravobok = <b>starboard</b>, ľavobok = <b>port</b></li>
    <li>stožiar = <b>mast</b>, ráhno = <b>boom</b>, hlavná plachta = <b>mainsail</b>, kosatka = <b>jib / genoa</b></li>
    <li>škot = <b>sheet</b>, fał = <b>halyard</b>, navijak = <b>winch</b>, rohatinka = <b>cleat</b></li>
    <li>kotva = <b>anchor</b>, reťaz = <b>chain</b>, kormidlo = <b>rudder</b> (kormidelná páka <b>tiller</b>, koleso <b>wheel</b>), kýl = <b>keel</b></li>
    <li>záchranná vesta = <b>life jacket</b>, záchranný vor = <b>life raft</b>, svetlica = <b>flare</b>, podpalubná pumpa = <b>bilge pump</b></li>
    <li>ďalej: hull (trup), deck (paluba), cockpit, engine, propeller, fuel, fresh water, battery, reef (refovať), tack (obrat proti vetru), gybe (obrat po vetre)</li>
  </ul>`
},
{
  id: "en-frazy", s: "anglictina", t: "Rádio",
  q: "Základné procedurálne frázy pri rádiovej komunikácii a frázy zo SMCP.",
  a: `
  <ul>
    <li><b>Over</b> (koniec mojej časti, čakám na odpoveď), <b>Out</b> (koniec spojenia), <b>Say again</b> (zopakujte), <b>I say again</b>, <b>Correction</b>, <b>Stand by</b> (počkajte), <b>Roger / Received</b>, <b>Wilco</b>.</li>
    <li><b>Switch to channel seven two</b> (prepnite na kanál 72), <b>Radio check</b>, „How do you read me?“ – „I read you loud and clear / weak / broken.“</li>
    <li><b>SMCP</b> (Standard Marine Communication Phrases):
      <ul>
        <li>„What are your intentions?“ (Aké sú vaše úmysly?)</li>
        <li>„I intend to pass astern of you.“ (Chcem prejsť za vašou zádou.)</li>
        <li>„I am altering my course to starboard.“ (Meniam kurz doprava.)</li>
        <li>„I am not under command.“ (Som neovládateľný.)</li>
        <li>„I require a tow.“ (Potrebujem vlečenie.)</li>
        <li>„Keep clear of me.“ (Držte sa ďalej odo mňa.)</li>
        <li>„Advise you...“ / „Warning...“ / „Question...“ / „Answer...“ (značky správ)</li>
      </ul>
    </li>
  </ul>`
}
);
