// The Bulgarian alphabet, for the Letters tab: 30 letters. Six look and sound much like English, six look like English
// letters but are other sounds (the false friends: В is v, Н is n, Р is r, С is s), and the rest are new shapes.
// Bulgarian is said almost as it is written; only the stress has to be learned.
//
// Each item is one letter.
//   th      – the letter, capital and small, shown big on screen
//   name    – the letter's name, said by the voice (how Bulgarian children learn the alphabet)
//   rom     – the name in Latin letters (from app/lang.js)
//   kind    – 'same', 'false', 'new', 'vowel', 'soft' or 'sign'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "same", title: "Letters 1 · Just like English",
        items: [
          S("same", "А а", "а", "a", "А is a, as in father. When it is not stressed it is weaker, like the a of sofa", ex("ма́ма", "mum")),
          S("same", "Е е", "е", "e", "Е is e, as in met. It never has a y in front of it", ex("ден", "a day")),
          S("same", "К к", "къ", "k", "К is k, without the puff of air English puts after it", ex("кафе́", "coffee")),
          S("same", "М м", "мъ", "m", "М is m. The small one is a small capital, not an n", ex("месо́", "meat")),
          S("same", "О о", "о", "o", "О is o, as in more. When it is not stressed it leans towards u", ex("око́", "an eye")),
          S("same", "Т т", "тъ", "t", "Т is t, with the tongue against the teeth. In handwriting the small one looks like an m", ex("там", "there")),
        ],
      },
      {
        key: "false", title: "Letters 2 · False friends",
        items: [
          S("false", "В в", "въ", "v", "В looks like B but is v", ex("вода́", "water")),
          S("false", "Н н", "нъ", "n", "Н looks like H but is n", ex("нощ", "a night")),
          S("false", "Р р", "ръ", "r", "Р looks like P but is r, a quick tap or a roll of the tongue tip", ex("ри́ба", "a fish")),
          S("false", "С с", "съ", "s", "С looks like C but is always s, never k", ex("сол", "salt")),
          S("false", "У у", "у", "u", "У looks like y but is u, as in rule, with rounded lips", ex("у́тре", "tomorrow")),
          S("false", "Х х", "хъ", "h", "Х looks like X but is h, a little rougher than the English one", ex("хляб", "bread")),
        ],
      },
      {
        key: "new1", title: "Letters 3 · New shapes",
        items: [
          S("new", "Б б", "бъ", "b", "Б is b. The small one looks like a 6", ex("брат", "a brother")),
          S("new", "Г г", "гъ", "g", "Г is always a hard g, as in go. In handwriting the small one is a backwards s", ex("град", "a city")),
          S("new", "Д д", "дъ", "d", "Д is d, with the tongue against the teeth", ex("дом", "a home")),
          S("new", "З з", "зъ", "z", "З is z. It looks like a 3", ex("зи́ма", "winter")),
          S("new", "И и", "и", "i", "И is i, the ee of see, but short. It looks like a backwards N", ex("и́ме", "a name")),
          S("new", "Л л", "лъ", "l", "Л is l. In Bulgarian print it is often a roof, like Λ", ex("ля́то", "summer")),
          S("new", "П п", "пъ", "p", "П is p. It looks like the Greek letter pi", ex("път", "a road")),
          S("new", "Ф ф", "фъ", "f", "Ф is f", ex("филм", "a film")),
        ],
      },
      {
        key: "new2", title: "Letters 4 · Hissing sounds and й",
        items: [
          S("new", "Ж ж", "жъ", "zh", "Ж is zh, like the s in pleasure", ex("жена́", "a woman")),
          S("new", "Ш ш", "шъ", "sh", "Ш is sh", ex("ша́пка", "a hat")),
          S("new", "Щ щ", "щъ", "sht", "Щ is sht, two sounds in one letter. In Russian it is something else", ex("къ́ща", "a house")),
          S("new", "Ч ч", "чъ", "ch", "Ч is ch, as in church", ex("чай", "tea")),
          S("new", "Ц ц", "цъ", "ts", "Ц is ts, as in cats", ex("цар", "a king")),
          S("new", "Й й", "и кра́тко", "y", "Й is the y of boy and of yes", ex("май", "May")),
        ],
      },
      {
        key: "vowels", title: "Letters 5 · ъ, ю and я",
        items: [
          S("vowel", "Ъ ъ", "ъ", "ă", "Ъ is the sound of Bulgarian: the vowel of but, said short, with the lips doing nothing. In the guide it is ă. It is in the very name of the country", ex("ъ́гъл", "a corner")),
          S("soft", "Ю ю", "ю", "yu", "Ю is yu, as in you. After a consonant it makes it soft", ex("ю́ли", "July")),
          S("soft", "Я я", "я", "ya", "Я is ya, as in yard. After a consonant it makes it soft", ex("я́бълка", "an apple")),
        ],
      },
      {
        key: "signs", title: "Letters 6 · The sign",
        items: [
          S("sign", "Ь ь", "ер ма́лък", "soft", "Ь has no sound of its own. It stands only between a consonant and о, and makes the consonant soft: шофьо́р is sho-FYOR", ex("шофьо́р", "a driver")),
        ],
      },
    ],
  };

  // The names and the examples in Latin letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
