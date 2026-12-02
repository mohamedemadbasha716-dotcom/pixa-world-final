-- Pixa adventure persistence v2: ADDITIVE migration PROPOSAL. NOT APPLIED to live.
-- Creates new objects only. No existing table, policy, function, trigger or row is touched.
-- Catalog version policy: SINGLE ACTIVE version. Lesson identity (language, lesson_id) is stable forever,
-- progress follows identity. Order and prerequisites come from the ACTIVE version only.
-- A later version is added by inserting its adventure_catalog rows (ids must already exist in adventure_lessons,
-- new ids are inserted there first) and then updating adventure_catalog_active. Never delete adventure_lessons rows.
begin;

create table public.adventure_lessons (
  language text not null check (language in ('en','fr','it','ru','zh','ja','tr')),
  lesson_id text not null check (length(lesson_id) between 1 and 80),
  primary key (language, lesson_id)
);
insert into public.adventure_lessons(language,lesson_id) values
('en','hello'),
('en','numbers'),
('en','family'),
('en','colours'),
('en','body'),
('en','home-rooms'),
('en','home-furniture'),
('en','school-tools'),
('en','positions'),
('en','classroom-mission'),
('en','garden-pets'),
('en','garden-wildlife'),
('en','garden-actions'),
('en','garden-picnic'),
('en','garden-cafe'),
('en','town-places'),
('en','town-transport'),
('en','town-clothes'),
('en','town-weather'),
('en','town-clock'),
('en','festival-days'),
('en','festival-routine'),
('en','festival-feelings'),
('en','festival-hobbies'),
('en','festival-birthday'),
('fr','salut'),
('fr','nombres'),
('fr','famille'),
('fr','couleurs'),
('fr','corps'),
('fr','pieces'),
('fr','meubles'),
('fr','cartable'),
('fr','positions'),
('fr','classe'),
('fr','animaux'),
('fr','safari'),
('fr','actions'),
('fr','pique-nique'),
('fr','boissons'),
('fr','lieux'),
('fr','transport'),
('fr','vetements'),
('fr','meteo'),
('fr','heures'),
('fr','jours'),
('fr','routine'),
('fr','besoins'),
('fr','loisirs'),
('fr','finale'),
('it','ciao'),
('it','numeri'),
('it','famiglia'),
('it','colori'),
('it','corpo'),
('it','stanze'),
('it','mobili'),
('it','zaino'),
('it','posizioni'),
('it','classe-it'),
('it','animali'),
('it','safari-it'),
('it','azioni'),
('it','merenda'),
('it','bevande'),
('it','luoghi'),
('it','trasporti'),
('it','vestiti'),
('it','tempo'),
('it','ore'),
('it','giorni'),
('it','giornata'),
('it','emozioni'),
('it','hobby'),
('it','festa-it'),
('ru','privet'),
('ru','chisla'),
('ru','semya'),
('ru','tsveta'),
('ru','telo'),
('ru','komnaty'),
('ru','mebel'),
('ru','ryukzak'),
('ru','mesto'),
('ru','klass'),
('ru','zhivotnye'),
('ru','safari-ru'),
('ru','deystviya'),
('ru','eda'),
('ru','napitki'),
('ru','gorod'),
('ru','transport-ru'),
('ru','odezhda'),
('ru','pogoda'),
('ru','vremya'),
('ru','dni'),
('ru','den'),
('ru','chuvstva'),
('ru','uvlecheniya'),
('ru','prazdnik'),
('zh','nihao'),
('zh','shuzi'),
('zh','jiating'),
('zh','yanse'),
('zh','shenti'),
('zh','fangjian'),
('zh','jiaju'),
('zh','shubao'),
('zh','weizhi'),
('zh','ketang'),
('zh','dongwu'),
('zh','safari-zh'),
('zh','dongzuo'),
('zh','shiwu'),
('zh','yinliao'),
('zh','chengshi'),
('zh','jiaotong'),
('zh','yifu'),
('zh','tianqi'),
('zh','shijian'),
('zh','xingqi'),
('zh','yitian'),
('zh','ganjue'),
('zh','aihao'),
('zh','qingzhu'),
('ja','aisatsu'),
('ja','kazu'),
('ja','kazoku'),
('ja','iro'),
('ja','karada'),
('ja','ie'),
('ja','kagu'),
('ja','gakko'),
('ja','basho'),
('ja','kyoshitsu'),
('ja','dobutsu'),
('ja','safari-ja'),
('ja','ugoki'),
('ja','tabemono'),
('ja','nomimono'),
('ja','machi'),
('ja','norimono'),
('ja','fuku'),
('ja','tenki'),
('ja','jikan'),
('ja','yobi'),
('ja','ichinichi'),
('ja','kimochi'),
('ja','shumi'),
('ja','matsuri'),
('tr','merhaba'),
('tr','sayilar'),
('tr','aile'),
('tr','renkler'),
('tr','vucut'),
('tr','ev'),
('tr','mobilya'),
('tr','canta'),
('tr','yer'),
('tr','sinif'),
('tr','hayvanlar'),
('tr','safari-tr'),
('tr','hareket'),
('tr','yiyecek'),
('tr','icecek'),
('tr','sehir'),
('tr','ulasim'),
('tr','kiyafet'),
('tr','hava'),
('tr','saat'),
('tr','gunler'),
('tr','gun'),
('tr','duygular'),
('tr','hobi'),
('tr','kutlama');

