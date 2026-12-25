// Stress and tricky sounds of Bulgarian, for the Stress page (Letters › Stress), Listen › Hear the stress
// and Listen › Tricky sounds.
//
// Every Bulgarian word of two syllables or more has one stressed syllable, said louder and longer than the
// rest. Where it falls has no rule you can rely on, and it changes the word: въ́лна is wool, вълна́ a wave.
// The course marks the stress on every word, as textbooks do; Bulgarians themselves write without the marks.
//
//   check(word)        the stress of a word: its syllables, which one is stressed, and how it is said
//   CHART              words of two, three and four syllables, by stressed syllable
//   CONTRASTS          words that differ only in stress, for the Stress page and the ear drill
//   CHANGES            sounds that a beginner would guess wrong, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// The stress marks were checked against the forms in Wiktionary. Have a native
// speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // The patterns are the stressed syllable, counted from the start. The ear drill asks which syllable
  // of the word it is (BY_SYLLABLE): the word is shown without its mark, one button per syllable.
  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Stress on the 1st', 2: 'Stress on the 2nd', 3: 'Stress on the 3rd', 4: 'Stress on the 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'first-syllable', 2: 'second-syllable', 3: 'third-syllable', 4: 'fourth-syllable' };
  const TONE_HOW = { 1: 'the first syllable is the strong one', 2: 'the second syllable is the strong one', 3: 'the third syllable is the strong one', 4: 'the fourth syllable is the strong one' };
  // A little drawing for each: a line with a peak at the stressed syllable.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // How a word sounds: every vowel keeps its sound, and the stressed syllable is the strong one.
  const said = syls => syls.map(s => (s.stressed ? s.text.toUpperCase() : s.text)).join('-');

  // The stress of a word. Null for anything that is not one word.
  function check(word, rom) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^а-яѝА-Я\u0301]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (n > 1 && k < 0) return null; // a long word without its mark: unknown
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(k + 1);
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = said(syls);
    a.why = n < 2
      ? `One syllable: nothing to choose, it is the stressed one.`
      : `${n} syllables (${parts.map(s => s.ch).join('·')}): the stress is on the ${ORD[k + 1]}, ${parts[k].ch}. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables', '4 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'stress first' },
      { key: '2', label: '2nd', sub: 'stress second' },
      { key: '3', label: '3rd', sub: 'stress third' },
      { key: '4', label: '4th', sub: 'stress fourth' },
    ],
    rows: {
      '2 syllables': { 1: [W('ма́ма', null, "mum")], 2: [W('вода́', null, "water")], 3: [], 4: [] },
      '3 syllables': { 1: [W('я́бълка', null, "an apple")], 2: [W('коли́чка', null, "a trolley")], 3: [W('планина́', null, "a mountain")], 4: [] },
      '4 syllables': { 1: [W('ма́ртеница', null, "a martenitsa")], 2: [W('аме́рика', null, "America")], 3: [W('портока́ли', null, "oranges")], 4: [W('апартаме́нт', null, "a flat")] },
    },
  };

  // Words that differ only in stress. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'valna', title: 'въ́лна, вълна́', note: 'Wool is VĂL-na; a wave is văl-NA.', words: [W('въ́лна', null, 'wool'), W('вълна́', null, 'a wave')] },
    { key: 'para', title: 'па́ра, пара́', note: 'Steam is PA-ra; a coin is pa-RA.', words: [W('па́ра', null, 'steam'), W('пара́', null, 'a coin')] },
    { key: 'pari', title: 'па́ри, пари́', note: 'It burns: PA-ri. Money: pa-RI.', words: [W('па́ри', null, 'it burns (your tongue)'), W('пари́', null, 'money')] },
    { key: 'peta', title: 'пе́та, пета́', note: 'Fifth is PE-ta; a heel is pe-TA.', words: [W('пе́та', null, 'fifth (a she-word)'), W('пета́', null, 'a heel')] },
    { key: 'roden', title: 'ро́ден, роде́н', note: 'Your native town is RO-den; you were born, ro-DEN, in it.', words: [W('ро́ден', null, 'native, of one’s birth'), W('роде́н', null, 'born')] },
    { key: 'govori', title: 'гово́ри, говори́', note: 'Speaks: go-VO-ri. Speak!: go-vo-RI. An order to one friend puts the stress on the last -i.', words: [W('гово́ри', null, 'he speaks, she speaks'), W('говори́', null, 'speak!')] },
    { key: 'klasove', title: 'кла́сове, класове́', note: 'Classes: KLA-so-ve. Ears of wheat: kla-so-VE.', words: [W('кла́сове', null, 'classes at school'), W('класове́', null, 'ears of wheat')] },
    { key: 'pokazhete', title: 'пока́жете, покаже́те', note: 'Can you show: po-KA-zhe-te. Show me!: po-ka-ZHE-te.', words: [W('пока́жете', null, '(that) you show'), W('покаже́те', null, 'show me! (politely)')] },
    { key: 'varvi', title: 'въ́рви, върви́', note: 'Laces: VĂR-vi. Go!: văr-VI.', words: [W('въ́рви', null, 'strings, laces'), W('върви́', null, 'go! walk!')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Stress page, one card each.
  const CHANGES = [
    { key: 'er', title: 'Ъ, the sound in the name', note: 'Ъ is ă, the vowel of but, with the lips at rest. It can be stressed, and it is everywhere: България is băl-GA-ri-ya.',
      words: [W('бълга́рия', null, 'Bulgaria'), W('къ́ща', null, 'a house'), W('път', null, 'a road'), W('съм', null, 'I am')] },
    { key: 'weak', title: 'Weak vowels lean', note: 'A vowel without the stress is quieter: a leans towards ă, and o a little towards u. So добре́ sounds almost like dub-RE. Don’t force it: say the stressed one long, and the others follow.',
      words: [W('добре́', null, 'good, well'), W('вода́', null, 'water'), W('ма́са', null, 'a table'), W('голя́м', null, 'big')] },
    { key: 'end', title: 'The end of a word loses its voice', note: 'At the end of a word b, v, g, d, z and zh are said p, f, k, t, s and sh: град is grat, хляб is hlyap.',
      words: [W('град', null, 'a city'), W('хляб', null, 'bread'), W('нож', null, 'a knife'), W('здрав', null, 'healthy')] },
    { key: 'art', title: '-ът, the', note: 'The is an ending. After a man-word it is -ът, and in quick speech the т drops: градъ́т sounds like gra-DĂ. The voice may say it either way.',
      words: [W('градъ́т', null, 'the city'), W('мъжъ́т', null, 'the man'), W('хоте́лът', null, 'the hotel'), W('фи́лмът', null, 'the film')] },
    { key: 'sht', title: 'Щ is sht', note: 'Always two sounds in one letter: нощ is nosht, още is OSH-te.',
      words: [W('нощ', null, 'night'), W('о́ще', null, 'more, still'), W('къ́ща', null, 'a house'), W('по́мощ', null, 'help')] },
    { key: 'soft', title: 'Soft consonants', note: 'Before я, ю and ьо a consonant is soft: a tiny y slips in. Бял is byal, white. Before е and и Bulgarian does not soften, unlike Russian.',
      words: [W('бял', null, 'white'), W('хляб', null, 'bread'), W('лю́бя', null, 'I love (in poems)'), W('шофьо́р', null, 'a driver')] },
    { key: 'po', title: 'По́- and на́й-', note: 'More is по́- and most is на́й-. They are the only pieces with a stress of their own, so the word has two: по́-голя́м, bigger, на́й-голя́м, the biggest.',
      words: [W('голя́м', null, 'big'), W('по́-голя́м', null, 'bigger'), W('на́й-голя́м', null, 'the biggest'), W('по́-добре́', null, 'better')] },
    { key: 'ne', title: 'Не borrows the stress', note: 'Не and the verb after it are said as one word, and the question word ли leans on the word before it: не знам is ne-ZNAM.',
      words: [W('не', null, 'not'), W('знам', null, 'I know'), W('и́маш', null, 'you have'), W('ли', null, '(makes a question)')] },
    { key: 'r', title: 'R that needs no vowel friends', note: 'Р is rolled, also between consonants: връх, a peak, първи, first. Tap it, and don’t slip in an extra vowel.',
      words: [W('връх', null, 'a peak'), W('пъ́рво', null, 'first'), W('бъ́рзо', null, 'fast'), W('сря́да', null, 'Wednesday')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'pat', kind: 'a', title: 'път or пат', words: [W('път', null, 'a road'), W('пат', null, 'a draw in chess')] },
    { key: 'sad', kind: 'a', title: 'съд or сад', words: [W('съд', null, 'a court; a dish'), W('сад', null, 'an orchard')] },
    { key: 'lak', kind: 'a', title: 'лък or лак', words: [W('лък', null, 'a bow'), W('лак', null, 'varnish')] },
    { key: 'kat', kind: 'a', title: 'кът or кат', words: [W('кът', null, 'a corner'), W('кат', null, 'a storey, a layer')] },
    { key: 'zhal', kind: 'zh', title: 'жал or шал', words: [W('жал', null, 'pity'), W('шал', null, 'a scarf')] },
    { key: 'hol', kind: 'kh', title: 'хол or гол', words: [W('хол', null, 'a living room'), W('гол', null, 'a goal')] },
    { key: 'tsvyat', kind: 'ts', title: 'цвят or свят', words: [W('цвят', null, 'a colour, a flower'), W('свят', null, 'a world')] },
    { key: 'tsyal', kind: 'ts', title: 'цял or сял', words: [W('цял', null, 'whole'), W('сял', null, 'sown')] },
    { key: 'byal', kind: 'soft', title: 'бял or бал', words: [W('бял', null, 'white'), W('бал', null, 'a ball, a dance')] },
    { key: 'luk', kind: 'soft', title: 'люк or лук', words: [W('люк', null, 'a hatch'), W('лук', null, 'an onion')] },
    { key: 'ryad', kind: 'soft', title: 'ряд or рад', words: [W('ряд', null, 'a row'), W('рад', null, 'glad')] },
    { key: 'tuk', kind: 'u', title: 'тук or ток', words: [W('тук', null, 'here'), W('ток', null, 'electricity')] },
    { key: 'kup', kind: 'u', title: 'кош or куш', words: [W('кош', null, 'a basket'), W('куш', null, 'a jackpot')] },
    { key: 'sht', kind: 'sht', title: 'щит or шит', words: [W('щит', null, 'a shield'), W('шит', null, 'sewn')] },
    { key: 'dash', kind: 'sht', title: 'нощ or нож', words: [W('нощ', null, 'night'), W('нож', null, 'a knife')] },
    { key: 'zhar', kind: 'zh', title: 'жар or шар', words: [W('жар', null, 'embers'), W('шар', null, '(a pattern) spots')] },
    { key: 'hlad', kind: 'kh', title: 'хлад or глад', words: [W('хлад', null, 'coolness'), W('глад', null, 'hunger')] },
  ];
  const KINDS = { a: 'ъ or а', zh: 'ж or ш', kh: 'х or г', ts: 'ц or с', soft: 'Hard or soft', u: 'у or о', sht: 'щ or not' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
