import { lessonAccess, type VerifiedActor, type ProgressRecord } from './access';
export type TaskAnswer = {id:string;answer:string|number;review?:boolean;listening?:boolean};
export type Attempt = {userId:string;lessonId:string;index:number;reviewScore:number;usedReading:boolean;complete:boolean};
export function beginAttempt(actor:VerifiedActor,lessonId:string,progress:ProgressRecord[]):Attempt {
  const access=lessonAccess(actor,lessonId,progress);
  if(!access.allowed)throw new Error(access.reason);
  return {userId:actor.id,lessonId,index:0,reviewScore:0,usedReading:false,complete:false};
}
export function acceptAnswer(actor:VerifiedActor,attempt:Attempt,tasks:ReadonlyArray<TaskAnswer>,taskId:string,answer:string|number,readingAlternative:boolean):Attempt {
  if(actor.id!==attempt.userId)throw new Error('forbidden');
  if(attempt.complete)throw new Error('attempt_complete');
  const task=tasks[attempt.index];
  if(!task||task.id!==taskId)throw new Error('out_of_sequence');
  // Compare what the child actually built with what the card says is right. Tiles drop
  // trailing punctuation when they are drawn, so a strict string compare rejected the
  // child's own correct sentence ("The elephant has a long trunk" vs "... trunk.") and
  // left an order card with no way past. Words, order, case and punctuation normalise.
  const skeleton=(x:string|number)=>String(x).normalize('NFC').replace(/[\u2019\u2018]/g,"'")
    .toLocaleLowerCase('en').replace(/[.,!?;:\u060C\u061B\u061F"'()\[\]\u2026-]/g,' ')
    .replace(/\s+/g,' ').trim();
  const correct=skeleton(answer)===skeleton(task.answer);
  if(!task.review&&!correct)return {...attempt};
  const index=attempt.index+1;
  const reviewScore=attempt.reviewScore+(task.review&&correct&&!(task.listening&&readingAlternative)?1:0);
  const final=index===tasks.length;
  const reviewCount=tasks.filter(t=>t.review).length;
  const required=Math.ceil(reviewCount*.8);
  return {...attempt,index,reviewScore,usedReading:attempt.usedReading||readingAlternative,complete:final&&(reviewCount===0||reviewScore>=required)};
}