create table public.adventure_catalog (
  catalog_version text not null,
  language text not null,
  lesson_id text not null,
  ord integer not null check (ord between 1 and 500),
  map_no integer not null check (map_no between 1 and 50),
  lesson_no integer not null check (lesson_no between 1 and 50),
  primary key (catalog_version, language, lesson_id),
  unique (catalog_version, language, ord),
  foreign key (language, lesson_id) references public.adventure_lessons(language, lesson_id)
);
insert into public.adventure_catalog(catalog_version,language,lesson_id,ord,map_no,lesson_no) values
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','hello',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','numbers',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','family',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','colours',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','body',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','home-rooms',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','home-furniture',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','school-tools',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','positions',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','classroom-mission',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','garden-pets',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','garden-wildlife',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','garden-actions',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','garden-picnic',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','garden-cafe',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','town-places',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','town-transport',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','town-clothes',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','town-weather',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','town-clock',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','festival-days',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','festival-routine',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','festival-feelings',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','festival-hobbies',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','en','festival-birthday',25,5,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','salut',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','nombres',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','famille',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','couleurs',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','corps',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','pieces',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','meubles',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','cartable',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','positions',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','classe',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','animaux',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','safari',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','actions',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','pique-nique',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','boissons',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','lieux',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','transport',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','vetements',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','meteo',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','heures',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','jours',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','routine',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','besoins',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','loisirs',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','fr','finale',25,5,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','ciao',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','numeri',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','famiglia',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','colori',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','corpo',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','stanze',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','mobili',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','zaino',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','posizioni',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','classe-it',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','animali',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','safari-it',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','azioni',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','merenda',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','bevande',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','luoghi',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','trasporti',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','vestiti',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','tempo',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','ore',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','giorni',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','giornata',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','emozioni',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','hobby',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','it','festa-it',25,5,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','privet',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','chisla',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','semya',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','tsveta',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','telo',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','komnaty',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','mebel',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','ryukzak',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','mesto',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','klass',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','zhivotnye',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','safari-ru',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','deystviya',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','eda',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','napitki',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','gorod',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','transport-ru',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','odezhda',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','pogoda',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','vremya',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','dni',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','den',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','chuvstva',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','uvlecheniya',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ru','prazdnik',25,5,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','nihao',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','shuzi',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','jiating',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','yanse',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','shenti',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','fangjian',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','jiaju',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','shubao',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','weizhi',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','ketang',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','dongwu',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','safari-zh',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','dongzuo',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','shiwu',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','yinliao',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','chengshi',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','jiaotong',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','yifu',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','tianqi',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','shijian',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','xingqi',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','yitian',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','ganjue',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','aihao',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','zh','qingzhu',25,5,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','aisatsu',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','kazu',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','kazoku',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','iro',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','karada',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','ie',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','kagu',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','gakko',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','basho',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','kyoshitsu',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','dobutsu',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','safari-ja',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','ugoki',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','tabemono',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','nomimono',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','machi',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','norimono',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','fuku',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','tenki',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','jikan',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','yobi',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','ichinichi',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','kimochi',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','shumi',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','ja','matsuri',25,5,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','merhaba',1,1,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','sayilar',2,1,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','aile',3,1,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','renkler',4,1,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','vucut',5,1,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','ev',6,2,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','mobilya',7,2,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','canta',8,2,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','yer',9,2,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','sinif',10,2,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','hayvanlar',11,3,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','safari-tr',12,3,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','hareket',13,3,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','yiyecek',14,3,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','icecek',15,3,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','sehir',16,4,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','ulasim',17,4,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','kiyafet',18,4,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','hava',19,4,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','saat',20,4,5),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','gunler',21,5,1),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','gun',22,5,2),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','duygular',23,5,3),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','hobi',24,5,4),
('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','tr','kutlama',25,5,5);

