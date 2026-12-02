const count=(prompt,n)=>({type:'count',prompt,answer:String(n),limit:20});const gallery=(prompt,answer,options)=>({type:'gallery',prompt,answer,options});const clock=(prompt,n)=>({type:'clock',prompt,answer:String(n),options:[String(n),String(n%12+1),String((n+5)%12+1)]});
export const japaneseScenes={
kazu:[count('さん',3),count('なな',7),count('ゼロ',0),count('じゅう',10)],
iro:[{type:'paint',prompt:'赤いボール',answer:'赤',options:['青','赤','黄色','緑']},{type:'paint',prompt:'青いボール',answer:'青',options:['青','赤','黄色','緑']}],
gakko:[{type:'pack',prompt:'جهز حقيبة فيها كتاب وقلم وممحاة.',answer:['本','鉛筆','消しゴム'].sort().join('|'),options:['本','椅子','鉛筆','消しゴム','ベッド']}],
basho:[{type:'position',prompt:'猫は机の下にいます。',answer:'下',options:['上','下','中']},{type:'position',prompt:'ボールは机の上にあります。',answer:'上',options:['上','下','中']}],
dobutsu:[gallery('猫はどれですか。','猫',[['うさぎ','rabbit'],['猫','cat'],['犬','dog']]),gallery('魚はどれですか。','魚',[['鳥','bird'],['犬','dog'],['魚','fish']])],
'safari-ja':[gallery('キリンはどれですか。','キリン',[['ライオン','lion'],['キリン','giraffe'],['シマウマ','zebra']])],
tabemono:[{type:'pack',prompt:'جهز سلة فيها تفاح وموز.',answer:['りんご','バナナ'].sort().join('|'),options:['りんご','帽子','バナナ','鉛筆']}],
machi:[gallery('図書館はどれですか。','図書館',[['公園','park'],['図書館','library'],['店','shop']])],
norimono:[gallery('電車はどれですか。','電車',[['電車','train'],['バス','bus'],['船','boat']])],
fuku:[gallery('帽子はどれですか。','帽子',[['コート','coat'],['シャツ','shirt'],['帽子','hat']])],
tenki:[gallery('雨','雨',[['晴れ','sunny'],['雨','rainy'],['風','windy']])],
jikan:[clock('一時',1),clock('三時',3),clock('六時',6)],
ichinichi:[{type:'sequence',prompt:'رتب بداية يوم هيكاري: الاستيقاظ ثم غسل الوجه ثم الفطور.',answer:'起きます|顔を洗います|朝ご飯を食べます',options:[['朝ご飯を食べます','have-breakfast'],['起きます','wake-up'],['顔を洗います','wash']]}],
matsuri:[count('じゅうに',12),count('にじゅう',20)]};
