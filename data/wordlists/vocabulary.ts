import { WordEntry } from "./types";

// Vocabulary often seen in competitive exams (BCS, bank, admission).
// Our own list: meanings and examples written for this app.
const v = (
  word: string,
  pos: string,
  meaning: string,
  synonyms: string[],
  antonyms: string[],
  example: string
): WordEntry => ({
  word,
  pos,
  meaning,
  synonyms: synonyms.length ? synonyms : undefined,
  antonyms: antonyms.length ? antonyms : undefined,
  example,
});

export const VOCABULARY: WordEntry[] = [
  // ---------- A ----------
  v("Abandon", "verb", "পরিত্যাগ করা", ["desert", "forsake", "leave"], ["keep", "retain"], "They had to abandon the car in the flood."),
  v("Abate", "verb", "হ্রাস পাওয়া, কমে আসা", ["subside", "lessen", "diminish"], ["increase", "intensify"], "The storm began to abate after midnight."),
  v("Abolish", "verb", "বিলুপ্ত করা", ["end", "eliminate", "repeal"], ["establish", "create"], "Slavery was abolished long ago."),
  v("Abundant", "adj", "প্রচুর", ["plentiful", "ample", "copious"], ["scarce", "meagre"], "Bangladesh has abundant water resources."),
  v("Accelerate", "verb", "গতি বাড়ানো", ["speed up", "hasten", "quicken"], ["slow down", "decelerate"], "The driver accelerated on the highway."),
  v("Accurate", "adj", "নির্ভুল", ["exact", "precise", "correct"], ["inaccurate", "wrong"], "Keep an accurate record of your expenses."),
  v("Acquire", "verb", "অর্জন করা", ["obtain", "gain", "earn"], ["lose", "forfeit"], "She acquired good English by reading daily."),
  v("Adamant", "adj", "অনমনীয়, অটল", ["firm", "unyielding", "stubborn"], ["flexible", "yielding"], "He was adamant that he would not resign."),
  v("Adversity", "noun", "দুর্দশা, বিপদ", ["hardship", "misfortune", "trouble"], ["prosperity", "fortune"], "A true friend stands by you in adversity."),
  v("Affluent", "adj", "ধনী, সচ্ছল", ["wealthy", "rich", "prosperous"], ["poor", "needy"], "They live in an affluent area of the city."),
  v("Aggravate", "verb", "আরো খারাপ করা", ["worsen", "intensify"], ["alleviate", "ease"], "Scratching will only aggravate the wound."),
  v("Alleviate", "verb", "লাঘব করা", ["relieve", "ease", "mitigate"], ["aggravate", "worsen"], "The medicine alleviated his pain."),
  v("Ambiguous", "adj", "দ্ব্যর্থক, অস্পষ্ট", ["unclear", "vague", "equivocal"], ["clear", "explicit"], "His answer was ambiguous and confused everyone."),
  v("Amiable", "adj", "অমায়িক, বন্ধুসুলভ", ["friendly", "pleasant", "genial"], ["hostile", "unfriendly"], "Our new neighbour is an amiable man."),
  v("Anonymous", "adj", "নামহীন, বেনামী", ["unnamed", "unknown"], ["named", "known"], "The donor wished to remain anonymous."),
  v("Apathy", "noun", "উদাসীনতা", ["indifference", "unconcern"], ["interest", "enthusiasm"], "Voter apathy led to a low turnout."),
  v("Arrogant", "adj", "উদ্ধত, অহংকারী", ["haughty", "proud", "conceited"], ["humble", "modest"], "His arrogant manner annoyed his colleagues."),
  v("Authentic", "adj", "খাঁটি, প্রামাণিক", ["genuine", "real", "original"], ["fake", "false"], "This is an authentic copy of the document."),
  v("Avid", "adj", "আগ্রহী, উৎসুক", ["eager", "keen", "enthusiastic"], ["indifferent"], "She is an avid reader of novels."),

  // ---------- B ----------
  v("Barren", "adj", "অনুর্বর, বন্ধ্যা", ["infertile", "unproductive", "sterile"], ["fertile", "fruitful"], "Nothing grows on this barren land."),
  v("Benevolent", "adj", "দয়ালু, পরোপকারী", ["kind", "charitable", "generous"], ["malevolent", "cruel"], "A benevolent man built the school for the village."),
  v("Bewilder", "verb", "হতবুদ্ধি করা", ["confuse", "puzzle", "baffle"], ["enlighten", "clarify"], "The complex rules bewildered the new students."),
  v("Blunder", "noun", "মারাত্মক ভুল", ["mistake", "error", "slip"], ["accuracy"], "Signing the deal without reading it was a blunder."),
  v("Bold", "adj", "সাহসী", ["brave", "daring", "courageous"], ["timid", "cowardly"], "It was a bold decision to start a business."),
  v("Brittle", "adj", "ভঙ্গুর", ["fragile", "breakable"], ["tough", "flexible"], "Old glass becomes brittle."),
  v("Brevity", "noun", "সংক্ষিপ্ততা", ["shortness", "conciseness"], ["length", "verbosity"], "Brevity is the soul of wit."),

  // ---------- C ----------
  v("Callous", "adj", "নির্দয়, অনুভূতিহীন", ["heartless", "insensitive", "cruel"], ["kind", "caring"], "It was callous of him to laugh at the victims."),
  v("Candid", "adj", "অকপট, স্পষ্টভাষী", ["frank", "honest", "open"], ["evasive", "secretive"], "I want your candid opinion."),
  v("Capricious", "adj", "খামখেয়ালি", ["fickle", "unpredictable", "whimsical"], ["steady", "consistent"], "The weather here is capricious."),
  v("Cautious", "adj", "সতর্ক", ["careful", "wary", "prudent"], ["careless", "reckless"], "Be cautious when you cross the road."),
  v("Clarify", "verb", "স্পষ্ট করা", ["explain", "clear up", "elucidate"], ["confuse", "obscure"], "Could you clarify your last point?"),
  v("Coherent", "adj", "সুসংগত, সামঞ্জস্যপূর্ণ", ["logical", "consistent", "clear"], ["incoherent", "confused"], "She gave a coherent account of the event."),
  v("Commence", "verb", "শুরু করা", ["begin", "start", "initiate"], ["end", "finish", "conclude"], "The exam will commence at 10 a.m."),
  v("Compassion", "noun", "সহানুভূতি, করুণা", ["sympathy", "pity", "mercy"], ["cruelty", "indifference"], "Doctors should treat patients with compassion."),
  v("Concise", "adj", "সংক্ষিপ্ত", ["brief", "short", "succinct"], ["lengthy", "wordy"], "Write a concise summary of the passage."),
  v("Conspicuous", "adj", "সুস্পষ্ট, দৃষ্টিগোচর", ["noticeable", "obvious", "prominent"], ["inconspicuous", "hidden"], "Her red dress was conspicuous in the crowd."),
  v("Contempt", "noun", "ঘৃণা, অবজ্ঞা", ["scorn", "disdain", "disregard"], ["respect", "admiration"], "He looked at the liar with contempt."),
  v("Credible", "adj", "বিশ্বাসযোগ্য", ["believable", "reliable", "plausible"], ["incredible", "doubtful"], "The witness gave a credible statement."),
  v("Curb", "verb", "দমন করা, নিয়ন্ত্রণ করা", ["restrain", "control", "check"], ["encourage", "release"], "The government took steps to curb inflation."),

  // ---------- D ----------
  v("Dearth", "noun", "অভাব, ঘাটতি", ["scarcity", "shortage", "lack"], ["abundance", "plenty"], "There is a dearth of skilled teachers in rural areas."),
  v("Debris", "noun", "ধ্বংসাবশেষ", ["rubble", "remains", "wreckage"], [], "Workers cleared the debris after the earthquake."),
  v("Decipher", "verb", "পাঠোদ্ধার করা", ["decode", "interpret", "make out"], ["encode"], "I can't decipher his handwriting."),
  v("Defy", "verb", "অমান্য করা", ["disobey", "resist", "challenge"], ["obey", "comply"], "The workers defied the order to stop the strike."),
  v("Deteriorate", "verb", "অবনতি হওয়া", ["worsen", "decline", "degenerate"], ["improve", "progress"], "His health deteriorated quickly."),
  v("Diligent", "adj", "পরিশ্রমী, অধ্যবসায়ী", ["hardworking", "industrious", "assiduous"], ["lazy", "idle"], "Diligent students rarely fail."),
  v("Discard", "verb", "বাতিল করা, ফেলে দেওয়া", ["throw away", "reject", "dispose of"], ["keep", "retain"], "Discard the old files you don't need."),
  v("Disdain", "noun", "অবজ্ঞা", ["contempt", "scorn"], ["respect", "regard"], "She treated his offer with disdain."),
  v("Dismal", "adj", "বিষণ্ন, নিরানন্দ", ["gloomy", "dreary", "bleak"], ["cheerful", "bright"], "The team gave a dismal performance."),
  v("Docile", "adj", "বাধ্য, শান্ত", ["obedient", "submissive", "tame"], ["rebellious", "stubborn"], "The horse was docile and easy to ride."),
  v("Dormant", "adj", "সুপ্ত, নিষ্ক্রিয়", ["inactive", "sleeping", "latent"], ["active", "awake"], "The volcano has been dormant for years."),
  v("Durable", "adj", "টেকসই", ["lasting", "long-lasting", "sturdy"], ["fragile", "flimsy"], "These shoes are made of durable leather."),

  // ---------- E ----------
  v("Eccentric", "adj", "উদ্ভট, খেয়ালি", ["odd", "strange", "peculiar"], ["normal", "conventional"], "The eccentric old man talks to his plants."),
  v("Elegant", "adj", "মার্জিত, রুচিশীল", ["graceful", "stylish", "refined"], ["clumsy", "crude"], "She wore an elegant saree to the wedding."),
  v("Eliminate", "verb", "দূর করা, বাদ দেওয়া", ["remove", "eradicate", "get rid of"], ["include", "add"], "We must eliminate corruption from society."),
  v("Eloquent", "adj", "বাগ্মী, সুবক্তা", ["articulate", "fluent", "expressive"], ["inarticulate"], "He made an eloquent speech on independence."),
  v("Elusive", "adj", "অধরা, ধরা দেয় না এমন", ["evasive", "slippery", "hard to find"], ["obvious"], "Success remained elusive for many years."),
  v("Emancipate", "verb", "মুক্ত করা", ["free", "liberate", "release"], ["enslave", "confine"], "Education emancipates people from ignorance."),
  v("Eminent", "adj", "বিখ্যাত, বিশিষ্ট", ["famous", "distinguished", "renowned"], ["unknown", "obscure"], "He is an eminent scientist of the country."),
  v("Endeavour", "noun", "প্রচেষ্টা", ["attempt", "effort", "try"], [], "All our endeavours to save him failed."),
  v("Enormous", "adj", "বিশাল, প্রকাণ্ড", ["huge", "vast", "immense"], ["tiny", "small"], "The project needs an enormous amount of money."),
  v("Ephemeral", "adj", "ক্ষণস্থায়ী", ["short-lived", "fleeting", "transient"], ["permanent", "lasting"], "Fame on social media is often ephemeral."),
  v("Eradicate", "verb", "নির্মূল করা", ["eliminate", "wipe out", "root out"], ["establish", "plant"], "The campaign aims to eradicate polio."),
  v("Evident", "adj", "সুস্পষ্ট", ["clear", "obvious", "apparent"], ["doubtful", "hidden"], "It was evident that he was tired."),
  v("Exaggerate", "verb", "অতিরঞ্জিত করা", ["overstate", "magnify", "inflate"], ["understate", "minimise"], "Don't exaggerate the problem."),
  v("Explicit", "adj", "সুস্পষ্ট, খোলাখুলি", ["clear", "plain", "direct"], ["implicit", "vague"], "The teacher gave explicit instructions."),

  // ---------- F ----------
  v("Fabricate", "verb", "বানানো, মিথ্যা রচনা করা", ["invent", "make up", "forge"], [], "He fabricated a story to avoid punishment."),
  v("Feasible", "adj", "সম্ভবপর, বাস্তবসম্মত", ["possible", "practicable", "viable"], ["impossible", "impractical"], "Is the plan financially feasible?"),
  v("Feeble", "adj", "দুর্বল", ["weak", "frail", "faint"], ["strong", "robust"], "The old man gave a feeble smile."),
  v("Ferocious", "adj", "হিংস্র, ভয়ংকর", ["fierce", "savage", "wild"], ["gentle", "tame"], "A ferocious tiger lives in the Sundarbans."),
  v("Fragile", "adj", "ভঙ্গুর, নাজুক", ["delicate", "brittle", "breakable"], ["strong", "sturdy"], "Handle the box carefully; it is fragile."),
  v("Frugal", "adj", "মিতব্যয়ী", ["thrifty", "economical", "sparing"], ["extravagant", "wasteful"], "A frugal family saves money every month."),
  v("Futile", "adj", "নিষ্ফল, বৃথা", ["useless", "vain", "fruitless"], ["useful", "fruitful"], "It is futile to argue with him."),

  // ---------- G ----------
  v("Generous", "adj", "উদার, দানশীল", ["liberal", "charitable", "kind"], ["mean", "stingy"], "He is generous to the poor."),
  v("Genuine", "adj", "আসল, খাঁটি", ["real", "authentic", "true"], ["fake", "false"], "Is this a genuine leather bag?"),
  v("Gloomy", "adj", "বিষণ্ন, অন্ধকারাচ্ছন্ন", ["dark", "dismal", "sad"], ["bright", "cheerful"], "It was a gloomy, rainy day."),
  v("Gratitude", "noun", "কৃতজ্ঞতা", ["thankfulness", "appreciation"], ["ingratitude"], "I expressed my gratitude to my teacher."),
  v("Gregarious", "adj", "মিশুক, দলপ্রিয়", ["sociable", "outgoing", "friendly"], ["unsociable", "reserved"], "He is gregarious and loves parties."),

  // ---------- H ----------
  v("Haughty", "adj", "অহংকারী, দাম্ভিক", ["arrogant", "proud", "snobbish"], ["humble", "modest"], "The haughty officer ignored the visitors."),
  v("Hazard", "noun", "বিপদ, ঝুঁকি", ["danger", "risk", "peril"], ["safety"], "Smoking is a health hazard."),
  v("Hostile", "adj", "শত্রুভাবাপন্ন", ["unfriendly", "aggressive", "antagonistic"], ["friendly", "amiable"], "The crowd was hostile to the speaker."),
  v("Humble", "adj", "বিনয়ী, নম্র", ["modest", "meek", "unassuming"], ["proud", "arrogant"], "Despite his success, he remained humble."),
  v("Hypocrite", "noun", "ভণ্ড", ["pretender", "deceiver", "fraud"], [], "A hypocrite says one thing and does another."),

  // ---------- I ----------
  v("Imminent", "adj", "আসন্ন", ["impending", "approaching", "near"], ["distant", "remote"], "Dark clouds warned of an imminent storm."),
  v("Impartial", "adj", "নিরপেক্ষ", ["neutral", "unbiased", "fair"], ["biased", "partial"], "A judge must be impartial."),
  v("Impede", "verb", "বাধা দেওয়া", ["hinder", "obstruct", "hamper"], ["help", "assist"], "Heavy rain impeded the rescue work."),
  v("Incessant", "adj", "অবিরাম", ["constant", "ceaseless", "continuous"], ["occasional", "intermittent"], "The incessant noise kept me awake."),
  v("Indigenous", "adj", "দেশীয়, আদিবাসী", ["native", "local", "aboriginal"], ["foreign", "alien"], "Indigenous people live in the hill tracts."),
  v("Indolent", "adj", "অলস", ["lazy", "idle", "sluggish"], ["diligent", "industrious"], "An indolent student wastes his time."),
  v("Inevitable", "adj", "অনিবার্য", ["unavoidable", "certain", "inescapable"], ["avoidable", "uncertain"], "Death is inevitable."),
  v("Infamous", "adj", "কুখ্যাত", ["notorious", "disreputable"], ["famous", "honourable"], "He was an infamous robber of the area."),
  v("Innocent", "adj", "নির্দোষ, নিষ্পাপ", ["guiltless", "blameless", "pure"], ["guilty", "culpable"], "The court found him innocent."),
  v("Intrepid", "adj", "নির্ভীক", ["fearless", "brave", "bold"], ["timid", "cowardly"], "Intrepid explorers reached the South Pole."),

  // ---------- J–K ----------
  v("Jeopardy", "noun", "বিপদ, ঝুঁকি", ["danger", "peril", "risk"], ["safety", "security"], "The floods put thousands of lives in jeopardy."),
  v("Jovial", "adj", "হাসিখুশি, আমুদে", ["cheerful", "merry", "jolly"], ["gloomy", "sad"], "Our jovial uncle makes everyone laugh."),
  v("Judicious", "adj", "বিচক্ষণ", ["wise", "prudent", "sensible"], ["foolish", "unwise"], "A judicious use of money saves trouble later."),
  v("Keen", "adj", "আগ্রহী, তীক্ষ্ণ", ["eager", "enthusiastic", "sharp"], ["indifferent", "dull"], "She is keen to learn Japanese."),

  // ---------- L ----------
  v("Lament", "verb", "বিলাপ করা, শোক করা", ["mourn", "grieve", "wail"], ["rejoice", "celebrate"], "The nation lamented the death of the poet."),
  v("Lavish", "adj", "অমিতব্যয়ী, প্রচুর", ["extravagant", "luxurious", "generous"], ["frugal", "meagre"], "They held a lavish wedding party."),
  v("Lethargic", "adj", "অবসন্ন, নিস্তেজ", ["sluggish", "tired", "inactive"], ["energetic", "lively"], "Hot weather makes me lethargic."),
  v("Lucid", "adj", "প্রাঞ্জল, স্পষ্ট", ["clear", "plain", "intelligible"], ["confusing", "obscure"], "He explained the theory in lucid language."),
  v("Lucrative", "adj", "লাভজনক", ["profitable", "rewarding", "gainful"], ["unprofitable"], "Software is a lucrative business today."),

  // ---------- M ----------
  v("Magnanimous", "adj", "মহানুভব, উদারচিত্ত", ["generous", "noble", "big-hearted"], ["mean", "petty"], "He was magnanimous in victory."),
  v("Malevolent", "adj", "বিদ্বেষপূর্ণ", ["malicious", "spiteful", "hostile"], ["benevolent", "kind"], "The villain had a malevolent smile."),
  v("Meagre", "adj", "অপর্যাপ্ত, সামান্য", ["scanty", "insufficient", "poor"], ["ample", "abundant"], "He lives on a meagre income."),
  v("Meticulous", "adj", "অতি যত্নশীল, খুঁতখুঁতে", ["careful", "precise", "thorough"], ["careless", "sloppy"], "She keeps meticulous notes in class."),
  v("Mitigate", "verb", "প্রশমিত করা", ["lessen", "reduce", "alleviate"], ["aggravate", "increase"], "Planting trees can mitigate the effects of heat."),
  v("Mundane", "adj", "জাগতিক, সাধারণ", ["ordinary", "routine", "dull"], ["extraordinary", "spiritual"], "He was tired of the mundane office work."),

  // ---------- N–O ----------
  v("Naive", "adj", "সরল, অনভিজ্ঞ", ["innocent", "simple", "gullible"], ["experienced", "shrewd"], "It was naive of him to trust a stranger."),
  v("Negligent", "adj", "অবহেলাকারী", ["careless", "neglectful", "lax"], ["careful", "attentive"], "The negligent driver caused the accident."),
  v("Notorious", "adj", "কুখ্যাত", ["infamous", "disreputable"], ["reputable", "famous"], "The area is notorious for traffic jams."),
  v("Novice", "noun", "আনাড়ি, শিক্ষানবিশ", ["beginner", "learner", "newcomer"], ["expert", "veteran"], "He is a novice at chess."),
  v("Obedient", "adj", "বাধ্য", ["dutiful", "compliant", "docile"], ["disobedient", "defiant"], "An obedient child listens to his parents."),
  v("Obscure", "adj", "অস্পষ্ট, অখ্যাত", ["unclear", "vague", "unknown"], ["clear", "famous"], "The meaning of the poem is obscure."),
  v("Obsolete", "adj", "অপ্রচলিত, সেকেলে", ["outdated", "out of date", "archaic"], ["modern", "current"], "Typewriters are now obsolete."),
  v("Obstinate", "adj", "একগুঁয়ে, জেদি", ["stubborn", "headstrong", "inflexible"], ["flexible", "docile"], "The obstinate boy refused to apologise."),
  v("Optimistic", "adj", "আশাবাদী", ["hopeful", "positive", "confident"], ["pessimistic", "gloomy"], "We are optimistic about the result."),

  // ---------- P ----------
  v("Paramount", "adj", "সর্বোচ্চ, সর্বপ্রধান", ["supreme", "chief", "foremost"], ["minor", "secondary"], "Safety is of paramount importance."),
  v("Pathetic", "adj", "করুণ, শোচনীয়", ["pitiful", "miserable", "sad"], ["admirable", "cheerful"], "The refugees lived in pathetic conditions."),
  v("Perpetual", "adj", "চিরস্থায়ী, অবিরাম", ["eternal", "everlasting", "constant"], ["temporary", "brief"], "He lives in perpetual fear."),
  v("Pessimistic", "adj", "নৈরাশ্যবাদী", ["gloomy", "negative", "cynical"], ["optimistic", "hopeful"], "Don't be so pessimistic about the future."),
  v("Pragmatic", "adj", "বাস্তববাদী", ["practical", "realistic", "sensible"], ["idealistic", "impractical"], "We need a pragmatic solution."),
  v("Prudent", "adj", "বিচক্ষণ, দূরদর্শী", ["wise", "sensible", "careful"], ["rash", "reckless"], "It is prudent to save for the future."),
  v("Punctual", "adj", "সময়ানুবর্তী", ["prompt", "on time", "timely"], ["late", "unpunctual"], "A punctual student never misses the first class."),

  // ---------- Q–R ----------
  v("Quarrel", "noun", "ঝগড়া, বিবাদ", ["argument", "dispute", "fight"], ["agreement", "harmony"], "The two brothers had a quarrel over land."),
  v("Rational", "adj", "যুক্তিসংগত", ["logical", "reasonable", "sensible"], ["irrational", "illogical"], "Let's take a rational decision."),
  v("Reckless", "adj", "বেপরোয়া", ["careless", "rash", "heedless"], ["careful", "cautious"], "Reckless driving causes accidents."),
  v("Redundant", "adj", "অপ্রয়োজনীয়, বাড়তি", ["unnecessary", "superfluous", "surplus"], ["necessary", "essential"], "Remove the redundant words from the sentence."),
  v("Reluctant", "adj", "অনিচ্ছুক", ["unwilling", "hesitant", "averse"], ["willing", "eager"], "He was reluctant to speak in public."),
  v("Resilient", "adj", "সহজে মানিয়ে নিতে বা ঘুরে দাঁড়াতে পারে এমন", ["tough", "strong", "flexible"], ["fragile", "weak"], "The people of the coast are resilient against cyclones."),
  v("Robust", "adj", "বলিষ্ঠ, মজবুত", ["strong", "sturdy", "vigorous"], ["weak", "feeble"], "He is in robust health."),

  // ---------- S ----------
  v("Scarce", "adj", "দুর্লভ, অপর্যাপ্ত", ["rare", "insufficient", "sparse"], ["abundant", "plentiful"], "Clean water is scarce in the desert."),
  v("Scrutinise", "verb", "খুঁটিয়ে পরীক্ষা করা", ["examine", "inspect", "analyse"], ["overlook", "ignore"], "The officer scrutinised every document."),
  v("Shrewd", "adj", "চতুর, বিচক্ষণ", ["clever", "astute", "sharp"], ["foolish", "naive"], "He is a shrewd businessman."),
  v("Sincere", "adj", "আন্তরিক", ["honest", "genuine", "earnest"], ["insincere", "false"], "Please accept my sincere thanks."),
  v("Spontaneous", "adj", "স্বতঃস্ফূর্ত", ["unplanned", "natural", "impulsive"], ["planned", "forced"], "The audience burst into spontaneous applause."),
  v("Stagnant", "adj", "বদ্ধ, স্থবির", ["still", "motionless", "inactive"], ["flowing", "active"], "Mosquitoes breed in stagnant water."),
  v("Stringent", "adj", "কঠোর", ["strict", "rigorous", "tough"], ["lenient", "lax"], "There are stringent rules for food safety."),
  v("Superficial", "adj", "অগভীর, ভাসাভাসা", ["shallow", "surface", "cursory"], ["deep", "thorough"], "He has only a superficial knowledge of history."),

  // ---------- T ----------
  v("Tedious", "adj", "একঘেয়ে, ক্লান্তিকর", ["boring", "dull", "monotonous"], ["interesting", "exciting"], "Copying the data by hand was tedious."),
  v("Temporary", "adj", "অস্থায়ী", ["short-term", "provisional", "transient"], ["permanent", "lasting"], "He found a temporary job for the summer."),
  v("Tranquil", "adj", "শান্ত, প্রশান্ত", ["calm", "peaceful", "serene"], ["noisy", "turbulent"], "The village looks tranquil at dawn."),
  v("Trivial", "adj", "তুচ্ছ, নগণ্য", ["minor", "petty", "insignificant"], ["important", "significant"], "Don't quarrel over trivial matters."),

  // ---------- U–V ----------
  v("Ubiquitous", "adj", "সর্বব্যাপী", ["everywhere", "omnipresent", "pervasive"], ["rare", "scarce"], "Mobile phones are ubiquitous today."),
  v("Unanimous", "adj", "সর্বসম্মত", ["united", "agreed", "undivided"], ["divided", "split"], "The decision was unanimous."),
  v("Vague", "adj", "অস্পষ্ট", ["unclear", "hazy", "ambiguous"], ["clear", "definite"], "He gave a vague reply."),
  v("Valiant", "adj", "বীর, সাহসী", ["brave", "heroic", "courageous"], ["cowardly", "timid"], "The valiant freedom fighters saved the country."),
  v("Vivid", "adj", "প্রাণবন্ত, উজ্জ্বল", ["bright", "lively", "clear"], ["dull", "faint"], "She gave a vivid description of the village."),
  v("Vulnerable", "adj", "ঝুঁকিপূর্ণ, অরক্ষিত", ["exposed", "weak", "defenceless"], ["safe", "protected"], "Coastal areas are vulnerable to cyclones."),

  // ---------- W–Z ----------
  v("Wary", "adj", "সতর্ক, সাবধানী", ["cautious", "careful", "alert"], ["careless", "unwary"], "Be wary of strangers online."),
  v("Wholesome", "adj", "স্বাস্থ্যকর", ["healthy", "nourishing", "beneficial"], ["unhealthy", "harmful"], "Children need wholesome food."),
  v("Zeal", "noun", "উদ্দীপনা, উৎসাহ", ["enthusiasm", "passion", "eagerness"], ["apathy", "indifference"], "He worked with great zeal for the poor."),
  v("Zenith", "noun", "শীর্ষবিন্দু", ["peak", "summit", "pinnacle"], ["nadir", "bottom"], "He was at the zenith of his career."),
];