create table public.adventure_catalog_versions (
  catalog_version text primary key,
  content_sha256 text not null check (content_sha256 ~ '^[0-9a-f]{64}$'),
  catalog_file_sha256 text,
  source_deployment text,
  semantic_hash text,
  source_manifest_sha256 text,
  note text
);
-- content_sha256 = sha256 of the catalog rows, one line per lesson 'language|lesson_id|ord|map_no|lesson_no',
-- joined by newline, ordered by language then ord (see adventure_catalog_hash). Pinned below and re-checked on every use.
insert into public.adventure_catalog_versions values ('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','94706c1e892795c80c0f73256d09a1d3edd92017b0a52d3a1032ed92c3236862','dfe5871227be4d3bb15f1fc4d45b51bd33c45f509dbe48890c74542799c24060','dpl_2RwCGPYyAnF63RL2eKbsZjk9EFKb','52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9','e5600ba461b2d3e8abfbb62938940ae9ad6630d4804570a9590afd7c1af7ccf4','version label = adventure-<semantic hash>: 175 identity rows hash AND 274 curriculum/render/grading source files (sha256 manifest) AND exported exercise data. Any change to those files changes the label, so a new row plus activation is required.');

create function public.adventure_catalog_hash(p_version text) returns text language sql stable set search_path = '' as $$
  select encode(sha256(convert_to(coalesce(string_agg(c.language||'|'||c.lesson_id||'|'||c.ord||'|'||c.map_no||'|'||c.lesson_no, E'\n' order by c.language, c.ord),''),'UTF8')),'hex')
  from public.adventure_catalog c where c.catalog_version = p_version
$$;
create function public.adventure_catalog_verified(p_version text) returns boolean language sql stable set search_path = '' as $$
  select exists(select 1 from public.adventure_catalog_versions v where v.catalog_version=p_version and v.content_sha256 = public.adventure_catalog_hash(p_version))
$$;
do $guard$ begin
  if not public.adventure_catalog_verified('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9') then raise exception 'catalog content hash mismatch'; end if;
end $guard$;

create table public.adventure_catalog_active (
  singleton boolean primary key default true check (singleton),
  catalog_version text not null references public.adventure_catalog_versions(catalog_version)
);
insert into public.adventure_catalog_active(catalog_version) values ('adventure-52702bdd37feb07bff9fbd980a21c9f9ba7f3458dcadf50e977f9bcbbb67d0b9');

create table public.adventure_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  language text not null,
  lesson_id text not null,
  completed boolean not null default false,
  best_score integer not null default 0 check (best_score between 0 and 100),
  position jsonb not null default '{}'::jsonb check (pg_column_size(position) <= 4096),
  updated_at timestamptz not null default now(),
  primary key (user_id, language, lesson_id),
  foreign key (language, lesson_id) references public.adventure_lessons(language, lesson_id)
);

create table public.adventure_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  catalog_version text not null,
  language text not null,
  lesson_id text not null,
  state jsonb not null default '{}'::jsonb check (pg_column_size(state) <= 16384),
  revision integer not null default 0 check (revision >= 0),
  completed boolean not null default false,
  abandoned boolean not null default false,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  foreign key (catalog_version, language, lesson_id) references public.adventure_catalog(catalog_version, language, lesson_id)
);
create unique index adventure_attempts_one_open on public.adventure_attempts(user_id, language, lesson_id) where not completed and not abandoned;
create index adventure_attempts_user_idx on public.adventure_attempts(user_id, language, lesson_id, completed, expires_at);

alter table public.adventure_catalog_versions enable row level security;
alter table public.adventure_lessons enable row level security;
alter table public.adventure_catalog enable row level security;
alter table public.adventure_catalog_active enable row level security;
alter table public.adventure_progress enable row level security;
alter table public.adventure_attempts enable row level security;
revoke all on public.adventure_catalog_versions, public.adventure_lessons, public.adventure_catalog, public.adventure_catalog_active, public.adventure_progress, public.adventure_attempts from public, anon, authenticated;
grant select on public.adventure_progress to authenticated;
grant all on public.adventure_catalog_versions, public.adventure_lessons, public.adventure_catalog, public.adventure_catalog_active, public.adventure_progress, public.adventure_attempts to service_role;
create policy adventure_progress_own_read on public.adventure_progress
  for select to authenticated
  using (user_id = auth.uid() and public.pixa_registered());

