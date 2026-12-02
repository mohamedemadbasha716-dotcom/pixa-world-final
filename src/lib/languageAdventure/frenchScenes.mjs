const gallery=(id,prompt,answer,options)=>({id,type:'gallery',prompt,answer,options});
const count=(id,prompt,n)=>({id,type:'count',prompt,answer:String(n),limit:20});
const clock=(id,prompt,n)=>({id,type:'clock',prompt,answer:String(n),options:[String(n),String(n%12+1),String((n+5)%12+1)]});
export const frenchScenes={
 nombres:[count('count-3','Place trois étoiles.',3),count('count-7','Place sept étoiles.',7),count('count-0','Place zéro étoile.',0),count('count-10','Place dix étoiles.',10)],
 couleurs:[{id:'paint-red',type:'paint',prompt:'Le ballon est rouge.',answer:'rouge',options:['bleu','rouge','jaune','vert']},{id:'paint-blue',type:'paint',prompt:'Le ballon est bleu.',answer:'bleu',options:['bleu','rouge','jaune','vert']}],
 cartable:[{id:'pack-bag',type:'pack',prompt:'Prépare le cartable : un livre, un crayon et une gomme.',answer:'un crayon|un livre|une gomme',options:['un livre','une chaise','un crayon','une gomme','un lit']}],
 positions:[{id:'place-under',type:'position',prompt:'Le chat est sous la table.',answer:'sous',options:['sur','sous','dans']},{id:'place-on',type:'position',prompt:'Le ballon est sur la table.',answer:'sur',options:['sur','sous','dans']}],
 animaux:[gallery('pet-cat','Trouve un chat.','un chat',[['un lapin','rabbit'],['un chat','cat'],['un chien','dog']]),gallery('pet-fish','Trouve un poisson.','un poisson',[['un oiseau','bird'],['un chien','dog'],['un poisson','fish']])],
 safari:[gallery('safari-giraffe','Trouve une girafe.','une girafe',[['un lion','lion'],['une girafe','giraffe'],['un zèbre','zebra']])],
 'pique-nique':[{id:'picnic-pack',type:'pack',prompt:'Prépare le pique-nique : une pomme et une banane.',answer:'une banane|une pomme',options:['une pomme','un chapeau','une banane','un crayon']}],
 lieux:[gallery('town-library','Trouve la bibliothèque.','la bibliothèque',[['le parc','park'],['la bibliothèque','library'],['le magasin','shop']])],
 transport:[gallery('transport-train','Trouve le train.','le train',[['le train','train'],['le bus','bus'],['le bateau','boat']])],
 vetements:[gallery('wear-hat','Je porte un chapeau.','un chapeau',[['un manteau','coat'],['une chemise','shirt'],['un chapeau','hat']])],
 meteo:[gallery('weather-rain','Il pleut.','Il pleut.',[['Il fait beau.','sunny'],['Il pleut.','rainy'],['Il y a du vent.','windy']])],
 heures:[clock('clock-1','Il est une heure.',1),clock('clock-3','Il est trois heures.',3),clock('clock-6','Il est six heures.',6)],
 routine:[{id:'day-order',type:'sequence',prompt:'رتّب بداية يوم لينا: تستيقظ، تغتسل، تتناول فطورها.',answer:'Je me réveille.|Je me lave.|Je prends mon petit-déjeuner.',options:[['Je prends mon petit-déjeuner.','have-breakfast'],['Je me réveille.','wake-up'],['Je me lave.','wash']]}],
 finale:[count('festival-12','Place douze étoiles.',12),count('festival-20','Place vingt étoiles.',20)]
};
