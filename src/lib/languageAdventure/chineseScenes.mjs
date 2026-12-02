const count=(prompt,n)=>({type:'count',prompt,answer:String(n),limit:20});const gallery=(prompt,answer,options)=>({type:'gallery',prompt,answer,options});const clock=(prompt,n)=>({type:'clock',prompt,answer:String(n),options:[String(n),String(n%12+1),String((n+5)%12+1)]});
export const chineseScenes={
shuzi:[count('三颗星星',3),count('七颗星星',7),count('零颗星星',0),count('十颗星星',10)],
yanse:[{type:'paint',prompt:'红色的球',answer:'红色',options:['蓝色','红色','黄色','绿色']},{type:'paint',prompt:'蓝色的球',answer:'蓝色',options:['蓝色','红色','黄色','绿色']}],
shubao:[{type:'pack',prompt:'جهز حقيبة فيها كتاب وقلم وممحاة.',answer:['书','铅笔','橡皮'].sort().join('|'),options:['书','椅子','铅笔','橡皮','床']}],
weizhi:[{type:'position',prompt:'猫在桌子下面。',answer:'下面',options:['上面','下面','里面']},{type:'position',prompt:'球在桌子上面。',answer:'上面',options:['上面','下面','里面']}],
dongwu:[gallery('猫在哪里？','猫',[['兔子','rabbit'],['猫','cat'],['狗','dog']]),gallery('鱼在哪里？','鱼',[['鸟','bird'],['狗','dog'],['鱼','fish']])],
'safari-zh':[gallery('长颈鹿在哪里？','长颈鹿',[['狮子','lion'],['长颈鹿','giraffe'],['斑马','zebra']])],
shiwu:[{type:'pack',prompt:'جهز سلة فيها تفاح وموز.',answer:['苹果','香蕉'].sort().join('|'),options:['苹果','帽子','香蕉','铅笔']}],
chengshi:[gallery('图书馆在哪里？','图书馆',[['公园','park'],['图书馆','library'],['商店','shop']])],
jiaotong:[gallery('火车在哪里？','火车',[['火车','train'],['公共汽车','bus'],['船','boat']])],
yifu:[gallery('帽子在哪里？','帽子',[['外套','coat'],['衬衫','shirt'],['帽子','hat']])],
tianqi:[gallery('下雨','下雨',[['晴天','sunny'],['下雨','rainy'],['刮风','windy']])],
shijian:[clock('现在一点。',1),clock('现在三点。',3),clock('现在六点。',6)],
yitian:[{type:'sequence',prompt:'رتب بداية يوم لان: الاستيقاظ ثم غسل الوجه ثم الفطور.',answer:'我起床。|我洗脸。|我吃早饭。',options:[['我吃早饭。','have-breakfast'],['我起床。','wake-up'],['我洗脸。','wash']]}],
qingzhu:[count('十二颗星星',12),count('二十颗星星',20)]};
