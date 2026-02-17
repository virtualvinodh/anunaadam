export interface Rule {
  id: string;
  description: string;
  type: 'narrow' | 'broad' | 'transliteration';
}

export interface AppliedRule {
  ruleId: string;
  segment: string;
}

export interface IPASegment {
  text: string;
  isModified: boolean;
  ruleId?: string;
}

export interface TranscriptionResult {
  text: string;
  segments: IPASegment[];
  appliedRules: AppliedRule[];
}

export interface WordTranscription {
  original: string;
  latin: string;
  narrow: TranscriptionResult;
  broad: TranscriptionResult;
}

export const RULES: Record<string, Rule> = {
  // Transliteration rules
  'TAM2LAT': { id: 'TAM2LAT', description: 'Tamil to Latin transliteration', type: 'transliteration' },

  // IPA rules
  'DIPTHONG_AI': { id: 'DIPTHONG_AI', description: '5.3.3.1 ii ai -> ay', type: 'narrow' },
  'DIPTHONG_AU': { id: 'DIPTHONG_AU', description: 'au -> av', type: 'narrow' },
  'GRANTHA_J': { id: 'GRANTHA_J', description: 'j -> dʒ', type: 'narrow' },
  'GRANTHA_H': { id: 'GRANTHA_H', description: 'h -> ɦ', type: 'narrow' },
  'GRANTHA_S': { id: 'GRANTHA_S', description: 'S -> ʂ', type: 'narrow' },
  'GRANTHA_SRI': { id: 'GRANTHA_SRI', description: 'srI -> ʂrI', type: 'narrow' },

  'VALLINAM_P_FRICATIVE': { id: 'VALLINAM_P_FRICATIVE', description: '5.3.1.6 iii Voiced Bilabial Fricative (intervocalic p -> β)', type: 'narrow' },
  'VALLINAM_P_VOICED': { id: 'VALLINAM_P_VOICED', description: '5.3.1.6 ii Voiced bilabial plosive (post-nasal p -> b)', type: 'narrow' },

  'VALLINAM_T_FRICATIVE': { id: 'VALLINAM_T_FRICATIVE', description: '5.3.1.5 iii Voiced dental Fricative (intervocalic t -> ð)', type: 'narrow' },
  'VALLINAM_T_VOICED': { id: 'VALLINAM_T_VOICED', description: '5.3.1.5 ii Voiced dental plosive (post-nasal t -> d̪)', type: 'narrow' },
  'VALLINAM_T_DENTAL': { id: 'VALLINAM_T_DENTAL', description: '5.3.1.5 i Voiceless dental plosive (t -> t̪)', type: 'narrow' },

  'VALLINAM_RR_STOP': { id: 'VALLINAM_RR_STOP', description: '5.3.1.4 ii & iii XX -> t̺t̺ʳ', type: 'narrow' },
  'VALLINAM_R_STOP': { id: 'VALLINAM_R_STOP', description: '5.3.1.4 iii X -> d̺ʳ (after V)', type: 'narrow' },

  'VALLINAM_TT_FLAP': { id: 'VALLINAM_TT_FLAP', description: '5.3.1.3 iii Retroflex Flap (intervocalic T -> ɽ)', type: 'narrow' },
  'VALLINAM_TT_VOICED': { id: 'VALLINAM_TT_VOICED', description: '5.3.1.3 ii Voiced Retroflex Plosive (post-nasal T -> ɖ)', type: 'narrow' },
  'VALLINAM_TT_IPA': { id: 'VALLINAM_TT_IPA', description: '5.3.1.3 i Voiceless Retroflex Plosive (T -> ʈ)', type: 'narrow' },

  'VALLINAM_C_FRICATIVE': { id: 'VALLINAM_C_FRICATIVE', description: '5.3.1.2 iii voiceless alveolar fricatives (c -> s)', type: 'narrow' },
  'VALLINAM_C_VOICED': { id: 'VALLINAM_C_VOICED', description: '5.3.1.2 ii Voiced Post Alveolar affricate (post-nasal c -> dʒ)', type: 'narrow' },
  'VALLINAM_C_IPA': { id: 'VALLINAM_C_IPA', description: '5.3.1.2 i Voicless Post Alveolar Affricate (c -> tʃ)', type: 'narrow' },

  'VALLINAM_K_PALATALIZED_NASAL': { id: 'VALLINAM_K_PALATALIZED_NASAL', description: '5.3.2.1 ii Palatized Velar Nasal (Gk -> ŋʲgʲ)', type: 'narrow' },
  'VALLINAM_K_VELAR_NASAL': { id: 'VALLINAM_K_VELAR_NASAL', description: '5.3.2.1 Velar Nasal (Gk -> ŋg)', type: 'narrow' },
  'VALLINAM_K_PALATAL_FRICATIVE': { id: 'VALLINAM_K_PALATAL_FRICATIVE', description: '5.3.1.1 viii voiceless palatal fricative (intervocalic k -> ç)', type: 'narrow' },
  'VALLINAM_K_VOICED_VELAR_FRICATIVE': { id: 'VALLINAM_K_VOICED_VELAR_FRICATIVE', description: '5.3.1.1 vii Voiced Velar Fricative (post-r k -> ɣ)', type: 'narrow' },
  'VALLINAM_K_VOICELESS_VELAR_FRICATIVE': { id: 'VALLINAM_K_VOICELESS_VELAR_FRICATIVE', description: '5.3.1.1 vi Voiceless Velar Fricative (intervocalic k -> x)', type: 'narrow' },
  'VALLINAM_K_YKK': { id: 'VALLINAM_K_YKK', description: '5.3.1.1 v ykk -> jcc', type: 'narrow' },
  'VALLINAM_K_PALATALIZED_PLOSIVE': { id: 'VALLINAM_K_PALATALIZED_PLOSIVE', description: '5.3.1.1 iv Voiced Palatized Velar Plosive', type: 'narrow' },
  'VALLINAM_K_VOICED': { id: 'VALLINAM_K_VOICED', description: '5.3.1.1 iii voiced velar plosive', type: 'narrow' },
  'VALLINAM_K_PALATALIZED_VOICELESS': { id: 'VALLINAM_K_PALATALIZED_VOICELESS', description: '5.3.1.1 ii Voiceless palatized velar plosive', type: 'narrow' },

  'IDAIYINAM_Z': { id: 'IDAIYINAM_Z', description: '5.3.3.6 Retroflex Approximant (Z -> ɻ)', type: 'narrow' },
  'IDAIYINAM_L_EJECTIVE': { id: 'IDAIYINAM_L_EJECTIVE', description: '5.3.3.5 i Lateral Approximant - Ejective (L -> ɭʼ)', type: 'narrow' },
  'IDAIYINAM_L': { id: 'IDAIYINAM_L', description: '5.3.3.5 ii Lateral Approximant (L -> ɭ)', type: 'narrow' },
  'IDAIYINAM_R_TAP': { id: 'IDAIYINAM_R_TAP', description: '5.3.3.3 i Alveolar Tap (r/X -> ɾ)', type: 'narrow' },
  'IDAIYINAM_X_TRILL': { id: 'IDAIYINAM_X_TRILL', description: '5.3.3.3 ii Trill (X -> r)', type: 'narrow' },
  'IDAIYINAM_V_APPROXIMANT': { id: 'IDAIYINAM_V_APPROXIMANT', description: '5.3.3.2 ii labio-dental approximant (v -> ʋ)', type: 'narrow' },
  'IDAIYINAM_VV': { id: 'IDAIYINAM_VV', description: '5.3.3.2 i vv -> ʊ̯ʋ', type: 'narrow' },
  'IDAIYINAM_YY': { id: 'IDAIYINAM_YY', description: '5.3.3.1 i yy -> jɪ̯', type: 'narrow' },
  'IDAIYINAM_Y': { id: 'IDAIYINAM_Y', description: '5.3.3.1 i y -> ɪ̯', type: 'narrow' },

  'MELLINAM_N_ALVEOLAR': { id: 'MELLINAM_N_ALVEOLAR', description: '5.3.2.4 Alveolar Nasal (V/n -> n̺)', type: 'narrow' },
  'MELLINAM_N_DENTAL': { id: 'MELLINAM_N_DENTAL', description: '5.3.2.5 Dental Nasal (n̺d̪ -> n̪d̪)', type: 'narrow' },
  'MELLINAM_NN_EJECTIVE': { id: 'MELLINAM_NN_EJECTIVE', description: '5.3.2.3 ii Retroflex Nasal Ejective (N -> ɳʼ)', type: 'narrow' },
  'MELLINAM_NN': { id: 'MELLINAM_NN', description: '5.3.2.3 Retroflex Nasal (N -> ɳ)', type: 'narrow' },
  'MELLINAM_NJ': { id: 'MELLINAM_NJ', description: '5.3.2.3 Palatal Nasal (J -> ɲ)', type: 'narrow' },
  'MELLINAM_NGG_PALATALIZED': { id: 'MELLINAM_NGG_PALATALIZED', description: 'GG -> ŋʲŋʲ', type: 'narrow' },
  'MELLINAM_NGG': { id: 'MELLINAM_NGG', description: 'GG -> ŋŋ', type: 'narrow' },
  'MELLINAM_NG': { id: 'MELLINAM_NG', description: 'G -> ŋ', type: 'narrow' },

  'UYIR_HIATUS': { id: 'UYIR_HIATUS', description: 'Vowel Hiatus', type: 'narrow' },
  'UYIR_LONG_O_FINAL': { id: 'UYIR_LONG_O_FINAL', description: '5.2.5.2 v Long o final', type: 'narrow' },
  'UYIR_LONG_O_INITIAL': { id: 'UYIR_LONG_O_INITIAL', description: '5.2.5.2 iii Long o initial', type: 'narrow' },
  'UYIR_LONG_O': { id: 'UYIR_LONG_O', description: '5.2.5.2 i Long o', type: 'narrow' },
  'UYIR_SHORT_O_INITIAL': { id: 'UYIR_SHORT_O_INITIAL', description: '5.2.5.1 iii Short o initial', type: 'narrow' },
  'UYIR_SHORT_O': { id: 'UYIR_SHORT_O', description: '5.2.5.1 i Short o', type: 'narrow' },
  'UYIR_RETROFLEX_SYMBOL': { id: 'UYIR_RETROFLEX_SYMBOL', description: 'Retroflex symbol for vowels', type: 'narrow' },
  'UYIR_LONG_E_FINAL': { id: 'UYIR_LONG_E_FINAL', description: '5.2.4.2 v Long e final', type: 'narrow' },
  'UYIR_LONG_E_INITIAL': { id: 'UYIR_LONG_E_INITIAL', description: '5.2.4.2 iii Long e initial', type: 'narrow' },
  'UYIR_LONG_E': { id: 'UYIR_LONG_E', description: '5.2.5.2 i Long e', type: 'narrow' },
  'UYIR_SHORT_E_INITIAL': { id: 'UYIR_SHORT_E_INITIAL', description: '5.2.4.1 iii Short e initial', type: 'narrow' },
  'UYIR_SHORT_E': { id: 'UYIR_SHORT_E', description: '5.2.5.4 i Short e', type: 'narrow' },
  'UYIR_SHORT_U_REDUCED': { id: 'UYIR_SHORT_U_REDUCED', description: '5.2.3.1 v Short u reduced', type: 'narrow' },
  'UYIR_SHORT_U_INITIAL': { id: 'UYIR_SHORT_U_INITIAL', description: '5.2.3.1 iii Short u initial', type: 'narrow' },
  'UYIR_SHORT_U_BVM': { id: 'UYIR_SHORT_U_BVM', description: '5.2.3.1 Vii Short u after b,v,p,m', type: 'narrow' },
  'UYIR_SHORT_U_FINAL': { id: 'UYIR_SHORT_U_FINAL', description: '5.2.3.1 v Short u final', type: 'narrow' },
  'UYIR_SHORT_U_MEDIAL': { id: 'UYIR_SHORT_U_MEDIAL', description: '5.2.5.2 i Short u medial', type: 'narrow' },
  'UYIR_LONG_U_FINAL': { id: 'UYIR_LONG_U_FINAL', description: '5.2.3.2 v Long u final', type: 'narrow' },
  'UYIR_LONG_U_INITIAL': { id: 'UYIR_LONG_U_INITIAL', description: '5.2.3.2 iii Long u initial', type: 'narrow' },
  'UYIR_LONG_U': { id: 'UYIR_LONG_U', description: '5.2.3.2 i Long u', type: 'narrow' },
  'UYIR_SHORT_I_FINAL': { id: 'UYIR_SHORT_I_FINAL', description: '5.2.2.1 iii Short i final', type: 'narrow' },
  'UYIR_SHORT_I_INITIAL': { id: 'UYIR_SHORT_I_INITIAL', description: '5.2.4.2 iii Short i initial', type: 'narrow' },
  'UYIR_SHORT_I': { id: 'UYIR_SHORT_I', description: '5.2.5.2 i Short i', type: 'narrow' },
  'UYIR_LONG_I_FINAL': { id: 'UYIR_LONG_I_FINAL', description: '5.2.2.2 v Long i final', type: 'narrow' },
  'UYIR_LONG_I_INITIAL': { id: 'UYIR_LONG_I_INITIAL', description: '5.2.2.2 iii Long i initial', type: 'narrow' },
  'UYIR_LONG_I': { id: 'UYIR_LONG_I', description: '5.2.2.2 i Long i', type: 'narrow' },
  'UYIR_LONG_A_INITIAL': { id: 'UYIR_LONG_A_INITIAL', description: '5.2.1.2 iii Long A initial', type: 'narrow' },
  'UYIR_LONG_A': { id: 'UYIR_LONG_A', description: '5.2.1.2 i Long A', type: 'narrow' },
  'UYIR_SHORT_A_INITIAL': { id: 'UYIR_SHORT_A_INITIAL', description: '5.2.1.1 vi Short a initial', type: 'narrow' },
  'UYIR_SHORT_A': { id: 'UYIR_SHORT_A', description: '5.2.1.1 i Short a', type: 'narrow' },
  'UYIR_SHORT_A_FINAL': { id: 'UYIR_SHORT_A_FINAL', description: '5.2.1.1 iii Short a final', type: 'narrow' },

  'AYTHAM_X': { id: 'AYTHAM_X', description: 'Aytham K -> x', type: 'narrow' },
  'AYTHAM_DENTAL': { id: 'AYTHAM_DENTAL', description: 'xt̪ -> xð', type: 'narrow' },
  'AYTHAM_VELAR': { id: 'AYTHAM_VELAR', description: 'xk -> xx', type: 'narrow' },

  'FIX_VP': { id: 'FIX_VP', description: 'Fixing βp -> pp', type: 'narrow' },
  'FIX_V_FINAL': { id: 'FIX_V_FINAL', description: 'Fixing β -> p at word end', type: 'narrow' },
  'FIX_CS': { id: 'FIX_CS', description: 'Fixing ac samayam -> ac camayam', type: 'narrow' },

  // Broad rules
  'BROAD_REMOVE_DIACRITICS': { id: 'BROAD_REMOVE_DIACRITICS', description: 'Remove narrow diacritics', type: 'broad' },
  'BROAD_U_TO_UU': { id: 'BROAD_U_TO_UU', description: 'ɨ -> ʉ', type: 'broad' },
  'BROAD_CONSONANT_PLOSIVE': { id: 'BROAD_CONSONANT_PLOSIVE', description: 'Convert fricatives to plosives', type: 'broad' },
  'BROAD_A_TO_SCHWA': { id: 'BROAD_A_TO_SCHWA', description: 'ʌ -> ə', type: 'broad' },
};