-- Entitlement against the ACTIVE catalog version. Mirrors pixa_progress_write_allowed.
create function public.adventure_access_allowed(p_user uuid, p_language text, p_lesson text)
returns boolean language plpgsql stable security definer set search_path = '' as $$
declare v_ver text; v_ord int;
begin
  if p_user is null then return false; end if;
  if not exists (select 1 from auth.users u where u.id=p_user and u.email_confirmed_at is not null and not u.is_anonymous) then return false; end if;
  select catalog_version into v_ver from public.adventure_catalog_active;
  if not public.adventure_catalog_verified(v_ver) then return false; end if;
  select c.ord into v_ord from public.adventure_catalog c where c.catalog_version=v_ver and c.language=p_language and c.lesson_id=p_lesson;
  if v_ord is null then return false; end if;
  if public.pixa_is_owner_id(p_user) then return true; end if;
  if v_ord = 1 then return true; end if;
  if not exists (select 1 from public.subscriptions s where s.user_id=p_user and public.pixa_sub_active(s)) then return false; end if;
  return not exists (
    select 1 from public.adventure_catalog c
    where c.catalog_version=v_ver and c.language=p_language and c.ord < v_ord
      and not exists (select 1 from public.adventure_progress p
        where p.user_id=p_user and p.language=c.language and p.lesson_id=c.lesson_id and p.completed));
end $$;

-- Begin OR resume. If an unexpired unfinished attempt exists for this user, lesson and active version,
-- it is returned (resumed=true) with its saved state and revision. Otherwise a new attempt is created.
-- Owner never saves (preview only). Expiry is NOT extended by resuming.
create function public.adventure_begin_attempt(p_user uuid, p_language text, p_lesson text, p_catalog_version text, p_state jsonb default '{}'::jsonb, p_ttl_minutes int default 120)
returns table(attempt_id uuid, revision integer, state jsonb, resumed boolean) language plpgsql security definer set search_path = '' as $$
declare v_id uuid; a public.adventure_attempts;
begin
  if public.pixa_is_owner_id(p_user) then raise exception 'owner_preview_no_save' using errcode='42501'; end if;
  if not public.adventure_access_allowed(p_user,p_language,p_lesson) then raise exception 'lesson_locked' using errcode='42501'; end if;
  if p_catalog_version is distinct from (select catalog_version from public.adventure_catalog_active) then raise exception 'catalog_mismatch' using errcode='22023'; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_user::text||'|'||p_language||'|'||p_lesson,0));
  update public.adventure_attempts t set abandoned=true where t.user_id=p_user and t.language=p_language and t.lesson_id=p_lesson and not t.completed and not t.abandoned and (t.expires_at <= now() or t.catalog_version <> p_catalog_version or t.state->>'terminal' = 'true');
  select * into a from public.adventure_attempts t
    where t.user_id=p_user and t.language=p_language and t.lesson_id=p_lesson and t.catalog_version=p_catalog_version
      and not t.completed and not t.abandoned and t.expires_at > now()
    order by t.created_at desc limit 1 for update;
  if found then return query select a.id, a.revision, a.state, true; return; end if;
  insert into public.adventure_attempts(user_id,catalog_version,language,lesson_id,state,expires_at)
  values(p_user,p_catalog_version,p_language,p_lesson,coalesce(p_state,'{}'::jsonb),now()+make_interval(mins=>least(greatest(p_ttl_minutes,5),1440)))
  returning id into v_id;
  return query select v_id, 0, coalesce(p_state,'{}'::jsonb), false;
end $$;

-- Read-only resume lookup for the server route (no create). Returns zero rows when nothing to resume.
create function public.adventure_get_resume(p_user uuid, p_language text, p_lesson text)
returns table(attempt_id uuid, revision integer, state jsonb, expires_at timestamptz) language sql stable security definer set search_path = '' as $$
  select t.id, t.revision, t.state, t.expires_at from public.adventure_attempts t
  where t.user_id=p_user and t.language=p_language and t.lesson_id=p_lesson
    and t.catalog_version=(select catalog_version from public.adventure_catalog_active)
    and not t.completed and not t.abandoned and t.expires_at > now()
    and public.adventure_access_allowed(p_user,p_language,p_lesson)
  order by t.created_at desc limit 1
