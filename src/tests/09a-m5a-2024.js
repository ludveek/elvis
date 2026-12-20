/* Cermat, Matematika 5A, 2024, 1. řádný termín (M5PAD24C0T01). Úloha 7 (rýsování) vynechána; 6.2 upravena na číslo dílku, max. 44 b. */
{
const TROJ=['V *součtovém trojúhelníku* je pod každými dvěma sousedními čísly jejich *součet*.','Příklad: 1, 2, 3 → pod nimi 3, 5 → pod nimi 8.'];
const OSA=['Na číselné ose je *12 shodných úseků*, čísla *44* a *110* a neznámá čísla *X* a *Y*.'];
const OBR=['Ve čtvercové síti jsou obrazce *A* a *B*. Čtvereček má stranu *1 cm* a obsah *1 cm²*.'];
const SES=['Šestiúhelník *ABCDEF* lze úsečkami AD, BE a CF rozdělit na *šest shodných* rovnoramenných trojúhelníků.','Obsah *tmavé* části je *112 cm²*.'];
const GRA=['Graf ukazuje *přírůstek* (nahoru) a *úbytek* (dolů) obyvatel v obcích *Lidov* (světlý sloupec), *Dámov* (šrafovaný) a *Pánov* (tmavý) v letech 2019–2022.'];
const JOS=['Pan Josef jel autem stálou rychlostí, cesta trvala *24 minut*.','V *7:08* byl v *jedné třetině* cesty. V *polovině* cesty projel železniční přejezd.'];
const PYR=['Pyramida z kostek má libovolný počet pater. Do každého patra vede *stejný počet schodů*.','Do 1. patra vedou *černé* schody, do 2. *bílé*, do 3. černé… barvy se střídají.','Obr. 1: 6 černých a 4 bílé schody. Obr. 2: 6 černých a 3 bílé.'];
const CAS=['7:30','7:24','7:12','7:08','7:00','6:52'];
const AN={type:'choice',k:['A','N'],o:['pravdivé','nepravdivé']};
TESTS.push({id:'m5a-2024',subj:'m',title:'Matematika 2024, 1. řádný termín',sub:'Cermat · bez úlohy 7 (rýsování)',min:70,
groups:{'8':[0,0,1,3]},q:[
{n:'1.1',t:['Vypočítej: *5 · 115 + (232 + 21 · 8) : (5 + 60 : 3)*'],type:'num',a:591,p:2,topic:['poradi'],
 steps:['V závorkách nejdřív násobení a dělení: 21 · 8, 60 : 3.','Pak vyděl závorky a nakonec přičti 5 · 115.'],hint:'575 + 400 : 25',sol:['232 + 168 = 400','5 + 20 = 25','400 : 25 = 16','575 + 16 = *591*']},
{n:'1.2',t:['Vypočítej: *(128 + 16 : 4 − 32) : (30 + 5 · 13 − 9 · 5) − 1*'],type:'num',a:1,p:2,topic:['poradi'],
 steps:['První závorka: nejdřív 16 : 4.','Druhá závorka: nejdřív 5 · 13 a 9 · 5.'],hint:'100 : 50 − 1',sol:['128 + 4 − 32 = 100','30 + 65 − 45 = 50','100 : 50 − 1 = *1*']},
{n:'2',t:['Najdi *jednu číslici*, kterou nahradíš *všechny hvězdičky*, aby výpočet platil:','  17✱4 / + ✱847 / = 8✱11'],type:'num',a:6,p:2,topic:['neznama'],
 steps:['Tisíce: 1 + ✱ (+ přenos) = 8.','Vyzkoušej 6 a 7 a ověř celé sčítání.'],hint:'1764 + 6847',sol:['1764 + 6847 = 8611 ✓','číslice *6*']},
{n:'3',ctx:TROJ,img:'m24a_troj',t:['V obou *šedých* polích je *stejné* číslo. Jaké?'],type:'num',a:6,p:3,topic:['neznama'],
 steps:['Šedé číslo = x. Druhý řádek: 7 + x a x + x.','Dole: (7 + x) + (x + x) = 25.'],hint:'7 + 3 · x = 25',sol:['7 + 3x = 25','3x = 18','x = *6*']},
{n:'4.1',t:['Dárek a krabička stály dohromady *84 Kč*. Dárek byl o *72 Kč dražší* než krabička.','*Kolikrát* je dárek dražší než krabička?'],type:'num',a:13,p:2,unit:'krát',topic:['slovni'],
 steps:['Odečti rozdíl: 84 − 72 = dvakrát krabička.','Spočítej cenu krabičky a dárku a vyděl je.'],hint:'krabička 6 Kč, dárek 78 Kč',sol:['84 − 72 = 12 → krabička 6 Kč','dárek 6 + 72 = 78 Kč','78 : 6 = *13krát*']},
{n:'4.2',t:['Lukáš dostal k narozeninám *500 Kč*, koupil knížku za *186 Kč* a zbytek uložil na účet. Pak mu maminka poslala *150 Kč* a Lukáš vybral *263 Kč*. Na účtu zbylo *470 Kč*.','Kolik měl na účtu *před narozeninami*?'],type:'num',a:269,p:2,unit:'Kč',topic:['slovni'],
 steps:['Na účet uložil 500 − 186.','Počítej odzadu od 470: přičti vybrané, odečti poslané a uložené.'],hint:'470 + 263 − 150 − 314',sol:['uložil 500 − 186 = 314 Kč','470 + 263 = 733, 733 − 150 = 583','583 − 314 = *269 Kč*']},
{n:'4.3',t:['Ráno byla bedna plná jablek. Prodali *pětinu* a pak ještě *20 kusů*. Zůstaly *dvě pětiny*.','Kolik jablek bylo v plné bedně?'],type:'num',a:50,p:2,topic:['zlomky','slovni'],
 steps:['Zůstaly 2 pětiny, prodaná je 1 pětina. Kolik pětin připadá na 20 kusů?','5 − 1 − 2 = 2 pětiny = 20 kusů.'],hint:'1 pětina = 10',sol:['20 kusů = 2 pětiny → 1 pětina = 10','celá bedna 5 · 10 = *50*']},
{n:'5.1',t:['Doplň: *1 hodina + 20 minut = ☐ sekund*'],type:'num',a:4800,p:2,unit:'s',topic:['jednotky'],
 steps:['1 h 20 min = 80 minut. Minuta má 60 s.'],hint:'80 · 60',sol:['80 · 60 = *4 800 s*']},
{n:'5.2',t:['Doplň: *½ metru + ☐ milimetrů = 1 metr − 26 centimetrů*'],type:'num',a:240,p:2,unit:'mm',topic:['jednotky','zlomky'],
 steps:['Vše převeď na mm: ½ m = 500 mm, 1 m − 26 cm = 74 cm.'],hint:'740 − 500',sol:['74 cm = 740 mm','740 − 500 = *240 mm*']},
{n:'6.1a',ctx:OSA,img:'m24a_osa',t:['Urči číslo *X*.'],type:'num',a:22,p:1,topic:['graf'],
 steps:['Mezi 44 a 110 spočítej dílky.','110 − 44 vyděl počtem dílků.'],hint:'1 dílek = 11',sol:['mezi 44 a 110 je 6 dílků → 66 : 6 = 11','X je 2 dílky před 44: 44 − 22 = *22*']},
{n:'6.1b',ctx:OSA,img:'m24a_osa',t:['Urči číslo *Y*.'],type:'num',a:77,p:1,topic:['graf'],
 steps:['1 dílek = 11. Y je 3 dílky za 44.'],hint:'44 + 33',sol:['44 + 3 · 11 = *77*']},
{n:'6.2',ctx:OSA,img:'m24a_osa',t:['Kde je *nula*? Napiš, *kolikátá čárka zleva* to je.'],type:'num',a:2,p:2,topic:['graf'],
 steps:['X = 22 = 2 dílky po 11. Nula je o 2 dílky vlevo od X.','X je 4. čárka zleva.'],hint:'4 − 2',sol:['0 = X − 2 dílky','X je 4. čárka → nula je *2.* čárka zleva']},
{n:'8.1',grp:'8',ctx:OBR,img:'m24a_obr',t:['Je tvrzení pravdivé (A), či ne (N)?','Obsahy obou obrazců jsou *stejné*.'],...AN,a:'N',topic:['obsah'],
 steps:['Spočítej celé čtverečky a poloviny (šikmé čáry půlí čtverečky nebo obdélníky).'],hint:'A = 11, B = 10',sol:['obsah A = 11 cm²','obsah B = 10 cm²','11 ≠ 10 → *N*']},
{n:'8.2',grp:'8',ctx:OBR,img:'m24a_obr',t:['Je tvrzení pravdivé (A), či ne (N)?','Obsah obrazce A je *11 cm²*.'],...AN,a:'A',topic:['obsah'],
 steps:['Rozděl A: horní čtverec 2 × 2, trojúhelník vpravo 2 × 2 : 2, svislý pruh a trojúhelník dole.'],hint:'4 + 2 + … ',sol:['horní část: 4 + 2 = 6','spodní část: 2 · 4 = 8 bez trojúhelníku 2 · 3 : 2 = 3 → 5','6 + 5 = 11 cm² → *A*']},
{n:'8.3',grp:'8',ctx:OBR,img:'m24a_obr',t:['Je tvrzení pravdivé (A), či ne (N)?','Obvod obrazce B je *16 cm*.'],...AN,a:'N',topic:['obvod'],
 steps:['Sečti rovné strany (po čtverečkách). Šikmé strany jdou přes úhlopříčky – každá je delší než 2 cm.'],hint:'rovné 10 cm + 3 šikmé',sol:['rovné strany: 10 cm','3 šikmé strany, každá víc než 2 cm','obvod > 16 cm → *N*']},
{n:'9',t:['Tereza napíše za *5 minut 14* přání, Nikola *10*.','Za jak dlouho *společně* napíší *120* přání?'],type:'choice',o:['za 24 minut','za 25 minut','za 30 minut','za 32 minut','za jiný počet minut'],a:'B',p:2,topic:['slovni','pomer'],
 steps:['Kolik přání napíší spolu za 5 minut?','Kolikrát se to vejde do 120?'],hint:'24 za 5 minut',sol:['14 + 10 = 24 za 5 min','120 : 24 = 5 → 5 · 5 = *25 minut* → *B*']},
{n:'10',img:'m24a_ctv',t:['Který obrázek (A–E) *logicky nepatří* mezi ostatní?'],type:'choice',o:['A','B','C','D','E'],a:'C',p:2,topic:['prostor'],
 steps:['Otáčej obrázek A po čtvrtotáčkách. Sleduj, kde je šedá část a kam ukazuje malý trojúhelník.','Čtyři obrázky jsou tentýž čtverec, jen otočený. Jeden je zrcadlově převrácený.'],hint:'porovnej B a C',sol:['A → E → B → D: otáčení po čtvrtotáčkách','C je zrcadlový obraz B → *C*']},
{n:'11',ctx:SES,img:'m24a_sest',t:['Jaký je obsah *bílé* části šestiúhelníku?'],type:'choice',o:['28 cm²','112 cm²','196 cm²','224 cm²','jiný obsah'],a:'D',p:2,topic:['obsah'],
 steps:['Tmavé kousky jde přeskládat. Kolik ze šesti trojúhelníků zaberou?','Tmavá část = 2 trojúhelníky = třetina šestiúhelníku.'],hint:'1 trojúhelník = 56 cm²',sol:['tmavá = 2 trojúhelníky = 112 → 1 trojúhelník 56 cm²','bílá = 4 trojúhelníky = 4 · 56 = *224 cm²* → *D*']},
{n:'12.1',ctx:GRA,img:'m24a_graf',t:['Jak se změnil počet obyvatel v *Pánově* v roce *2021*?'],type:'choice',o:['Ubylo 5 obyvatel.','Ubylo 10 obyvatel.','Počet se nezměnil.','Přibylo 5 obyvatel.','Přibylo 10 obyvatel.'],a:'E',p:1,topic:['graf'],
 steps:['Pánov = tmavý sloupec. V roce 2021 jde nahoru, nebo dolů? Kam sahá?'],hint:'tmavý sloupec nahoru k 10',sol:['2021: tmavý sloupec +10 → *E*']},
{n:'12.2',ctx:GRA,img:'m24a_graf',t:['1. ledna 2019 žilo v *Lidově 300* obyvatel. Kolik jich bylo *31. prosince 2021*?'],type:'choice',o:['290','295','305','310','315'],a:'D',p:1,topic:['graf'],
 steps:['Lidov = světlý sloupec. Vezmi roky 2019, 2020, 2021 (ne 2022).'],hint:'+10 +5 −5',sol:['2019 +10, 2020 +5, 2021 −5 → +10','300 + 10 = *310* → *D*']},
{n:'12.3',ctx:GRA,img:'m24a_graf',t:['Jak se změnil počet obyvatel v *Dámově* za *všechny čtyři roky*?'],type:'choice',o:['Ubylo 5 obyvatel.','Počet se nezměnil.','Přibylo 5 obyvatel.','Přibylo 15 obyvatel.','Jiný výsledek.'],a:'B',p:1,topic:['graf'],
 steps:['Dámov = šrafovaný sloupec. Sečti všechny roky.'],hint:'−5 −10 +10 +5',sol:['−5 − 10 + 10 + 5 = 0 → *B*']},
{n:'13.1',ctx:JOS,t:['V kolik hodin pan Josef *vyjel*?'],type:'choice',o:CAS,a:'E',p:1,topic:['slovni','jednotky'],
 steps:['Třetina z 24 minut = ?','V 7:08 jel už tuto dobu.'],hint:'7:08 − 8 min',sol:['24 : 3 = 8 min','7:08 − 8 min = *7:00* → *E*']},
{n:'13.2',ctx:JOS,t:['V kolik hodin přejel *železniční přejezd*?'],type:'choice',o:CAS,a:'C',p:1,topic:['slovni','jednotky'],
 steps:['Polovina cesty = 12 minut od odjezdu.'],hint:'7:00 + 12 min',sol:['7:00 + 12 = *7:12* → *C*']},
{n:'13.3',ctx:JOS,t:['V kolik hodin by *přijel*, kdyby vyjel o *6 minut později*?'],type:'choice',o:CAS,a:'A',p:1,topic:['slovni','jednotky'],
 steps:['Normálně přijede v 7:00 + 24 min.'],hint:'7:24 + 6 min',sol:['normálně 7:24','o 6 min později *7:30* → *A*']},
{n:'14.1',ctx:PYR,img:'m24a_pyr',t:['Pyramida s *8 patry* má *48 černých* schodů. Kolik schodů vede do *1. patra*?'],type:'num',a:12,p:2,topic:['slovni','delitelnost'],
 steps:['Černé schody vedou do lichých pater: 1., 3., 5., 7.'],hint:'48 : 4',sol:['černá patra: 4','48 : 4 = *12*']},
{n:'14.2',ctx:PYR,img:'m24a_pyr',t:['Pyramida se *7 patry* má *84 bílých* schodů. Kolik má schodů *celkem*?'],type:'num',a:196,p:2,topic:['slovni','delitelnost'],
 steps:['Bílé schody vedou do sudých pater: 2., 4., 6. – kolik jich je?'],hint:'84 : 3 = 28 na patro',sol:['bílá patra 3 → 84 : 3 = 28','7 · 28 = *196*']},
{n:'14.3',ctx:PYR,img:'m24a_pyr',t:['Pyramida má *90 schodů*. 27. schod má *stejnou* barvu jako 30., ale *jinou* než 33.','Jaký je *největší* možný počet pater?'],type:'num',a:18,p:2,topic:['delitelnost'],
 steps:['Počet schodů v patře musí dělit 90: 1, 2, 3, 5, 6, 9…','Víc pater = méně schodů v patře. Zkoušej od nejmenšího: patří 27. a 30. schod do stejného patra (nebo pater stejné barvy)?'],hint:'5 schodů v patře',sol:['po 1, 2, 3 schodech: 27. a 30. mají jinou barvu ✗','po 5: 27. a 30. jsou v 6. patře, 33. v 7. ✓','90 : 5 = *18* pater']}
]});
}
