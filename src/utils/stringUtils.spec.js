import { toTitleCase } from './stringUtils';

describe('toTitleCase', () => {
  test('converts lowercase string to title case', () => {
    expect(toTitleCase('jon snow')).toBe('Jon Snow');
  });

  test('converts uppercase string to title case', () => {
    expect(toTitleCase('JON SNOW')).toBe('Jon Snow');
  });

  test('handles mixed case string', () => {
    expect(toTitleCase('jOn SnOw')).toBe('Jon Snow');
  });

  test('returns non-string or empty string as is', () => {
    expect(toTitleCase('')).toBe('');
    expect(toTitleCase(null)).toBe(null);
    expect(toTitleCase(undefined)).toBe(undefined);
    expect(toTitleCase(123)).toBe(123);
  });
});
