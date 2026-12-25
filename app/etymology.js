// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Bulgarian builds words from a root with pieces before and after it: хід, going, gives ви́хід, an exit (going
// out), and вхід, an entrance (going in). Once you know the root, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Bulgarian or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters with their stress marks.
// The stories are the ones teachers tell; for some, scholars know an older, more complicated history.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "благодаря́": { en: "thank you", parts: [["бла́го", null, "a good thing"], ["даря́", null, "I give"]], note: "I give you good." },
  "дови́ждане": { en: "goodbye", parts: [["до", null, "until"], ["ви́ждане", null, "seeing"]], note: "Like au revoir." },
  "здраве́й": { en: "hi", parts: [["здра́ве", null, "health"]], note: "I wish you health." },
  "съжаля́вам": { en: "I'm sorry", parts: [["жал", null, "pity"]] },
  "наздра́ве": { en: "cheers!", parts: [["на", null, "to"], ["здра́ве", null, "health"]], note: "To health." },
  "едина́йсет": { en: "eleven", parts: [["еди́н", null, "one"], ["на", null, "on"], ["де́сет", null, "ten"]], note: "One on ten. All the teens are made like this." },
  "двана́йсет": { en: "twelve", parts: [["два", null, "two"], ["на", null, "on"], ["де́сет", null, "ten"]] },
  "два́йсет": { en: "twenty", parts: [["два", null, "two"], ["де́сет", null, "ten"]], note: "Two tens." },
  "петдесе́т": { en: "fifty", parts: [["пет", null, "five"], ["де́сет", null, "ten"]] },
  "понеде́лник": { en: "Monday", parts: [["по", null, "after"], ["неде́ля", null, "Sunday"]], note: "The day after Sunday." },
  "неде́ля": { en: "Sunday", parts: [["не", null, "not"], ["де́ло", null, "work"]], note: "The day of no work." },
  "вто́рник": { en: "Tuesday", parts: [["вто́ри", null, "second"]] },
  "сря́да": { en: "Wednesday", parts: [["среда́", null, "the middle"]], note: "The middle of the week." },
  "четвъ́ртък": { en: "Thursday", parts: [["четвъ́рти", null, "fourth"]] },
  "пе́тък": { en: "Friday", parts: [["пе́ти", null, "fifth"]] },
  "съ́бота": { en: "Saturday", parts: [["шаба́т", null, "the sabbath (Hebrew)"]] },
  "се́дмица": { en: "a week", parts: [["се́дем", null, "seven"]], note: "Seven days." },
  "какво́": { en: "what", parts: [["как", null, "how"], ["во", null, "(an ending)"]] },
  "защо́": { en: "why", parts: [["за", null, "for"], ["що", null, "what"]], note: "What for?" },
  "откъде́": { en: "from where", parts: [["от", null, "from"], ["къде́", null, "where"]] },
  "днес": { en: "today", parts: [["ден", null, "a day"], ["се", null, "this (old)"]] },
  "вкъ́щи": { en: "at home", parts: [["в", null, "in"], ["къ́щи", null, "houses"]] },
  "следо́бед": { en: "in the afternoon", parts: [["след", null, "after"], ["о́бед", null, "midday meal"]] },
  "догоди́на": { en: "next year", parts: [["до", null, "until"], ["годи́на", null, "a year"]] },
  "прекра́сно": { en: "beautiful", parts: [["пре", null, "very"], ["кра́сно", null, "fine (old)"]] },
  "мля́ко": { en: "milk", parts: [["мле́ко", null, "milk (old Slavic)"]], note: "A cousin of English milk." },
  "зеленчу́ци": { en: "vegetables", parts: [["зеле́н", null, "green"]], note: "The green things." },
  "сладоле́д": { en: "an ice cream", parts: [["сла́до", null, "sweet"], ["лед", null, "ice"]], note: "Sweet ice." },
  "ма́ртеница": { en: "a martenitsa", parts: [["март", null, "March"]] },
  "бо́лница": { en: "a hospital", parts: [["бо́лен", null, "ill"]] },
  "лека́рство": { en: "a medicine", parts: [["лек", null, "a cure"]] },
  "учи́тел": { en: "a teacher", parts: [["у́ча", null, "to teach, to learn"], ["тел", null, "(a person who)"]] },
  "вегетариа́нец": { en: "a vegetarian", parts: [["вегетариа́н", null, "vegetarian"], ["ец", null, "(a man who)"]] },
  "прия́тел": { en: "a friend", parts: [["прия́тен", null, "pleasant"]] },
  "автобу́с": { en: "a bus", parts: [["а́вто", null, "self (Greek)"], ["omnibus", null, "for all (Latin)"]] },
  "цъ́рква": { en: "a church", parts: [["kyriakón", null, "the Lord's (Greek)"]], note: "English church is the same word." },
  "манасти́р": { en: "a monastery", parts: [["monastḗrion", null, "a place to be alone (Greek)"]] },
  "чадъ́р": { en: "an umbrella", parts: [["çadır", null, "a tent (Turkish)"]] },
  "спи́рката": { en: "the stop", parts: [["спи́рам", null, "to stop"], ["та", null, "the"]] },
  "сме́тката": { en: "the bill", parts: [["смя́там", null, "to count"], ["та", null, "the"]] },
  "приста́нището": { en: "the harbour", parts: [["при́стана", null, "to come to rest"], ["и́ще", null, "(a place)"], ["то", null, "the"]] },
  "чести́то": { en: "congratulations", parts: [["чест", null, "a share, good luck (old)"]] },
  "ко́леда": { en: "Christmas", parts: [["calendae", null, "the first day of the month (Latin)"]] },
  "семе́йството": { en: "the family", parts: [["се́ме", null, "a seed"], ["ство", null, "(a group)"], ["то", null, "the"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "уч", en: "learning", words: [["у́ча", null, "I learn, I teach"], ["учи́тел", null, "a teacher"], ["учени́к", null, "a pupil"], ["учи́лище", null, "a school"], ["уче́бник", null, "a textbook"]] },
  { root: "раб", en: "work", words: [["ра́бота", null, "work"], ["рабо́тя", null, "I work"], ["рабо́тник", null, "a worker"]] },
  { root: "рад", en: "joy", words: [["рад", null, "glad"], ["ра́дост", null, "joy"], ["ра́двам се", null, "I'm glad"]] },
  { root: "здрав", en: "health", words: [["здрав", null, "healthy"], ["здра́ве", null, "health"], ["здраве́й", null, "hi"], ["наздра́ве", null, "cheers"], ["поздравле́ния", null, "congratulations"]] },
  { root: "бол", en: "pain", words: [["боли́", null, "it hurts"], ["бо́лен", null, "ill"], ["бо́лка", null, "pain"], ["бо́лница", null, "a hospital"]] },
  { root: "ход", en: "going", words: [["хо́дя", null, "I go"], ["вход", null, "an entrance"], ["и́зход", null, "an exit"], ["разхо́дка", null, "a walk"], ["пешехо́дец", null, "a pedestrian"]] },
  { root: "пет", en: "five", words: [["пет", null, "five"], ["пе́ти", null, "fifth"], ["пе́тък", null, "Friday"], ["петдесе́т", null, "fifty"], ["пе́тстотин", null, "five hundred"]] },
  { root: "Turkish guests", en: "from five centuries", words: [["чадъ́р", null, "an umbrella"], ["ча́нта", null, "a bag"], ["чешма́", null, "a tap, a fountain"], ["чора́п", null, "a sock"], ["джоб", null, "a pocket"]] },
  { root: "words you half know", en: "the same family as English", words: [["три", null, "three"], ["сестра́", null, "a sister"], ["брат", null, "a brother"], ["нощ", null, "night"], ["сняг", null, "snow"], ["сол", null, "salt"], ["син", null, "a son"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
