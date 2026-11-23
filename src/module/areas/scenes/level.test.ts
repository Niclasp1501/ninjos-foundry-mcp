/**
 * The colour read-back of a level: Foundry hands a ColorField back as a
 * Color, a subclass of Number, not as a number or a string.
 */
import { describe, expect, it } from 'vitest';
import { sameColor } from './level.js';

/** Stands in for Foundry's Color: `class Color extends Number`. */
class Color extends Number {}

describe('sameColor', () => {
  it('matches a Color object like the one Foundry initializes', () => {
    expect(sameColor(new Color(0x2b2620), '#2B2620')).toBe(true);
    expect(sameColor(new Color(0x000000), '#000000')).toBe(true);
    expect(sameColor(new Color(0x2b2620), '#000000')).toBe(false);
  });

  it('still matches plain numbers and strings', () => {
    expect(sameColor(0x2b2620, '#2b2620')).toBe(true);
    expect(sameColor('#2B2620', '#2b2620')).toBe(true);
    expect(sameColor(undefined, '#2b2620')).toBe(false);
  });
});
