import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { QUIZ_QUESTIONS } from '../quizQuestions.ts';

describe('QUIZ_QUESTIONS', () => {
  it('contains at least 30 unique questions', () => {
    assert.ok(QUIZ_QUESTIONS.length >= 30);
    const ids = new Set(QUIZ_QUESTIONS.map((q) => q.id));
    assert.equal(ids.size, QUIZ_QUESTIONS.length);
  });

  it('every question has 4 options, valid correctIndex, and explanation', () => {
    for (const q of QUIZ_QUESTIONS) {
      assert.ok(q.question.trim().length > 0, `Empty question for ${q.id}`);
      assert.equal(q.options.length, 4, `Expected 4 options for ${q.id}`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex <= 3,
        `Invalid correctIndex for ${q.id}`
      );
      assert.ok(q.explanation.trim().length > 0, `Empty explanation for ${q.id}`);
    }
  });
});
