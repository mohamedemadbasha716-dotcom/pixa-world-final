import 'server-only';
/** Grade 6's map: «أرض الكنوز», the ministry's Grade 6 English book, twelve units.
 *
 * The twelve lessons are the book's own units, and they live in curriculum.server.js;
 * this object is the map's identity - its name, its description, and the id of the last
 * unit, which the player uses as the closing station. It carries no lesson content of
 * its own, so nothing here can drift from the book.
 */
export const mapSix={
 id:'treasure-land',
 name:'أرض الكنوز',
 en:'The Land of Treasures',
 description:'تسافر في أرض فيها كنوز مصر ومخترعاتها، وتستخدم اللي اتعلمته في قراءة ومحادثة وكتابة.',
 lessons:[
  {id:'g6u1l1',name:'أماكن جميلة في مصر'},
  {id:'g6u2l1',name:'طبيعتنا'},
  {id:'g6u3l1',name:'بُناة المجتمع'},
  {id:'g6u4l1',name:'الموارد حوالينا'},
  {id:'g6u5l1',name:'صُنع في مصر'},
  {id:'g6u6l1',name:'منقذو المياه'},
  {id:'g6u7l1',name:'نحتفل بالإبداع'},
  {id:'g6u8l1',name:'اختراعات رائعة'},
  {id:'g6u9l1',name:'كنوز مصر المخفية'},
  {id:'g6u10l1',name:'مصر بتتحرك'},
  {id:'g6u11l1',name:'مواصلات آمنة وذكية'},
  {id:'g6u12l1',name:'المكتبة اللي الزمن نسيها'},
 ]};
