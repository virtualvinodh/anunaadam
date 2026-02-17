import { describe, it, expect } from 'vitest';
import { tamilToLatin, ipa, broad } from '../src/index';

describe('Anunaadam Logic Parity', () => {
  const testCases = [
    {
      source: "அனுநாதம்",
      latin: "aVunAtam",
      narrow: "ˀʌn̺ɨn̺ɑːðʌm",
      broad: "ənʉnɑːd̪əm"
    },
    {
      source: "தமிழ்",
      latin: "tamiZ",
      narrow: "t̪ʌmɪ˞ɻ",
      broad: "t̪əmɪɻ"
    }
  ];

  it('should match transliteration parity', () => {
    testCases.forEach(({ source, latin }) => {
      expect(tamilToLatin(source)).toBe(latin);
    });
  });

  it('should match narrow IPA parity', () => {
    testCases.forEach(({ latin, narrow }) => {
      expect(ipa(latin).text).toBe(narrow);
    });
  });

  it('should match broad IPA parity', () => {
    testCases.forEach(({ latin, broad: broadExpected }) => {
      const narrowResult = ipa(latin);
      expect(broad(narrowResult).text).toBe(broadExpected);
    });
  });
});