const TAM_ENG_MAP: Record<string, string> = {
  'அ': '_a', 'ஆ': '_A', 'இ': '_i', 'ஈ': '_I', 'உ': '_u', 'ஊ': '_U', 'எ': '_E', 'ஏ': '_e', 'ஐ': '_Y', 'ஒ': '_O', 'ஓ': '_o', 'ஔ': '_W',
  'க': 'k', 'ங': 'G', 'ச': 'c', 'ஜ': 'j', 'ஞ': 'J', 'ட': 'T', 'ண': 'N', 'த': 't', 'ந': 'n', 'ன': 'V', 'ப': 'p', 'ம': 'm', 'ய': 'y', 'ர': 'r', 'ற': 'X', 'ல': 'l', 'ள': 'L', 'ழ': 'Z', 'வ': 'v', 'ஶ': 'F', 'ஷ': 'S', 'ஸ': 's', 'ஹ': 'h',
  'ா': 'A', 'ி': 'i', 'ீ': 'I', 'ு': 'u', 'ூ': 'U', 'ெ': 'E', 'ே': 'e', 'ை': 'Y', 'ொ': 'O', 'ோ' : 'o', 'ௌ': 'W', '்': 'F', 'ஃ': 'K'
};

export function tamilToLatin(text: string): string {
  let result = text;
  for (const [key, value] of Object.entries(TAM_ENG_MAP)) {
    result = result.split(key).join(value);
  }
  result = result.replace(/([kGcJTNtnpmyrlvZLXVjSsh])F/g, '_$1');
  result = result.replace(/(?<!_)([kGcJTNtnpmyrlvZLXVjSsh])(?![aAiIuUeEoOYW])/g, '$1a');
  result = result.replace(/(_[kGcJTNtnpmyrlvZLXVjSsh])(_[aAiIuUeEoOYW])/g, '$1_$2');
  result = result.split('_').join('');
  result = result.split('Y').join('ai');
  result = result.split('W').join('au');
  return result;
}

