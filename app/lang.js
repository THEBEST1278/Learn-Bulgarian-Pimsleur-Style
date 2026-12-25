// The language this app teaches. Everything the engine (app.js) needs to know about Bulgarian is here.
//
// Bulgarian is said almost as it is written, so the guide in Latin letters is made here from the text.
// What the spelling doesn't show is which syllable is stressed: course texts carry a mark for it (вода́).
(function () {
  const ACUTE = '́'; // the stress mark: вода́. Course texts carry it (checked against Wiktionary).
  const VOWELS = 'аеиоуъюяАЕИОУЪЮЯ';
  // ъ is ă, the vowel of but; щ is sht; х an h.
  const MAP = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n',
    о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sht', ъ: 'ă',
    ь: 'y', ю: 'yu', я: 'ya', ѝ: 'i',
  };
  const MARK = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', ă: 'ắ' };
  const plain = s => s.replace(/́/g, '');
  const lower = s => s.toLowerCase();
  // One word (letters only, with its stress mark) in Latin letters, with the stress as an accent.
  function word(w) {
    const syl = (lower(plain(w)).match(/[аеиоуъюя]/g) || []).length;
    let out = '';
    const chars = [...lower(w)];
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (c === ACUTE) continue;
      let r = MAP[c] ?? c;
      if (chars[i + 1] === ACUTE && syl > 1) r = r.replace(/[aeiouă](?!.*[aeiouă])/, v => MARK[v]);
      out += r;
    }
    // keep a capital letter
    return /^[А-Я]/.test(w) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/bg.py reads this list too.
  const NAMES = ['георги', 'мария', 'елена', 'димитров', 'ана', 'българия', 'софия', 'варна', 'бургас', 'пловдив', 'америка', 'лондон', 'рилският', 'бог', 'богу', 'господ', 'исус', 'христос', 'библията', 'коледа', 'дунава', 'тракия', 'пирина', 'родино', 'мартин'];
  const WORD = /[а-яѝА-Я\u0301]+(?:[-][а-яѝА-Я\u0301]+)*/g;

  const api = {
    code: 'bg',
    bcp47: 'bg-BG',
    name: 'Bulgarian',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Borislav and Kalina, until native
    // recordings replace them).
    speakers: { male: 'Georgi', female: 'Maria' },
    testPhrase: 'Добъ́р ден!',
    // Anything that is not part of a word: Cyrillic letters, the stress mark and the hyphen are.
    notLetters: /[^а-яѝА-Я\u0301-]/g,
    wordRe: /[а-яѝА-Я]/,
    // The transliteration has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    // Text without its stress marks (what a Bulgarian reads every day).
    stripPoints: plain,
    // Speech recognition: compare without stress marks, or punctuation.
    speechNorm: s => lower(plain(s)).replace(/[\s.,!?…'’"«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-bulgarian-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false
    // per character, the stress mark going with its vowel).
    part(it, text) {
      const want = lower(it.th[0]);
      return [...text].map((c, i, all) => (c === ACUTE ? lower(all[i - 1] || '') === want : lower(c) === want));
    },

    // The Letters tab: the Cyrillic alphabet.
    letters: {
      tab: 'Letters',
      kinds: { same: 'letter', false: 'letter', new: 'letter', vowel: 'letter', soft: 'letter', sign: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Cyrillic letters.',
    },

    // The pronunciation guide: Latin letters, one unit per word, stress shown with an accent. Made here
    // from the stress-marked text, so there is nothing to look up.
    romanize(text) {
      // {man|woman} forms keep their marks: every word is transliterated on its own.
      return text.replace(WORD, word).replace(/[«»]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, letters and stress mark only,
    // with the capital lowered when it is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-’]+|[-’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(/[а-яѝА-Я]/));
      const before = text.slice(0, at).replace(/[\s"«»„“”'()—–-]+$/, '');
      const starts = !before || /[.!?…]$/.test(before);
      return starts && /^[А-Я]/.test(w) && !NAMES.includes(lower(plain(w))) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word, for the Stress page: [{ ch, text, stressed }] (ch in Cyrillic, text in Latin).
    syllables(w) {
      // letters, each with its stress mark if it has one
      const letters = [];
      for (const c of w) c === ACUTE && letters.length ? (letters[letters.length - 1] += c) : letters.push(c);
      const out = [];
      let cur = '';
      for (const l of letters) {
        // й closes the syllable before it (здраве́й-те)
        if (!cur && out.length && /[йЙ]/.test(l)) { out[out.length - 1] += l; continue; }
        cur += l;
        if (!VOWELS.includes(l[0])) continue;
        // of two or more consonants, a sonorant (ка́р-та), or a stop before another (апте́-ка stays ап-те́-ка), closes
        // the syllable before; otherwise a syllable ends with its vowel
        const m = out.length && cur.match(/^([йлмнр]|[бвгджзкпстфхцчшщ](?=[бвгджзкптфхцчшщ]))(?=[бвгджзйклмнпрстфхцчшщ])/i);
        if (m) { out[out.length - 1] += m[0]; cur = cur.slice(m[0].length); }
        out.push(cur); cur = '';
      }
      if (cur) out.length ? (out[out.length - 1] += cur) : out.push(cur); // the last consonants join the last
      const one = out.length < 2;
      return out.map(ch => ({ ch, text: word(ch.replace(/\u0301/g, '')).replace(/^'/, ''), stressed: one || ch.includes(ACUTE) }));
    },
    word,

    // Bulgarian changes for who is speaking and who is spoken to: уморе́н съм / уморе́на съм (a man / a woman
    // says "I'm tired"), гла́ден ли си? / гла́дна ли си? (are you hungry, to a man / to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
