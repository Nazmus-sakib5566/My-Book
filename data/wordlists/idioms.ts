import { WordEntry } from "./types";

// Idioms and phrases often seen in competitive exams.
// Our own list: meanings and examples written for this app.
const i = (word: string, meaning: string, example: string): WordEntry => ({
  word,
  meaning,
  example,
});

export const IDIOMS: WordEntry[] = [
  // ---------- A ----------
  i("A bed of roses", "সুখের জীবন / আরামদায়ক অবস্থা", "Life is not a bed of roses."),
  i("A bolt from the blue", "বিনা মেঘে বজ্রপাত, আকস্মিক বিপদ", "His sudden death came as a bolt from the blue."),
  i("A bird's eye view", "সংক্ষিপ্ত ধারণা / উঁচু থেকে দেখা দৃশ্য", "The tower gives a bird's eye view of the city."),
  i("A black sheep", "কুলাঙ্গার", "He is the black sheep of the family."),
  i("A dark horse", "অপ্রত্যাশিত বিজয়ী / অপরিচিত প্রতিদ্বন্দ্বী", "The new candidate turned out to be a dark horse."),
  i("A fair-weather friend", "সুসময়ের বন্ধু", "He proved to be a fair-weather friend when I lost my job."),
  i("A far cry", "অনেক দূরের ব্যাপার, ব্যাপক পার্থক্য", "His new flat is a far cry from his village hut."),
  i("A hard nut to crack", "কঠিন সমস্যা / কঠিন মানুষ", "The final question was a hard nut to crack."),
  i("A man of letters", "সাহিত্যিক, পণ্ডিত ব্যক্তি", "Rabindranath Tagore was a man of letters."),
  i("A man of straw", "অপদার্থ / প্রভাবহীন লোক", "Don't rely on him; he is a man of straw."),
  i("A red-letter day", "স্মরণীয় দিন", "The day I passed the BCS was a red-letter day for me."),
  i("A white elephant", "ব্যয়বহুল কিন্তু অকেজো জিনিস", "The unused stadium has become a white elephant."),
  i("A wild goose chase", "বৃথা চেষ্টা", "Searching for the ring in the river was a wild goose chase."),
  i("Above board", "সৎ ও খোলামেলা", "The deal was completely above board."),
  i("Add fuel to the fire", "আগুনে ঘি ঢালা, অবস্থা আরও খারাপ করা", "His rude reply only added fuel to the fire."),
  i("Against the grain", "স্বভাববিরুদ্ধ", "Telling a lie goes against the grain for her."),
  i("All at sea", "দিশেহারা", "I was all at sea in the chemistry exam."),
  i("At a loss", "কিংকর্তব্যবিমূঢ়", "I was at a loss what to do next."),
  i("At a stone's throw", "খুব কাছে", "The school is at a stone's throw from my house."),
  i("At daggers drawn", "চরম শত্রুভাবাপন্ন", "The two neighbours are at daggers drawn."),
  i("At one's wit's end", "হতবুদ্ধি, দিশেহারা", "She was at her wit's end trying to calm the baby."),
  i("At sixes and sevens", "বিশৃঙ্খল অবস্থায়", "After the party, the room was at sixes and sevens."),
  i("At the eleventh hour", "শেষ মুহূর্তে", "He submitted the form at the eleventh hour."),

  // ---------- B ----------
  i("Bad blood", "শত্রুতা, বিদ্বেষ", "There is bad blood between the two families."),
  i("Beat about the bush", "ঘুরিয়ে কথা বলা", "Stop beating about the bush and tell me the truth."),
  i("Bell the cat", "বিপজ্জনক কাজের দায়িত্ব নেওয়া", "Who will bell the cat and complain to the boss?"),
  i("Between the devil and the deep sea", "উভয় সংকটে", "I was between the devil and the deep sea."),
  i("Bite the dust", "পরাজিত হওয়া / মারা যাওয়া", "Many big companies bit the dust during the crisis."),
  i("Blow one's own trumpet", "নিজের ঢাক নিজে পেটানো, আত্মপ্রশংসা করা", "He always blows his own trumpet."),
  i("Break the ice", "জড়তা ভাঙা, আলাপ শুরু করা", "The teacher told a joke to break the ice."),
  i("Burn the midnight oil", "গভীর রাত পর্যন্ত পড়াশোনা বা কাজ করা", "She burnt the midnight oil before the exam."),
  i("By fits and starts", "থেমে থেমে, অনিয়মিতভাবে", "He studies by fits and starts."),
  i("By hook or by crook", "যে কোনো উপায়ে", "He wants to win the election by hook or by crook."),
  i("By leaps and bounds", "দ্রুতগতিতে", "The IT sector is growing by leaps and bounds."),

  // ---------- C ----------
  i("Call a spade a spade", "স্পষ্ট কথা বলা", "He is not afraid to call a spade a spade."),
  i("Call it a day", "দিনের কাজ শেষ করা", "We have worked enough; let's call it a day."),
  i("Carry the day", "জয়লাভ করা", "Hard work carried the day for our team."),
  i("Cats and dogs", "মুষলধারে (বৃষ্টি)", "It was raining cats and dogs."),
  i("Cold war", "স্নায়ুযুদ্ধ, চাপা শত্রুতা", "There is a cold war between the two officers."),
  i("Crocodile tears", "মায়াকান্না", "Don't be fooled by his crocodile tears."),
  i("Cry over spilt milk", "অতীতের ক্ষতির জন্য বৃথা আফসোস করা", "It's no use crying over spilt milk."),
  i("Cut a sorry figure", "হাস্যকর বা করুণ অবস্থায় পড়া", "He cut a sorry figure at the debate."),

  // ---------- D–E ----------
  i("Dead letter", "অকার্যকর আইন বা নিয়ম", "The old law has become a dead letter."),
  i("Dog in the manger", "যে নিজেও ভোগ করে না, অন্যকেও করতে দেয় না", "Don't be a dog in the manger; lend him the book you never read."),
  i("Down to earth", "বাস্তববাদী ও নিরহংকার", "Despite his fame, he is very down to earth."),
  i("Eat humble pie", "অপমান স্বীকার করে ক্ষমা চাওয়া", "He had to eat humble pie after his mistake."),
  i("Every inch", "পুরোপুরি", "He is every inch a gentleman."),

  // ---------- F ----------
  i("Face the music", "নিজের কাজের ফল ভোগ করা, সমালোচনার মুখোমুখি হওয়া", "If you cheat, you will have to face the music."),
  i("Fish in troubled waters", "ঘোলা জলে মাছ ধরা, সুযোগের অপব্যবহার করা", "Some people fish in troubled waters during a crisis."),
  i("Flesh and blood", "রক্তমাংসের মানুষ / আপনজন", "How can you treat your own flesh and blood so badly?"),
  i("From hand to mouth", "দিন আনে দিন খায় অবস্থায়", "The poor labourers live from hand to mouth."),
  i("From pillar to post", "এক জায়গা থেকে আরেক জায়গায় (বৃথা ছোটাছুটি)", "He ran from pillar to post for a job."),

  // ---------- G–H ----------
  i("Get into hot water", "বিপদে পড়া", "He got into hot water for breaking the rule."),
  i("Give up the ghost", "মারা যাওয়া", "The old man gave up the ghost last night."),
  i("Gift of the gab", "বাকপটুতা", "A salesman needs the gift of the gab."),
  i("Hand in glove", "ঘনিষ্ঠ সহযোগী (সাধারণত খারাপ কাজে)", "The thief was hand in glove with the guard."),
  i("Hit the nail on the head", "ঠিক কথাটি বলা", "You hit the nail on the head with that answer."),
  i("Hold water", "যুক্তিসংগত হওয়া", "His excuse does not hold water."),
  i("Hue and cry", "হইচই, শোরগোল", "There was a hue and cry over the price hike."),

  // ---------- I–K ----------
  i("In black and white", "লিখিতভাবে", "Please give me the agreement in black and white."),
  i("In a nutshell", "সংক্ষেপে", "In a nutshell, we need more money."),
  i("In the long run", "অবশেষে, দীর্ঘ মেয়াদে", "Honesty pays in the long run."),
  i("In the nick of time", "ঠিক সময়ে", "The doctor arrived in the nick of time."),
  i("Keep one's fingers crossed", "সাফল্যের আশায় থাকা", "I am keeping my fingers crossed for the result."),
  i("Kill two birds with one stone", "এক ঢিলে দুই পাখি মারা", "By cycling to work, I kill two birds with one stone."),

  // ---------- L ----------
  i("Leave no stone unturned", "যথাসাধ্য চেষ্টা করা", "The police left no stone unturned to find the child."),
  i("Let the cat out of the bag", "গোপন কথা ফাঁস করা", "She let the cat out of the bag about the surprise party."),
  i("Lion's share", "সিংহভাগ, বড় অংশ", "The eldest son got the lion's share of the property."),
  i("Lip service", "মুখে সমর্থন (কাজে নয়)", "Leaders often pay lip service to the poor."),

  // ---------- M–N ----------
  i("Make both ends meet", "আয়-ব্যয়ের সংগতি রাখা", "It is hard to make both ends meet with such a small salary."),
  i("Nip in the bud", "অঙ্কুরে বিনাশ করা", "The plot was nipped in the bud."),
  i("Null and void", "বাতিল, অকার্যকর", "The contract was declared null and void."),

  // ---------- O ----------
  i("Once in a blue moon", "কালেভদ্রে", "He visits us once in a blue moon."),
  i("Out of the question", "অসম্ভব", "Going out in this storm is out of the question."),
  i("Over head and ears", "সম্পূর্ণভাবে (ডুবে থাকা)", "He is over head and ears in debt."),

  // ---------- P–R ----------
  i("Piece of cake", "খুব সহজ কাজ", "The first question was a piece of cake."),
  i("Pros and cons", "সুবিধা-অসুবিধা", "Consider the pros and cons before deciding."),
  i("Put the cart before the horse", "উল্টো কাজ করা", "Buying a car before learning to drive is putting the cart before the horse."),
  i("Rain or shine", "যে অবস্থাই হোক", "Rain or shine, he goes for a walk every morning."),
  i("Read between the lines", "অন্তর্নিহিত অর্থ বোঝা", "Read between the lines of his letter."),

  // ---------- S ----------
  i("Safe and sound", "নিরাপদে, অক্ষত অবস্থায়", "The children came back safe and sound."),
  i("See eye to eye", "একমত হওয়া", "We don't see eye to eye on politics."),
  i("Show a clean pair of heels", "পালিয়ে যাওয়া", "The thief showed a clean pair of heels when he saw the police."),
  i("Smell a rat", "সন্দেহ করা", "When he refused to show the receipt, I smelt a rat."),
  i("Spill the beans", "গোপন কথা ফাঁস করা", "Who spilled the beans about the exam questions?"),

  // ---------- T ----------
  i("Take to one's heels", "দৌড়ে পালানো", "The boys took to their heels when the dog barked."),
  i("The apple of one's eye", "নয়নের মণি, অতি প্রিয়", "The little girl is the apple of her father's eye."),
  i("Through thick and thin", "সব অবস্থায়, সুখে-দুঃখে", "A true friend stands by you through thick and thin."),
  i("Turn a deaf ear", "কর্ণপাত না করা", "He turned a deaf ear to my advice."),

  // ---------- U–Z ----------
  i("Under the weather", "অসুস্থ বোধ করা", "I am feeling a bit under the weather today."),
  i("Up to the mark", "মানসম্মত", "Your work is not up to the mark."),
  i("Ups and downs", "উত্থান-পতন", "Life is full of ups and downs."),
  i("Win hands down", "অনায়াসে জেতা", "Our team won hands down."),
  i("With a heavy heart", "ভারাক্রান্ত মনে", "She left her village with a heavy heart."),
];
