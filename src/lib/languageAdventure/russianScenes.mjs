const gallery=(id,prompt,answer,options)=>({id,type:'gallery',prompt,answer,options});const count=(id,prompt,n)=>({id,type:'count',prompt,answer:String(n),limit:20});const clock=(id,prompt,n)=>({id,type:'clock',prompt,answer:String(n),options:[String(n),String(n%12+1),String((n+5)%12+1)]});
export const russianScenes={
chisla:[count('3','Поставь три звезды.',3),count('7','Поставь семь звёзд.',7),count('0','Поставь ноль звёзд.',0),count('10','Поставь десять звёзд.',10)],
tsveta:[{type:'paint',prompt:'Мяч красный.',answer:'красный',options:['синий','красный','жёлтый','зелёный']},{type:'paint',prompt:'Мяч синий.',answer:'синий',options:['синий','красный','жёлтый','зелёный']}],
ryukzak:[{type:'pack',prompt:'Собери рюкзак: книга, карандаш, ластик.',answer:'карандаш|книга|ластик',options:['книга','стул','карандаш','ластик','кровать']}],
mesto:[{type:'position',prompt:'Кот под столом.',answer:'под',options:['на','под','в']},{type:'position',prompt:'Мяч на столе.',answer:'на',options:['на','под','в']}],
zhivotnye:[gallery('cat','Где кот?','кот',[['кролик','rabbit'],['кот','cat'],['собака','dog']]),gallery('fish','Где рыба?','рыба',[['птица','bird'],['собака','dog'],['рыба','fish']])],
'safari-ru':[gallery('giraffe','Где жираф?','жираф',[['лев','lion'],['жираф','giraffe'],['зебра','zebra']])],
eda:[{type:'pack',prompt:'Собери еду: яблоко и банан.',answer:'банан|яблоко',options:['яблоко','шапка','банан','карандаш']}],
gorod:[gallery('library','Где библиотека?','библиотека',[['парк','park'],['библиотека','library'],['магазин','shop']])],
 'transport-ru':[gallery('train','Где поезд?','поезд',[['поезд','train'],['автобус','bus'],['лодка','boat']])],
odezhda:[gallery('hat','Где шапка?','шапка',[['пальто','coat'],['рубашка','shirt'],['шапка','hat']])],
pogoda:[gallery('rain','Идёт дождь.','Идёт дождь.',[['Солнечно.','sunny'],['Идёт дождь.','rainy'],['Ветрено.','windy']])],
vremya:[clock('1','Сейчас один час.',1),clock('3','Сейчас три часа.',3),clock('6','Сейчас шесть часов.',6)],
den:[{type:'sequence',prompt:'رتب بداية يوم آنيا: تستيقظ، تغتسل، تتناول الفطور.',answer:'Я просыпаюсь.|Я умываюсь.|Я завтракаю.',options:[['Я завтракаю.','have-breakfast'],['Я просыпаюсь.','wake-up'],['Я умываюсь.','wash']]}],
prazdnik:[count('12','Поставь двенадцать звёзд.',12),count('20','Поставь двадцать звёзд.',20)]};
