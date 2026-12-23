import { WordEntry } from "./types";

// Group verbs (phrasal verbs) often seen in competitive exams.
// Our own list: meanings and examples written for this app.
const g = (word: string, meaning: string, example: string): WordEntry => ({
  word,
  meaning,
  example,
});

export const GROUP_VERBS: WordEntry[] = [
  // ---------- Bear ----------
  g("Bear out", "সমর্থন করা, সত্য প্রমাণ করা", "The facts bear out his statement."),
  g("Bear with", "ধৈর্য ধরে সহ্য করা", "Please bear with me for a few minutes."),

  // ---------- Break ----------
  g("Break down", "বিকল হওয়া / ভেঙে পড়া", "Our bus broke down on the way. / She broke down at the news."),
  g("Break into", "জোর করে ঢোকা", "Thieves broke into the shop last night."),
  g("Break out", "হঠাৎ শুরু হওয়া (যুদ্ধ, রোগ, আগুন)", "A fire broke out in the market."),
  g("Break up", "ভেঙে যাওয়া / শেষ হওয়া", "The meeting broke up at noon."),

  // ---------- Bring ----------
  g("Bring about", "ঘটানো", "Science has brought about many changes."),
  g("Bring out", "প্রকাশ করা", "The publisher will bring out a new edition."),
  g("Bring up", "লালনপালন করা / প্রসঙ্গ তোলা", "She was brought up by her grandmother. / Don't bring up that topic again."),

  // ---------- Call ----------
  g("Call for", "প্রয়োজন হওয়া / দাবি করা", "The situation calls for quick action."),
  g("Call in", "ডেকে আনা", "We called in a doctor."),
  g("Call off", "বাতিল করা", "The match was called off due to rain."),
  g("Call on", "দেখা করতে যাওয়া (কারো সাথে)", "I called on my teacher yesterday."),

  // ---------- Carry ----------
  g("Carry on", "চালিয়ে যাওয়া", "Carry on with your work."),
  g("Carry out", "পালন করা, সম্পাদন করা", "The soldiers carried out the order."),

  // ---------- Come ----------
  g("Come across", "হঠাৎ দেখা পাওয়া", "I came across an old friend at the station."),
  g("Come by", "পাওয়া, সংগ্রহ করা", "Good jobs are hard to come by."),
  g("Come off", "সংঘটিত হওয়া / সফল হওয়া", "The meeting will come off next week."),
  g("Come round", "জ্ঞান ফিরে পাওয়া / মত বদলানো", "He came round after an hour."),

  // ---------- Cut ----------
  g("Cut down", "কমানো / কেটে ফেলা", "You should cut down on sugar."),
  g("Cut off", "বিচ্ছিন্ন করা", "The flood cut off the village from the town."),

  // ---------- Do / Fall ----------
  g("Do away with", "বিলুপ্ত করা, বাদ দেওয়া", "We should do away with old customs."),
  g("Do without", "ছাড়াই চলা", "I can't do without my phone."),
  g("Fall back on", "শেষ ভরসা হিসেবে আশ্রয় নেওয়া", "He has some savings to fall back on."),
  g("Fall out", "ঝগড়া করা", "The two friends fell out over money."),
  g("Fall through", "ব্যর্থ হওয়া", "The plan fell through for lack of money."),

  // ---------- Get ----------
  g("Get along (with)", "মিলেমিশে চলা", "She gets along well with her colleagues."),
  g("Get over", "কাটিয়ে ওঠা, সেরে ওঠা", "He has got over his illness."),
  g("Get rid of", "মুক্তি পাওয়া, দূর করা", "We must get rid of bad habits."),
  g("Get through", "পাস করা / শেষ করা", "He got through the exam."),

  // ---------- Give ----------
  g("Give away", "বিলিয়ে দেওয়া / ফাঁস করা", "He gave away his books to the poor."),
  g("Give in", "নতি স্বীকার করা", "The enemy finally gave in."),
  g("Give up", "ছেড়ে দেওয়া, ত্যাগ করা", "He gave up smoking."),
  g("Give way", "ভেঙে পড়া / জায়গা ছেড়ে দেওয়া", "The old bridge gave way under the truck."),

  // ---------- Go ----------
  g("Go through", "মনোযোগ দিয়ে পড়া / ভোগ করা", "Go through the letter carefully. / She went through a lot of pain."),
  g("Go on", "চলতে থাকা", "The meeting went on for hours."),

  // ---------- Hold ----------
  g("Hold on", "অপেক্ষা করা / ধরে থাকা", "Hold on, I'll be back in a minute."),
  g("Hold up", "আটকে রাখা, বিলম্বিত করা", "We were held up by a traffic jam."),

  // ---------- Keep ----------
  g("Keep up", "বজায় রাখা", "Keep up the good work."),
  g("Keep up with", "তাল মিলিয়ে চলা", "I can't keep up with his speed."),

  // ---------- Look ----------
  g("Look after", "দেখাশোনা করা", "She looks after her old parents."),
  g("Look down upon", "অবজ্ঞা করা", "Don't look down upon the poor."),
  g("Look for", "খোঁজা", "I am looking for my lost key."),
  g("Look forward to", "সাগ্রহে অপেক্ষা করা", "I am looking forward to meeting you."),
  g("Look into", "তদন্ত করা", "The police are looking into the matter."),
  g("Look up", "(অভিধানে) খোঁজা / উন্নতি হওয়া", "Look up the word in the dictionary."),
  g("Look up to", "শ্রদ্ধা করা", "Students look up to their teachers."),

  // ---------- Make ----------
  g("Make out", "বুঝতে পারা", "I can't make out what he is saying."),
  g("Make up", "পূরণ করা / বানিয়ে বলা / মিটমাট করা", "He made up a story. / They quarrelled but soon made up."),
  g("Make up for", "ক্ষতিপূরণ করা", "Work hard to make up for lost time."),

  // ---------- Put ----------
  g("Put off", "স্থগিত করা", "Never put off till tomorrow what you can do today."),
  g("Put on", "পরিধান করা", "Put on your coat; it's cold."),
  g("Put out", "নেভানো", "The firemen put out the fire."),
  g("Put up with", "সহ্য করা", "I can't put up with his rude behaviour."),

  // ---------- Run ----------
  g("Run after", "পেছনে ছোটা", "Don't run after money."),
  g("Run into", "হঠাৎ দেখা হওয়া / ঝামেলায় পড়া", "I ran into an old classmate in Dhaka."),
  g("Run out of", "ফুরিয়ে যাওয়া", "We have run out of sugar."),
  g("Run over", "চাপা দেওয়া", "The boy was run over by a car."),

  // ---------- See / Set ----------
  g("See off", "বিদায় জানাতে যাওয়া", "I went to the airport to see off my uncle."),
  g("Set in", "শুরু হওয়া (ঋতু, রোগ)", "The rainy season has set in."),
  g("Set off", "যাত্রা শুরু করা", "We set off for Cox's Bazar early in the morning."),
  g("Set up", "প্রতিষ্ঠা করা", "He set up a school in his village."),

  // ---------- Stand ----------
  g("Stand by", "পাশে থাকা, সমর্থন করা", "I will stand by you in any danger."),
  g("Stand for", "প্রতিনিধিত্ব করা / অর্থ বোঝানো", "UN stands for the United Nations."),

  // ---------- Take ----------
  g("Take after", "(চেহারা বা স্বভাবে) মতো হওয়া", "He takes after his father."),
  g("Take off", "খোলা / উড্ডয়ন করা", "Take off your shoes. / The plane took off on time."),
  g("Take over", "দায়িত্ব নেওয়া", "He took over as manager last month."),
  g("Take up", "শুরু করা, গ্রহণ করা", "She took up painting as a hobby."),

  // ---------- Turn ----------
  g("Turn down", "প্রত্যাখ্যান করা", "He turned down the job offer."),
  g("Turn out", "প্রমাণিত হওয়া / বের করে দেওয়া", "The news turned out to be false."),
  g("Turn up", "উপস্থিত হওয়া", "Only ten people turned up at the meeting."),
];
