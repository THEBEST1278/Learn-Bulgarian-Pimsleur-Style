// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Bulgarian), en (meaning), gloss: [English, Bulgarian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "martin",
    title: "Бра́тко Ма́ртин",
    titleEn: "Brother Martin",
    artist: "Traditional tune · words for this course",
    source: yt("Бра́тко Я́ков де́тска пе́сен"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques. The words are ones you can use tomorrow morning. The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "бра́тко Ма́ртин, бра́тко Ма́ртин", en: "brother Martin, brother Martin", gloss: [["brother", "бра́тко"], ["Martin", "Ма́ртин"]] },
        { th: "о́ще ли спиш? о́ще ли спиш?", en: "are you still sleeping? are you still sleeping?", gloss: [["still", "о́ще"], ["are you sleeping", "спиш"]] },
        { th: "у́тро е ве́че, у́тро е ве́че", en: "it is morning already, it is morning already", gloss: [["morning", "у́тро"], ["it is", "е"], ["already", "ве́че"]] },
        { th: "стани́, стани́!", en: "get up, get up!", gloss: [["get up", "стани́"]] },
      ] },
    ],
    words: [
      { id: "song-still-sleep", en: "are you still sleeping? (to a friend)", th: "О́ще ли спиш?" },
      { id: "song-already-morning", en: "it's morning already", th: "У́тро е ве́че." },
      { id: "song-get-up", en: "get up! (to a friend)", th: "Стани́!" },
    ],
  },
  {
    id: "surva",
    title: "Су́рва, су́рва годи́на",
    titleEn: "A happy new year",
    artist: "Traditional · a New Year’s blessing",
    source: yt("Су́рва су́рва годи́на"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "On New Year’s morning children go from house to house with a decorated branch of cornel wood, tap everyone on the back with it, and say this for health and a good harvest. They are paid in coins, dried fruit and pretzels.",
    sections: [
      { name: "The blessing", lines: [
        { th: "су́рва, су́рва годи́на", en: "a new, a new year", gloss: [["new", "су́рва"], ["year", "годи́на"]] },
        { th: "ве́села годи́на", en: "a merry year", gloss: [["merry", "ве́села"], ["year", "годи́на"]] },
        { th: "голя́м клас на ни́ва", en: "a big ear of wheat in the field", gloss: [["big", "голя́м"], ["ear of wheat", "клас"], ["field", "ни́ва"]] },
        { th: "черве́на я́бълка в гради́на", en: "a red apple in the garden", gloss: [["red", "черве́на"], ["apple", "я́бълка"], ["garden", "гради́на"]] },
        { th: "голя́м грозд на лоза́", en: "a big bunch of grapes on the vine", gloss: [["big", "голя́м"], ["bunch of grapes", "грозд"], ["vine", "лоза́"]] },
        { th: "жи́во-здра́во догоди́на", en: "alive and well next year", gloss: [["alive and well", "жи́во-здра́во"], ["next year", "догоди́на"]] },
      ] },
    ],
    words: [
      { id: "song-apple", en: "a red apple", th: "Черве́на я́бълка." },
      { id: "song-garden", en: "in the garden", th: "В гради́ната." },
      { id: "song-grapes", en: "grapes", th: "Гро́зде." },
      { id: "song-alive-well", en: "stay alive and well! (goodbye, and thanks)", th: "Да си жив и здрав!" },
    ],
  },
  {
    id: "gora",
    title: "Ху́бава си, мо́я го́ро",
    titleEn: "You are beautiful, my forest",
    artist: "Words by Lyuben Karavelov (1834–1879)",
    source: yt("Ху́бава си мо́я го́ро пе́сен"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "He wrote it far from home, before Bulgaria was free. Every Bulgarian abroad has sung it at some time, usually late in the evening. The forest is spoken to like a person: гора́, a forest; го́ро, o forest.",
    sections: [
      { name: "First verse", lines: [
        { th: "ху́бава си, мо́я го́ро", en: "you are beautiful, my forest", gloss: [["beautiful", "ху́бава"], ["you are", "си"], ["my", "мо́я"], ["forest", "го́ро"]] },
        { th: "мири́шеш на мла́дост", en: "you smell of youth", gloss: [["you smell", "мири́шеш"], ["youth", "мла́дост"]] },
        { th: "но вселя́ваш в сърца́та ни", en: "but you put into our hearts", gloss: [["but", "но"], ["you put", "вселя́ваш"], ["hearts", "сърца́та"], ["our", "ни"]] },
        { th: "са́мо скръб и жа́лост", en: "only grief and sorrow", gloss: [["only", "са́мо"], ["grief", "скръб"], ["and", "и"], ["sorrow", "жа́лост"]] },
      ] },
    ],
    words: [
      { id: "song-youth", en: "youth", th: "Мла́дост." },
      { id: "song-forest", en: "in the forest", th: "В гора́та." },
      { id: "song-heart", en: "a heart", th: "Сърце́." },
      { id: "song-you-beautiful", en: "you are beautiful (to a woman)", th: "Краси́ва си." },
    ],
  },
  {
    id: "rodino",
    title: "Ми́ла Роди́но",
    titleEn: "Dear Homeland · the national anthem",
    artist: "Tsvetan Radoslavov (1863–1931)",
    source: yt("Ми́ла Роди́но химн"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "A student wrote it on his way to a war in 1885. It walks through the land: the Balkan range, the blue Danube, sunny Thrace, and Pirin in flames of light.",
    sections: [
      { name: "First verse", lines: [
        { th: "го́рда Ста́ра планина́", en: "proud Balkan mountains", gloss: [["proud", "го́рда"], ["Balkan mountains", "Ста́ра планина́"]] },
        { th: "до ней Ду́нава си́ней", en: "beside them the Danube shines blue", gloss: [["beside", "до"], ["them", "ней"], ["the Danube", "Ду́нава"], ["shines blue", "си́ней"]] },
        { th: "слъ́нце Тра́кия огря́ва", en: "the sun lights up Thrace", gloss: [["sun", "слъ́нце"], ["Thrace", "Тра́кия"], ["lights up", "огря́ва"]] },
        { th: "над Пи́рина пламене́й", en: "over Pirin it flames", gloss: [["over", "над"], ["Pirin", "Пи́рина"], ["flames", "пламене́й"]] },
      ] },
      { name: "Chorus", lines: [
        { th: "ми́ла Роди́но", en: "dear homeland", gloss: [["dear", "ми́ла"], ["homeland", "Роди́но"]] },
        { th: "ти си зе́мен рай", en: "you are an earthly paradise", gloss: [["you are", "ти си"], ["earthly", "зе́мен"], ["paradise", "рай"]] },
        { th: "тво́йта ху́бост, тво́йта пре́лест", en: "your beauty, your charm", gloss: [["your", "тво́йта"], ["beauty", "ху́бост"], ["charm", "пре́лест"]] },
        { th: "ах, те ня́мат край", en: "ah, they have no end", gloss: [["ah", "ах"], ["they", "те"], ["have no", "ня́мат"], ["end", "край"]] },
      ] },
    ],
    words: [
      { id: "song-homeland", en: "a homeland", th: "Роди́на." },
      { id: "song-no-end", en: "it has no end", th: "Ня́ма край." },
      { id: "song-beauty", en: "beauty", th: "Красота́." },
      { id: "song-dear", en: "dear, sweet (to a woman)", th: "Ми́ла." },
    ],
  },
  {
    id: "psalm",
    title: "Го́спод е мо́ят пасти́р",
    titleEn: "Psalm 23",
    artist: "Psalm 23 · in plain Bulgarian, written for this course",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in simple words of today. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Го́спод е мо́ят пасти́р", en: "the Lord is my shepherd", gloss: [["the Lord", "Го́спод"], ["is", "е"], ["my", "мо́ят"], ["shepherd", "пасти́р"]] },
        { th: "ни́що ня́ма да ми ли́псва", en: "I will lack nothing", gloss: [["nothing", "ни́що"], ["lack", "ли́псва"]] },
        { th: "на зеле́ни поля́ни ме оста́вя да почи́вам", en: "in green meadows he lets me rest", gloss: [["green", "зеле́ни"], ["meadows", "поля́ни"], ["lets", "оста́вя"], ["me", "ме"], ["rest", "почи́вам"]] },
        { th: "при ти́хи води́ ме заве́жда", en: "beside quiet waters he leads me", gloss: [["beside", "при"], ["quiet", "ти́хи"], ["waters", "води́"], ["leads", "заве́жда"], ["me", "ме"]] },
      ] },
    ],
    words: [
      { id: "song-shepherd", en: "a shepherd", th: "Пасти́р." },
      { id: "song-nothing-missing", en: "I have everything I need (nothing is missing to me)", th: "Ни́що не ми ли́псва." },
      { id: "song-quiet", en: "quietly", th: "Ти́хо." },
      { id: "song-green-meadow", en: "a green meadow", th: "Зеле́на поля́на." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
