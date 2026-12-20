/* Cermat, Matematika 5D, 2025, 2. náhradní termín (M5PDD25C0T04). Úloha 7 (rýsování) vynechána. */
{
const KUL=['Martin má kuličky. *Třetina* je žlutých, *12* červených a zbytek modrých.','Modrých je o *polovinu víc* než červených.'];
const SOU=['Soutěže (2 kola) se zúčastnil tým *10 lidí*. V každém kole získal každý *8, 9, nebo 10* bodů.','1. kolo: *5* soutěžících získalo *9 bodů*.','2. kolo: tým získal celkem *95 bodů*.'];
const ROB=['Ve skladu bylo *140 beden*.','Robot A vozil bedny *po 5* a za *2 hodiny* odvezl *50 beden*.','Pak robot B vozil *po 3* (častěji) a za *3 hodiny* odvezl zbylých *90 beden*.'];
const OBR=['Obrazec A je obdélník ze *4 stejných bílých obdélníčků* a *4 stejných šedých čtverečků*.','Obvod *bílé části* je o *32 cm větší* než obvod *šedé části*.','Obrazec B vznikl přeskládáním dílů obrazce A.'];
const SIR=['Honza měl *22 sirek po 4 cm* a *18 sirek po 5 cm*.','Ze *všech* sirek poskládal čtverce a obdélníky. Strana = vždy jedna sirka, obrazce nemají společné strany.'];
const KAS=['Lucka si ukládala jen *desetikoruny*. Na konci měsíce peníze spočítala, *zaokrouhlila na stovky* a zapsala do grafu.','Peníze jen ukládala, nic nevybírala.'];
const KOS=['Pyramidu postavili ze *všech* kostek. Jitka ji zbourala a ze všech kostek postavila stavbu uprostřed. Emil postavil ze všech kostek pravidelnou stavbu, vidíš její *4 horní patra*.','Mezi kostkami nejsou mezery.'];
const HRI=['Hřiště je obdélník KLMN. Po obvodu vede trasa se stanovišti A, B, C, D. Úsečky AC a BD jsou rovnoběžné se stranami, šedý obrazec je *čtverec*.','Úsek AKB měří *45 m*, úsek BLC *39 m*, úsek CMD *30 m*.'];
const AN={type:'choice',k:['A','N'],o:['pravdivé','nepravdivé']};
const KOD=['méně než 15','15','18','21','26','více než 26'];
TESTS.push({id:'m5d-2025',subj:'m',title:'Matematika 2025, 2. náhradní termín',sub:'Cermat · bez úlohy 7 (rýsování)',min:70,
groups:{'8':[0,0,2,4],'13':[0,2,4,6]},q:[
{n:'1',ctx:['Plavec uplave *2 km* za *48 minut* (stále stejným tempem).'],t:['Za kolik minut uplave *5 padesátimetrových bazénů*?'],type:'num',a:6,p:2,unit:'min',topic:['jednotky','pomer'],
 steps:['5 bazénů po 50 m = 250 m.','2 km = 2 000 m. Kolikrát se 250 m vejde do 2 000 m?'],hint:'48 : 8',sol:['2 000 : 250 = 8','48 : 8 = *6 minut*']},
{n:'2.1',t:['Vypočítej:','*(510 : 34) − (8 + 56 : 8) =*'],type:'num',a:0,p:2,topic:['poradi'],
 steps:['510 : 34: 34 · 15 = 510.','Druhá závorka: nejdřív 56 : 8 = 7, pak 8 + 7.'],hint:'15 − 15',sol:['15 − 15 = *0*']},
{n:'2.2',t:['Vypočítej:','*10 · 100 − (100 − 6 · 14) : 2 =*'],type:'num',a:992,p:1,topic:['poradi'],
 steps:['Závorka: 6 · 14 = 84, 100 − 84 = 16.','16 : 2 = 8. A 10 · 100 = 1 000.'],hint:'1 000 − 8',sol:['1 000 − 8 = *992*']},
{n:'2.3',t:['Vypočítej:','*72 : 4 + 8 − 10 : 1 + 1 =*'],type:'num',a:17,p:1,topic:['poradi'],
 steps:['72 : 4 = 18, 10 : 1 = 10.','Pak zleva: 18 + 8 − 10 + 1.'],hint:'26 − 10 + 1',sol:['18 + 8 − 10 + 1 = *17*']},
{n:'3.1',ctx:KUL,t:['Kolik kuliček má Martin celkem?'],type:'num',a:45,p:2,topic:['zlomky','slovni'],
 steps:['Modrých: 12 + 6 = 18.','Červené a modré = 30. To jsou zbylé 2 třetiny všech.'],hint:'1 třetina = 15',sol:['modrých 18, červ. + modr. = 30 = 2 třetiny','všech 3 · 15 = *45*']},
{n:'3.2',ctx:KUL,t:['Martin dá kamarádce tolik *červených*, aby *modré* tvořily *polovinu* jeho zbylých kuliček.','Kolik červených dá?'],type:'num',a:9,p:1,topic:['zlomky','slovni'],
 steps:['Modrých je 18. Mají být polovina → zbýt má 36 kuliček.','Teď má 45.'],hint:'45 − 36',sol:['18 = polovina → zbude 36','45 − 36 = *9*']},
{n:'4.1',ctx:SOU,t:['V 1. kole bylo těch s *8 body* o *jednoho méně* než těch s *10 body*.','Kolik bodů získal tým v 1. kole?'],type:'num',a:91,p:1,topic:['slovni'],
 steps:['Zbývá 10 − 5 = 5 lidí. 8 bodů o 1 méně než 10 bodů: 2 a 3.','Sečti body.'],hint:'16 + 45 + 30',sol:['2 · 8 + 5 · 9 + 3 · 10','= *91*']},
{n:'4.2',ctx:SOU,t:['Kolik soutěžících mohlo ve *2. kole* získat *9 bodů*? Napiš *všechna* řešení (oddělená středníkem).'],type:'nums',a:[1,3,5],err:1,rng:[0,10],p:3,topic:['slovni','neznama'],
 steps:['Kdyby všichni měli 8: 80 bodů. Chybí 15.','Kdo má 9, přidá 1. Kdo má 10, přidá 2. Hledej: (devítky) + 2 · (desítky) = 15 a dohromady nejvíc 10 lidí.','Desítek 7 → devítek 1. Desítek 6 → devítky 3. Desítek 5 → devítek 5. Desítek 4 → devítek 7, to je 11 lidí, moc.'],
 hint:'1, 3, 5',sol:['7 desítek + 1 devítka','6 desítek + 3 devítky','5 desítek + 5 devítek','→ *1; 3; 5*']},
{n:'5.1',ctx:ROB,t:['O kolik beden se liší, kolik odveze *za 1 hodinu* robot A a robot B?'],type:'num',a:5,p:2,topic:['pomer','slovni'],
 steps:['A: 50 beden za 2 h → za hodinu? B: 90 za 3 h → za hodinu?'],hint:'30 − 25',sol:['A 25/h, B 30/h','rozdíl *5 beden*']},
{n:'5.2',ctx:ROB,t:['*Kolikrát méně* jízd udělá za 1 hodinu robot A než robot B?'],type:'num',a:2,p:2,topic:['pomer'],
 steps:['A za hodinu 25 beden po 5 → kolik jízd? B 30 beden po 3 → kolik jízd?'],hint:'10 : 5',sol:['A 5 jízd, B 10 jízd','*2krát* méně']},
{n:'5.3',ctx:ROB,t:['Kolik beden by odvezli *oba dohromady* za *36 minut*?'],type:'num',a:33,p:2,topic:['pomer','jednotky'],
 steps:['Za hodinu dohromady 25 + 30 = 55 beden.','36 minut = 6 desetiminutovek. Za 10 minut odvezou 55 : 6? Lépe: A jezdí každých 12 minut (5 jízd/h), B každých 6 minut.','Za 36 minut: A 3 jízdy po 5, B 6 jízd po 3.'],hint:'15 + 18',sol:['A: 3 · 5 = 15','B: 6 · 3 = 18','celkem *33 beden*']},
{n:'6.1',ctx:OBR,img:'m25d_obr',t:['Jaký je *obvod obrazce A* (v cm)?'],type:'num',a:56,p:2,unit:'cm',topic:['obvod'],
 notes:['obdélníček = 2 čtverečky','A: 3 × 4 čtverečky'],ask:'kolik stran čtverečků má každá část na obvodu',
 steps:['Měř stranou šedého čtverečku (s). Bílý obdélníček je s × 2s. Obrazec A je 3s široký a 4s vysoký.','Šedá část má obvod 10 s. Bílá část má obvod 18 s (spočítej stranu po straně).','Rozdíl 8 s = 32 cm → s = 4 cm. Obvod A = 14 s.'],hint:'14 · 4',sol:['8 s = 32 → s = 4 cm','A: 2 · (12 + 16) = *56 cm*']},
{n:'6.2',ctx:OBR,img:'m25d_obr',t:['O kolik cm se liší obvody obrazců A a B?'],type:'num',a:8,p:1,unit:'cm',topic:['obvod'],
 steps:['B je „schody“ 5 čtverečků široké a 3 vysoké. Obvod schodů = obvod obdélníku 5s × 3s.','B: 2 · (5 + 3) s = 16 s. A: 14 s.'],hint:'2 · 4',sol:['B = 16 · 4 = 64 cm','64 − 56 = *8 cm*']},
{n:'8.1',grp:'8',ctx:SIR,t:['Je tvrzení pravdivé (A), či ne (N)?','Honza mohl vytvořit *nejvýše 9 čtverců*.'],...AN,a:'A',topic:['slovni'],
 steps:['Ze 22 čtyřcentimetrových sirek: 5 čtverců (20 sirek), zbydou 2. Z 18 pěticentimetrových: 4 čtverce, zbydou 2.','Zbylé 2 + 2 dají obdélník 4 × 5. Víc čtverců nejde.'],hint:'5 + 4',sol:['5 + 4 = 9 čtverců + 1 obdélník → *A*']},
{n:'8.2',grp:'8',ctx:SIR,t:['Je tvrzení pravdivé (A), či ne (N)?','Honza mohl vytvořit *stejný počet* čtverců a obdélníků.'],...AN,a:'A',topic:['slovni'],
 steps:['Obdélník 4 × 5 potřebuje 2 sirky po 4 cm a 2 po 5 cm.','Zkus 5 obdélníků: spotřebují 10 + 10 sirek. Zbude 12 sirek po 4 cm a 8 po 5 cm.','12 : 4 = 3 čtverce, 8 : 4 = 2 čtverce. Kolik je čtverců celkem?'],hint:'5 obdélníků a 3 + 2 čtverce',sol:['5 obdélníků + 5 čtverců (3 malé, 2 velké)','→ *A*']},
{n:'8.3',grp:'8',ctx:SIR,t:['Je tvrzení pravdivé (A), či ne (N)?','Mohl vytvořit *právě jeden čtverec* a všechno ostatní obdélníky.'],...AN,a:'A',topic:['slovni'],
 steps:['Obdélník 4 × 5 bere 2 čtyřky a 2 pětky. 9 obdélníků: 18 čtyřek a 18 pětek.','Zbudou 4 čtyřky → 1 čtverec.'],hint:'9 obdélníků + 1 čtverec',sol:['9 obdélníků 4 × 5 + 1 čtverec ze 4 sirek po 4 cm → *A*']},
{n:'9',ctx:['Velká sada: *180 Kč*, 8 T-rexů a 5 velociraptorů. Malá sada: *54 Kč*, 2 T-rexi a 2 velociraptoři.','Standa koupil *2 velké* a několik malých sad. Má *70* figurek.'],t:['Kolik korun utratil?'],type:'choice',o:['900 Kč','954 Kč','988 Kč','1 008 Kč','jinou částku'],a:'B',p:2,topic:['slovni'],
 steps:['Velká sada má 13 figurek, 2 velké = 26.','Zbývá 70 − 26 = 44 figurek, malá sada má 4 → 11 malých sad.'],hint:'2 · 180 + 11 · 54',sol:['360 + 594 = *954 Kč (B)*']},
{n:'10',ctx:['Na třech kolejích stojí tři vlaky. Vlak na 2. koleji má o *3 vagony víc* než na 1. a *dvakrát méně* než na 3.','Dohromady mají *41 vagonů*.'],t:['O kolik vagonů víc má vlak na *3.* koleji než na *1.*?'],type:'choice',o:['o 8','o 10','o 11','o 13','o 14'],a:'E',p:2,topic:['neznama'],
 steps:['1. kolej: x. 2. kolej: x + 3. 3. kolej: 2 · (x + 3).','Zkoušej: x = 8 → 8 + 11 + 22 = 41.'],hint:'22 − 8',sol:['8, 11, 22 vagonů','22 − 8 = *14 (E)*']},
{n:'11',ctx:KAS,img:'m25d_graf',t:['Jakou *nejvyšší* částku mohla mít Lucka na konci *března*?'],type:'choice',o:['650 Kč','690 Kč','740 Kč','750 Kč','jinou částku'],a:'C',p:2,topic:['graf'],
 steps:['V březnu zaokrouhleno na 700. Na 700 se zaokrouhlí 650 až 749.','Ale má jen desetikoruny, takže částka končí nulou.'],hint:'749 nejde, 740 ano',sol:['nejvíc 749 → s desetikorunami *740 Kč (C)*']},
{n:'12',ctx:KAS,img:'m25d_graf',t:['Které tvrzení *NENÍ* pravdivé?'],type:'choice',o:['Na konci ledna měla méně než 450 Kč.','Během února uložila víc než 100 Kč.','V březnu uložila aspoň jednu desetikorunu.','Během dubna se částka mohla zvýšit o 100 Kč.','Na konci dubna mohla mít jinou částku než na konci března.'],a:'D',p:2,topic:['graf'],
 steps:['Březen i duben jsou zaokrouhleně 700, tedy obě částky jsou od 650 do 740.','Nejvíc mohla v dubnu přidat 740 − 650 = 90 Kč.'],hint:'nejvíc + 90',sol:['březen i duben mezi 650 a 740','zvýšení o 100 nejde → *D*']},
{n:'13.1',grp:'13',ctx:KOS,img:'m25d_kost',t:['Kolik kostek *uvnitř pyramidy* nebylo vidět z žádné strany?'],type:'choice',o:KOD,a:'A',topic:['prostor'],
 steps:['Pyramida má patra 5 × 5, 4 × 4, 3 × 3, 2 × 2.','V každém patře je schovaný jen vnitřek, který je přikrytý patrem nad ním: 3 × 3, 2 × 2, 1 × 1.'],hint:'9 + 4 + 1',sol:['9 + 4 + 1 = 14 → *méně než 15 (A)*']},
{n:'13.2',grp:'13',ctx:KOS,img:'m25d_kost',t:['Kolik kostek v *Jitčině* stavbě se dotýká podložky?'],type:'choice',o:KOD,a:'F',topic:['prostor'],
 steps:['Kostek je 25 + 16 + 9 + 4 = 54.','Jitčina stavba má zepředu tvar schodů 3 + 2 + 1 = 6 kostek a táhne se dozadu. Kolik takových „plátků“? 54 : 6.','Každý plátek se dotýká podložky 3 kostkami.'],hint:'9 · 3',sol:['54 : 6 = 9 plátků','9 · 3 = 27 → *více než 26 (F)*']},
{n:'13.3',grp:'13',ctx:KOS,img:'m25d_kost',t:['Kolik kostek mají dohromady *spodní dvě patra* Emilovy stavby?'],type:'choice',o:KOD,a:'E',topic:['prostor'],
 steps:['Všech kostek je 54.','Spočítej kostky ve čtyřech horních patrech na obrázku a odečti je od 54.'],hint:'54 − 28',sol:['horní 4 patra: 28 kostek','54 − 28 = *26 (E)*']},
{n:'14.1',ctx:HRI,img:'m25d_hr',t:['O kolik metrů se liší délky *BK* a *BL*?'],type:'num',a:6,p:1,unit:'m',topic:['obvod'],
 steps:['AK = LC (protilehlé části). Úseky AKB a BLC se tedy liší jen v BK a BL.','45 − 39.'],hint:'45 − 39',sol:['BK − BL = *6 m*']},
{n:'14.2',ctx:HRI,img:'m25d_hr',t:['Jak dlouhá je *kratší* strana hřiště (v m)?'],type:'num',a:30,p:1,unit:'m',topic:['obvod'],
 steps:['Strana čtverce s: CM = s, MD = BL a BK = DN = s.','CMD: s + BL = 30. A BL = s − 6. Tedy s + s − 6 = 30 → s = 18.','Kratší strana KL = BK + BL = 18 + 12.'],hint:'18 + 12',sol:['s = 18 m, BL = 12 m','KL = *30 m*']},
{n:'14.3',ctx:HRI,img:'m25d_hr',t:['Jaký je *obvod* hřiště (v m)?'],type:'num',a:150,p:1,unit:'m',topic:['obvod'],
 steps:['Delší strana KN = AK + AN. AK = 45 − 18 = 27, AN = 18.'],hint:'2 · (45 + 30)',sol:['delší strana 45 m','obvod 2 · (45 + 30) = *150 m*']},
{n:'14.4',ctx:HRI,img:'m25d_hr',t:['Jak daleko je stanoviště *D* od vrcholu *N* (v m)?'],type:'num',a:18,p:1,unit:'m',topic:['obvod'],
 steps:['DN je strana šedého čtverce.'],hint:'s = 18',sol:['DN = *18 m*']}
]});
}
