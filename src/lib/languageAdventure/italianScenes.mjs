const gallery=(id,prompt,answer,options)=>({id,type:'gallery',prompt,answer,options});
const count=(id,prompt,n)=>({id,type:'count',prompt,answer:String(n),limit:20});
const clock=(id,prompt,n)=>({id,type:'clock',prompt,answer:String(n),options:[String(n),String(n%12+1),String((n+5)%12+1)]});
export const italianScenes={
numeri:[count('stars-3','Metti tre stelle.',3),count('stars-7','Metti sette stelle.',7),count('stars-0','Metti zero stelle.',0),count('stars-10','Metti dieci stelle.',10)],
colori:[{type:'paint',prompt:'La palla è rossa.',answer:'rosso',options:['blu','rosso','giallo','verde']},{type:'paint',prompt:'La palla è blu.',answer:'blu',options:['blu','rosso','giallo','verde']}],
zaino:[{type:'pack',prompt:'Prepara lo zaino: un libro, una matita e una gomma.',answer:'un libro|una gomma|una matita',options:['un libro','una sedia','una matita','una gomma','un letto']}],
posizioni:[{type:'position',prompt:'Il gatto è sotto il tavolo.',answer:'sotto',options:['sopra','sotto','dentro']},{type:'position',prompt:'La palla è sopra il tavolo.',answer:'sopra',options:['sopra','sotto','dentro']}],
animali:[gallery('cat','Trova un gatto.','un gatto',[['un coniglio','rabbit'],['un gatto','cat'],['un cane','dog']]),gallery('fish','Trova un pesce.','un pesce',[['un uccello','bird'],['un cane','dog'],['un pesce','fish']])],
'safari-it':[gallery('giraffe','Trova una giraffa.','una giraffa',[['un leone','lion'],['una giraffa','giraffe'],['una zebra','zebra']])],
merenda:[{type:'pack',prompt:'Prepara la merenda: una mela e una banana.',answer:'una banana|una mela',options:['una mela','un cappello','una banana','una matita']}],
luoghi:[gallery('library','Trova la biblioteca.','la biblioteca',[['il parco','park'],['la biblioteca','library'],['il negozio','shop']])],
trasporti:[gallery('train','Trova il treno.','il treno',[['il treno','train'],['l’autobus','bus'],['la barca','boat']])],
vestiti:[gallery('hat','Indosso un cappello.','un cappello',[['un cappotto','coat'],['una camicia','shirt'],['un cappello','hat']])],
tempo:[gallery('rain','Piove.','Piove.',[['C’è il sole.','sunny'],['Piove.','rainy'],['C’è vento.','windy']])],
ore:[clock('one','È l’una.',1),clock('three','Sono le tre.',3),clock('six','Sono le sei.',6)],
giornata:[{type:'sequence',prompt:'رتب بداية يوم صوفيا: تستيقظ، تغتسل، تتناول فطورها.',answer:'Mi sveglio.|Mi lavo.|Faccio colazione.',options:[['Faccio colazione.','have-breakfast'],['Mi sveglio.','wake-up'],['Mi lavo.','wash']]}],
'festa-it':[count('12','Metti dodici stelle.',12),count('20','Metti venti stelle.',20)]
};
