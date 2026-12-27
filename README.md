# Learn Bulgarian by Ear

*Бъ́лгарски на слух*

A free, audio-first course in **spoken Bulgarian**, learned **by listening and speaking, with no reading required at the
start**. The phrases are in Cyrillic with the stress marked, and **every one comes with a pronunciation guide in Latin
letters**: *Благодаря́* is *blagodaryá*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Bulgarian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The 30 Cyrillic letters, where the stress falls, and the few habits of the sounds, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The stress** is marked on every word with an accent (*вода́*), as in textbooks; Bulgarians write without it. The marks were
  checked against the forms in Wiktionary, and the voices obey them.
- **The pronunciation guide** is made from the spelling by `app/lang.js`: *ъ* is *ă*, the vowel of *but*; *щ* is *sht*.
- **Letters** ([app/letters.js](app/letters.js)): the alphabet in six small groups. **Read** shows phrases you know by ear in
  Cyrillic.
- **Letters › Stress** ([app/tones.js](app/tones.js)): 9 pairs that differ only in stress (*въ́лна*, wool; *вълна́*, a wave), and
  9 cards about how Bulgarian sounds behave.
- **Listen › Tricky sounds:** 17 pairs one sound apart: *път* / *пат*, *хол* / *гол*, *цвят* / *свят*.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Bulgarian → English) and *How do you say…?* (English → Bulgarian).
- **He and she.** A man says *уморе́н съм*, a woman *уморе́на съм*. You learn the form for the voice you picked.
- **Вие and ти.** *Как сте?* is for people you don't know, *как си?* for friends. Each meaning says which one it is.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *здра́ве*, health, in *здраве́й*, hi, and *наздра́ве*, cheers; the words left
  by five centuries of Turkish, and the ones that are cousins of English.
- **Songs:** *Бра́тко Ма́ртин* (Frère Jacques), the New Year's blessing *Су́рва*, *Ху́бава си, мо́я го́ро*, the anthem *Ми́ла
  Роди́но*, and Psalm 23 in plain Bulgarian.

### The voices

Microsoft's Bulgarian neural voices, Borislav (called Georgi here) and Kalina (Maria), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 544 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 30 letters, 18 cards on stress and sounds, and 17 sound pairs.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Bulgarian the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Letters tab
app/tones.js            stress, the habits of the sounds, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/bg.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'I want tea', 'И́скам чай.', '[Чай] is any tea, herbal too.'),
I('tired', "I'm tired", '{Уморе́н|Уморе́на} съм.'),   // a man | a woman
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
