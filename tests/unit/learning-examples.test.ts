import { describe, expect, it } from 'vitest';
import core from '../../src/data/topics/js-core-syntax';
import arrays from '../../src/data/topics/js-array-methods';
import strings from '../../src/data/topics/js-string-methods';
import objects from '../../src/data/topics/objects-destructuring';

describe('selected JavaScript quiz examples', () => {
  it('matches actual JavaScript coercion, null and logical operator results', () => {
    expect(core.questions[2].correctAnswer).toBe(typeof null);
    expect(core.questions[4].correctAnswer).toBe(String(Boolean('false')));
    expect(core.questions[9].correctAnswer).toBe([1, 2].length + '3');
    const and = (left: boolean, right: number) => left && right;
    expect(core.questions[19].correctAnswer).toBe(String(and(2 < 3, 0)));
  });

  it('matches concrete array and string method results', () => {
    expect(arrays.questions[1].correctAnswer).toBe(String([1, 2, 3].filter((n) => n > 1).length));
    expect(arrays.questions[2].correctAnswer).toBe(String([4, 7, 9].find((n) => n > 5)));
    expect(arrays.questions[6].correctAnswer).toBe(
      String([2, 3, 4].reduce((sum, n) => sum + n, 10)),
    );
    expect(strings.questions[2].correctAnswer).toBe('banana'.replace('a', 'o'));
    expect(strings.questions[3].correctAnswer).toBe('abcdef'.slice(-3));
    expect(strings.questions[7].correctAnswer).toBe(String('a,,b'.split(',').length));
  });

  it('matches object spread and serialization semantics', () => {
    const a = { n: 1 };
    const b = a;
    b.n = 2;
    expect(objects.questions[0].correctAnswer).toBe(String(a.n));
    expect(objects.questions[23].correctAnswer).toBe(JSON.stringify({ x: undefined, y: null }));
  });
});
