// Meteorologie
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{
  id: "meteo-atmosfera", s: "meteo", t: "Atmosféra",
  q: "Zemská atmosféra, troposféra, základné meteorologické prvky. Rozdiel medzi počasím a podnebím.",
  a: `
  <ul>
    <li><b>Atmosféra</b>: plynný obal Zeme (dusík asi 78 %, kyslík asi 21 %, vodná para, CO₂). Vrstvy: troposféra, stratosféra, mezosféra, termosféra.</li>
    <li><b>Troposféra</b>: najnižšia vrstva, siaha asi do 8 km nad pólmi a do 16–18 km nad rovníkom. Obsahuje takmer všetku vodnú paru, tvorí sa v nej <b>počasie</b>. Teplota s výškou klesá.</li>
    <li><b>Meteorologické prvky</b>: tlak, teplota, vlhkosť vzduchu, vietor (smer a rýchlosť), oblačnosť, zrážky, dohľadnosť.</li>
    <li><b>Počasie</b>: okamžitý stav atmosféry na danom mieste. <b>Podnebie (klíma)</b>: dlhodobý priemerný režim počasia v oblasti.</li>
  </ul>`
},
{
  id: "meteo-teplota", s: "meteo", t: "Teplota",
  q: "Zmena teploty vzduchu s nadmorskou výškou, inverzia a izotermia. Teplotné pásma Zeme.",
  a: `
  <ul>
    <li>V troposfére teplota klesá v priemere o <b>0,65 °C na 100 m</b>. Suchý stúpajúci vzduch sa ochladzuje o 1 °C/100 m, nasýtený asi o 0,5–0,6 °C/100 m.</li>
    <li><b>Inverzia</b>: teplota s výškou <b>stúpa</b>. Vzniká pri jasných nociach alebo ak teplý vzduch je nad studeným. Atmosféra je stabilná a pod inverziou sa drží hmla, smog a nízka oblačnosť.</li>
    <li><b>Izotermia</b>: teplota sa s výškou <b>nemení</b>. Tiež stabilné zvrstvenie.</li>
    <li><b>Teplotné pásma Zeme</b>: tropické (medzi obratníkmi), dve mierne, dve polárne (za polárnymi kruhmi).</li>
  </ul>`
},
{
  id: "meteo-tlak", s: "meteo", t: "Tlak",
  q: "Tlak vzduchu: jednotky, meranie, zmena s výškou, izobary a tlakové útvary.",
  a: `
  <ul>
    <li><b>Jednotky</b>: <b>hPa</b> (= mbar). Normálny tlak na hladine mora je <b>1013,25 hPa</b> = 760 mm Hg.</li>
    <li><b>Meranie</b>: <b>aneroidový barometer</b> alebo barograf (záznam priebehu). Na jachte je dôležitá <b>tendencia</b> (zmena za 3 h), nie absolútna hodnota. Zapisovať do denníka.</li>
    <li>S výškou tlak klesá, pri zemi asi <b>1 hPa na 8 m</b>.</li>
    <li><b>Izobara</b>: čiara spájajúca miesta s rovnakým tlakom (prepočítaným na hladinu mora).</li>
    <li><b>Tlakové útvary</b>:
      <ul>
        <li><b>tlaková níž (cyklóna, L/N)</b>: oblačno, zrážky, vietor, fronty,</li>
        <li><b>tlaková výš (anticyklóna, H/V)</b>: pekné počasie, slabší vietor,</li>
        <li><b>brázda nízkeho tlaku</b>, <b>hrebeň vysokého tlaku</b>, <b>sedlo</b>.</li>
      </ul>
    </li>
    <li>Rýchly pokles (viac ako asi 3 hPa za 3 h) varuje pred silným vetrom.</li>
  </ul>`
},
{
  id: "meteo-vlhkost", s: "meteo", t: "Vlhkosť",
  q: "Vlhkosť vzduchu: nasýtenie, relatívna vlhkosť, rosný bod, kondenzácia.",
  a: `
  <ul>
    <li><b>Absolútna (merná) vlhkosť</b>: množstvo vodnej pary vo vzduchu (g/m³ alebo g/kg).</li>
    <li><b>Nasýtenie</b>: vzduch obsahuje maximum pary, aké pri danej teplote udrží. Teplejší vzduch udrží viac pary.</li>
    <li><b>Relatívna vlhkosť</b>: pomer skutočného množstva pary k maximálnemu, v %. Nasýtený vzduch má 100 %.</li>
    <li><b>Rosný bod</b>: teplota, na ktorú treba vzduch ochladiť, aby sa nasýtil. Ak je teplota blízko rosného bodu, hrozí hmla.</li>
    <li><b>Kondenzácia</b>: pri ochladení pod rosný bod sa para mení na kvapky. Tak vznikajú <b>oblaky, hmla, rosa</b>.</li>
  </ul>`
},
{
  id: "meteo-vietor", s: "meteo", t: "Vietor",
  q: "Smer vetra v tlakových útvaroch, rýchlosť vetra a Beaufortova stupnica.",
  a: `
  <ul>
    <li>Vietor fúka z vyššieho tlaku do nižšieho, Coriolisova sila ho stáča (na severnej pologuli doprava).</li>
    <li><b>Na severnej pologuli</b>:
      <ul>
        <li>okolo <b>níže</b> fúka <b>proti smeru hodinových ručičiek</b> a dovnútra,</li>
        <li>okolo <b>výše</b> fúka <b>v smere hodinových ručičiek</b> a von.</li>
      </ul>
      Nad morom fúka asi pozdĺž izobar s odklonom 10–20° k nízkemu tlaku.
    </li>
    <li><b>Buys-Ballotov zákon</b>: ak sa postavíš chrbtom k vetru, níž máš vľavo (mierne vpredu).</li>
    <li><b>Rýchlosť</b>: čím <b>hustejšie izobary</b>, tým silnejší vietor. Smer vetra sa udáva, <b>odkiaľ fúka</b>.</li>
  </ul>
  <h3>Beaufortova stupnica (orientačne)</h3>
  <ul class="calc">
    <li>3 Bf: 7–10 kn, 4 Bf: 11–16 kn, 5 Bf: 17–21 kn,</li>
    <li><b>6 Bf: 22–27 kn</b> (hranica pre C), 7 Bf: 28–33 kn,</li>
    <li><b>8 Bf: 34–40 kn (gale)</b>, 9 Bf: 41–47 kn, 10 Bf: 48–55 kn, 12 Bf: 64 kn a viac.</li>
  </ul>`
},
{
  id: "meteo-briza", s: "meteo", t: "Vietor",
  q: "Morská a pevninská bríza.",
  a: `
  <ul>
    <li><b>Denná morská bríza</b>: cez deň sa pevnina zohreje rýchlejšie ako more. Vzduch nad pevninou stúpa a od mora prúdi chladnejší vzduch na pevninu. Začína dopoludnia, najsilnejšia je popoludní (3–4 Bf, pri pobreží aj viac), večer slabne.</li>
    <li><b>Nočná pevninská bríza</b>: v noci sa pevnina ochladí rýchlejšie a vietor fúka z pevniny na more. Je slabšia.</li>
    <li>Prejavuje sa pri stabilnom peknom počasí so slabým tlakovým gradientom. Na Jadrane je denná bríza často <b>maestral</b> (NW).</li>
    <li>Zmenu brízy treba zohľadniť pri kotvení cez noc.</li>
  </ul>`
},
{
  id: "meteo-bora-jugo", s: "meteo", t: "Lokálne vetry",
  q: "Charakterizujte bóru a jugo. Ako sa na ne pripraviť?",
  a: `
  <h3>Bóra</h3>
  <ul>
    <li>Studený, suchý, <b>nárazový padavý vietor zo severovýchodu (NE)</b>, padá z Dinárskych hôr k moru.</li>
    <li>Vzniká, keď je nad vnútrozemím studený vzduch a vysoký tlak a nad Jadranom nižší tlak.</li>
    <li>Nárazy môžu presiahnuť 50 kn. Najsilnejšia pod horskými sedlami: Senj, Velebitský kanál, Rijeka, Makarska.</li>
    <li><b>Znamenia</b>: oblačná „čiapka“ na hrebeňoch hôr, jasná obloha, náhly nástup.</li>
    <li>Na mori krátke strmé vlny a pena.</li>
    <li><b>Úkryt:</b> pri pobreží pevniny (na návetrí), kde vlny nemajú dráhu na rozbeh. Dostatok reťaze, prípadne dve kotvy.</li>
  </ul>
  <h3>Jugo</h3>
  <ul>
    <li>Teplý, vlhký vietor z <b>juhovýchodu (SE)</b>.</li>
    <li>Pozvoľný nástup, <b>klesajúci tlak</b>, zamračené, dážď, horšia dohľadnosť.</li>
    <li><b>Vysoké dlhé vlny</b> (dlhý fetch cez celý Jadran). Trvá 2–3 dni aj viac.</li>
    <li>Často pred prechodom tlakovej níže. Po nej môže prísť bóra, s otočením vetra treba rátať pri výbere kotviska.</li>
  </ul>`
},
{
  id: "meteo-mistral", s: "meteo", t: "Lokálne vetry",
  q: "Charakterizujte mistral, meltemi a sirocco (a maestral).",
  a: `
  <ul>
    <li><b>Mistral</b>: studený, suchý, silný vietor zo <b>severu až severozápadu</b>, ktorý fúka údolím Rhôny do Lionského zálivu. Často 6–8 Bf aj viac, trvá aj niekoľko dní, obloha je jasná. Siaha až k Baleárom, Korzike a Sardínii. Vzniká pri výši nad Biskajským zálivom a níži nad Janovským zálivom.</li>
    <li><b>Meltemi (etézie)</b>: letný vietor (máj až september) v <b>Egejskom mori</b>, zo severu (v južnej časti NW). Typicky 5–7 Bf, najsilnejší popoludní, jasné počasie. Vzniká pri výši nad Balkánom a níži nad Tureckom. Vytvára krátke strmé vlny.</li>
    <li><b>Sirocco (scirocco)</b>: teplý vietor z <b>juhu až juhovýchodu</b> zo Sahary. Nad Afrikou suchý a prašný, nad morom vlhký, prináša oparu, dážď a „krvavý“ dážď s prachom. Na Jadrane je to <b>jugo</b>.</li>
    <li><b>Maestral</b>: letný denný vietor z <b>NW</b> na Jadrane, znak pekného počasia, 3–4 Bf, popoludní najsilnejší, večer zoslabne.</li>
  </ul>`
},
{
  id: "meteo-oblaky", s: "meteo", t: "Oblaky a hmla",
  q: "Vznik a klasifikácia oblakov, zrážky, hmla a jej druhy.",
  a: `
  <ul>
    <li><b>Vznik</b>: vzduch stúpa (konvekcia, front, hory), ochladzuje sa pod rosný bod a para kondenzuje.</li>
    <li><b>Klasifikácia podľa výšky</b>:
      <ul>
        <li><b>vysoké</b> (ľadové kryštáliky): cirrus (Ci), cirrocumulus (Cc), cirrostratus (Cs). Halo okolo Slnka alebo Mesiaca,</li>
        <li><b>stredné</b>: altocumulus (Ac), altostratus (As),</li>
        <li><b>nízke</b>: stratus (St), stratocumulus (Sc), nimbostratus (Ns, trvalý dážď),</li>
        <li><b>vertikálne</b>: cumulus (Cu, pekné počasie), <b>cumulonimbus (Cb)</b> (búrka, nárazy, húlava, krupobitie).</li>
      </ul>
    </li>
    <li><b>Zrážky</b>: trvalé z vrstevnatej oblačnosti (Ns), <b>prehánky</b> z kopovitej (Cu, Cb).</li>
    <li><b>Hmla</b>: dohľadnosť pod 1 km.
      <ul>
        <li><b>radiačná</b>: jasná tichá noc nad pevninou, ráno sa rozpúšťa (vplýva do prístavov a ústí),</li>
        <li><b>advekčná (morská)</b>: teplý vlhký vzduch nad studeným morom. Môže trvať dlho aj pri vetre,</li>
        <li><b>frontálna</b> a <b>z vyparovania</b> (studený vzduch nad teplou vodou).</li>
      </ul>
    </li>
  </ul>`
},
{
  id: "meteo-hmoty", s: "meteo", t: "Vzduchové hmoty",
  q: "Vzduchové hmoty: triedenie, vlastnosti stabilnej a labilnej vzduchovej hmoty.",
  a: `
  <ul>
    <li><b>Vzduchová hmota</b>: veľký objem vzduchu s podobnou teplotou a vlhkosťou.</li>
    <li><b>Triedenie podľa miesta vzniku</b>: arktická, polárna, tropická, ekvatoriálna. Ďalej <b>morská</b> (vlhká) alebo <b>kontinentálna</b> (suchá).</li>
    <li><b>Podľa teploty</b> voči podkladu: <b>teplá</b> (je nad chladnejším povrchom, ochladzuje sa zdola) a <b>studená</b> (je nad teplejším povrchom, otepľuje sa zdola).</li>
    <li><b>Stabilná</b> (typicky teplá hmota): vrstevnatá oblačnosť (St, Sc), hmla, mrholenie, slabá turbulencia, <b>zlá dohľadnosť</b>, rovnomerný vietor.</li>
    <li><b>Labilná (instabilná)</b> (typicky studená hmota): kopovitá oblačnosť (Cu, <b>Cb</b>), <b>prehánky a búrky</b>, nárazový vietor, <b>dobrá dohľadnosť</b>.</li>
  </ul>`
},
{
  id: "meteo-fronty", s: "meteo", t: "Fronty",
  q: "Atmosférické fronty: oblačnosť, zrážky a vietor pri teplom, studenom a okludovanom fronte. Ako sa značia na synoptickej mape?",
  a: `
  <h3>Teplý front</h3>
  <ul>
    <li>Teplý vzduch pomaly vystupuje po studenom.</li>
    <li>Oblaky prichádzajú postupne: <b>Ci → Cs (halo) → As → Ns</b>, stovky km pred frontom.</li>
    <li>Tlak klesá, pred frontom je trvalý dážď a zhoršuje sa dohľadnosť.</li>
    <li>Pri prechode sa vietor <b>stáča doprava</b> (na severnej pologuli). Za frontom je teplejšie, oblačno, St, mrholenie, hmla.</li>
  </ul>
  <h3>Studený front</h3>
  <ul>
    <li>Studený vzduch sa klinom podsúva pod teplý.</li>
    <li>Rýchly nástup: <b>Cb</b>, <b>húlavy</b>, búrky, prívalové zrážky.</li>
    <li>Vietor sa <b>prudko stočí doprava a zosilnie</b>.</li>
    <li>Za frontom tlak rastie, ochladí sa, vyjasní, dohľadnosť je dobrá, prichádzajú prehánky. Pre jachtu je najnebezpečnejší.</li>
  </ul>
  <h3>Okluzia</h3>
  <ul>
    <li>Studený front dobehol teplý a teplý vzduch je vytlačený nahor.</li>
    <li>Kombinácia javov oboch frontov, v neskorej fáze níže.</li>
  </ul>
  <h3>Značky</h3>
  <ul>
    <li><b>Teplý</b>: červená čiara s <b>polkruhmi</b>.</li>
    <li><b>Studený</b>: modrá čiara s <b>trojuholníkmi</b>.</li>
    <li><b>Okludovaný</b>: fialová čiara so striedavými polkruhmi a trojuholníkmi.</li>
    <li><b>Stacionárny</b>: striedavo červená s polkruhmi a modrá s trojuholníkmi na opačných stranách.</li>
  </ul>`
},
{
  id: "meteo-zdroje", s: "meteo", t: "Predpoveď",
  q: "Zdroje informácií o počasí a odhad nebezpečnej situácie z vlastného pozorovania.",
  a: `
  <h3>Zdroje</h3>
  <ul>
    <li><b>VHF</b>: predpovede pobrežných rádiostaníc (vysielané pravidelne alebo nepretržite na vyhradených kanáloch, ohlásené na kanáli 16).</li>
    <li><b>NAVTEX</b> (518 kHz): textové výstrahy a predpovede.</li>
    <li>Národné meteoslužby (napr. chorvátske DHMZ, Aladin), modely na internete (ECMWF, GFS, ICON, Windy), súbory GRIB.</li>
    <li>Predpovede vyvesené v marínach a na prístavných úradoch.</li>
  </ul>
  <h3>Vlastné pozorovanie</h3>
  <ul>
    <li><b>Barometer</b>: rýchly pokles tlaku.</li>
    <li><b>Oblaky</b>: pribúdajúce Ci a Cs, halo, rastúce <b>Cb</b>, „čiapka“ na horách (bóra), čierny val oblakov (húlava).</li>
    <li>Zmena smeru vetra, <b>vlnenie (swell)</b> prichádzajúce pred vetrom, ticho pred búrkou, blesky a hrmenie, zhoršujúca sa dohľadnosť.</li>
  </ul>
  <div class="tip">Pri známkach zhoršenia: refovať včas, zatvoriť otvory, úvazky, určiť polohu a zvážiť úkryt.</div>`
},
{
  id: "meteo-synopticka", s: "meteo", t: "Predpoveď",
  q: "Ako urobiť predpoveď počasia zo synoptickej mapy?",
  a: `
  <ul>
    <li><b>Prvky mapy</b>: izobary (zvyčajne po 4 hPa), centrá výší (H) a níží (L, T), fronty a ich pohyb, smer a sila vetra.</li>
    <li><b>Šípky vetra</b>: koniec šípky ukazuje, odkiaľ fúka. Plné pierko je 10 kn, polovičné 5 kn, trojuholník 50 kn.</li>
    <li><b>Sila vetra</b>: z hustoty izobar (husté znamenajú silný vietor).</li>
    <li><b>Smer vetra</b>: na severnej pologuli okolo níže proti smeru hodín, okolo výše v smere hodín, so sklonom k níži.</li>
    <li><b>Vývoj</b>: kam sa pohybuje níž a fronty (spravidla od západu na východ), kedy front prejde, ako sa stočí vietor.</li>
    <li>Porovnať niekoľko po sebe idúcich máp a skombinovať s vlastným pozorovaním (barometer, oblaky).</li>
  </ul>`
}
);
