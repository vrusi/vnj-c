// Základy poskytování první pomoci
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{
  id: "pomoc-lekarnicka", s: "pomoc", t: "Lekárnička",
  q: "Aké sú zásady vybavenia lekárničky na jachte v pobrežnej plavbe?",
  a: `
  <ul>
    <li>Lekárnička musí byť vo <b>vodotesnom obale</b> (vyhl. 315, § 8), na známom a prístupnom mieste. Treba kontrolovať exspirácie.</li>
    <li><b>Obväzový materiál</b>: sterilné krytie, obväzy, elastický obväz, tlakový obväz, trojrohá šatka, náplasti, náplasť na pľuzgiere, steri-strip.</li>
    <li><b>Nástroje</b>: nožnice, pinzeta, rukavice, <b>resuscitačné rúško</b>, <b>izotermická (záchranná) fólia</b>, teplomer, dlaha (SAM), škrtidlo.</li>
    <li><b>Dezinfekcia</b> rán, gél na popáleniny, chladivý obklad.</li>
    <li><b>Lieky</b>: proti bolesti a horúčke (paracetamol, ibuprofen), <b>proti morskej nemoci</b>, antihistaminikum (alergia, bodnutie), proti hnačke a <b>rehydratačný roztok</b>, očné kvapky, aspirín (podozrenie na infarkt), masť na podráždenie a opaľovací krém.</li>
    <li><b>Osobné lieky</b> posádky (inzulín, lieky na srdce, alergie) a ich zoznam u velitele.</li>
  </ul>`
},
{
  id: "pomoc-principy", s: "pomoc", t: "Princípy",
  q: "Aké sú všeobecné princípy prvej pomoci na jachte?",
  a: `
  <ol>
    <li><b>Bezpečnosť záchrancu</b> a lode (nestať sa ďalšou obeťou, úvazok, vypnutý prúd).</li>
    <li><b>Zhodnotiť stav</b>: reaguje? <b>Dýcha normálne?</b> Masívne krvácanie?</li>
    <li><b>Privolať pomoc</b>: VHF (MAYDAY pri ohrození života, inak PAN-PAN MEDICO), 112 z mobilu. Pobrežná stanica prepojí na lekára (rádiová lekárska rada).</li>
    <li><b>Poskytnúť pomoc</b>: život zachraňujúce úkony najprv (dýchanie, krvácanie, KPR).</li>
    <li><b>Sledovať</b> stav, zabrániť podchladeniu, upokojiť.</li>
    <li><b>Zapísať</b> čas, príznaky, podané lieky a urobiť zápis do lodného denníka.</li>
  </ol>
  <div class="tip">Na jachte je pomoc ďaleko, preto treba včas rozhodnúť o návrate do prístavu alebo o evakuácii.</div>`
},
{
  id: "pomoc-kpr", s: "pomoc", t: "Resuscitácia",
  q: "Ako postupovať pri resuscitácii dospelého a dieťaťa? Aký je špecifický postup pri tonutí?",
  a: `
  <h3>Dospelý</h3>
  <ul>
    <li>Nereaguje a <b>nedýcha normálne</b> (lapavé dychy znamenajú, že nedýcha): volať pomoc, ak je k dispozícii AED.</li>
    <li><b>30 stlačení : 2 vdychy</b>. Ak záchranca nevie alebo nechce dýchať, robí len nepretržité stláčanie.</li>
    <li>Stláča sa <b>stred hrudníka</b> do hĺbky <b>5–6 cm</b>, rýchlosťou <b>100–120 za minútu</b>, a hrudník sa nechá úplne uvoľniť.</li>
    <li>Pokračovať, kým nedorazí pomoc, postihnutý nezačne dýchať alebo záchranca nevládze.</li>
  </ul>
  <h3>Tonutie</h3>
  <ul>
    <li>Príčinou je nedostatok kyslíka, preto začať <b>5 úvodnými vdychmi</b> a potom 30:2.</li>
    <li>Aj po zotavení treba ísť k lekárovi (riziko komplikácií v pľúcach).</li>
  </ul>
  <h3>Dieťa</h3>
  <ul>
    <li><b>5 úvodných vdychov</b>, potom 15:2 (laik môže 30:2).</li>
    <li>Stláča sa do hĺbky 1/3 hrudníka (asi 5 cm, pri dojčati asi 4 cm, dvoma prstami). Dojčaťu sa dýcha do úst aj nosa.</li>
  </ul>`
},
{
  id: "pomoc-dychanie", s: "pomoc", t: "Dýchacie cesty",
  q: "Neprechodnosť dýchacích ciest a zástava dychu: ako uvoľniť dýchacie cesty, čo pri dusení cudzím telesom a ako dýchať z pľúc do pľúc?",
  a: `
  <ul>
    <li><b>Uvoľnenie dýchacích ciest</b>: <b>záklon hlavy</b> a zdvihnutie brady (pri podozrení na úraz chrbtice predsunutie čeľuste). Pozrieť do úst a odstrániť viditeľné predmety.</li>
    <li><b>Kontrola dýchania</b>: pozerať, počúvať a cítiť najviac 10 s.</li>
    <li><b>Dusenie cudzím telesom</b>:
      <ul>
        <li>ak účinne kašle, povzbudzovať ku kašľu,</li>
        <li>ak je kašeľ neúčinný, dať <b>5 úderov medzi lopatky</b> v predklone, potom <b>5 stlačení brucha (Heimlichov manéver)</b> a striedať,</li>
        <li>ak stratí vedomie, začať KPR.</li>
      </ul>
    </li>
    <li><b>Dýchanie z úst do úst</b>: záklon hlavy, zapchať nos, utesniť ústa (rúško), vdych asi 1 s, aby sa hrudník zdvihol.</li>
    <li><b>Bezvedomý, ktorý dýcha</b>: <b>zotavovacia poloha</b> na boku (aby nevdýchol zvratky) a sledovať dýchanie.</li>
  </ul>`
},
{
  id: "pomoc-sok", s: "pomoc", t: "Šok a bezvedomie",
  q: "Šok a bezvedomie: príčiny, príznaky a prvá pomoc.",
  a: `
  <ul>
    <li><b>Šok</b>: nedostatočné prekrvenie orgánov.</li>
    <li><b>Príčiny</b>: krvácanie, popáleniny, dehydratácia (zvracanie, hnačky), alergia, zlyhanie srdca, ťažký úraz.</li>
    <li><b>Príznaky</b>: <b>bledá, studená, spotená koža</b>, rýchly slabý pulz, zrýchlené dýchanie, nepokoj, úzkosť, smäd, neskôr zmätenosť a bezvedomie.</li>
    <li><b>Pomoc</b>:
      <ul>
        <li>odstrániť príčinu (zastaviť krvácanie),</li>
        <li>uložiť <b>ležmo</b>, zdvihnúť nohy (ak nie sú zranené),</li>
        <li><b>teplo</b> (fólia, deka),</li>
        <li>upokojovať, nedávať jesť ani piť (len zvlhčiť pery),</li>
        <li>sledovať, privolať pomoc.</li>
      </ul>
    </li>
    <li><b>Bezvedomie</b>: skontrolovať dýchanie. Ak nedýcha, KPR. Ak dýcha, zotavovacia poloha, chrániť pred chladom a neustále sledovať.</li>
  </ul>`
},
{
  id: "pomoc-krvacanie", s: "pomoc", t: "Krvácanie",
  q: "Ako ošetriť krvácanie?",
  a: `
  <ul>
    <li>Použiť <b>rukavice</b>.</li>
    <li><b>Priamy tlak na ranu</b> (prstami, dlaňou cez krytie), potom <b>tlakový obväz</b>. Ak presiakne, pridať ďalšiu vrstvu (pôvodnú nesnímať).</li>
    <li>Končatinu <b>zdvihnúť</b> nad úroveň srdca.</li>
    <li><b>Masívne krvácanie</b> z končatiny, ktoré tlak nezastaví: <b>škrtidlo (turniket)</b> 5–7 cm nad ranou, nie na kĺbe. <b>Zapísať čas</b> a nepovoľovať.</li>
    <li><b>Tepenné</b> krvácanie je jasne červené a strieka, <b>žilové</b> je tmavé a vyteká.</li>
    <li>Cudzie teleso v rane nevyťahovať, obložiť ho a fixovať.</li>
    <li><b>Krvácanie z nosa</b>: predklon, stlačiť mäkkú časť nosa 10 minút, studený obklad na zátylok.</li>
    <li>Pri veľkej strate krvi hrozí <b>šok</b>.</li>
  </ul>`
},
{
  id: "pomoc-popaleniny", s: "pomoc", t: "Popáleniny",
  q: "Popáleniny, poleptanie a úraz elektrickým prúdom: prvá pomoc.",
  a: `
  <h3>Popáleniny</h3>
  <ul>
    <li><b>Chladiť vlažnou (nie ľadovou) vodou 10–20 minút</b> (aj čistou morskou, ak nie je sladká).</li>
    <li>Zložiť prstene a hodinky skôr, než nastane opuch. Prilepené oblečenie nestrhávať.</li>
    <li>Pľuzgiere <b>neprepichovať</b>, kryť sterilne a voľne (gél, sterilná fólia). Nič nemastiť.</li>
    <li>Rozsah: <b>dlaň postihnutého ≈ 1 %</b> povrchu tela. Viac ako asi 10 % u dospelého znamená riziko šoku a treba odbornú pomoc. Tvár, ruky a genitálie vždy k lekárovi.</li>
  </ul>
  <h3>Poleptanie</h3>
  <ul>
    <li><b>Oplachovať veľkým množstvom vody</b> aspoň 20 minút.</li>
    <li>Oko vyplachovať od vnútorného kútika smerom von.</li>
    <li>Nesnažiť sa chemikáliu neutralizovať.</li>
  </ul>
  <h3>Elektrický prúd</h3>
  <ul>
    <li>Najprv <b>vypnúť zdroj</b> (brehová prípojka, batéria), nedotýkať sa postihnutého pod prúdom.</li>
    <li>Skontrolovať dýchanie, v prípade potreby KPR.</li>
    <li>Ošetriť vstupnú a výstupnú ranu ako popáleninu.</li>
    <li>Hrozia <b>poruchy srdcového rytmu</b>, preto vždy k lekárovi.</li>
  </ul>`
},
{
  id: "pomoc-zlomeniny", s: "pomoc", t: "Úrazy",
  q: "Zlomeniny, podvrtnutie a vykĺbenie kĺbu, poranenie lebky a chrbtice.",
  a: `
  <ul>
    <li><b>Zlomenina</b>: bolesť, opuch, deformácia, neprirodzená pohyblivosť.
      <ul>
        <li><b>znehybniť</b> dlahou cez dva susedné kĺby (alebo pripevniť k telu), nenaprávať,</li>
        <li><b>otvorená</b> zlomenina: zastaviť krvácanie, sterilne kryť,</li>
        <li>chladiť, sledovať prekrvenie pod miestom zranenia.</li>
      </ul>
    </li>
    <li><b>Podvrtnutie</b>: <b>pokoj, chladenie, elastický obväz, zdvihnutie (RICE)</b>.</li>
    <li><b>Vykĺbenie</b>: <b>nenaprávať</b>, znehybniť v polohe, ktorú postihnutý zaujme, chladiť, odborná pomoc.</li>
    <li><b>Poranenie lebky</b> (napr. úder ráhnom): bezvedomie aj krátkodobé, zvracanie, bolesť hlavy, zmätenosť, krvácanie alebo výtok z uší či nosa, nerovnaké zreničky. Sledovať vedomie a dýchanie, pri bezvedomí zotavovacia poloha, <b>privolať pomoc</b>.</li>
    <li><b>Poranenie chrbtice</b>: bolesť chrbta alebo krku, tŕpnutie a ochrnutie končatín. <b>Nehýbať</b>, fixovať hlavu v osi tela. Presúvať len pri ohrození (vo vode, v ohni), viacerí naraz „en bloc“.</li>
  </ul>`
},
{
  id: "pomoc-hrudnik", s: "pomoc", t: "Úrazy",
  q: "Poranenie hrudníka a brucha: prvá pomoc.",
  a: `
  <ul>
    <li><b>Hrudník</b>:
      <ul>
        <li>zlomené rebrá: bolesť pri dýchaní, poloha v polosede, podložiť poranenú stranu,</li>
        <li><b>otvorené (prenikajúce) poranenie</b>: zastaviť krvácanie a kryť krytím, ktoré nezabráni úniku vzduchu (nie celkom nepriedušne), sledovať dýchanie,</li>
        <li>zabodnutý predmet nevyťahovať, fixovať,</li>
        <li>poloha v polosede naklonený na poranenú stranu.</li>
      </ul>
    </li>
    <li><b>Brucho</b>:
      <ul>
        <li>poloha na chrbte s <b>pokrčenými nohami</b> (uvoľní brušnú stenu),</li>
        <li>vyhreznuté orgány <b>nevracať</b>, kryť vlhkým sterilným krytím,</li>
        <li><b>nič ústami</b> (jedlo, pitie, lieky),</li>
        <li>sledovať príznaky šoku (vnútorné krvácanie), rýchly transport.</li>
      </ul>
    </li>
  </ul>`
},
{
  id: "pomoc-teplo-chlad", s: "pomoc", t: "Teplo a chlad",
  q: "Poškodenie teplom (úpal, úžeh) a chladom (podchladenie, omrzliny). Postup pri hypotermii.",
  a: `
  <h3>Teplo</h3>
  <ul>
    <li><b>Úžeh</b> (slnko na hlavu) a <b>úpal</b> (prehriatie organizmu): bolesť hlavy, nevoľnosť, horúca a červená koža, zmätenosť, môže prísť bezvedomie.</li>
    <li>Pomoc: <b>tieň</b>, chladiť (mokré uteráky, ovievanie), piť po dúškoch, ak je pri vedomí.</li>
    <li>Prevencia: pokrývka hlavy, pitie, nebyť na slnku na poludnie.</li>
  </ul>
  <h3>Hypotermia</h3>
  <ul>
    <li>Pád do vody: <b>pravidlo 1-10-1</b>. 1 minúta šoku z chladu (zalapanie dychu), asi 10 minút funkčných pohybov, asi 1 hodina do straty vedomia.</li>
    <li>Príznaky: triaška, potom ustávajúca triaška, apatia, zmätenosť, spomalené dýchanie a pulz.</li>
    <li><b>Pomoc</b>:
      <ul>
        <li>z vody vyťahovať <b>vodorovne</b> (hrozí kolaps),</li>
        <li>s postihnutým zaobchádzať jemne, uložiť do závetria,</li>
        <li>vyzliecť mokré oblečenie, zabaliť (spacák, fólia),</li>
        <li><b>pomaly zahrievať trup</b> (nie končatiny),</li>
        <li>teplé sladké nápoje len pri plnom vedomí,</li>
        <li><b>nemasírovať, nedávať alkohol</b>.</li>
      </ul>
    </li>
    <li><b>Omrzliny</b>: zahriať pomaly (telom, vlažnou vodou), netrieť, sterilne kryť.</li>
  </ul>`
},
{
  id: "pomoc-morska-nemoc", s: "pomoc", t: "Morská nemoc",
  q: "Morská nemoc: príčina, prevencia a starostlivosť o postihnutého.",
  a: `
  <ul>
    <li><b>Príčina</b>: nesúlad medzi rovnovážnym orgánom (pohyb) a zrakom (v podpalubí vidí nehybné okolie).</li>
    <li><b>Prevencia</b>:
      <ul>
        <li>lieky <b>vopred</b> (cinarizín, dimenhydrinát, náplasť so skopolamínom),</li>
        <li>byť na čerstvom vzduchu, <b>pozerať na horizont</b>, kormidlovať,</li>
        <li>ľahké jedlo, piť, nebyť hladný, vyhnúť sa alkoholu,</li>
        <li>nečítať a nepracovať v podpalubí.</li>
      </ul>
    </li>
    <li><b>Starostlivosť</b>:
      <ul>
        <li>zvracať na <b>závetrnej strane</b>, <b>pripnutý úvazkom</b> (riziko pádu cez palubu),</li>
        <li>dopĺňať tekutiny a soli (dehydratácia),</li>
        <li>teplo, ležať v strede lode, nenechať samého.</li>
      </ul>
    </li>
    <li>Silne postihnutý člen posádky nie je schopný hliadky, s tým treba počítať pri plánovaní.</li>
  </ul>`
},
{
  id: "pomoc-zivocichy", s: "pomoc", t: "Morské živočíchy",
  q: "Nebezpeční morskí živočíchovia, tropické infekcie a intoxikácie.",
  a: `
  <ul>
    <li><b>Ježovky</b>: ostne v koži. Opatrne vytiahnuť, dezinfikovať, pri zlomených ostňoch teplý obklad. Prevencia: topánky do vody.</li>
    <li><b>Medúzy</b>: opláchnuť <b>morskou vodou</b> (nie sladkou), odstrániť zvyšky chápadiel (rukavicou, kartou), netrieť, chladiť, antihistaminikum. Sledovať alergickú reakciu.</li>
    <li><b>Ostnatá ryba (pakmeň / weever), škorpéna</b>: jed sa rozkladá teplom. Ponoriť do <b>čo najteplejšej znesiteľnej vody</b> (asi 40–45 °C) na 30–90 minút, dezinfikovať.</li>
    <li><b>Alergická reakcia (anafylaxia)</b>: opuch, dýchavičnosť, šok. Adrenalín (ak má postihnutý autoinjektor), privolať pomoc.</li>
    <li><b>Tropické infekcie a intoxikácie</b>: pitná voda (len overená alebo upravená), hygiena rúk a potravín, ochrana pred komármi. Pri rybách z tropických útesov hrozí ciguatera.</li>
  </ul>`
},
{
  id: "pomoc-interne", s: "pomoc", t: "Náhle stavy",
  q: "Otravy, náhle brušné príhody, hnačky, náhle interné stavy, srdcový infarkt a cukrovka.",
  a: `
  <ul>
    <li><b>Srdcový infarkt</b>: tlaková bolesť za hrudnou kosťou šíriaca sa do ľavej ruky, krku alebo čeľuste, potenie, dušnosť, strach.
      <ul>
        <li>pokoj, <b>polosed</b>, uvoľniť odev,</li>
        <li><b>aspirín 300–500 mg rozžuť</b> (ak nie je alergia),</li>
        <li><b>privolať pomoc</b> (MAYDAY alebo PAN-PAN medico), pripraviť sa na KPR.</li>
      </ul>
    </li>
    <li><b>Cukrovka</b>:
      <ul>
        <li><b>hypoglykémia</b> (nízky cukor): potenie, triaška, hlad, zmätenosť, agresivita, rýchly nástup. Ak je pri vedomí, dať <b>cukor</b> (sladký nápoj, hroznový cukor),</li>
        <li>hyperglykémia: rozvíja sa pomaly (smäd, močenie, zápach acetónu), treba lekára.</li>
      </ul>
    </li>
    <li><b>Náhle brušné príhody</b> (zápal slepého čreva a podobne): silná bolesť, tvrdé brucho, horúčka, zvracanie. <b>Nič ústami</b>, poloha s pokrčenými nohami, privolať pomoc, transport.</li>
    <li><b>Hnačky</b>: dopĺňať tekutiny (<b>rehydratačný roztok</b>), hygiena, chorý má mať oddelený uterák a riad.</li>
    <li><b>Otravy</b>: jedlo, chemikálie, <b>CO</b> (bolesť hlavy, nevoľnosť, ospalosť, v podpalubí pri motore alebo kúrení). Pri CO čerstvý vzduch. Pri požití nevyvolávať zvracanie pri leptavých látkach. Zistiť, čo požil, a volať lekársku radu.</li>
  </ul>`
},
{
  id: "pomoc-privolani", s: "pomoc", t: "Privolanie pomoci",
  q: "Ako privolať pomoc pri zranení na mori a ako pripraviť postihnutého na transport (napr. vrtuľníkom)?",
  a: `
  <ul>
    <li><b>VHF kanál 16 / DSC</b>: pri ohrození života <b>MAYDAY</b>, inak <b>PAN-PAN MEDICO</b>. Mobilom 112.</li>
    <li><b>Hlásiť</b>: meno lode a volací znak, <b>polohu</b>, počet osôb, <b>stav postihnutého</b> (vek, čo sa stalo, vedomie, dýchanie, krvácanie, podané lieky), akú pomoc potrebujete, úmysly (napr. plávam do prístavu X).</li>
    <li>Pobrežná stanica prepojí na <b>lekára</b> (rádiová lekárska rada) alebo zorganizuje evakuáciu.</li>
    <li><b>Príprava na transport</b>: zabezpečiť dýchanie, zastaviť krvácanie, znehybniť zlomeniny, chrániť pred chladom, pripojiť záznam o stave a podaných liekoch a doklady.</li>
    <li><b>Spolupráca s vrtuľníkom</b>:
      <ul>
        <li>stiahnuť plachty a plávať pod motorom stálym kurzom podľa pokynov (zvyčajne vietor asi 30° z ľavej prednej strany),</li>
        <li>upratať palubu, zaistiť voľné predmety,</li>
        <li>navijakové lano sa <b>nechytá, kým sa nedotkne vody alebo lode</b> (statická elektrina) a <b>nikdy sa neuväzuje k lodi</b>,</li>
        <li>dorozumievať sa VHF a postupovať podľa pokynov posádky.</li>
      </ul>
    </li>
    <li>Pri prenose pomocou člna záchrannej služby pripraviť odrazníky a laná.</li>
  </ul>`
}
);
