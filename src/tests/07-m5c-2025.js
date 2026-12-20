/* Cermat, Matematika 5C, 2025, 1. náhradní termín (M5PCD25C0T03). Úloha 7 (rýsování) vynechána; 2.2 a 5.2 upraveny na zápis výsledků. */
{
const ZAV=['Doplňujeme *jednu dvojici závorek* do příkladu *9 · 8 − 6 : 2*.','Každé dítě doplnilo závorky jinak a správně spočítalo výsledek. Jen Jarda doplnil závorky víc způsoby, ale vždy mu vyšel *stejný* výsledek, např. (9 · 8 − 6 : 2).','Dětí bylo přesně tolik, kolik různých výsledků lze získat.'];
const STU=['Stuhu jsme rozstříhali na *20 dílů*: kratší po *20 cm*, delší po *30 cm*.','Kratších dílů bylo o *třetinu méně* než delších.'];
const MAS=['Adam kupuje maso v baleních po *2 kg*.','Dnes měl v peněžence o *14 Kč víc*, než minule stál nákup *12 kg* masa.','Maso ale zdražilo a na stejné množství mu dnes *40 Kč chybělo*. Koupil proto o *1 balení méně* a zbylo mu *50 Kč*.'];
const SES=['Šestiúhelník je rozdělen na *dva bílé čtverce* a *dva stejné tmavé* trojúhelníky.','Strana malého čtverce je o *čtvrtinu menší* než strana velkého. Obvody čtverců se liší o *12 cm*.','Obvod tmavého trojúhelníku = obvod *malého* čtverce.'];
const DUM=['Rodný dům spisovatele je otevřen od *května do září*. Graf ukazuje prodané vstupenky dětem a dospělým.'];
const POK=['Skupina *18 osob* přijela do penzionu na jednu noc. Každý pronajatý pokoj musí být *plně obsazen*.','Volné pokoje: jednolůžkové *6*, dvoulůžkové *5*, třílůžkové *5*, čtyřlůžkové *2*.','Cena za lůžko: jednolůžkový *1 400 Kč*, dvoulůžkový *700 Kč*, třílůžkový *500 Kč*, čtyřlůžkový *300 Kč*.'];
const HEX=['Šestiúhelníky skládáme z bílých a šedých trojúhelníků. 1. obrazec má *3 bílé a 3 šedé*.','Každý další obrazec vznikne přidáním *jednoho pásu* trojúhelníků kolem předchozího.'];
const AN={type:'choice',k:['A','N'],o:['pravdivé','nepravdivé']};
const DVO=['žádný','1','2','3','4','5'];
TESTS.push({id:'m5c-2025',subj:'m',title:'Matematika 2025, 1. náhradní termín',sub:'Cermat · bez úlohy 7 (rýsování)',min:70,
groups:{'8':[0,0,2,4],'13':[0,1,3,5]},q:[
{n:'1',ctx:['Vlak vyjel v poledne a za každých *8 minut* ujel *7 km*.','Ve *12:20* minul lom a ve *12:36* dojel na most.'],t:['Kolik km ujel vlak *od lomu k mostu*?'],type:'num',a:14,p:2,unit:'km',topic:['slovni','jednotky'],
 steps:['Od 12:20 do 12:36 je 16 minut.','16 minut = 2krát 8 minut.'],hint:'2 · 7',sol:['16 min = 2 · 8 min','2 · 7 = *14 km*']},
{n:'2.1',ctx:ZAV,t:['Jaký výsledek vyšel *Jardovi*?'],type:'num',a:69,p:1,topic:['poradi'],
 steps:['Jardovy závorky nic nemění: počítá se jako bez závorek.','Nejdřív násobení a dělení: 9 · 8 = 72, 6 : 2 = 3.'],hint:'72 − 3',sol:['72 − 3 = *69*']},
{n:'2.2',ctx:ZAV,t:['Jaké výsledky vyšly *ostatním dětem*? Napiš všechny (oddělené středníkem).'],type:'nums',a:[9,33,45],err:1,p:3,topic:['poradi'],
 steps:['Zkoušej dát závorku kolem různých částí: (9 · 8 − 6) : 2, 9 · (8 − 6) : 2, 9 · (8 − 6 : 2).','Spočítej každou možnost. Výsledek 69 je Jardův, ten nepiš.'],
 hint:'33, 9, 45',sol:['(9 · 8 − 6) : 2 = 66 : 2 = *33*','9 · (8 − 6) : 2 = 18 : 2 = *9*','9 · (8 − 6 : 2) = 9 · 5 = *45*']},
{n:'3.1',ctx:STU,t:['Kolik *delších* dílů jsme nastříhali?'],type:'num',a:12,p:2,topic:['zlomky','slovni'],
 steps:['Delších dílů jsou 3 třetiny. Kratších o třetinu méně = 2 třetiny.','Dohromady 5 třetin = 20 dílů. 1 třetina = 4.'],hint:'3 · 4',sol:['5 třetin = 20 → 1 třetina = 4','delších 3 · 4 = *12*']},
{n:'3.2',ctx:STU,t:['Kolik cm měřila celá stuha?'],type:'num',a:520,p:1,unit:'cm',topic:['slovni'],
 steps:['Delších 12 (po 30 cm), kratších 20 − 12 = 8 (po 20 cm).'],hint:'360 + 160',sol:['12 · 30 = 360, 8 · 20 = 160','celkem *520 cm*']},
{n:'4.1',ctx:MAS,t:['Kolik balení masa Adam *dnes* koupil?'],type:'num',a:5,p:1,topic:['slovni'],
 steps:['12 kg = 12 : 2 = 6 balení. Koupil o 1 méně.'],hint:'6 − 1',sol:['12 kg = 6 balení','dnes *5 balení*']},
{n:'4.2',ctx:MAS,t:['Kolik korun dnes stálo *jedno* balení?'],type:'num',a:90,p:1,unit:'Kč',topic:['slovni','neznama'],
 notes:['6 balení: chybí 40 Kč','5 balení: zbude 50 Kč'],ask:'o kolik se liší 6 a 5 balení',
 steps:['Na 6 balení chybí 40 Kč, na 5 balení zbude 50 Kč.','Rozdíl mezi 6 a 5 balení je 1 balení. Kolik to dělá korun? 40 + 50.'],hint:'40 + 50',sol:['1 balení = 40 + 50 = *90 Kč*']},
{n:'4.3',ctx:MAS,t:['Kolik korun si Adam dnes *vzal na nákup*?'],type:'num',a:500,p:1,unit:'Kč',topic:['slovni'],
 steps:['5 balení po 90 Kč a ještě mu 50 Kč zbylo.'],hint:'450 + 50',sol:['5 · 90 + 50 = *500 Kč*']},
{n:'4.4',ctx:MAS,t:['O kolik korun bylo jedno balení dnes *dražší* než minule?'],type:'num',a:9,p:2,unit:'Kč',topic:['slovni'],
 steps:['Minule stálo 6 balení o 14 Kč méně, než má dnes: 500 − 14.','Jedno balení minule = 486 : 6. Porovnej s 90.'],hint:'486 : 6 = 81',sol:['minule 6 balení 486 Kč → 81 Kč','90 − 81 = *9 Kč*']},
{n:'5.1',t:['*K, L* jsou dvě různé číslice. Doplň součet:','*KLL + KLK = ✱✱11*','Napiš K a L v tomto pořadí (např. 1, 2).'],type:'text',a:['6, 5','6,5','6 5','6; 5','6;5','65','k = 6, l = 5','k=6, l=5'],p:1,topic:['neznama'],
 steps:['Jednotky: L + K končí jedničkou → L + K = 11 (zbyde 1 do desítek).','Desítky: L + L + 1 končí jedničkou → L + L = 10 → L = 5.','K = 11 − 5. Ověř: 655 + 656.'],hint:'L = 5',sol:['L = 5, K = 6','655 + 656 = 1 311','*6, 5*']},
{n:'5.2',t:['*S, T, U* jsou tři různé číslice. Platí: *ST + ST + TU = 211* (dvojciferná čísla).','Úloha má tři řešení. Napiš *všechny možné číslice S* (oddělené středníkem).'],type:'nums',a:[5,8,9],err:1,rng:[0,9],p:3,topic:['neznama'],
 steps:['ST = 10 · S + T, TU = 10 · T + U. Součet: 20 · S + 10 · T + 2 · T + U = 211.','Zkus S = 9: 180, zbývá 31 = 12 · T + U → T = 2, U = 7. Ověř: 92 + 92 + 27 = 211.','Zkus S = 8: zbývá 51 → T = 4, U = 3. S = 5: zbývá 111 → T = 9, U = 3. Jiná S nevyjdou s různými číslicemi.'],
 hint:'S = 9, 8, 5',sol:['92 + 92 + 27 (S = 9)','84 + 84 + 43 (S = 8)','59 + 59 + 93 (S = 5)','*5; 8; 9*']},
{n:'6.1',ctx:SES,img:'m25c_sest',t:['Jak dlouhá je strana *malého* čtverce (v cm)?'],type:'num',a:9,p:2,unit:'cm',topic:['obvod','zlomky'],
 steps:['Obvody se liší o 12 cm, čtverec má 4 strany → strany se liší o 3 cm.','Malý je o čtvrtinu menší: rozdíl 3 cm je čtvrtina velké strany. Velká strana = 12.'],hint:'12 − 3',sol:['velká strana 4 · 3 = 12 cm','malá 12 − 3 = *9 cm*']},
{n:'6.2',ctx:SES,img:'m25c_sest',t:['Jaký je *obvod velkého* čtverce (v cm)?'],type:'num',a:48,p:1,unit:'cm',topic:['obvod'],
 steps:['Velká strana 12 cm (úloha 6.1).'],hint:'4 · 12',sol:['4 · 12 = *48 cm*']},
{n:'6.3',ctx:SES,img:'m25c_sest',t:['Kolikrát větší je obvod *šestiúhelníku* než obvod *malého* čtverce?'],type:'num',a:2,p:2,topic:['obvod'],
 steps:['Tmavý trojúhelník má odvěsny 12 a 9 a obvod 36 (jako malý čtverec). Šikmá strana = 36 − 12 − 9.','Obvod šestiúhelníku: 2 šikmé strany, 2 strany malého a 2 strany velkého čtverce.'],
 hint:'15 + 15 + 9 + 9 + 12 + 12',sol:['šikmá strana 15 cm','šestiúhelník 30 + 18 + 24 = 72 cm','72 : 36 = *2krát*']},
{n:'8.1',grp:'8',ctx:DUM,img:'m25c_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','V *prvních třech* měsících bylo *třikrát víc dospělých* než dětí.'],...AN,a:'A',topic:['graf'],
 steps:['Květen, červen, červenec. Dospělí: 80 + 60 + 70. Děti: 30 + 10 + 30.'],hint:'210 a 70',sol:['dospělí 210, děti 70','210 = 3 · 70 → *A*']},
{n:'8.2',grp:'8',ctx:DUM,img:'m25c_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Dospělých bylo v *srpnu* o *polovinu víc* než v *červnu*.'],...AN,a:'A',topic:['graf','zlomky'],
 steps:['Červen 60, srpen 90. Polovina z 60 je 30.'],hint:'60 + 30',sol:['60 + 30 = 90 → *A*']},
{n:'8.3',grp:'8',ctx:DUM,img:'m25c_graf',t:['Je tvrzení pravdivé (A), či ne (N)?','Za celou sezonu bylo dětí o *340 méně* než dospělých.'],...AN,a:'N',topic:['graf'],
 steps:['Dospělí: 80 + 60 + 70 + 90 + 100. Děti: 30 + 10 + 30 + 50 + 40.'],hint:'400 − 160',sol:['dospělí 400, děti 160','rozdíl 240, ne 340 → *N*']},
{n:'9',ctx:['Do bedny se balení minerálek skládají do *4 vrstev*, každá vrstva má *3 řady po 7* baleních.','Připraveno bylo *1 560* balení. Všechny bedny kromě poslední jsou plné.'],t:['Kolik balení chybí do *poslední* bedny, aby byla plná?'],type:'choice',o:['méně než 32','32','34','36','více než 36'],a:'D',p:2,topic:['delitelnost','slovni'],
 steps:['Jedna bedna: 4 · 3 · 7 = 84 balení.','1 560 : 84 = 18, zbytek? 18 · 84 = 1 512.','V poslední bedně je 48. Kolik chybí do 84?'],hint:'84 − 48',sol:['bedna = 84','1 560 − 1 512 = 48 v poslední','84 − 48 = *36 (D)*']},
{n:'10',ctx:['Maminka natrhala *dvakrát víc* rybízu než Jitka. Babička *o polovinu víc* než Jitka.','Babička natrhala o *2 hrnky méně* než maminka.'],t:['Kolik hrnků natrhaly všechny tři dohromady?'],type:'choice',o:['18','20','21','24','25'],a:'A',p:2,topic:['zlomky','neznama'],
 steps:['Jitka = 2 díly. Maminka = 4 díly. Babička = 3 díly.','Maminka a babička se liší o 1 díl = 2 hrnky.','Dohromady 2 + 4 + 3 = 9 dílů.'],hint:'9 · 2',sol:['1 díl = 2 hrnky','9 dílů = *18 hrnků (A)*']},
{n:'11',ctx:['Záhon je obdélník, délka je *trojnásobek* šířky. Obvod *16 m*.','Po obvodu jsou květiny po *40 cm*, jedna i v každém rohu.'],t:['O kolik se liší počet květin na *kratší* a na *delší* straně?'],type:'choice',o:['o 9','o 10','o 11','o 12','o jiný počet'],a:'B',p:2,topic:['obvod','slovni'],
 steps:['Délka + šířka = 8 m, délka = 3 díly, šířka 1 díl → šířka 2 m, délka 6 m.','Kratší strana: 200 cm : 40 = 5 mezer → 6 květin. Delší: 600 : 40 = 15 mezer → 16 květin.'],hint:'16 − 6',sol:['kratší 6, delší 16 květin','rozdíl *10 (B)*']},
{n:'12',ctx:['Tři stejné kvádry *7 cm, 5 cm a 4 cm* stojí v rohu místnosti. Mravenec leze po černé trase po hranách od startu do cíle.'],img:'m25c_kv',t:['Jak dlouhá je mravencova trasa?'],type:'choice',o:['méně než 53 cm','53 cm','55 cm','56 cm','57 cm'],a:'E',p:2,topic:['prostor'],
 steps:['Trasu rozděl na rovné úseky. Každý úsek je hrana kvádru: 7, 5 nebo 4 cm.','U každého kvádru urči, jak leží (co je výška, šířka, hloubka) a postupně sečti úseky od startu.'],hint:'sečti všechny hrany na trase',sol:['součet úseků = *57 cm (E)*']},
{n:'13.1',grp:'13',ctx:POK,t:['Skupina obsadí *stejný počet* jednolůžkových, dvoulůžkových i třílůžkových pokojů. Kolik *dvoulůžkových*?'],type:'choice',o:DVO,a:'D',topic:['slovni','tabulka'],
 steps:['Jedna trojice pokojů (1 + 2 + 3 lůžka) = 6 lidí.','3 trojice = 18 lidí. Čtyřlůžkové nejsou potřeba.'],hint:'18 : 6',sol:['3 trojice pokojů → *3 dvoulůžkové (D)*']},
{n:'13.2',grp:'13',ctx:POK,t:['Skupina obsadí *všechny třílůžkové* pokoje a zaplatí *10 300 Kč*. Kolik *dvoulůžkových*?'],type:'choice',o:DVO,a:'B',topic:['slovni','tabulka'],
 steps:['5 třílůžkových = 15 lidí za 15 · 500 = 7 500 Kč.','Zbývají 3 lidé a 2 800 Kč. Zkus 1 + 2: 1 400 + 2 · 700.'],hint:'1 400 + 1 400',sol:['3 lidé: jednolůžkový + dvoulůžkový = 2 800 Kč','→ *1 dvoulůžkový (B)*']},
{n:'13.3',grp:'13',ctx:POK,t:['Skupina vybere *nejlevnější* možné obsazení. Kolik *dvoulůžkových*?'],type:'choice',o:DVO,a:'C',topic:['slovni','tabulka'],
 steps:['Nejlevnější lůžka jsou ve čtyřlůžkových (2 pokoje = 8 lidí), pak třílůžkové.','Zbývá 10 lidí. 3 + 3 + 3 + 1 = 1 500 + 1 400 = 5 900 Kč. Nebo 3 + 3 + 2 + 2 = 3 000 + 2 800 = 5 800 Kč.'],hint:'3 + 3 + 2 + 2',sol:['8 lidí ve čtyřlůžkových','zbylých 10: dva třílůžkové a dva dvoulůžkové (5 800 Kč)','→ *2 (C)*']},
{n:'14.1',ctx:HEX,img:'m25c_hex',t:['Kolik trojúhelníků je v *posledním přidaném pásu 4. obrazce*?'],type:'num',a:42,p:1,topic:['neznama'],
 steps:['Spočítej pásy: 1. obrazec 6 trojúhelníků, pás 2. obrazce 18, pás 3. obrazce 30.','Každý pás má o 12 víc.'],hint:'30 + 12',sol:['6, 18, 30, *42*']},
{n:'14.2',ctx:HEX,img:'m25c_hex',t:['Kolik *šedých* trojúhelníků má *celý 6. obrazec*?'],type:'num',a:108,p:1,topic:['neznama'],
 steps:['Šedých je v každém pásu přesně polovina: 3, 9, 15, 21, …','Sečti šedé v 6 pásech: 3 + 9 + 15 + 21 + 27 + 33.'],hint:'6 · 6 · 3',sol:['3 + 9 + 15 + 21 + 27 + 33 = *108*']},
{n:'14.3',ctx:HEX,img:'m25c_hex',t:['Kolikátý obrazec má v posledním pásu *225 šedých* trojúhelníků?'],type:'num',a:38,p:2,alt:['38.'],topic:['neznama'],
 steps:['Šedé v pásech: 3, 9, 15, … každý o 6 víc. 1. obrazec 3.','Kolik šestek je potřeba přidat ke 3, aby bylo 225? (225 − 3) : 6.','K počtu přidání přičti 1 (první obrazec).'],hint:'222 : 6 = 37',sol:['(225 − 3) : 6 = 37 přidání','37 + 1 = *38. obrazec*']}
]});
}
