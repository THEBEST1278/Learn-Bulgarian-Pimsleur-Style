// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Bulgarian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Ка́звам се Еле́на.", "My name is Elena."], ["Добре́ съм, благодаря́.", "I'm fine, thank you."], ["Добро́ у́тро, как сте?", "Good morning, how are you?"], ["Ле́ка нощ, ще се ви́дим!", "Good night, see you!"]),
  S("getting-by", ["Извине́те, не знам.", "Excuse me, I don't know."], ["Гово́рите ли ма́лко англи́йски?", "Do you speak a little English?"], ["О́ще веднъ́ж, по́-ба́вно, мо́ля.", "Once more, more slowly, please."], ["Знам какво́ зна́чи.", "I know what it means."]),
  S("numbers", ["Два́йсет и пет.", "Twenty-five."], ["Три́йсет и о́сем.", "Thirty-eight."], ["На петдесе́т годи́ни съм.", "I'm fifty years old."], ["Хиля́да и две́ста.", "One thousand two hundred."]),
  S("money", ["Ко́лко стру́ва кафе́то?", "How much is the coffee?"], ["Мно́го е скъ́по.", "It's very expensive."], ["Ня́мам ка́рта.", "I don't have a card."], ["Къде́ тук и́ма банкома́т?", "Where is there a cash machine here?"]),
  S("want-have-can", ["Не и́скам чай.", "I don't want tea."], ["Ня́мам вре́ме за кафе́.", "I don't have time for coffee."], ["Мо́же ли ма́лко вода́?", "Can I have some water?"], ["Тря́бва ли да тръ́гваш?", "Do you have to go?"]),
  S("question-words", ["Кой е там?", "Who is there?"], ["Кога́ се приби́раш вкъ́щи?", "When are you going home?"], ["Защо́ не зна́еш?", "Why don't you know?"], ["Откъде́ е Еле́на?", "Where is Elena from?"]),
  S("cafe", ["Две кафе́та, мо́ля.", "Two coffees, please."], ["Чай с мля́ко, без за́хар.", "Tea with milk, without sugar."], ["О́ще една́ би́ра.", "One more beer."], ["Ма́са за трима́, мо́ля.", "A table for three, please."]),
  S("food", ["Не ям ри́ба.", "I don't eat fish."], ["Оби́чам су́па.", "I like soup."], ["И́мате ли зеленчу́ци?", "Do you have vegetables?"], ["Хляб и си́рене, мо́ля.", "Bread and cheese, please."]),
  S("market", ["Ко́лко стру́ва то́зи?", "How much is this one?"], ["И́мате ли по́-ма́лък разме́р?", "Do you have a smaller size?"], ["Полови́н кило́ дома́ти, мо́ля.", "Half a kilo of tomatoes, please."], ["Магази́нът е затво́рен.", "The shop is closed."]),
  S("directions", ["Ба́нката е отдя́сно.", "The bank is on the right."], ["Дале́че ли е хоте́лът?", "Is the hotel far?"], ["Върве́те напра́во и по́сле надя́сно.", "Go straight on and then right."], ["Цъ́рквата е срещу́ га́рата.", "The church is opposite the station."]),
  S("transport", ["Кога́ тръ́гва автобу́сът за Со́фия?", "When does the bus to Sofia leave?"], ["Три биле́та, мо́ля.", "Three tickets, please."], ["Вла́кът закъсня́ва.", "The train is late."], ["Къде́ е спи́рката на метро́то?", "Where is the metro stop?"]),
  S("airport", ["Къде́ ми е ку́фарът?", "Where is my suitcase?"], ["Оста́вам една́ се́дмица.", "I'm staying one week."], ["Тук съм със семе́йството си.", "I'm here with my family."], ["Тря́бва ми такси́.", "I need a taxi."]),
  S("hotel", ["Ста́я за две но́щи.", "A room for two nights."], ["Къде́ ми е клю́чът?", "Where is my key?"], ["Асансьо́рът не рабо́ти.", "The lift isn't working."], ["В ко́лко часа́ е заку́ската?", "What time is breakfast?"]),
  S("about-you", ["Живе́я в Со́фия.", "I live in Sofia."], ["Мъжъ́т ми е учи́тел.", "My husband is a teacher."], ["У́чиш ли бъ́лгарски?", "Are you learning Bulgarian?"], ["Сестра́ ми живе́е в Ло́ндон.", "My sister lives in London."]),
  S("family", ["Брат ми и́ма две деца́.", "My brother has two children."], ["Това́ е дя́до ми.", "This is my grandpa."], ["И́маш ли сестра́?", "Do you have a sister?"], ["Ма́йка ми е от Пло́вдив.", "My mum is from Plovdiv."]),
  S("free-time", ["Мо́жеш ли да го́твиш?", "Can you cook?"], ["През уике́нда игра́я фу́тбол.", "At the weekend I play football."], ["Оби́чам да плу́вам.", "I like swimming."], ["Ха́йде у́тре на плаж!", "Let's go to the beach tomorrow!"]),
  S("days", ["У́тре е съ́бота.", "Tomorrow is Saturday."], ["В понеде́лник рабо́тя.", "On Monday I work."], ["Вче́ра бе́ше неде́ля.", "Yesterday was Sunday."], ["Ще се ви́дим в пе́тък ве́чер.", "See you on Friday evening."]),
  S("telling-time", ["Часъ́т е пет.", "It's five o'clock."], ["Фи́лмът е в о́сем.", "The film is at eight."], ["И́двам след два́йсет мину́ти.", "I'm coming in twenty minutes."], ["Еди́н и полови́на.", "Half past one."]),
  S("weather", ["У́тре вре́мето ще е ху́баво.", "Tomorrow the weather will be nice."], ["Днес не вали́ сняг.", "It isn't snowing today."], ["През зи́мата тук е студе́но.", "In winter it's cold here."], ["Къде́ ми е чадъ́рът?", "Where is my umbrella?"]),
  S("feelings", ["Защо́ си {>тъ́жен|тъ́жна}?", "Why are you sad?"], ["Днес съм мно́го {уморе́н|уморе́на}.", "I'm very tired today."], ["Страх ли те е?", "Are you scared?"], ["Ма́ма ми ли́псва.", "I miss mum."]),
  S("health", ["Боли́ ли те глава́та?", "Does your head hurt?"], ["Боли́ ме ръка́та.", "My hand hurts."], ["Тря́бва ми лека́рство.", "I need medicine."], ["Днес съм по́-добре́.", "I'm better today."]),
  S("phone", ["Обади́ ми се у́тре.", "Call me tomorrow."], ["Прати́ ми съобще́ние.", "Send me a message."], ["Къде́ ми е телефо́нът?", "Where is my phone?"], ["А́на не е вкъ́щи.", "Ana is not at home."]),
  S("city", ["Къде́ тук и́ма бо́лница?", "Where is there a hospital here?"], ["Со́фия е краси́в град.", "Sofia is a beautiful city."], ["Еди́н биле́т за музе́я, мо́ля.", "One ticket for the museum, please."], ["Мо́стът е бли́зо.", "The bridge is near."]),
  S("faith", ["Чета́ Би́блията все́ки ден.", "I read the Bible every day."], ["Бог е любо́в.", "God is love."], ["Мо́лим се за́едно.", "We pray together."], ["Ве́села Ко́леда на ця́лото семе́йство!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Ми́сля, че не.", "I don't think so."], ["Това́ е су́пер иде́я!", "That's a super idea!"], ["Мо́же би си {>прав|пра́ва}.", "Maybe you're right."], ["Наи́стина ли не зна́еш?", "You really don't know?"]),
  S("home", ["Ма́ма е в ку́хнята.", "Mum is in the kitchen."], ["И́скаш ли о́ще чай?", "Do you want more tea?"], ["Обя́дът бе́ше отли́чен.", "Lunch was excellent."], ["Къде́ е ла́мпата?", "Where is the light?"]),
  S("problems", ["Телефо́нът не рабо́ти.", "The phone isn't working."], ["Загу́бих си клю́ча.", "I've lost my key."], ["Помогне́те ми, мо́ля.", "Help me, please."], ["Изви́кайте поли́ция!", "Call the police!"]),
  S("opinions", ["Не е мно́го ва́жно.", "It isn't very important."], ["Бъ́лгарският не е ле́сен.", "Bulgarian isn't easy."], ["Ми́сля, че е вя́рно.", "I think it's true."], ["Какво́ ми́слиш?", "What do you think?"]),
  S("work", ["Ше́фът ми е от Аме́рика.", "My boss is from America."], ["У́тре не рабо́тя.", "I'm not working tomorrow."], ["Сре́щата е в де́сет.", "The meeting is at ten."], ["Тря́бва ми нов компю́тър.", "I need a new computer."]),
  S("describing", ["И́маш ли но́ва кола́?", "Do you have a new car?"], ["Вода́та е студе́на.", "The water is cold."], ["Та́зи кре́пост е мно́го ста́ра.", "That fortress is very old."], ["Харе́сва ми си́ният цвят.", "I like the colour blue."]),
  S("past", ["Вче́ра валя́ дъжд.", "It rained yesterday."], ["Къде́ бе́ше?", "Where were you?"], ["Видя́х Пло́вдив.", "I saw Plovdiv."], ["Ми́налата годи́на рабо́тих в Со́фия.", "Last year I worked in Sofia."]),
  S("future", ["У́тре ще рабо́тя.", "I'll be working tomorrow."], ["Догоди́на ще хо́дя в Бълга́рия.", "Next year I'm going to Bulgaria."], ["Ще до́йдеш ли в неде́ля?", "Will you come on Sunday?"], ["Ще ча́каме тук.", "We'll wait here."]),
  S("doing-now", ["Пи́я кафе́.", "I'm drinking coffee."], ["Деца́та спят.", "The children are sleeping."], ["Какво́ чете́ш?", "What are you reading?"], ["Сега́ не мо́га да гово́ря.", "I can't talk now."]),
  S("comparing", ["Това́ кафе́ е по́-ху́баво.", "This coffee is better."], ["Брат ми е по́-висо́к от та́тко.", "My brother is taller than dad."], ["Вла́кът е по́-бърз от автобу́са.", "The train is faster than the bus."], ["Къде́ и́ма на́й-ху́бава би́ра?", "Where is the best beer?"]),
  S("connectors", ["И́скам да до́йда, но ня́мам вре́ме.", "I want to come, but I have no time."], ["{Гла́ден|Гла́дна} и {жа́ден|жа́дна} съм.", "I'm hungry and thirsty."], ["Ако́ и́маш вре́ме, обади́ ми се.", "If you have time, call me."], ["Ня́ма да до́йда, защо́то вали́.", "I won't come, because it's raining."]),
  S("story", ["Еди́н ден ще оти́да в Бълга́рия.", "One day I'm going to Bulgaria."], ["Накра́я бе́ше ху́баво.", "In the end it was nice."], ["След това́ се прибра́хме вкъ́щи.", "After that we went home."], ["Това́ е дъ́лга исто́рия.", "That's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
