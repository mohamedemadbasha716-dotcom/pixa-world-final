import type {ReactNode} from 'react';
import semanticMap from './semantic-map.json';
const map:Record<string,string>={
'Bonjour !':'hello','Salut !':'hello','Au revoir !':'goodbye','Merci !':'thanks','Comment tu t’appelles ?':'introduce','Je m’appelle Lina.':'introduce',
'la mère':'mother','le père':'father','la sœur':'sister','le frère':'brother','la grand-mère':'grandmother','le grand-père':'grandfather','la famille':'family','la tête':'head','la main':'hand','le pied':'foot','le nez':'nose','la bouche':'mouth','les yeux':'eyes','les oreilles':'ears',
'la maison':'house','la cuisine':'kitchen','la chambre':'bedroom','le salon':'living-room','la salle de bains':'bathroom','le jardin':'garden','une table':'table','une chaise':'chair','un lit':'bed','un canapé':'sofa','une porte':'door','une fenêtre':'window','un livre':'book','un cahier':'notebook','un crayon':'pencil','une gomme':'eraser','une règle':'ruler','la boîte':'box','une tortue':'turtle',
'sauter':'jump','courir':'run','nager':'swim','danser':'dance','chanter':'sing','marcher':'walk',"de l’eau":'water','du lait':'milk','du jus':'juice','un verre':'glass',"s’il te plaît":'thanks','une robe':'dress','Il fait chaud.':'hot','Il fait froid.':'cold','Je suis contente.':'happy','Je suis triste.':'sad',"J’ai faim.":'hungry',"J’ai soif.":'thirsty','Je suis fatiguée.':'tired',"J’ai besoin d’aide.":'help','dessiner':'draw','lire':'read','écouter de la musique':'music','Tu veux jouer ?':'invite',
'Écoute !':'music','Regarde !':'eyes','Lis !':'read','Ouvre le livre !':'book','Ferme le livre !':'book','Assieds-toi !':'chair','dans la boîte':'box','sur la table':'table','sous la chaise':'chair',
};
const art:Record<string,string>={'un chat':'cat','le chat':'cat','un chien':'dog','un lapin':'rabbit','un poisson':'fish','un oiseau':'bird','un lion':'lion','une girafe':'giraffe','un éléphant':'elephant','un singe':'monkey','un zèbre':'zebra','une pomme':'apple','une banane':'banana','une orange':'orange','le pain':'bread','le fromage':'cheese','le riz':'rice','un cartable':'schoolbag','le ballon':'ball','jouer au ballon':'ball','faire du vélo':'bike','le bus':'bus','la voiture':'car','le vélo':'bike','le train':'train','le bateau':'boat',"l’école":'school','le parc':'park','la bibliothèque':'library',"l’hôpital":'hospital','le magasin':'shop','la gare':'train','un chapeau':'hat','un manteau':'coat','une chemise':'shirt','un pantalon':'trousers','des chaussures':'shoes','Il fait beau.':'sunny','Il pleut.':'rainy','Il y a du vent.':'windy','Il y a des nuages.':'cloudy','Je me réveille.':'wake-up','Je me lave.':'wash','Je prends mon petit-déjeuner.':'have-breakfast',"Je vais à l’école.":'go-to-school','Je joue.':'play','Je me couche.':'go-to-bed','à pied':'explorer','grand':'elephant','petit':'rabbit'};
const numbers=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt'];
const days=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const colors:Record<string,string>={rouge:'#e45858',bleu:'#3f85d3',vert:'#65ad72',jaune:'#ffdc62',noir:'#283545',blanc:'#fffef7',rose:'#ee91bd',orange:'#f19e42'};
export function WordVisual({text,small=false}:{text:string;small?:boolean}){
 const originalText=text;
 text=(semanticMap as Record<string,string>)[text]||text;
 let content:ReactNode;const key=map[text];const n=numbers.indexOf(text);const day=days.indexOf(text);
 if(['içinde','üstünde','altında'].includes(originalText))content=<svg viewBox="0 0 160 120"><path d="M35 50H130V65H35Z M42 65V110 M123 65V110" fill="#b57e43" stroke="#78512e" strokeWidth="5"/>{originalText==='içinde'?<><rect x="53" y="25" width="55" height="42" rx="5" fill="#e6bc7b" stroke="#7c643d" strokeWidth="4"/><circle cx="80" cy="42" r="12" fill="#ee7668"/></>:<circle cx="82" cy={originalText==='üstünde'?32:88} r="16" fill="#ee7668" stroke="#fff" strokeWidth="3"/>}</svg>;else if(art[text])content=<img src={'/api/language-adventure/assets/illustrated/'+art[text]+'.webp'} alt=""/>;
 else if(key)content=<img src={'/api/language-adventure/assets/illustrated/'+key+'.webp'} alt=""/>;
 else if(n>=0||text==='J’ai sept ans.')content=<span className="visual-number">{n>=0?n:7}<i>★</i></span>;
 else if(colors[text])content=<span className="color-orb" style={{background:colors[text]}}/>;
 else if(day>=0)content=<span className="visual-calendar"><small>gün</small><b>{day+1}</b><span>{originalText}</span></span>;
 else if(/^(une heure|\w+ heures)$/.test(text)){const h=['une heure','deux heures','trois heures','quatre heures','cinq heures','six heures'].indexOf(text)+1;content=<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="51" fill="#fff1cc" stroke="#c38d40" strokeWidth="7"/><path d="M60 60V20" stroke="#294963" strokeWidth="5" strokeLinecap="round"/><path d={`M60 60L${60+28*Math.sin(h*Math.PI/6)} ${60-28*Math.cos(h*Math.PI/6)}`} stroke="#c27944" strokeWidth="7" strokeLinecap="round"/><circle cx="60" cy="60" r="5" fill="#294963"/></svg>;}
 else if(/^[a-zA-Z]$/.test(text))content=<span className="visual-letter">{text}</span>;
 else content=<img src="/api/language-adventure/art/tr/guide.webp" alt=""/>;
 return <span aria-hidden="true" className={'word-visual'+(small?' small':'')}>{content}</span>;
}
