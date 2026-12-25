# Checking the Bulgarian: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches relaxed, polite Bulgarian: *вие* with strangers, *ти* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Благодаря́* → *blagodaryá*). It is made from the spelling and the stress mark: if it is wrong, the stress mark in the phrase is wrong.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Letters tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the stress marks | on every word: is any in the wrong place? |
| `thanks` | the note about *мерси́*, and the head shaking for yes: right? |
| `want-home` | *Искам да се прибера вкъщи.* |
| `one-oclock`, `three-oclock` | *Часът е три*: what people say? |
| `receipt` | *Може ли касова бележка?* |
| `march` | is the note on the martenitsa right? |
| `god-willing`, `god-bless`, `easter`, `nameday` | the faith unit: is anything wrong or out of place? |
| `dont-say` | *Стига бе!*: right between friends, not rude? |
| `story-over` | *И заживели щастливо*: the usual end of a fairy tale? |
| `martin` (song) | our own simple words to Frère Jacques: natural? |
| `surva`, `gora`, `rodino` | the words as they are usually said and sung? |
| `psalm` | Psalm 23 in our own plain words, not from a printed Bible: is it natural and faithful? |
| the pairs in `CONTRASTS` | in [app/tones.js](../app/tones.js): does each differ only in stress? |
