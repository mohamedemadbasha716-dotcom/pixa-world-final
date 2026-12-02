export const italianRegions=['روما','فلورنسا','البندقية','نابولي','صقلية'];
const place=(name:string,it:string,url:string)=>({name,it});
export const italianPlaces=[
[place('الكولوسيوم','Colosseo',''),place('البانثيون','Pantheon',''),place('نافورة تريفي','Fontana di Trevi',''),place('قلعة سانت أنجلو','Castel Sant’Angelo',''),place('السلالم الإسبانية','Scalinata di Trinità dei Monti','')],
[place('كاتدرائية فلورنسا','Cattedrale di Santa Maria del Fiore',''),place('جسر بونتي فيكيو','Ponte Vecchio',''),place('قصر فيكيو','Palazzo Vecchio',''),place('أوفيتسي','Gallerie degli Uffizi',''),place('قصر بيتي','Palazzo Pitti','')],
[place('كنيسة سان ماركو','Basilica di San Marco',''),place('جسر ريالتو','Ponte di Rialto',''),place('قصر الدوجي','Palazzo Ducale',''),place('جسر التنهدات','Ponte dei Sospiri',''),place('كنيسة سالوتي','Santa Maria della Salute','')],
[place('قلعة البيضة','Castel dell’Ovo',''),place('قلعة نوفو','Castel Nuovo',''),place('ساحة بليبيشيتو','Piazza del Plebiscito',''),place('دير سانتا كيارا','Complesso di Santa Chiara',''),place('المتحف الأثري الوطني','Museo Archeologico Nazionale','')],
[place('وادي المعابد','Valle dei Templi',''),place('مسرح تاورمينا القديم','Teatro Antico di Taormina',''),place('كاتدرائية باليرمو','Cattedrale di Palermo',''),place('أورتيجيا في سرقوسة','Ortigia, Siracusa',''),place('كاتدرائية نوتو','Cattedrale di Noto','')]
];
export const italianPinPositions={desktop:Array.from({length:5},()=>[[22,27],[80,27],[50,46],[19,66],[80,66]]),mobile:Array.from({length:5},()=>[[23,26],[77,29],[50,45],[22,63],[77,64]])};