$$;

-- Save: CAS on revision, entitlement and active version re-checked, one transaction.
-- Non-final saves also store p_position into adventure_progress (completed stays false) so the user's own
-- read-only GET /progress exposes the resume position after a reload. Completion and best score are monotonic.
-- p_completed and p_score come from the SERVER route after validating answers, never from the browser.
create function public.adventure_save_attempt(p_user uuid, p_attempt uuid, p_expected_revision int, p_state jsonb, p_completed boolean, p_score int, p_position jsonb default null)
returns table(revision integer, completed boolean, saved boolean) language plpgsql security definer set search_path = '' as $$
declare a public.adventure_attempts; v_score int := least(greatest(coalesce(p_score,0),0),100); v_done boolean := coalesce(p_completed,false);
begin
  if public.pixa_is_owner_id(p_user) then raise exception 'owner_preview_no_save' using errcode='42501'; end if;
  select * into a from public.adventure_attempts t where t.id=p_attempt and t.user_id=p_user for update;
  if not found then raise exception 'attempt_not_found' using errcode='42501'; end if;
  if a.expires_at <= now() then raise exception 'attempt_expired' using errcode='42501'; end if;
  if a.catalog_version is distinct from (select catalog_version from public.adventure_catalog_active) then raise exception 'catalog_stale' using errcode='42501'; end if;
  if a.revision <> p_expected_revision then raise exception 'revision_conflict' using errcode='40001'; end if;
  if a.abandoned then raise exception 'attempt_expired' using errcode='42501'; end if;
  if a.completed then raise exception 'attempt_finished' using errcode='42501'; end if;
  if not public.adventure_access_allowed(p_user,a.language,a.lesson_id) then raise exception 'lesson_locked' using errcode='42501'; end if;
  update public.adventure_attempts t set state=coalesce(p_state,t.state), revision=t.revision+1, completed=v_done where t.id=a.id;
  if v_done then
    insert into public.adventure_progress(user_id,language,lesson_id,completed,best_score,position)
      values(p_user,a.language,a.lesson_id,true,v_score,'{}'::jsonb)
    on conflict (user_id,language,lesson_id) do update
      set completed = true,
          best_score = greatest(public.adventure_progress.best_score, excluded.best_score),
          position = '{}'::jsonb,
          updated_at = now();
  elsif p_position is not null then
    insert into public.adventure_progress(user_id,language,lesson_id,completed,best_score,position)
      values(p_user,a.language,a.lesson_id,false,0,p_position)
    on conflict (user_id,language,lesson_id) do update
      set position = case when public.adventure_progress.completed then public.adventure_progress.position else excluded.position end,
          updated_at = now();
  end if;
  return query select a.revision+1, v_done, v_done;
end $$;

revoke all on function public.adventure_access_allowed(uuid,text,text), public.adventure_begin_attempt(uuid,text,text,text,jsonb,int), public.adventure_get_resume(uuid,text,text), public.adventure_save_attempt(uuid,uuid,int,jsonb,boolean,int,jsonb), public.adventure_catalog_hash(text), public.adventure_catalog_verified(text) from public, anon, authenticated;
grant execute on function public.adventure_access_allowed(uuid,text,text), public.adventure_begin_attempt(uuid,text,text,text,jsonb,int), public.adventure_get_resume(uuid,text,text), public.adventure_save_attempt(uuid,uuid,int,jsonb,boolean,int,jsonb), public.adventure_catalog_hash(text), public.adventure_catalog_verified(text) to service_role;

-- Batch entitlement read for the course payload filter: lesson ids this user may open now (same rule as adventure_access_allowed).
create function public.adventure_allowed_lessons(p_user uuid, p_language text)
returns table(lesson_id text) language sql stable security definer set search_path = '' as $$
  select c.lesson_id from public.adventure_catalog c
  where c.catalog_version=(select catalog_version from public.adventure_catalog_active)
    and c.language=p_language and public.adventure_access_allowed(p_user,c.language,c.lesson_id)
  order by c.ord
$$;
revoke all on function public.adventure_allowed_lessons(uuid,text) from public, anon, authenticated;
grant execute on function public.adventure_allowed_lessons(uuid,text) to service_role;
commit;
