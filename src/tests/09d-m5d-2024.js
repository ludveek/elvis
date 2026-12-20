/* Cermat, Matematika 5D, 2024, 2. náhradní termín (M5PDD24C0T04). Úloha 7 (rýsování) vynechána, max. 44 b. */
{
const PRU=['Pruh papíru byl rozstříhán na *10 stejných dílků*.','Dílky byly nalepeny tak, že vymezily obdélník. *Delší strana* obdélníku měří *51 cm*.'];
const OBD=['Obdélník *ABCD* (tučně) jde rozstříhat na *20 shodných čtverců*. Jeho obvod je *54 cm*.'];
const KOL=['Kruhový diagram ukazuje prodej ovoce a zeleniny za týden.','*Cibule a hrušek* se dohromady prodalo *76 kg*.'];
const DEL=['Dělník pracuje stále stejně rychle a vyrobí *1 200 součástek za 3 hodiny*.'];
const PEP=['Pepa byl týden na brigádě. Graf ukazuje, kolik kg *jablek* (proužkovaný sloupec), *hrušek* (světlý) a *hroznového vína* (tmavý) nasbíral každý den.'];
const SLE=['Standa koupil *99 slepic* za *12 000 Kč*.','*Třetina* slepic snáší vajíčko *každý den*.','Ze zbylých slepic *polovina* snáší vajíčko *každý druhý den*, ostatní *každý třetí den*.','Vajíčka sbírá odpoledne a prodává po *3 Kč*.'];
const AN={type:'choice',k:['A','N'],o:['pravdivé','nepravdivé']};
const DO=['za 8 hodin','za 9 hodin','za 10 hodin','za 11 hodin','za 12 hodin'];
TESTS.push({id:'m5d-2024',subj:'m',title:'Matematika 2024, 2. náhradní termín',sub:'Cermat · bez úlohy 7 (rýsování)',min:70,
groups:{'8':[0,0,1,3],'13':[0,0,1,3]},q:[
{n:'1.1',t:['Vypočítej: *336 + 336 : 6 − 45*'],type:'num',a:347,p:2,topic:['poradi'],
 steps:['Nejdřív dělení: 336 : 6.','Pak zleva sčítání a odčítání.'],hint:'336 + 56 − 45',sol:['336 : 6 = 56','336 + 56 − 45 = *347*']},
{n:'1.2',t:['Vypočítej: *(725 − 25 · 8 + 500) : (75 : 3)*'],type:'num',a:41,p:2,topic:['poradi'],
 steps:['V první závorce nejdřív 25 · 8.','Druhá závorka: 75 : 3.'],hint:'1025 : 25',sol:['725 − 200 + 500 = 1025','75 : 3 = 25','1025 : 25 = *41*']},
{n:'2',t:['Najdi *jednu číslici*, kterou nahradíš *všechny hvězdičky*, aby výpočet platil:','  ✱45✱ / − 1✱✱4 / = 2 119'],type:'num',a:3,p:2,topic:['neznama'],
 steps:['Jednotky: ✱ − 4 končí na 9. Musíš si půjčit desítku: ✱ + 10 − 4 = 9.','Ověř dosazením.'],hint:'13 − 4 = 9',sol:['jednotky: 13 − 4 = 9 → ✱ = 3','3453 − 1334 = 2119 ✓','číslice *3*']},
{n:'3',img:'m24d_sip',t:['Po všech operacích nad šipkami vyjde *28*. Jaké je číslo *x*?'],type:'num',a:6,p:3,topic:['neznama','poradi'],
 steps:['Počítej *odzadu* a dělej opačné operace: místo −8 přičti 8.','28 + 8 = 36, pak místo ·12 vyděl 12…'],hint:'28 → 36 → 3 → 9 → 18 → ?',sol:['28 + 8 = 36','36 : 12 = 3','3 + 6 = 9','9 · 2 = 18','18 : 3 = *6*']},
{n:'4.1',t:['Ondra, Pavel a Šárka ušetřili dohromady *750 Kč*. Když Šárčinu částku vynásobíme *5*, dostaneme totéž, jako když celou částku vydělíme *počtem sourozenců*.','Kolik ušetřila Šárka?'],type:'num',a:50,p:2,unit:'Kč',topic:['slovni','neznama'],
 steps:['Sourozenci jsou 3: 750 : 3.','Šárka · 5 = tento výsledek.'],hint:'250 : 5',sol:['750 : 3 = 250','Šárka = 250 : 5 = *50 Kč*']},
{n:'4.2',t:['Čokoláda má *32 dílků*. Snědli ji Jana, Petr a Kamil. Petr snědl *tři osminy*. Jana snědla o *třetinu méně* dílků než Petr.','Kolik dílků snědl *Kamil*?'],type:'num',a:12,p:2,topic:['zlomky','slovni'],
 steps:['Petr: 3/8 z 32. Jedna osmina z 32 je 4.','Jana: Petr minus třetina Petrových dílků.'],hint:'32 − 12 − 8',sol:['Petr: 3 · 4 = 12','Jana: 12 − 4 = 8','Kamil: 32 − 12 − 8 = *12*']},
{n:'4.3',t:['První číslo je *82*, druhé je o *7 menší* než první, třetí je *součtem* prvního a druhého. Jaký je *součet* všech tří?'],type:'num',a:314,p:2,topic:['slovni'],
 steps:['Druhé: 82 − 7. Třetí: 82 + druhé.'],hint:'82 + 75 + 157',sol:['druhé 75, třetí 157','82 + 75 + 157 = *314*']},
{n:'5.1',t:['Doplň: *⅓ hodiny − ⅙ hodiny = ☐ sekund*'],type:'num',a:600,p:2,unit:'s',topic:['jednotky','zlomky'],
 steps:['⅓ h = 20 min, ⅙ h = 10 min.','Rozdíl převeď na sekundy.'],hint:'10 min = ? s',sol:['20 − 10 = 10 min','10 · 60 = *600 s*']},
{n:'5.2',t:['Doplň: *1 metr − ¼ metru = ☐ centimetrů + 250 milimetrů*'],type:'num',a:50,p:2,unit:'cm',topic:['jednotky','zlomky'],
 steps:['1 m − ¼ m = ¾ m = 75 cm.','250 mm = 25 cm.'],hint:'75 − 25',sol:['¾ m = 75 cm','250 mm = 25 cm','75 − 25 = *50*']},
{n:'6.1',ctx:PRU,img:'m24d_pruh',t:['Kolik cm měří *kratší* strana vymezeného obdélníku?'],type:'num',a:34,p:2,unit:'cm',topic:['obvod'],
 steps:['Delší stranu tvoří 3 dílky = 51 cm. Jak dlouhý je 1 dílek?','Kratší stranu tvoří 2 dílky.'],hint:'1 dílek = 17 cm',sol:['51 : 3 = 17 cm','kratší strana 2 · 17 = *34 cm*']},
{n:'6.2',ctx:PRU,img:'m24d_pruh',t:['Kolik cm měřil pruh *před rozstříháním*?'],type:'num',a:170,p:2,unit:'cm',topic:['obvod'],
 steps:['Pruh = 10 dílků po 17 cm.'],hint:'10 · 17',sol:['10 · 17 = *170 cm*']},
{n:'8.1',grp:'8',ctx:OBD,img:'m24d_obd',t:['Je tvrzení pravdivé (A), či ne (N)?','Obsah obdélníku ABCD je *180 cm²*.'],...AN,a:'A',topic:['obsah','obvod'],
 steps:['Obdélník má 5 × 4 čtverečky. Obvod tvoří 5 + 4 + 5 + 4 = 18 stran čtverečku.','54 : 18 = strana čtverečku.'],hint:'strana čtverečku = 3 cm',sol:['54 : 18 = 3 cm','1 čtvereček = 9 cm²','20 · 9 = 180 cm² → *A*']},
{n:'8.2',grp:'8',ctx:OBD,img:'m24d_obd',t:['Je tvrzení pravdivé (A), či ne (N)?','Obvod *tmavého* obrazce je *69 cm*.'],...AN,a:'N',topic:['obvod'],
 steps:['Strana čtverečku je 3 cm, obvod tedy musí být násobek 3. Spočítej strany kolem tmavého obrazce.'],hint:'24 stran',sol:['kolem obrazce je 24 stran čtverečků','24 · 3 = 72 cm ≠ 69 → *N*']},
{n:'8.3',grp:'8',ctx:OBD,img:'m24d_obd',t:['Je tvrzení pravdivé (A), či ne (N)?','Obsah *tmavého* obrazce je *90 cm²*.'],...AN,a:'N',topic:['obsah'],
 steps:['Spočítej tmavé čtverečky po řádcích. Každý má 9 cm².'],hint:'2 + 4 + 3 + 2 čtverečků',sol:['tmavých čtverečků 11','11 · 9 = 99 cm² ≠ 90 → *N*']},
{n:'9',t:['Balení stavebnice má *180 kostek*: *desetina* je modrá a *devítina* červená.','Kolik balení koupit, abychom měli *190* modrých a červených kostek?'],type:'choice',o:['1','3','5','10','jiný výsledek'],a:'C',p:2,topic:['zlomky'],
 steps:['V jednom balení: modrých 180 : 10, červených 180 : 9.','Kolikrát se součet vejde do 190?'],hint:'18 + 20 = 38',sol:['18 + 20 = 38 v jednom balení','190 : 38 = *5* → *C*']},
{n:'10',img:'m24d_obr',t:['Který obrázek (A–E) *nepatří* mezi ostatní?'],type:'choice',o:['A','B','C','D','E'],a:'B',p:2,topic:['prostor'],
 steps:['Zkus si obrázky v hlavě *otáčet*. Čtyři z nich jsou tentýž obrazec, jen otočený.','Jeden je *zrcadlově převrácený* – otočením ho na ostatní nedostaneš.'],hint:'hledej zrcadlový obraz',sol:['A, C, D, E jsou tentýž obrazec otočený','B je převrácený jako v zrcadle → *B*']},
{n:'11',ctx:KOL,img:'m24d_kolac',t:['Kolik kg *ovoce* (jablek a hrušek) se prodalo?'],type:'choice',o:['152','95','57','38','jiný počet'],a:'A',p:2,topic:['graf','pomer'],
 steps:['Cibule + hrušky = 1 + 3 = 4 díly = 76 kg.','Ovoce: jablka 5 + hrušky 3 = 8 dílů.'],hint:'1 díl = 19 kg',sol:['76 : 4 = 19 kg','8 · 19 = *152 kg* → *A*']},
{n:'12.1',ctx:DEL,t:['Za jak dlouho vyrobí *4 000* součástek?'],type:'choice',o:DO,a:'C',p:1,topic:['slovni','pomer'],
 steps:['Kolik vyrobí za 1 hodinu?'],hint:'400 za hodinu',sol:['1200 : 3 = 400 za hodinu','4000 : 400 = *10 hodin* → *C*']},
{n:'12.2',ctx:DEL,t:['*12 000* součástek: první polovinu vyrábí *sám*, druhou polovinu *s kolegou* (stejně rychlým). Za jak dlouho?'],type:'choice',o:['za 7,5 hodiny','za 10 hodin','za 15 hodin','za 17,5 hodiny','za 22,5 hodiny'],a:'E',p:1,topic:['slovni','pomer'],
 steps:['Polovina = 6 000. Sám vyrobí 400 za hodinu.','Ve dvou vyrobí 800 za hodinu.'],hint:'15 h + 7,5 h',sol:['6000 : 400 = 15 h','6000 : 800 = 7,5 h','celkem *22,5 h* → *E*']},
{n:'12.3',ctx:DEL,t:['Kolik vyrobí *dva dělníci za 9 hodin*, když druhý pracuje *polovičním* tempem?'],type:'choice',o:['1 800','3 600','4 000','5 400','7 200'],a:'D',p:1,topic:['slovni','pomer'],
 steps:['První vyrobí 400 za hodinu, druhý polovinu.'],hint:'600 za hodinu',sol:['400 + 200 = 600 za hodinu','600 · 9 = *5 400* → *D*']},
{n:'13.1',grp:'13',ctx:PEP,img:'m24d_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Kdyby nasbíral o *25 kg více jablek*, měl by *stejně jablek jako hrušek*.'],...AN,a:'N',topic:['graf'],
 steps:['Sečti jablka (proužky) za všechny dny. Pak hrušky (světlé).'],hint:'jablka 775, hrušky 750',sol:['jablka: 50 + 125 + 200 + 175 + 225 = 775','hrušky: 150 + 100 + 175 + 125 + 200 = 750','775 + 25 = 800 ≠ 750 → *N*']},
{n:'13.2',grp:'13',ctx:PEP,img:'m24d_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Nejvíce nasbíral *hroznového vína*.'],...AN,a:'A',topic:['graf'],
 steps:['Sečti tmavé sloupce (víno), i o víkendu.'],hint:'víno 1 125 kg',sol:['víno: 175 + 100 + 75 + 100 + 50 + 300 + 325 = 1125','víc než 775 i 750 → *A*']},
{n:'13.3',grp:'13',ctx:PEP,img:'m24d_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','*Devítina* nasbíraného vína se rovná *šestině* nasbíraných hrušek.'],...AN,a:'A',topic:['graf','zlomky'],
 steps:['Víno 1 125 kg, hrušky 750 kg.'],hint:'1125 : 9 a 750 : 6',sol:['1125 : 9 = 125','750 : 6 = 125 → *A*']},
{n:'14.1',ctx:SLE,t:['Kolik vajíček sesbíral za *prvních 6 dní*?'],type:'num',a:363,p:2,topic:['slovni','delitelnost'],
 steps:['Slepice jsou 3 skupiny po 33.','Za 6 dní: první skupina snese 6krát, druhá 3krát, třetí 2krát.'],hint:'33 · (6 + 3 + 2)',sol:['33 · 6 = 198','33 · 3 = 99','33 · 2 = 66','celkem *363*']},
{n:'14.2',ctx:SLE,t:['Kolik Kč utržil za vajíčka snesená za *prvních 30 dní*?'],type:'num',a:5445,p:2,unit:'Kč',topic:['slovni','delitelnost'],
 steps:['Za 30 dní: 30krát, 15krát a 10krát po 33 vajíčkách.','Každé vajíčko za 3 Kč.'],hint:'33 · 55 · 3',sol:['30 + 15 + 10 = 55','33 · 55 = 1815 vajíček','1815 · 3 = *5 445 Kč*']},
{n:'14.3',ctx:SLE,t:['Po *42 dnech* slepice prodal za *6 000 Kč*. Kolik celkem *utržil* za slepice i vajíčka?'],type:'num',a:13623,p:2,unit:'Kč',topic:['slovni','delitelnost'],
 steps:['Za 42 dní: 42krát, 21krát a 14krát po 33 vajíčkách.','Utržil = to, co dostal (nákup slepic se neodečítá).'],hint:'33 · 77 · 3 + 6000',sol:['42 + 21 + 14 = 77','33 · 77 = 2541 vajíček → 7623 Kč','7623 + 6000 = *13 623 Kč*']}
]});
}
