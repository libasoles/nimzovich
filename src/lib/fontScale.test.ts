import { describe, expect, it } from 'vitest';
import { DEFAULT_SCALE, SCALE_STEPS, parseScale, stepScale } from './fontScale';

describe('parseScale', () => {
  it('accepts a saved step', () => {
    expect(parseScale('125')).toBe(125);
  });

  it('falls back to the default without a usable value', () => {
    for (const raw of [null, undefined, '', 'abc', 'NaN', 'Infinity']) {
      expect(parseScale(raw)).toBe(DEFAULT_SCALE);
    }
  });

  it('clamps out-of-range values to the bounds', () => {
    expect(parseScale('10')).toBe(SCALE_STEPS[0]);
    expect(parseScale('900')).toBe(SCALE_STEPS[SCALE_STEPS.length - 1]);
  });

  it('snaps in-between values to the nearest step', () => {
    expect(parseScale('104')).toBe(100);
    expect(parseScale('118')).toBe(125);
  });
});

describe('stepScale', () => {
  it('moves to the next and previous step', () => {
    expect(stepScale(100, 1)).toBe(110);
    expect(stepScale(100, -1)).toBe(90);
  });

  it('stays put at the bounds', () => {
    expect(stepScale(150, 1)).toBe(150);
    expect(stepScale(90, -1)).toBe(90);
  });

  it('steps from an off-grid value as if snapped', () => {
    expect(stepScale(104, 1)).toBe(110);
  });
});
