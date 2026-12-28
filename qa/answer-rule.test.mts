import test from 'node:test';
import assert from 'node:assert/strict';
import {answersMatch,ANSWER_RULE_JS} from '../src/lib/adventure/answerRule.mjs';
import {planFor,initialState,acceptStage} from '../src/lib/adventure/plan';
import {isCorrect} from '../src/lib/englishAdventure/curriculum.server.js';

const rule = new Function('return (' + ANSWER_RULE_JS + ');')() as typeof answersMatch;

const CASES: Array<[string, string, boolean]> = [
  ['Hello!', 'hello', true],
  ['Hello!', 'HELLO', true],
  ['Hello!', ' Hello ', true],
  ['Hello!', 'hello!', true],
  ['Hello!', 'hallo', false],
  ['Hello!', 'hello there', false],
  ['What is your name?', 'what is your name', true],
  ['Hello, I am Ali.', 'hello i am ali', true],
  ['Hello, I am Ali.', 'hello ali i am', false],
];

test('the rule accepts lowercase, spacing and punctuation for English', () => {
  for (const [expected, answer, want] of CASES) {
    assert.equal(answersMatch({language: 'en', expected, answer}), want, `${expected} vs ${answer}`);
    assert.equal(rule({language: 'en', expected, answer}), want, `injected rule: ${expected} vs ${answer}`);
  }
});

test('the injected copy of the rule says the same thing as the module', () => {
  for (const [expected, answer] of CASES) {
    for (const language of ['en', 'ar', undefined]) {
      assert.equal(
        rule({language, expected, answer, caseLocale: 'en'}),
        answersMatch({language, expected, answer, caseLocale: 'en'}),
        `${language}: ${expected} vs ${answer}`,
      );
    }
  }
});

test('the plan accepts a lowercase answer on the writing stage', () => {
  const p: any = planFor('en', 'u1l1');
  const st: any = initialState(p);
  const stage = p.stages[0];
  for (const answer of ['hello', 'Hello', 'HELLO', 'hello!']) {
    const r: any = acceptStage(p, st, {taskId: stage.id, answer});
    assert.equal(r.correct, true, `${answer} on ${stage.id}`);
    assert.equal(r.advanced, true, `${answer} advanced`);
  }
  const wrong: any = acceptStage(p, st, {taskId: stage.id, answer: 'hallo'});
  assert.equal(wrong.correct, false);
});

test('the letters lesson grades English the same way, lowercase included', () => {
  assert.equal(isCorrect({answer: 'Hello!'} as any, 'hello'), true);
  assert.equal(isCorrect({answer: 'Hello!'} as any, 'Hello!'), true);
  assert.equal(isCorrect({answer: 'Hello!'} as any, 'hallo'), false);
});