export interface Options {
  enabledRules?: string[];
}

export function ipa(text: string, options: Options = {}): TranscriptionResult {
  let t = " " + text + " ";
  const appliedRules: Set<string> = new Set();

  const apply = (regex: RegExp | string, replacement: string, ruleId: string) => {
    if (options.enabledRules && !options.enabledRules.includes(ruleId)) return;

    if (typeof regex === 'string') {
        if (t.includes(regex)) {
             t = t.split(regex).join(replacement);
             appliedRules.add(ruleId);
        }
    } else {
        if (t.match(regex)) {
             t = t.replace(regex, replacement);
             appliedRules.add(ruleId);
        }
    }
  };

  // Punctuation
  t = t.replace(/([\;\,\.\!\?\"\'\"\(\)])/g, " $1 ");

  apply("ai", "ay", 'DIPTHONG_AI');
  apply("au", "av", 'DIPTHONG_AU');
  apply("j", "dʒ", 'GRANTHA_J');
  apply("h", "ɦ", 'GRANTHA_H');
  apply("S", "ʂ", 'GRANTHA_S');
  apply("srI", "ʂrI", 'GRANTHA_SRI');

  apply(/(?<=[aAiIuUeEoO])p(?=[aAiIuUeEoO])/g, "β", 'VALLINAM_P_FRICATIVE');
  apply(/(?<=[yrlvZL])p/g, "β", 'VALLINAM_P_FRICATIVE');
  apply(/(?<=[GJnVmN])p/g, "b", 'VALLINAM_P_VOICED');

  apply(/(?<=[aAiIuUeEoOyrlvZL])t(?=[aAiIuUeEoO])/g, "ð", 'VALLINAM_T_FRICATIVE');
  apply(/(?<=[nV])t/g, "d̪", 'VALLINAM_T_VOICED');
  apply(/t/g, "t̪", 'VALLINAM_T_DENTAL');

  apply(/XX/g, "t̺t̺ʳ", 'VALLINAM_RR_STOP');
  apply(/(?<=V)X/g, "d̺ʳ", 'VALLINAM_R_STOP');

  apply(/(?<=[aAiIuUeEoO])T(?=[aAiIuUeEoO])/g, "ɽ", 'VALLINAM_TT_FLAP');
  apply(/(?<=[N])T/g, "ɖ", 'VALLINAM_TT_VOICED');
  apply(/T/g, "ʈ", 'VALLINAM_TT_IPA');

  apply(/(?<=[aAiIuUeEoOl])c(?=[aAiIuUeEoO])/g, "s", 'VALLINAM_C_FRICATIVE');
  apply(/(\s)c/g, "$1s", 'VALLINAM_C_FRICATIVE');
  apply(/(V)c/g, "$1s", 'VALLINAM_C_FRICATIVE');
  apply(/(?<=[J])c/g, "dʒ", 'VALLINAM_C_VOICED');
  apply(/c/g, "tʃ", 'VALLINAM_C_IPA');

  apply(/Gk(?=[iI])/g, "ŋʲgʲ", 'VALLINAM_K_PALATALIZED_NASAL');
  apply(/Gk/g, "ŋg", 'VALLINAM_K_VELAR_NASAL');
  apply(/(?<=[aAiIuUeEoO])k(?=[iI])/g, "ç", 'VALLINAM_K_PALATAL_FRICATIVE');
  apply(/(?<=r)k(?=[aAuUeEoO])/g, "ɣ", 'VALLINAM_K_VOICED_VELAR_FRICATIVE');
  apply(/(?<=[aAiIuUeEoO])k(?=[aAuUeEoO])/g, "x", 'VALLINAM_K_VOICELESS_VELAR_FRICATIVE');
  apply(/(?<=[ylvZL])k(?=[aAuUeEoO])/g, "x", 'VALLINAM_K_VOICELESS_VELAR_FRICATIVE');
  apply(/ykk/g, "jcc", 'VALLINAM_K_YKK');
  apply(/jkk/g, "jcc", 'VALLINAM_K_YKK');
  apply(/(?<=[rylvZLGVNaAiIuUeEoO])k(?=[iI])/g, "gʲ", 'VALLINAM_K_PALATALIZED_PLOSIVE');
  apply(/(?<=[NVmn])k(?=[aAuUeEoO])/g, "g", 'VALLINAM_K_VOICED');
  apply(/(?<=k)k(?=[iI])/g, "kʲ", 'VALLINAM_K_PALATALIZED_VOICELESS');

  apply(/Z/g, "ɻ", 'IDAIYINAM_Z');
  apply(/(?<=[aAiIuUeEoO])L(?=[aAiIuUeEoO])/g, "ɭʼ", 'IDAIYINAM_L_EJECTIVE');
  apply(/L/g, "ɭ", 'IDAIYINAM_L');
  apply(/(?<=[aAiIuUeEoO])[rX](?=[aAiIuUeEoO])/g, "ɾ", 'IDAIYINAM_R_TAP');
  apply(/X(?!=[aAiIuUeEoO])/g, "r", 'IDAIYINAM_X_TRILL');
  apply(/(?<=[aAiIuUeEoO])v(?=[aAiIuUeEoO])/g, "ʋ", 'IDAIYINAM_V_APPROXIMANT');
  apply(/(\s)v(?=[aAiIuUeEoO])/g, "$1ʋ", 'IDAIYINAM_V_APPROXIMANT');
  apply(/vv/g, "ʊ̯ʋ", 'IDAIYINAM_VV');
  apply(/v/g, "ʋ", 'IDAIYINAM_V_APPROXIMANT');
  apply(/yy/g, "jɪ̯", 'IDAIYINAM_YY');
  apply(/y/g, "ɪ̯", 'IDAIYINAM_Y');

  apply(/[Vn]/g, "n̺", 'MELLINAM_N_ALVEOLAR');
  apply(/n̺d̪/g, "n̪d̪", 'MELLINAM_N_DENTAL');
  apply(/(?<=[aAiIuUeEoO])N(?=[aAiIuUeEoO])/g, "ɳʼ", 'MELLINAM_NN_EJECTIVE');
  apply(/N/g, "ɳ", 'MELLINAM_NN');
  apply(/J/g, "ɲ", 'MELLINAM_NJ');
  apply(/GG(?=[iI])/g, "ŋʲŋʲ", 'MELLINAM_NGG_PALATALIZED');
  apply(/GG/g, "ŋŋ", 'MELLINAM_NGG');
  apply(/G/g, "ŋ", 'MELLINAM_NG');

  apply(/([aAiIuUeEoO])([aAiIuUeEoO])/g, "$1_$2", 'UYIR_HIATUS');

  apply(/o(\s)/g, "o·$1", 'UYIR_LONG_O_FINAL');
  apply(/(\s)o(?!·)/g, "$1ʷoː", 'UYIR_LONG_O_INITIAL');
  apply(/_o(?!·)/g, "ʷoː", 'UYIR_LONG_O_INITIAL');
  apply(/(?<![aAiIuUeEoOː·])o(?![ː·])/g, "oː", 'UYIR_LONG_O');

  apply(/(\s)O(?!·)/g, "$1ʷo̞", 'UYIR_SHORT_O_INITIAL');
  apply(/_O(?!·)/g, "ʷo̞", 'UYIR_SHORT_O_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞])O(?![ː·])/g, "o̞", 'UYIR_SHORT_O');

  const retroflex = ["ɽ", "ɖ", "ʈ", "ɳ", "ɭ", "ɻ"];
  for (const rf of retroflex) {
    apply(new RegExp(`̞(?=${rf})`, 'g'), "̞˞", 'UYIR_RETROFLEX_SYMBOL');
  }

  apply(/e(\s)/g, "e·$1", 'UYIR_LONG_E_FINAL');
  apply(/(\s)e(?!·)/g, "$1ʲeː", 'UYIR_LONG_E_INITIAL');
  apply(/_e(?!·)/g, "ʲeː", 'UYIR_LONG_E_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞])e(?![ː·])/g, "eː", 'UYIR_LONG_E');

  apply(/(\s)E(?!·)/g, "$1ʲɛ̝", 'UYIR_SHORT_E_INITIAL');
  apply(/_E(?!·)/g, "ʲɛ̝", 'UYIR_SHORT_E_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞̝])E(?![ː·])/g, "ɛ̝", 'UYIR_SHORT_E');

  for (const rf of retroflex) {
    apply(new RegExp(`̝(?=${rf})`, 'g'), "̝˞", 'UYIR_RETROFLEX_SYMBOL');
  }

  apply(/(?<!u)(\S)(?<![bʋpmβ])u/g, "$1ɨ", 'UYIR_SHORT_U_REDUCED');
  apply(/(\s)u(?!·)/g, "$1ʷʊ", 'UYIR_SHORT_U_INITIAL');
  apply(/_u(?!·)/g, "ʷʊ", 'UYIR_SHORT_U_INITIAL');
  apply(/(?<!u\S)([bʋpmβ])u/g, "$1ʉ̩", 'UYIR_SHORT_U_BVM');
  apply(/([bʋpβm])u/g, "$1ʉ̩", 'UYIR_SHORT_U_BVM');
  apply(/(?<![bʋpβm])u(\s)/g, "ɨ$1", 'UYIR_SHORT_U_FINAL');
  apply(/(\s)(\S)(ɨ|ʉ̩)/g, "$1$2ʊ", 'UYIR_SHORT_U_MEDIAL');
  apply(/(U)(\S{1,2})ɨ/g, "$1$2ʊ", 'UYIR_SHORT_U_MEDIAL');
  apply(/(ʊ)(\S{1,2})ɨ/g, "$1$2ʊ", 'UYIR_SHORT_U_MEDIAL');
  apply(/(ʊ)(\S{1,2})ʉ̩/g, "$1$2ʊ", 'UYIR_SHORT_U_MEDIAL');
  apply(/(?<![bʋβpm])ʊ(\s)/g, "ɨ$1", 'UYIR_SHORT_U_FINAL');
  apply(/(?<=[bʋβpm])ʊ(\s)/g, "ʉ̩$1", 'UYIR_SHORT_U_FINAL');

  for (const rf of retroflex) {
    apply(new RegExp(`ʊ(?=${rf})`, 'g'), "ʊ˞", 'UYIR_RETROFLEX_SYMBOL');
    apply(new RegExp(`ʉ̩(?=${rf})`, 'g'), "ʉ̩˞", 'UYIR_RETROFLEX_SYMBOL');
    apply(new RegExp(`ɨ(?=${rf})`, 'g'), "ɨ˞", 'UYIR_RETROFLEX_SYMBOL');
  }

  apply(/U(\s)/g, "u·$1", 'UYIR_LONG_U_FINAL');
  apply(/(\s)U(?!·)/g, "$1ʷuː", 'UYIR_LONG_U_INITIAL');
  apply(/_U(?!·)/g, "ʷuː", 'UYIR_LONG_U_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞̝])U(?![ː·])/g, "uː", 'UYIR_LONG_U');

  apply(/i(\s)/g, "ɪ·$1", 'UYIR_SHORT_I_FINAL');
  apply(/(\s)i(?!·)/g, "$1ʲɪ", 'UYIR_SHORT_I_INITIAL');
  apply(/_i(?!·)/g, "ʲɪ", 'UYIR_SHORT_I_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞̝])i(?![ː·])/g, "ɪ", 'UYIR_SHORT_I');
  for (const rf of retroflex) {
    apply(new RegExp(`ɪ(?=${rf})`, 'g'), "ɪ˞", 'UYIR_RETROFLEX_SYMBOL');
  }

  apply(/I(\s)/g, "i·$1", 'UYIR_LONG_I_FINAL');
  apply(/(\s)I(?!·)/g, "$1ʲiː", 'UYIR_LONG_I_INITIAL');
  apply(/_I(?!·)/g, "ʲiː", 'UYIR_LONG_I_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞̝])I(?![ː·])/g, "iː", 'UYIR_LONG_I');

  apply(/(\s)A(?!·)/g, "$1ˀɑː", 'UYIR_LONG_A_INITIAL');
  apply(/_A(?!·)/g, "ˀɑː", 'UYIR_LONG_A_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞̝])A(?![ː·])/g, "ɑː", 'UYIR_LONG_A');

  apply(/(\s)a(?!·)/g, "$1ˀʌ", 'UYIR_SHORT_A_INITIAL');
  apply(/_a(?!·)/g, "ˀʌ", 'UYIR_SHORT_A_INITIAL');
  apply(/(?<![aAiIuUeEoOː·̞̝])a(?![ː·])/g, "ʌ", 'UYIR_SHORT_A');
  apply(/ʌ(\s)/g, "ə$1", 'UYIR_SHORT_A_FINAL');
  for (const rf of retroflex) {
    apply(new RegExp(`ʌ(?=${rf})`, 'g'), "ʌ˞", 'UYIR_RETROFLEX_SYMBOL');
  }

  apply(/K/g, "x", 'AYTHAM_X');
  apply(/xt̪/g, "xð", 'AYTHAM_DENTAL');
  apply(/xk/g, "xx", 'AYTHAM_VELAR');

  for (const rf of retroflex) {
    apply(new RegExp(`ː(?=${rf})`, 'g'), "˞ː", 'UYIR_RETROFLEX_SYMBOL');
  }

  apply(/βp/g, "pp", 'FIX_VP');
  apply(/β /g, "p ", 'FIX_V_FINAL');
  apply(/tʃ([ \n])s/g, "tʃ$1tʃ", 'FIX_CS');

  t = t.split("·").join("ˑ");

  const finalResultText = t.trim();
  // Simple segmentation for now: each character is a segment, isModified is true if it's not in the original latin
  // This is a placeholder for real tracing
  const segments: IPASegment[] = finalResultText.split('').map(c => ({
      text: c,
      isModified: !text.includes(c) && ![' ', '/', '[', ']'].includes(c)
  }));

  return {
      text: finalResultText,
      segments,
      appliedRules: Array.from(appliedRules).map(id => ({ ruleId: id, segment: '' }))
  };
}

export function broad(narrowResult: TranscriptionResult, options: Options = {}): TranscriptionResult {
  let t = narrowResult.text;
  const appliedRules: Set<string> = new Set(narrowResult.appliedRules.map(r => r.ruleId));

  const apply = (regex: RegExp | string, replacement: string, ruleId: string) => {
    if (options.enabledRules && !options.enabledRules.includes(ruleId)) return;
    if (t.match(regex)) {
        t = t.replace(regex, replacement);
        appliedRules.add(ruleId);
    }
  };

  apply(/˞/g, "", 'BROAD_REMOVE_DIACRITICS');
  apply(/ʼ/g, "", 'BROAD_REMOVE_DIACRITICS');
  apply(/[̝̞̩ˀ]/g, "", 'BROAD_REMOVE_DIACRITICS');
  apply(/ɨ/g, "ʉ", 'BROAD_U_TO_UU');
  apply(/ɣ/g, "g", 'BROAD_CONSONANT_PLOSIVE');
  apply(/β/g, "b", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ç/g, "x", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ʊ̯/g, "ʋ", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ð/g, "d̪", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ɽ/g, "ɖ", 'BROAD_CONSONANT_PLOSIVE');
  apply(/c/g, "k", 'BROAD_CONSONANT_PLOSIVE');
  apply(/n̺/g, "n", 'BROAD_CONSONANT_PLOSIVE');
  apply(/x/g, "g", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ŋʲ/g, "ŋ", 'BROAD_CONSONANT_PLOSIVE');
  apply(/gʲ/g, "g", 'BROAD_CONSONANT_PLOSIVE');
  apply(/kʲ/g, "k", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ɪ̯/g, "j", 'BROAD_CONSONANT_PLOSIVE');
  apply(/ʌ/g, "ə", 'BROAD_A_TO_SCHWA');

  return {
      text: t,
      segments: t.split('').map(c => ({ text: c, isModified: false })),
      appliedRules: Array.from(appliedRules).map(id => ({ ruleId: id, segment: '' }))
  };
}

export function transcribeWord(word: string, options: Options = {}): WordTranscription {
    const latin = tamilToLatin(word);
    const narrow = ipa(latin, options);
    const broadResult = broad(narrow, options);
    return {
        original: word,
        latin,
        narrow,
        broad: broadResult
    };
}

export function transcribeText(text: string, options: Options = {}): WordTranscription[][] {
    const lines = text.split('\n');
    return lines.map(line => {
        const words = line.trim().split(/\s+/);
        return words.filter(w => w.length > 0).map(word => transcribeWord(word, options));
    });
}
