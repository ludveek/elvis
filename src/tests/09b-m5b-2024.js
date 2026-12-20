/* Cermat, Matematika 5B, 2024, 2. řádný termín (M5PBD24C0T02). Úloha 7 (rýsování) vynechána, max. 44 b. */
{
const TYC=['Tyč je rozdělena na *10 stejných úseků*. První značka je *39 cm* od levého okraje, druhá je označena *A*.'];
const GRA=['Graf ukazuje, kolik hodin denně se Petr věnuje *sportu* (proužkovaný sloupec), *počítači* (bílý) a *učení* (tmavý).'];
const KOS=['Dřevěnou krychli natřeli *modře ze všech šesti stran* a pak ji rozřezali na *64 stejných krychliček*.'];
const KOL=['Kruhový diagram je rozdělen na *10 shodných částí* a ukazuje známky z písemky všech žáků 9. ročníku.','Známky *1, 3 a 4* mělo celkem *56 žáků*.'];
const CER=['Čerpadlo čerpá stále stejně rychle: *3 prázdné nádrže* naplní za *2 hodiny*.'];
const OBD=['Ve čtvercové síti je obdélník *ABDF* a v něm trojúhelníky *BCJ* a *EGH*. Čtvereček má stranu *1 cm* a obsah *1 cm²*.'];
const KRA=['Když král slavil *20. narozeniny*, narodili se víla a skřítek.','Král stárne *6krát rychleji* než víla a *8krát rychleji* než skřítek.','Své 1. narozeniny slavila víla v den, kdy král zestárl o *6 let*; skřítek o *2 roky* později.'];
const AN={type:'choice',k:['A','N'],o:['pravdivé','nepravdivé']};
const OBS=['6','7','8,5','9','9,5','10'];
TESTS.push({id:'m5b-2024',subj:'m',title:'Matematika 2024, 2. řádný termín',sub:'Cermat · bez úlohy 7 (rýsování)',min:70,
groups:{'8':[0,0,1,3]},q:[
{n:'1.1',t:['Vypočítej: *25 + 3 · (75 − 2 · 25) − (25 − 5) · 2 − 25*'],type:'num',a:35,p:2,topic:['poradi'],
 steps:['Nejdřív závorky: 75 − 2 · 25 (v závorce nejdřív násobení) a 25 − 5.','Pak násobení, nakonec sčítání a odčítání zleva.'],hint:'25 + 75 − 40 − 25',sol:['75 − 50 = 25 → 3 · 25 = 75','20 · 2 = 40','25 + 75 − 40 − 25 = *35*']},
{n:'1.2',t:['Vypočítej: *6 · 7 + (50 + 50 : 5) : (28 : 7) + 3 · 8*'],type:'num',a:81,p:2,topic:['poradi'],
 steps:['V závorkách: 50 : 5 a 28 : 7.','Pak násobení a dělení, nakonec sčítání.'],hint:'42 + 60 : 4 + 24',sol:['50 + 10 = 60, 28 : 7 = 4','42 + 15 + 24 = *81*']},
{n:'2',t:['Najdi *jednu číslici*, kterou nahradíš *všechny hvězdičky*, aby výpočet platil:','  ✱45✱ / − 1✱✱4 / = 2 119'],type:'num',a:3,p:2,topic:['neznama'],
 steps:['Jednotky: ✱ − 4 končí na 9, takže si půjčíš desítku: ✱ + 10 − 4 = 9.'],hint:'13 − 4 = 9',sol:['✱ = 3','3453 − 1334 = 2119 ✓','číslice *3*']},
{n:'3',img:'m24b_sip',t:['Po všech operacích vyjde *12*. Jaké je číslo *x*?'],type:'num',a:2,p:3,topic:['neznama','poradi'],
 steps:['Počítej odzadu s opačnými operacemi: 12 : 6, pak · 3…'],hint:'12 → 2 → 6 → 12 → 4 → ?',sol:['12 : 6 = 2','2 · 3 = 6','6 + 6 = 12','12 : 3 = 4','4 − 2 = *2*']},
{n:'4.1',t:['Ve škole je *750 žáků*. Paní učitelka koupila tričko každému žákovi 5. B. Počet triček · *5* = počet všech žáků : *6*.','Kolik žáků je v 5. B?'],type:'num',a:25,p:2,topic:['slovni','neznama'],
 steps:['750 : 6 = ?','To je 5krát víc než triček.'],hint:'125 : 5',sol:['750 : 6 = 125','125 : 5 = *25*']},
{n:'4.2',t:['*6 židlí* a *2 křesla* stojí *23 200 Kč*. Křeslo je o *400 Kč* dražší než židle.','Kolik stojí *jedna židle*?'],type:'num',a:2800,p:2,unit:'Kč',topic:['slovni','neznama'],
 steps:['Kdyby křesla byla levná jako židle, zaplatilo by se o 2 · 400 méně.','Pak by to bylo 8 židlí.'],hint:'(23 200 − 800) : 8',sol:['23 200 − 800 = 22 400','22 400 : 8 = *2 800 Kč*']},
{n:'4.3',t:['Ráno naložili balíky. 1. zákazník dostal *šestinu*, 2. zákazník *30 balíků* a na 3. zákazníka zbyla *polovina* nákladu.','Kolik balíků naložili?'],type:'num',a:90,p:2,topic:['zlomky','slovni'],
 steps:['Prvním dvěma zákazníkům šla druhá polovina: šestina + 30.','Polovina = 3 šestiny. Kolik šestin je 30 balíků?'],hint:'30 = 2 šestiny',sol:['3 šestiny − 1 šestina = 2 šestiny = 30','1 šestina = 15','celkem 6 · 15 = *90*']},
{n:'5.1',t:['Doplň: *☐ sekund − ¼ hodiny = 25 minut*'],type:'num',a:2400,p:2,unit:'s',topic:['jednotky','zlomky'],
 steps:['¼ hodiny = 15 minut. 25 + 15 = ?','Převeď na sekundy.'],hint:'40 · 60',sol:['25 + 15 = 40 min','40 · 60 = *2 400 s*']},
{n:'5.2',t:['Doplň: *☐ milimetrů + 1 metr = ⅕ metru + 96 centimetrů*'],type:'num',a:160,p:2,unit:'mm',topic:['jednotky','zlomky'],
 steps:['Vše převeď na mm: ⅕ m = 200 mm, 96 cm = 960 mm, 1 m = 1 000 mm.'],hint:'1 160 − 1 000',sol:['200 + 960 = 1160 mm','1160 − 1000 = *160 mm*']},
{n:'6.1',ctx:TYC,img:'m24b_tyc',t:['Jak dlouhá je tyč?'],type:'num',a:130,p:2,unit:'cm',topic:['jednotky'],
 steps:['Kolik úseků je od levého okraje k první značce?'],hint:'3 úseky = 39 cm',sol:['39 : 3 = 13 cm','10 · 13 = *130 cm*']},
{n:'6.2',ctx:TYC,img:'m24b_tyc',t:['Jak daleko od *pravého* okraje je značka *A*?'],type:'num',a:52,p:2,unit:'cm',topic:['jednotky'],
 steps:['Spočítej úseky od A doprava. Úsek měří 13 cm.'],hint:'4 · 13',sol:['od A k pravému okraji 4 úseky','4 · 13 = *52 cm*']},
{n:'8.1',grp:'8',ctx:GRA,img:'m24b_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Na počítači tráví týdně o *polovinu víc* času než sportem.'],...AN,a:'A',topic:['graf'],
 steps:['Sečti sport (proužky) a počítač (bílé) za celý týden, i víkend.'],hint:'sport 8 h, počítač 12 h',sol:['sport: 1 + 0 + 2 + 2 + 3 = 8 h','počítač: 1,5 + 1 + 1 + 3 + 1,5 + 2 + 2 = 12 h','8 + 4 = 12 → *A*']},
{n:'8.2',grp:'8',ctx:GRA,img:'m24b_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Učení věnuje týdně *více* času než sportu.'],...AN,a:'N',topic:['graf'],
 steps:['Sečti tmavé sloupce (učení).'],hint:'učení 7 h',sol:['učení: 1 + 1 + 2 + 2 + 1 = 7 h','7 < 8 → *N*']},
{n:'8.3',grp:'8',ctx:GRA,img:'m24b_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Aby se učil stejně dlouho jako je na počítači, musel by se učit o *5 hodin* týdně déle.'],...AN,a:'A',topic:['graf'],
 steps:['Počítač 12 h, učení 7 h.'],hint:'12 − 7',sol:['12 − 7 = 5 → *A*']},
{n:'9',t:['Pepa naplní za hodinu *5 beden*, Lukáš *3 bedny*.','Za jak dlouho spolu naplní *64 beden*?'],type:'choice',o:['za 240 minut','za 360 minut','za 480 minut','za 840 minut','jiný výsledek'],a:'C',p:2,topic:['slovni','jednotky'],
 steps:['Spolu za hodinu 5 + 3 beden.','Výsledek převeď na minuty.'],hint:'64 : 8 = 8 h',sol:['8 beden za hodinu → 8 hodin','8 · 60 = *480 minut* → *C*']},
{n:'10',ctx:KOS,img:'m24b_kost',t:['Kolik krychliček *nemá žádnou* modrou stěnu?'],type:'choice',o:['více než 8','8','4','0','jiný počet'],a:'B',p:2,topic:['prostor'],
 steps:['Krychle je 4 × 4 × 4. Modré jsou všechny krychličky na povrchu.','Uvnitř, kam barva nedosáhne, zbude menší krychle. Jak velká?'],hint:'vnitřek 2 × 2 × 2',sol:['bez okrajové vrstvy zbude 2 × 2 × 2','2 · 2 · 2 = *8* → *B*']},
{n:'11',ctx:KOL,img:'m24b_kolac',t:['Kolik žáků je v 9. ročníku *celkem*?'],type:'choice',o:['140','112','93','80','jiný počet'],a:'D',p:2,topic:['graf','pomer'],
 steps:['Spočítej díly: jednička 1, trojka 4, čtyřka 2.','Kolik žáků je na 1 díl? Celek má 10 dílů.'],hint:'7 dílů = 56',sol:['1 + 4 + 2 = 7 dílů = 56 žáků → 1 díl = 8','10 · 8 = *80* → *D*']},
{n:'12.1',ctx:CER,t:['Za jak dlouho naplní *jedno* čerpadlo *12 nádrží*?'],type:'choice',o:['za 4 hodiny','za 6 hodin','za 8 hodin','za 10 hodin','za 12 hodin'],a:'C',p:1,topic:['slovni','pomer'],
 steps:['12 nádrží je 4krát víc než 3.'],hint:'4 · 2 h',sol:['4 · 2 = *8 hodin* → *C*']},
{n:'12.2',ctx:CER,t:['12 nádrží: prvních *6* plní jedno čerpadlo, pak se přidá *druhé* stejné.','Jak dlouho to trvá?'],type:'choice',o:['1 hodinu','2 hodiny','4 hodiny','6 hodin','8 hodin'],a:'D',p:1,topic:['slovni','pomer'],
 steps:['6 nádrží samo: 2 · 2 h.','Zbylých 6 nádrží dvěma čerpadly: dvakrát rychleji.'],hint:'4 h + 2 h',sol:['6 nádrží jedním: 4 h','6 nádrží dvěma: 2 h','celkem *6 hodin* → *D*']},
{n:'12.3',ctx:CER,t:['Jak dlouho by *dvě* čerpadla plnila *15 nádrží*?'],type:'choice',o:['1 hodinu','2 hodiny','3 hodiny','4 hodiny','5 hodin'],a:'E',p:1,topic:['slovni','pomer'],
 steps:['Dvě čerpadla naplní za 2 hodiny 6 nádrží, za hodinu 3.'],hint:'15 : 3',sol:['15 : 3 = *5 hodin* → *E*']},
{n:'13.1',ctx:OBD,img:'m24b_obd',t:['Jaký je obsah trojúhelníku *BCJ* v cm²?'],type:'choice',o:OBS,a:'D',p:1,topic:['obsah'],
 steps:['Strana BC je svislá – spočítej čtverečky. Jak daleko je od ní bod J?'],hint:'6 · 3 : 2',sol:['BC = 6 cm, výška k ní 3 cm','6 · 3 : 2 = *9 cm²* → *D*']},
{n:'13.2',ctx:OBD,img:'m24b_obd',t:['Jaký je obsah trojúhelníku *EGH* v cm²?'],type:'choice',o:OBS,a:'E',p:1,topic:['obsah'],
 steps:['Ohraď trojúhelník obdélníkem 3 × 7 (od F dolů k úrovni H).','Od obdélníku odečti tři pravoúhlé trojúhelníky kolem EGH.'],hint:'21 − 3 − 5 − 3,5',sol:['obdélník 3 · 7 = 21','trojúhelníky: 3 · 2 : 2 = 3; 2 · 5 : 2 = 5; 1 · 7 : 2 = 3,5','21 − 11,5 = *9,5 cm²* → *E*']},
{n:'13.3',ctx:OBD,img:'m24b_obd',t:['Kolikrát je obsah obdélníku *ABDF* větší než obsah trojúhelníku *BCJ*?'],type:'choice',o:OBS,a:'F',p:1,topic:['obsah'],
 steps:['Obdélník: spočítej strany AB a BD.'],hint:'90 : 9',sol:['ABDF = 10 · 9 = 90 cm²','90 : 9 = *10* → *F*']},
{n:'14.1',ctx:KRA,t:['O kolik let zestárl král mezi *3. narozeninami víly* a *4. narozeninami skřítka*?'],type:'num',a:14,p:2,unit:'let',topic:['slovni','pomer'],
 steps:['1 rok víly = 6 let krále. 1 rok skřítka = 8 let krále.','Králův věk: při 3. narozeninách víly 20 + 3 · 6, při 4. skřítka 20 + 4 · 8.'],hint:'52 − 38',sol:['víla 3 roky: král 20 + 18 = 38','skřítek 4 roky: král 20 + 32 = 52','52 − 38 = *14 let*']},
{n:'14.2',ctx:KRA,t:['Kolikrát slavil skřítek narozeniny, než víla oslavila *10. narozeniny*?'],type:'num',a:7,p:2,unit:'krát',topic:['slovni','pomer'],
 steps:['10 let víly = kolik let krále?','Skřítek slaví každých 8 králových let.'],hint:'60 : 8',sol:['10 · 6 = 60 let krále','60 : 8 = 7,5 → *7krát*']},
{n:'14.3',ctx:KRA,t:['Občas slaví víla a skřítek narozeniny *v jeden den*. Král předal království v den, kdy to bylo *potřetí*.','Kolik let bylo králi?'],type:'num',a:92,p:2,unit:'let',topic:['delitelnost'],
 steps:['Společné narozeniny: počet králových let od jejich narození musí být násobek 6 i 8.','Nejmenší společný násobek 6 a 8 je 24.'],hint:'20 + 3 · 24',sol:['společně slaví každých 24 králových let','potřetí: 3 · 24 = 72','20 + 72 = *92 let*']}
]});
}
