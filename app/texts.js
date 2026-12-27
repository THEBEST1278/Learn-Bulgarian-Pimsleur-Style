// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Bulgarian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["отво́рено", null, "Open"],
    ["днес е затво́рено", null, "Closed today"],
    ["и́зход", null, "Exit"],
    ["тоале́тна", null, "Toilet"],
    ["апте́ка", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Maria introduces herself", kind: "An introduction", lines: [
    ["здраве́й! ка́звам се Мари́я.", null, "Hello! My name is Maria."],
    ["живе́я в Со́фия.", null, "I live in Sofia."],
    ["на три́йсет годи́ни съм и съм учи́телка.", null, "I'm thirty, and I'm a teacher."],
    ["омъ́жена съм и и́мам две деца́.", null, "I'm married and I have two children."],
    ["оби́чам му́зика.", null, "I like music."],
  ], questions: [
    ["How old is Maria?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["здраве́й! извиня́вай, закъсня́вам.", null, "Hi! Sorry, I'm late."],
    ["вали́ мно́го.", null, "It's raining a lot."],
    ["в автобу́са съм.", null, "I'm on the bus."],
    ["след де́сет мину́ти съм в кафене́то.", null, "I'll be at the café in ten minutes."],
    ["мно́го съм гла́ден! до ско́ро!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["мо́ля те, иди́ на паза́ра.", null, "Please go to the market."],
    ["тря́бват ни хляб, мля́ко и яйца́.", null, "We need bread, milk and eggs."],
    ["и кило́ дома́ти.", null, "And a kilo of tomatoes."],
    ["не купу́вай ри́ба: мно́го е скъ́па.", null, "Don't buy fish: it's too expensive."],
    ["благодаря́! ще се ви́дим вечерта́.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Varna", kind: "A message", lines: [
    ["здраве́й! сега́ съм във Ва́рна.", null, "Hi! I'm in Varna now."],
    ["за пъ́рви път съм тук и е мно́го краси́во.", null, "This is my first time here, and it's very beautiful."],
    ["вче́ра хо́дих в музе́я.", null, "Yesterday I went to the museum."],
    ["храна́та е мно́го вку́сна и е е́втина.", null, "The food is very good, and it's cheap."],
    ["у́тре ще вали́, затова́ оста́вам в хоте́ла.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ли́псваш ми!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["здраве́й, ми́ло! как си днес?", null, "Hello, my dear! How are you today?"],
    ["ма́ма ка́зва, че и́маш температу́ра.", null, "Your mum says you have a fever."],
    ["пий чай и спи мно́го.", null, "Drink tea and sleep a lot."],
    ["у́тре не ходи́ на ра́бота.", null, "Don't go to work tomorrow."],
    ["мо́ля се за теб.", null, "I'm praying for you."],
    ["бъ́рзо оздравя́ване! Бог да те благослови́!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["еди́н ден Еле́на оти́де на паза́ра.", null, "One day Elena went to the market."],
    ["изведнъ́ж тя ка́за: \"къде́ е портфе́йлът ми?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["тя бе́ше мно́го притесне́на.", null, "She was very worried."],
    ["еди́н мъж ка́за: \"това́ ва́шият портфе́йл ли е?\"", null, "A man said: “Is this your wallet?”"],
    ["\"да! благодаря́!\" ка́за Еле́на.", null, "“Yes! Thank you!” said Elena."],
    ["накра́я тя бе́ше щастли́ва. \"сла́ва Бо́гу!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Elena go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
