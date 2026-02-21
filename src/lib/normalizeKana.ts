/**
 * Katakana to Hiragana conversion map
 * Covers full-width katakana and some common halfwidth patterns
 */
const katakanaHiraganaMap: Record<string, string> = {
  // Full-width katakana to hiragana
  'ア': 'あ', 'イ': 'い', 'ウ': 'う', 'エ': 'え', 'オ': 'お',
  'カ': 'か', 'キ': 'き', 'ク': 'く', 'ケ': 'け', 'コ': 'こ',
  'ガ': 'が', 'ギ': 'ぎ', 'グ': 'ぐ', 'ゲ': 'げ', 'ゴ': 'ご',
  'サ': 'さ', 'シ': 'し', 'ス': 'す', 'セ': 'せ', 'ソ': 'そ',
  'ザ': 'ざ', 'ジ': 'じ', 'ズ': 'ず', 'ゼ': 'ぜ', 'ゾ': 'ぞ',
  'タ': 'た', 'チ': 'ち', 'ツ': 'つ', 'テ': 'て', 'ト': 'と',
  'ダ': 'だ', 'ヂ': 'ぢ', 'ヅ': 'づ', 'デ': 'で', 'ド': 'ど',
  'ナ': 'な', 'ニ': 'に', 'ヌ': 'ぬ', 'ネ': 'ね', 'ノ': 'の',
  'ハ': 'は', 'ヒ': 'ひ', 'フ': 'ふ', 'ヘ': 'へ', 'ホ': 'ほ',
  'バ': 'ば', 'ビ': 'び', 'ブ': 'ぶ', 'ベ': 'べ', 'ボ': 'ぼ',
  'パ': 'ぱ', 'ピ': 'ぴ', 'プ': 'ぷ', 'ペ': 'ぺ', 'ポ': 'ぽ',
  'マ': 'ま', 'ミ': 'み', 'ム': 'む', 'メ': 'め', 'モ': 'も',
  'ヤ': 'や', 'ユ': 'ゆ', 'ヨ': 'よ',
  'ラ': 'ら', 'リ': 'り', 'ル': 'る', 'レ': 'れ', 'ロ': 'ろ',
  'ワ': 'わ', 'ヲ': 'を', 'ン': 'ん',
  'ャ': 'ゃ', 'ュ': 'ゅ', 'ョ': 'ょ',
  'ッ': 'っ', 'ー': '',
};

/**
 * Convert a single character from katakana to hiragana
 * @param char - Single character
 * @returns Converted character or original if not katakana
 */
function katakanaCharToHiragana(char: string): string {
  // Check halfwidth katakana (ｱ-ﾝ range: U+FF61 to U+FF9F)
  const charCode = char.charCodeAt(0);
  if (charCode >= 0xFF61 && charCode <= 0xFF9F) {
    // Simple halfwidth katakana → fullwidth katakana → hiragana mapping
    // For simplicity, we handle common halfwidth patterns
    const halfwidthKatakanaMap: Record<string, string> = {
      'ｱ': 'あ', 'ｲ': 'い', 'ｳ': 'う', 'ｴ': 'え', 'ｵ': 'お',
      'ｶ': 'か', 'ｷ': 'き', 'ｸ': 'く', 'ｹ': 'け', 'ｺ': 'こ',
      'ｻ': 'さ', 'ｼ': 'し', 'ｽ': 'す', 'ｾ': 'せ', 'ｿ': 'そ',
      'ﾀ': 'た', 'ﾁ': 'ち', 'ﾂ': 'つ', 'ﾃ': 'て', 'ﾄ': 'と',
      'ﾅ': 'な', 'ﾆ': 'に', 'ﾇ': 'ぬ', 'ﾈ': 'ね', 'ﾉ': 'の',
      'ﾊ': 'は', 'ﾋ': 'ひ', 'ﾌ': 'ふ', 'ﾍ': 'へ', 'ﾎ': 'ほ',
      'ﾏ': 'ま', 'ﾐ': 'み', 'ﾑ': 'む', 'ﾒ': 'め', 'ﾓ': 'も',
      'ﾔ': 'や', 'ﾕ': 'ゆ', 'ﾖ': 'よ',
      'ﾗ': 'ら', 'ﾘ': 'り', 'ﾙ': 'る', 'ﾚ': 'れ', 'ﾛ': 'ろ',
      'ﾜ': 'わ', 'ﾝ': 'ん',
      'ｷﾞ': 'ぎ', 'ｷﾟ': 'きぃ', 'ｶﾞ': 'が',
    };
    return halfwidthKatakanaMap[char] || char;
  }

  // Check fullwidth katakana
  return katakanaHiraganaMap[char] || char;
}

/**
 * Normalize Kana text: remove extra characters and convert katakana to hiragana.
 * 
 * Process:
 * 1. Trim whitespace
 * 2. Remove Japanese spaces (　) and long vowel marks (ー)
 * 3. Convert each katakana character to hiragana
 * 
 * @param text - Input text to normalize
 * @returns Normalized hiragana text
 */
export function normalizeKana(text: string): string {
  if (!text) return '';

  let result = text.trim();

  // Remove Japanese spaces and long vowel marks
  result = result.replace(/[　ー\s]/g, '');

  // Convert katakana to hiragana character by character
  result = Array.from(result)
    .map(char => katakanaCharToHiragana(char))
    .join('');

  return result;
}

/**
 * Get first character in a string (handles multi-byte characters correctly)
 * @param text - Input text
 * @returns First character
 */
export function getFirstChar(text: string): string {
  if (!text || text.length === 0) return '';

  // Use Array.from to properly handle multi-byte characters
  return Array.from(text)[0];
}

/**
 * Create index key from three kana components using 3-sound key structure:
 * 
 * INDEX_KEY = P + C + T
 *   P = First character of Prefecture (都道府県), normalized to hiragana
 *   C = First character of City (市区町村), normalized to hiragana  
 *   T = Full Town text (町丁目), normalized to hiragana
 * 
 * Example - 東京都港区麻布十番:
 *   Prefecture: 東京（とうきょう）→ first char: と
 *   City:       港区（みなとく）→ first char: み
 *   Town:       麻布十番（あざぶじゅうばん）→ all: あざぶじゅうばん
 *   INDEX_KEY = とみあざぶじゅうばん
 * 
 * Searching for "とみあざぶ" will match via prefix search since
 * "とみあざぶ" is a prefix of "とみあざぶじゅうばん" (binary search).
 * 
 * @param prefKana - Prefecture in Kana (katakana)
 * @param cityKana - City in Kana (katakana)
 * @param townKana - Town in Kana (katakana)
 * @returns Normalized index key (all hiragana)
 */
export function createIndexKey(
  prefKana: string,
  cityKana: string,
  townKana: string
): string {
  const prefNorm = normalizeKana(prefKana);
  const cityNorm = normalizeKana(cityKana);
  const townNorm = normalizeKana(townKana);

  const prefFirst = getFirstChar(prefNorm);
  const cityFirst = getFirstChar(cityNorm);

  return prefFirst + cityFirst + townNorm;
}

/**
 * Test cases for verification (from specification):
 * - Input: "とみあざぶ" → matches 東京都港区麻布十番 (indexKey starts with this prefix)
 * - Input: "おおかわら" → matches 大阪府大阪市中央区瓦町 (indexKey starts with this prefix)
 */
