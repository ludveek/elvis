/* Cermat, Matematika 5C, 2024, 1. náhradní termín (M5PCD24C0T03). Úloha 7 (rýsování) vynechána, max. 44 b. */
{
const TROJ=['V *součtovém trojúhelníku* je pod každými dvěma sousedními čísly jejich *součet*.','Příklad: 1, 2, 3 → pod nimi 3, 5 → pod nimi 8.'];
const OSA=['Na číselné ose je *10 shodných úseků*. Jsou na ní čísla *24* a *64* a neznámá čísla *A* a *B*.'];
const OBR=['Obrazec ve čtvercové síti se skládá z částí *A, B, C, D, E*. Čtvereček má stranu *1 cm* a obsah *1 cm²*.'];
const BON=['Zuzana měla *méně než 60* bonbonů.','Beze zbytku je mohla rozdělit mezi *2, 3 nebo 4* kamarády.','Mezi *7* kamarádů by jí zbyly právě *3* bonbony.'];
const CTV=['Šedý čtyřúhelník je ve čtvercové síti *3 × 3*.','Alena: *více než polovina*. Blanka: *jedna polovina*. Cecílie: *tři šestiny*. Darina: *tři pětiny*.'];
const GRAF=['Sára, Dana a Lukáš si šetří do pokladniček a také z nich utrácejí.','Graf ukazuje pro každý měsíc: sloupec *nahoru* = našetřeno, sloupec *dolů* = utraceno. Pořadí sloupců: *Sára* (světlý), *Dana* (šrafovaný), *Lukáš* (tmavý).'];
const KAT=['Katka jezdí ráno do školy a odpoledne ze školy na kole.','Cesta *do školy* (do kopce) jí trvá *dvakrát déle* než cesta *ze školy*.','Obě cesty dohromady trvají *33 minut*.'];
const KUL=['Tereza měla *40 červených* kuliček, Pepa jen *modré*.','1. hru vyhrál Pepa: dostal od Terezy *čtvrtinu* jejích červených.','2. hru vyhrála Tereza: dostala od Pepy *16 modrých*.','Pak měli *oba stejně* kuliček.'];
const CAS=['7:24','7:26','7:28','7:30','7:32','7:34'];
const AN={type:'choice',k:['A','N'],o:['pravdivé','nepravdivé']};
TESTS.push({id:'m5c-2024',subj:'m',title:'Matematika 2024, 1. náhradní termín',sub:'Cermat · bez úlohy 7 (rýsování)',min:70,
groups:{'8':[0,0,1,3]},q:[
{n:'1.1',t:['Vypočítej: *(12 · 12) : 6 + 12 · 6*'],type:'num',a:96,p:2,topic:['poradi'],
 steps:['Nejdřív závorka: 12 · 12.','Pak dělení a násobení, nakonec sčítání.'],hint:'24 + 72',sol:['12 · 12 = 144','144 : 6 = 24, 12 · 6 = 72','24 + 72 = *96*']},
{n:'1.2',t:['Vypočítej: *(1970 + 8 · 23) − (1971 − 21 : 7)*'],type:'num',a:186,p:2,topic:['poradi'],
 steps:['V první závorce nejdřív 8 · 23.','Ve druhé závorce nejdřív 21 : 7.'],hint:'2154 − 1968',sol:['8 · 23 = 184 → 1970 + 184 = 2154','21 : 7 = 3 → 1971 − 3 = 1968','2154 − 1968 = *186*']},
{n:'2',t:['Najdi *jednu číslici*, kterou nahradíš *všechny hvězdičky*, aby výpočet platil:','  ✱36✱ / + 1✱✱8 / = 5 812'],type:'num',a:4,p:2,topic:['neznama'],
 steps:['Jednotky: ✱ + 8 končí na 2. Která číslice to je?','Ověř dosazením do celého příkladu.'],hint:'✱ + 8 = 12',sol:['jednotky: 4 + 8 = 12 ✓','4364 + 1448 = 5812 ✓','číslice *4*']},
{n:'3',ctx:TROJ,img:'m24c_troj',t:['V obou *šedých* polích je *stejné* číslo. Jaké?'],type:'num',a:12,p:3,topic:['neznama'],
 steps:['Označ šedé číslo jako x. Pod šedými poli je x + x, vedle toho x + 8.','Dole je součet: (x + x) + (x + 8) = 44.'],hint:'3 · x + 8 = 44',sol:['2. řádek: 2x a x + 8','3x + 8 = 44 → 3x = 36','x = *12*']},
{n:'4.1a',t:['Druhé číslo je *polovinou* prvního. Jejich součet je *150*.','Urči *první* číslo.'],type:'num',a:100,p:1,topic:['slovni'],
 steps:['Druhé číslo = 1 díl, první = 2 díly. Dohromady 3 díly = 150.'],hint:'1 díl = 50',sol:['3 díly = 150 → 1 díl = 50','první = 2 · 50 = *100*']},
{n:'4.1b',t:['Druhé číslo je *polovinou* prvního. Jejich součet je *150*.','Urči *druhé* číslo.'],type:'num',a:50,p:1,topic:['slovni'],
 steps:['První číslo = 2 díly, druhé = 1 díl. Dohromady 3 díly.'],hint:'150 : 3',sol:['druhé = 150 : 3 = *50*']},
{n:'4.2',t:['Olga koupila knížku za *170 Kč* a čokoládu za *26 Kč*. Maminka jí přidala *100 Kč* na dárek, který stál *180 Kč*. Pak Olze zbylo *130 Kč*.','Kolik měla Olga ušetřeno *na začátku*?'],type:'num',a:406,p:2,unit:'Kč',topic:['slovni'],
 steps:['Počítej odzadu: před dárkem měla 130 + 180.','Předtím jí maminka přidala 100 → odečti. Pak přičti knížku a čokoládu.'],hint:'130 + 180 − 100 + 26 + 170',sol:['130 + 180 = 310 (před dárkem)','310 − 100 = 210 (před penězi od maminky)','210 + 26 + 170 = *406 Kč*']},
{n:'4.3',t:['Na pastvině je *195* zvířat: ovečky, kůzlátka, telátka.','Oveček je o *polovinu víc* než kůzlátek a *dvakrát víc* než telátek. Kolik je *oveček*?'],type:'num',a:90,p:2,topic:['slovni','pomer'],
 steps:['Zvol oveček 6 dílů (dělí se 3 i 2).','Kůzlátka: ovečky jsou o polovinu víc → kůzlátek 4 díly. Telátka: polovina oveček → 3 díly.'],hint:'6 + 4 + 3 = 13 dílů',sol:['ovečky 6, kůzlátka 4, telátka 3 = 13 dílů','195 : 13 = 15','ovečky 6 · 15 = *90*']},
{n:'5.1',t:['Doplň: *1 hodina − ☐ sekund = 30 minut*'],type:'num',a:1800,p:2,unit:'s',topic:['jednotky'],
 steps:['1 hodina − 30 minut = 30 minut. Kolik sekund je 30 minut?'],hint:'30 · 60',sol:['odečíst je třeba 30 min','30 · 60 = *1 800 s*']},
{n:'5.2',t:['Doplň: *¼ kilogramu + 1 250 gramů − 100 gramů = 1 kilogram + ☐ gramů*'],type:'num',a:400,p:2,unit:'g',topic:['jednotky','zlomky'],
 steps:['¼ kg = 250 g. Spočítej levou stranu v gramech.','1 kilogram = 1 000 g.'],hint:'1 400 − 1 000',sol:['250 + 1250 − 100 = 1400 g','1400 = 1000 + *400*']},
{n:'6.1a',ctx:OSA,img:'m24c_osa',t:['Urči číslo *A*.'],type:'num',a:32,p:1,topic:['graf'],
 steps:['Spočítej dílky mezi 24 a 64.','Rozdíl 64 − 24 vyděl počtem dílků.'],hint:'1 dílek = 8',sol:['mezi 24 a 64 je 5 dílků','40 : 5 = 8','A = 24 + 8 = *32*']},
{n:'6.1b',ctx:OSA,img:'m24c_osa',t:['Urči číslo *B*.'],type:'num',a:48,p:1,topic:['graf'],
 steps:['1 dílek = 8. Kolik dílků je B od 24?'],hint:'24 + 3 · 8',sol:['B je 3 dílky za 24','24 + 24 = *48*']},
{n:'6.2',ctx:OSA,img:'m24c_osa',t:['Urči *součin* čísel A a B.'],type:'num',a:1536,p:2,topic:['graf'],
 steps:['A = 32, B = 48. Vynásob je.'],hint:'32 · 48',sol:['32 · 48 = *1 536*']},
{n:'8.1',grp:'8',ctx:OBR,img:'m24c_obr',t:['Je tvrzení pravdivé (A), či ne (N)?','Obvod části *E* je *18 cm*.'],...AN,a:'A',topic:['obvod'],
 steps:['E je obdélník. Spočítej čtverečky: jak je široký a jak vysoký?'],hint:'1 × 8',sol:['E = 1 cm × 8 cm','o = 2 · (1 + 8) = 18 cm → *A*']},
{n:'8.2',grp:'8',ctx:OBR,img:'m24c_obr',t:['Je tvrzení pravdivé (A), či ne (N)?','Obsah části *A* je *právě čtyřikrát* větší než obsah části *B*.'],...AN,a:'N',topic:['obsah'],
 steps:['A: obdélník 4 × 7 bez trojúhelníku nahoře (4 × 4 : 2).','B: pravoúhlý trojúhelník 3 × 3 : 2.'],hint:'A = 20, B = 4,5',sol:['A = 28 − 8 = 20 cm²','B = 3 · 3 : 2 = 4,5 cm²','4 · 4,5 = 18 ≠ 20 → *N*']},
{n:'8.3',grp:'8',ctx:OBR,img:'m24c_obr',t:['Je tvrzení pravdivé (A), či ne (N)?','Obsah *celého* obrazce je *větší než 60 cm²*.'],...AN,a:'N',topic:['obsah'],
 steps:['C je stejné jako A, D stejné jako B. Sečti A + B + C + D + E.'],hint:'20 + 20 + 4,5 + 4,5 + 8',sol:['20 + 20 + 4,5 + 4,5 + 8 = 57 cm²','57 < 60 → *N*']},
{n:'9',t:['Kilogram broskví stojí *32 Kč*, kilogram jablek *28 Kč*. Petra koupila *stejně kilogramů* jablek jako broskví a zaplatila *720 Kč*.','Kolik kg broskví koupila?'],type:'choice',o:['6','8','10','12','jiný počet'],a:'D',p:2,topic:['slovni'],
 steps:['Kolik stojí 1 kg broskví + 1 kg jablek dohromady?','Kolikrát se to vejde do 720?'],hint:'720 : 60',sol:['32 + 28 = 60 Kč za dvojici','720 : 60 = *12 kg* → *D*']},
{n:'10',ctx:BON,t:['Kolik bonbonů měla Zuzana?'],type:'choice',o:['24','36','42','48','56'],a:'A',p:2,topic:['delitelnost'],
 steps:['Číslo dělitelné 2, 3 i 4 je dělitelné 12: 12, 24, 36, 48.','Které z nich dává při dělení 7 zbytek 3?'],hint:'24 = 3 · 7 + 3',sol:['24 : 7 = 3, zbytek 3 ✓','→ *A*']},
{n:'11',ctx:CTV,img:'m24c_ctv',t:['Kdo odpověděl *správně*?'],type:'choice',o:['Alena a Darina','Blanka a Cecílie','jenom Alena','jenom Darina','ani jedna z dívek'],a:'B',p:2,topic:['obsah','zlomky'],
 steps:['Síť má 9 čtverečků. Spočítej bílé části kolem čtyřúhelníku (jsou to trojúhelníky a čtverečky).','Bílé: vlevo nahoře trojúhelník 1 × 3, vpravo nahoře 2 × 1, vpravo dole 2 × 2 + 1 čtvereček…'],hint:'šedá = 4,5 z 9',sol:['bílá plocha: 1,5 + 1 + 2 = 4,5','šedá: 9 − 4,5 = 4,5 = polovina','polovina = tři šestiny → *B*']},
{n:'12.1',ctx:GRAF,img:'m24c_graf',t:['*1. ledna* měl Lukáš *600 Kč*. Kolik měl na konci června?'],type:'choice',o:['200 Kč','400 Kč','750 Kč','1 000 Kč','Výsledek nelze určit.'],a:'D',p:1,topic:['graf'],
 steps:['Lukáš = tmavý sloupec. Přičítej sloupce nahoru, odečítej dolů.'],hint:'+200 +200 +250 −100 −200 +50',sol:['200 + 200 + 250 − 100 − 200 + 50 = 400','600 + 400 = *1 000 Kč* → *D*']},
{n:'12.2',ctx:GRAF,img:'m24c_graf',t:['O kolik se změnila částka v Sářině pokladničce za první polovinu roku?'],type:'choice',o:['400 Kč','650 Kč','750 Kč','1 250 Kč','1 800 Kč'],a:'B',p:1,topic:['graf'],
 steps:['Sára = světlý sloupec. Nahoru přičti, dolů odečti.'],hint:'+350 +250 −150 −100 +50 +250',sol:['350 + 250 − 150 − 100 + 50 + 250 = *650 Kč* → *B*']},
{n:'12.3',ctx:GRAF,img:'m24c_graf',t:['1. ledna měla Sára *1 050 Kč*, Dana *750 Kč*, Lukáš *600 Kč*. Kolik měli *dohromady* na konci června?'],type:'choice',o:['Výsledek nelze určit.','1 250 Kč','1 800 Kč','2 400 Kč','4 200 Kč'],a:'E',p:1,topic:['graf'],
 steps:['Sára +650, Lukáš +400. Spočítej Danu (šrafovaný sloupec).','Sečti počáteční částky a všechny změny.'],hint:'Dana +750',sol:['Dana: 250 − 150 − 50 + 250 + 350 + 100 = 750','1050 + 750 + 600 = 2400','2400 + 650 + 750 + 400 = *4 200 Kč* → *E*']},
{n:'13.1',ctx:KAT,t:['Vyučování začíná v *8:00*, Katka chce být ve škole *10 minut* předem. Kdy nejpozději musí vyjet?'],type:'choice',o:CAS,a:'C',p:1,topic:['slovni','jednotky'],
 steps:['Cesta tam = 2 díly, zpět = 1 díl, dohromady 3 díly = 33 min.','Cesta do školy trvá 22 minut. Ve škole má být v 7:50.'],hint:'7:50 − 22 min',sol:['1 díl = 11 min, do školy 22 min','7:50 − 22 min = *7:28* → *C*']},
{n:'13.2',ctx:KAT,t:['Sraz je v *8:10* před školou. Pěšky jde do školy *dvakrát déle* než na kole. Kdy nejpozději musí vyjít?'],type:'choice',o:CAS,a:'B',p:1,topic:['slovni','jednotky'],
 steps:['Na kole do školy 22 min. Pěšky dvakrát déle.'],hint:'8:10 − 44 min',sol:['pěšky 2 · 22 = 44 min','8:10 − 44 min = *7:26* → *B*']},
{n:'13.3',ctx:KAT,t:['Autobusem jede do školy *stejně dlouho* jako na kole *ze školy*. Autobus přijede ke škole v *7:43*. Kdy vyjíždí?'],type:'choice',o:CAS,a:'E',p:1,topic:['slovni','jednotky'],
 steps:['Ze školy na kole jede 11 minut.'],hint:'7:43 − 11 min',sol:['7:43 − 11 min = *7:32* → *E*']},
{n:'14.1',ctx:KUL,t:['Kolik *modrých* kuliček měla Tereza po dvou hrách?'],type:'num',a:16,p:2,topic:['slovni'],
 steps:['Tereza měla na začátku jen červené. Modré získala jen ve 2. hře.'],hint:'2. hra',sol:['modré má jen z 2. hry: *16*']},
{n:'14.2',ctx:KUL,t:['Kolik kuliček měli Tereza a Pepa *dohromady*?'],type:'num',a:92,p:2,topic:['slovni'],
 steps:['Tereza: 40 − čtvrtina ze 40 + 16.','Pepa měl na konci stejně jako Tereza.'],hint:'2 · 46',sol:['Tereza: 40 − 10 + 16 = 46','Pepa také 46','dohromady *92*']},
{n:'14.3',ctx:KUL,t:['Kolik modrých kuliček si Pepa *přinesl* na začátku?'],type:'num',a:52,p:2,topic:['slovni','neznama'],
 steps:['Na konci má Pepa 46. Z toho 10 červených vyhrál od Terezy.','16 modrých prohrál – ty měl na začátku navíc.'],hint:'46 − 10 + 16',sol:['46 − 10 = 36 modrých na konci','36 + 16 = *52*']}
]});
}
