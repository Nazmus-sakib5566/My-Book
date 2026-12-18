// BCS written style paragraph translation (about six sentences each).
// bnToEn: text is Bangla, translation is English.
// enToBn: text is English, translation is Bangla.
// Add new paragraphs at the end of a list so saved stars stay correct.

export type ParagraphItem = {
  topic: string;
  title: string;
  text: string;
  translation: string;
};

export const PARAGRAPHS: { bnToEn: ParagraphItem[]; enToBn: ParagraphItem[] } = {
  bnToEn: [
    {
      topic: "bangladesh",
      title: "ভাষা আন্দোলন",
      text: "বাংলা আমাদের মাতৃভাষা। ১৯৫২ সালে পাকিস্তানি শাসকগোষ্ঠী আবারও ঘোষণা দেয় যে উর্দুই হবে পাকিস্তানের একমাত্র রাষ্ট্রভাষা। বাংলার ছাত্র-জনতা এর তীব্র প্রতিবাদ জানায়। ২১শে ফেব্রুয়ারি মিছিলে পুলিশ গুলি চালালে সালাম, বরকত, রফিক, জব্বারসহ অনেকে শহীদ হন। তাঁদের আত্মত্যাগের ফলে বাংলা রাষ্ট্রভাষার মর্যাদা লাভ করে। আজ এই দিনটি আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে সারা বিশ্বে পালিত হয়।",
      translation: "Bangla is our mother tongue. In 1952 the Pakistani rulers declared once again that Urdu would be the only state language of Pakistan. The students and people of Bengal protested strongly against it. When the police opened fire on a procession on 21 February, many, including Salam, Barkat, Rafiq and Jabbar, were martyred. As a result of their sacrifice, Bangla gained the status of a state language. Today the day is observed all over the world as International Mother Language Day.",
    },
    {
      topic: "bangladesh",
      title: "মহান মুক্তিযুদ্ধ",
      text: "১৯৭১ সালের ২৫শে মার্চ কালরাতে পাকিস্তানি সেনাবাহিনী ঘুমন্ত নিরস্ত্র বাঙালির ওপর ঝাঁপিয়ে পড়ে। এরপর শুরু হয় আমাদের মহান মুক্তিযুদ্ধ। কৃষক, শ্রমিক, ছাত্র, শিক্ষকসহ সর্বস্তরের মানুষ এই যুদ্ধে অংশ নেয়। নয় মাসের রক্তক্ষয়ী সংগ্রামের পর ১৬ই ডিসেম্বর আমরা চূড়ান্ত বিজয় অর্জন করি। ত্রিশ লক্ষ শহীদের রক্ত ও অসংখ্য মা-বোনের সম্ভ্রমের বিনিময়ে এই স্বাধীনতা এসেছে। তাই এই স্বাধীনতা রক্ষা করা আমাদের পবিত্র দায়িত্ব।",
      translation: "On the black night of 25 March 1971, the Pakistani army pounced upon the sleeping, unarmed Bengalis. Then began our great Liberation War. People from all walks of life, including farmers, labourers, students and teachers, took part in this war. After a nine-month bloody struggle, we achieved our final victory on 16 December. This independence came at the cost of the blood of three million martyrs and the honour of countless mothers and sisters. So it is our sacred duty to protect this independence.",
    },
    {
      topic: "education",
      title: "শিক্ষার গুরুত্ব",
      text: "শিক্ষা জাতির মেরুদণ্ড। মেরুদণ্ড ছাড়া মানুষ যেমন সোজা হয়ে দাঁড়াতে পারে না, তেমনি শিক্ষা ছাড়া কোনো জাতি উন্নতি করতে পারে না। শিক্ষা মানুষকে সচেতন ও দায়িত্বশীল করে তোলে। একজন শিক্ষিত মানুষ ভালো-মন্দের পার্থক্য বুঝতে পারে। তাই দেশের প্রতিটি শিশুর জন্য মানসম্মত শিক্ষা নিশ্চিত করা প্রয়োজন। কেবল তখনই আমরা একটি উন্নত ও সমৃদ্ধ জাতি গড়তে পারব।",
      translation: "Education is the backbone of a nation. Just as a man cannot stand upright without a backbone, so no nation can prosper without education. Education makes people conscious and responsible. An educated person can distinguish between right and wrong. Therefore, quality education must be ensured for every child in the country. Only then shall we be able to build a developed and prosperous nation.",
    },
    {
      topic: "environment",
      title: "জলবায়ু পরিবর্তন",
      text: "জলবায়ু পরিবর্তন বর্তমান বিশ্বের সবচেয়ে বড় সমস্যাগুলোর একটি। বায়ুমণ্ডলে কার্বন ডাই-অক্সাইডের পরিমাণ বেড়ে যাওয়ায় পৃথিবী ক্রমেই উষ্ণ হয়ে উঠছে। এর ফলে মেরু অঞ্চলের বরফ গলছে এবং সমুদ্রপৃষ্ঠের উচ্চতা বাড়ছে। বাংলাদেশের মতো নিচু উপকূলীয় দেশগুলো এতে সবচেয়ে বেশি ঝুঁকিতে রয়েছে। ঘূর্ণিঝড়, বন্যা ও লবণাক্ততা দিন দিন বাড়ছে। এই সংকট মোকাবিলায় বিশ্বের সব দেশকে একসঙ্গে কাজ করতে হবে।",
      translation: "Climate change is one of the biggest problems of the present world. The earth is gradually getting warmer as the amount of carbon dioxide in the atmosphere increases. As a result, the ice in the polar regions is melting and the sea level is rising. Low-lying coastal countries like Bangladesh are at the greatest risk. Cyclones, floods and salinity are increasing day by day. All the countries of the world must work together to face this crisis.",
    },
    {
      topic: "environment",
      title: "বৃক্ষরোপণ",
      text: "গাছ আমাদের পরম বন্ধু। গাছ আমাদের অক্সিজেন, খাদ্য, ফল ও ছায়া দেয়। এটি পরিবেশের ভারসাম্য রক্ষা করে এবং প্রাকৃতিক দুর্যোগ থেকে আমাদের রক্ষা করে। কিন্তু দুঃখের বিষয়, আমরা নির্বিচারে গাছ কেটে ফেলছি। একটি দেশের মোট ভূমির অন্তত পঁচিশ শতাংশ বনভূমি থাকা প্রয়োজন। তাই আমাদের প্রত্যেকের উচিত বেশি করে গাছ লাগানো এবং সেগুলোর যত্ন নেওয়া।",
      translation: "Trees are our best friends. They give us oxygen, food, fruit and shade. They maintain the balance of the environment and protect us from natural disasters. Unfortunately, we are cutting down trees indiscriminately. A country needs at least twenty-five percent of its total land to be covered with forest. Therefore, each of us should plant more trees and take care of them.",
    },
    {
      topic: "science",
      title: "ইন্টারনেট",
      text: "ইন্টারনেট আধুনিক বিজ্ঞানের এক বিস্ময়কর অবদান। এর মাধ্যমে আমরা মুহূর্তের মধ্যে পৃথিবীর যেকোনো প্রান্তের খবর জানতে পারি। শিক্ষা, চিকিৎসা, ব্যবসা-বাণিজ্য সব ক্ষেত্রেই ইন্টারনেট বিপ্লব এনেছে। ঘরে বসেই এখন কেনাকাটা, ব্যাংকিং ও অফিসের কাজ করা যায়। তবে এর অপব্যবহারও কম নয়। তাই ইন্টারনেট ব্যবহারে আমাদের সচেতন ও দায়িত্বশীল হতে হবে।",
      translation: "The internet is a wonderful contribution of modern science. Through it we can know the news of any corner of the world in a moment. The internet has brought about a revolution in every field, including education, medicine, trade and commerce. Shopping, banking and office work can now be done from home. However, its misuse is not small either. So we must be conscious and responsible in using the internet.",
    },
    {
      topic: "daily",
      title: "সময়ের মূল্য",
      text: "সময় অত্যন্ত মূল্যবান। একবার চলে গেলে সময় আর কখনো ফিরে আসে না। তাই বলা হয়, সময় ও স্রোত কারও জন্য অপেক্ষা করে না। যারা সময়ের সদ্ব্যবহার করে, তারাই জীবনে সফল হয়। পৃথিবীর সব মহান ব্যক্তি সময়ের মূল্য দিতেন। ছাত্রজীবনেই আমাদের সময়ানুবর্তিতার অভ্যাস গড়ে তুলতে হবে।",
      translation: "Time is very valuable. Once gone, time never comes back. That is why it is said that time and tide wait for none. Those who make proper use of time succeed in life. All the great people of the world valued time. We must form the habit of punctuality in our student life.",
    },
    {
      topic: "society",
      title: "সততা",
      text: "সততা মানুষের শ্রেষ্ঠ গুণ। সৎ মানুষকে সবাই বিশ্বাস করে ও শ্রদ্ধা করে। অসৎ ব্যক্তি সাময়িকভাবে লাভবান হলেও শেষ পর্যন্ত তার পতন অনিবার্য। একজন সৎ মানুষ কখনো অন্যকে ঠকায় না। সমাজ থেকে দুর্নীতি দূর করতে হলে সততার চর্চা অপরিহার্য। তাই শৈশব থেকেই শিশুদের সততার শিক্ষা দেওয়া উচিত।",
      translation: "Honesty is the best quality of a man. Everybody trusts and respects an honest man. Though a dishonest person may gain for the time being, his fall is inevitable in the end. An honest man never cheats others. The practice of honesty is essential to remove corruption from society. So children should be taught honesty from their childhood.",
    },
    {
      topic: "economy",
      title: "পদ্মা সেতু",
      text: "পদ্মা সেতু বাংলাদেশের সবচেয়ে বড় অবকাঠামো প্রকল্পগুলোর একটি। ২০২২ সালের জুন মাসে সেতুটি যান চলাচলের জন্য খুলে দেওয়া হয়। এটি নিজস্ব অর্থায়নে নির্মিত হয়েছে, যা আমাদের সক্ষমতার প্রমাণ। এই সেতু দক্ষিণ-পশ্চিমাঞ্চলের একুশটি জেলাকে রাজধানীর সাথে সরাসরি যুক্ত করেছে। এর ফলে ব্যবসা-বাণিজ্য ও যোগাযোগে নতুন গতি এসেছে। পদ্মা সেতু জাতীয় অর্থনীতিতে গুরুত্বপূর্ণ অবদান রাখবে বলে আশা করা হচ্ছে।",
      translation: "The Padma Bridge is one of the biggest infrastructure projects of Bangladesh. The bridge was opened to traffic in June 2022. It has been built with our own funds, which is proof of our capability. This bridge has directly connected twenty-one districts of the south-western region with the capital. As a result, trade, commerce and communication have gained new momentum. The Padma Bridge is expected to make an important contribution to the national economy.",
    },
    {
      topic: "health",
      title: "স্বাস্থ্যই সম্পদ",
      text: "স্বাস্থ্যই সকল সুখের মূল। স্বাস্থ্য ভালো না থাকলে অর্থ, সম্পদ বা খ্যাতি কোনো কিছুই আমাদের সুখী করতে পারে না। ভালো স্বাস্থ্যের জন্য সুষম খাদ্য, নিয়মিত ব্যায়াম ও পর্যাপ্ত ঘুম প্রয়োজন। পরিষ্কার-পরিচ্ছন্ন থাকলে অনেক রোগ থেকে রক্ষা পাওয়া যায়। ধূমপান ও মাদক স্বাস্থ্যের মারাত্মক ক্ষতি করে। তাই আমাদের সবার স্বাস্থ্যের প্রতি যত্নশীল হওয়া উচিত।",
      translation: "Health is the root of all happiness. If our health is not good, nothing, whether money, wealth or fame, can make us happy. A balanced diet, regular exercise and adequate sleep are necessary for good health. Keeping clean protects us from many diseases. Smoking and drugs do serious harm to health. Therefore, all of us should take care of our health.",
    },
    {
      topic: "society",
      title: "নারীর ক্ষমতায়ন",
      text: "দেশের মোট জনসংখ্যার প্রায় অর্ধেক নারী। নারীদের পিছিয়ে রেখে কোনো দেশের উন্নয়ন সম্ভব নয়। বাংলাদেশে নারীরা এখন শিক্ষা, চাকরি, ব্যবসা ও রাজনীতিতে গুরুত্বপূর্ণ ভূমিকা রাখছে। তৈরি পোশাক শিল্পের শ্রমিকদের বড় অংশই নারী। তবে নারীর প্রতি সহিংসতা ও বাল্যবিবাহ এখনো বড় বাধা। নারীর প্রকৃত ক্ষমতায়নের জন্য সমাজের দৃষ্টিভঙ্গি বদলাতে হবে।",
      translation: "Women make up about half of the total population of the country. No country can develop by keeping women behind. In Bangladesh, women are now playing an important role in education, jobs, business and politics. A large part of the workers in the readymade garment industry are women. However, violence against women and child marriage are still major obstacles. The attitude of society must change for the real empowerment of women.",
    },
    {
      topic: "economy",
      title: "বেকারত্ব",
      text: "বেকারত্ব বাংলাদেশের একটি প্রধান সমস্যা। প্রতিবছর লক্ষ লক্ষ তরুণ শিক্ষাজীবন শেষ করে কর্মবাজারে প্রবেশ করছে। কিন্তু সে অনুযায়ী কর্মসংস্থান সৃষ্টি হচ্ছে না। বেকারত্বের কারণে অনেক তরুণ হতাশ হয়ে বিপথে চলে যাচ্ছে। কারিগরি শিক্ষার প্রসার ও শিল্পায়ন এই সমস্যা সমাধানে সাহায্য করতে পারে। তরুণদেরও চাকরির পেছনে না ছুটে উদ্যোক্তা হওয়ার চেষ্টা করা উচিত।",
      translation: "Unemployment is a major problem in Bangladesh. Every year, hundreds of thousands of young people enter the job market after finishing their education. But jobs are not being created accordingly. Because of unemployment, many young people become frustrated and go astray. The expansion of technical education and industrialisation can help solve this problem. Young people should also try to become entrepreneurs instead of running after jobs.",
    },
    {
      topic: "daily",
      title: "বর্ষাকাল",
      text: "বাংলাদেশে বর্ষাকাল এক অনন্য রূপ নিয়ে আসে। আষাঢ় ও শ্রাবণ এই দুই মাস বর্ষাকাল। এ সময় আকাশ প্রায়ই মেঘে ঢাকা থাকে এবং অবিরাম বৃষ্টি হয়। নদী-নালা, খাল-বিল পানিতে ভরে যায়। প্রকৃতি সবুজ ও সতেজ হয়ে ওঠে। তবে অতিবৃষ্টি কখনো কখনো বন্যা ডেকে আনে এবং গরিব মানুষের দুর্ভোগ বাড়ায়।",
      translation: "The rainy season brings a unique beauty to Bangladesh. Asharh and Srabon, these two months, make up the rainy season. During this time the sky often remains overcast and it rains incessantly. Rivers, canals and marshes are filled with water. Nature becomes green and fresh. However, excessive rain sometimes brings floods and increases the suffering of poor people.",
    },
    {
      topic: "international",
      title: "জাতিসংঘ শান্তিরক্ষা মিশন",
      text: "বিশ্বশান্তি প্রতিষ্ঠায় জাতিসংঘ গুরুত্বপূর্ণ ভূমিকা পালন করছে। সংঘাতপূর্ণ দেশগুলোতে শান্তি ফিরিয়ে আনতে জাতিসংঘ শান্তিরক্ষী পাঠায়। বাংলাদেশ শান্তিরক্ষা মিশনে অন্যতম বৃহৎ সৈন্য প্রেরণকারী দেশ। আমাদের শান্তিরক্ষীরা পেশাদারিত্ব ও সাহসিকতার জন্য বিশ্বজুড়ে প্রশংসিত। দায়িত্ব পালন করতে গিয়ে অনেকে জীবনও দিয়েছেন। তাঁদের এই অবদান বিশ্বের দরবারে বাংলাদেশের ভাবমূর্তি উজ্জ্বল করেছে।",
      translation: "The United Nations is playing an important role in establishing world peace. The UN sends peacekeepers to bring peace back to conflict-ridden countries. Bangladesh is one of the largest troop-contributing countries to peacekeeping missions. Our peacekeepers are praised all over the world for their professionalism and courage. Many of them have even laid down their lives while performing their duties. Their contribution has brightened the image of Bangladesh in the world.",
    },
    {
      topic: "education",
      title: "বই পড়ার অভ্যাস",
      text: "বই মানুষের শ্রেষ্ঠ বন্ধু। একটি ভালো বই আমাদের জ্ঞান দেয়, আনন্দ দেয় এবং চিন্তার জগৎকে প্রসারিত করে। বই পড়ার মাধ্যমে আমরা ঘরে বসেই পৃথিবীর নানা দেশ ও মানুষের সাথে পরিচিত হতে পারি। কিন্তু আজকাল মোবাইল ফোনের প্রতি আসক্তির কারণে তরুণদের মধ্যে বই পড়ার অভ্যাস কমে যাচ্ছে। এটি একটি উদ্বেগের বিষয়। পরিবার ও বিদ্যালয়কে শিশুদের মধ্যে পাঠাভ্যাস গড়ে তুলতে এগিয়ে আসতে হবে।",
      translation: "Books are man's best friends. A good book gives us knowledge and pleasure and broadens our world of thought. By reading books, we can get acquainted with various countries and peoples of the world while sitting at home. But nowadays, because of addiction to mobile phones, the habit of reading is declining among young people. This is a matter of concern. Families and schools must come forward to develop the reading habit among children.",
    },
    {
      topic: "society",
      title: "মাদকাসক্তি",
      text: "মাদকাসক্তি একটি ভয়াবহ সামাজিক ব্যাধি। এটি তরুণ সমাজকে ধীরে ধীরে ধ্বংস করে দিচ্ছে। মাদকাসক্ত ব্যক্তি শারীরিক ও মানসিকভাবে অসুস্থ হয়ে পড়ে। মাদকের টাকা জোগাড় করতে গিয়ে অনেকে চুরি, ছিনতাইসহ নানা অপরাধে জড়িয়ে পড়ে। এর ফলে পরিবারে অশান্তি নেমে আসে। মাদকের বিরুদ্ধে পরিবার, সমাজ ও রাষ্ট্রকে একসঙ্গে রুখে দাঁড়াতে হবে।",
      translation: "Drug addiction is a terrible social disease. It is gradually destroying the young generation. A drug addict becomes physically and mentally ill. To collect money for drugs, many get involved in various crimes, including theft and mugging. As a result, unrest descends upon the family. The family, society and the state must stand together against drugs.",
    },
    {
      topic: "science",
      title: "কৃত্রিম বুদ্ধিমত্তা",
      text: "কৃত্রিম বুদ্ধিমত্তা বর্তমান যুগের সবচেয়ে আলোচিত প্রযুক্তি। এটি যন্ত্রকে মানুষের মতো চিন্তা করতে ও সিদ্ধান্ত নিতে সক্ষম করে। চিকিৎসা, শিক্ষা, কৃষি ও ব্যাংকিংসহ নানা খাতে এর ব্যবহার দ্রুত বাড়ছে। তবে অনেকে আশঙ্কা করছেন যে এর কারণে অনেক মানুষ কাজ হারাতে পারে। তাই নতুন প্রযুক্তির সাথে খাপ খাওয়াতে আমাদের দক্ষতা বাড়াতে হবে। প্রযুক্তিকে মানুষের কল্যাণে ব্যবহার করাই হবে আমাদের লক্ষ্য।",
      translation: "Artificial intelligence is the most talked-about technology of the present age. It enables machines to think and make decisions like humans. Its use is increasing rapidly in various sectors, including medicine, education, agriculture and banking. However, many fear that a lot of people may lose their jobs because of it. So we must improve our skills to adapt to new technology. Our aim should be to use technology for the welfare of humanity.",
    },
    {
      topic: "bangladesh",
      title: "পহেলা বৈশাখ",
      text: "পহেলা বৈশাখ বাংলা নববর্ষের প্রথম দিন। এটি বাঙালির সবচেয়ে বড় সর্বজনীন উৎসব। এ দিন ধর্ম-বর্ণ নির্বিশেষে সবাই নতুন পোশাক পরে আনন্দে মেতে ওঠে। গ্রামে গ্রামে বৈশাখী মেলা বসে। ব্যবসায়ীরা হালখাতা খোলেন। এই উৎসব আমাদের ঐতিহ্য ও সংস্কৃতির সাথে গভীরভাবে জড়িত।",
      translation: "Pahela Baishakh is the first day of the Bengali New Year. It is the biggest universal festival of the Bengalis. On this day everyone, irrespective of religion and caste, puts on new clothes and makes merry. Baishakhi fairs are held in villages. Businessmen open new account books, known as Halkhata. This festival is deeply connected with our tradition and culture.",
    },
    {
      topic: "environment",
      title: "বায়ুদূষণ",
      text: "ঢাকা বিশ্বের সবচেয়ে দূষিত শহরগুলোর একটি। ইটভাটা, কলকারখানা ও যানবাহনের ধোঁয়া এবং নির্মাণকাজের ধুলা বাতাসকে দূষিত করছে। দূষিত বাতাসে শ্বাস নেওয়ার ফলে মানুষ শ্বাসকষ্ট, হৃদ্‌রোগ ও ক্যানসারের মতো রোগে আক্রান্ত হচ্ছে। শিশু ও বৃদ্ধরা এতে সবচেয়ে বেশি ক্ষতিগ্রস্ত হয়। পরিবেশবান্ধব ইটভাটা ও গণপরিবহনের ব্যবহার বাড়ানো জরুরি। সরকার ও জনগণের সম্মিলিত প্রচেষ্টায়ই এই সমস্যার সমাধান সম্ভব।",
      translation: "Dhaka is one of the most polluted cities in the world. Smoke from brick kilns, factories and vehicles and dust from construction work are polluting the air. As a result of breathing polluted air, people are suffering from diseases like respiratory problems, heart disease and cancer. Children and the elderly are affected the most. It is urgent to increase the use of eco-friendly brick kilns and public transport. This problem can be solved only through the combined efforts of the government and the people.",
    },
    {
      topic: "international",
      title: "বিশ্বায়ন",
      text: "বিশ্বায়ন পৃথিবীকে একটি বৈশ্বিক গ্রামে পরিণত করেছে। এখন এক দেশের পণ্য, প্রযুক্তি ও সংস্কৃতি সহজেই অন্য দেশে পৌঁছে যাচ্ছে। এর ফলে আন্তর্জাতিক বাণিজ্য ও বিনিয়োগ বেড়েছে। উন্নয়নশীল দেশগুলোর জন্য এটি নতুন সুযোগ সৃষ্টি করেছে। তবে বিশ্বায়নের কারণে স্থানীয় শিল্প ও সংস্কৃতি হুমকির মুখেও পড়ছে। তাই আমাদের নিজস্ব ঐতিহ্য রক্ষা করে বিশ্বায়নের সুফল গ্রহণ করতে হবে।",
      translation: "Globalisation has turned the world into a global village. Now the products, technology and culture of one country easily reach another. As a result, international trade and investment have increased. It has created new opportunities for developing countries. However, local industries and cultures are also facing threats because of globalisation. Therefore, we must reap the benefits of globalisation while preserving our own heritage.",
    },
    {
      topic: "proverbs",
      title: "পরিশ্রম সৌভাগ্যের প্রসূতি",
      text: "পরিশ্রম সৌভাগ্যের প্রসূতি। পৃথিবীতে যাঁরা বড় হয়েছেন, তাঁরা সবাই ছিলেন কঠোর পরিশ্রমী। পরিশ্রম ছাড়া কোনো কিছুই অর্জন করা যায় না। অলস ব্যক্তি জীবনে কখনো উন্নতি করতে পারে না। একজন ছাত্রকে ভালো ফল করতে হলে নিয়মিত পরিশ্রম করতে হবে। মনে রাখতে হবে, কষ্ট না করলে কেষ্ট মেলে না।",
      translation: "Industry is the mother of good luck. All those who have become great in the world were hardworking. Nothing can be achieved without hard work. An idle person can never prosper in life. A student must work hard regularly to get good results. It must be remembered that there is no gain without pain.",
    },
    {
      topic: "economy",
      title: "প্রবাসী আয়",
      text: "প্রবাসী আয় বাংলাদেশের অর্থনীতির অন্যতম প্রধান চালিকাশক্তি। এক কোটির বেশি বাংলাদেশি বিভিন্ন দেশে কর্মরত আছেন। তাঁদের পাঠানো অর্থ দেশের বৈদেশিক মুদ্রার রিজার্ভ শক্তিশালী করে। গ্রামীণ অর্থনীতিতেও এর বড় প্রভাব রয়েছে। তবে প্রবাসী শ্রমিকদের বেশির ভাগই অদক্ষ হওয়ায় তাঁরা কম মজুরি পান। দক্ষ জনশক্তি তৈরি করতে পারলে প্রবাসী আয় আরও বাড়ানো সম্ভব।",
      translation: "Remittance is one of the main driving forces of the economy of Bangladesh. More than ten million Bangladeshis are working in different countries. The money they send strengthens the country's foreign exchange reserves. It also has a great impact on the rural economy. However, as most expatriate workers are unskilled, they get low wages. It is possible to increase remittance further if skilled manpower can be created.",
    },
    {
      topic: "health",
      title: "ডেঙ্গু",
      text: "ডেঙ্গু একটি মশাবাহিত রোগ। এডিস মশার কামড়ে এই রোগ ছড়ায়। বর্ষাকালে ডেঙ্গুর প্রকোপ সবচেয়ে বেশি দেখা যায়। উচ্চ জ্বর, মাথাব্যথা ও শরীরে ব্যথা এর প্রধান লক্ষণ। জমে থাকা পরিষ্কার পানিতে এডিস মশা ডিম পাড়ে। তাই বাড়ির আশপাশে কোথাও পানি জমতে দেওয়া উচিত নয়।",
      translation: "Dengue is a mosquito-borne disease. It spreads through the bite of the Aedes mosquito. The outbreak of dengue is seen most in the rainy season. High fever, headache and body pain are its main symptoms. The Aedes mosquito lays eggs in stagnant clean water. So water should not be allowed to collect anywhere around the house.",
    },
    {
      topic: "society",
      title: "দেশপ্রেম",
      text: "দেশপ্রেম মানুষের একটি মহৎ গুণ। নিজের দেশকে ভালোবাসা প্রত্যেক নাগরিকের কর্তব্য। দেশপ্রেমিক মানুষ দেশের স্বার্থকে নিজের স্বার্থের ঊর্ধ্বে স্থান দেয়। আমাদের মুক্তিযোদ্ধারা দেশপ্রেমের উজ্জ্বল দৃষ্টান্ত। তবে দেশপ্রেম মানে শুধু যুদ্ধ করা নয়, বরং নিজের কাজ সততার সাথে করাও দেশপ্রেম। প্রত্যেকে নিজ নিজ অবস্থান থেকে দেশের জন্য কাজ করলে দেশ এগিয়ে যাবে।",
      translation: "Patriotism is a noble quality of man. It is the duty of every citizen to love his country. A patriot places the interest of the country above his own interest. Our freedom fighters are a shining example of patriotism. But patriotism does not mean only fighting a war; doing one's own work honestly is also patriotism. If everyone works for the country from his own position, the country will move forward.",
    },
    {
      topic: "international",
      title: "রোহিঙ্গা সংকট",
      text: "রোহিঙ্গা সংকট বাংলাদেশের জন্য একটি বড় মানবিক ও অর্থনৈতিক চ্যালেঞ্জ। ২০১৭ সালে মিয়ানমারে নির্যাতনের শিকার হয়ে লাখ লাখ রোহিঙ্গা বাংলাদেশে আশ্রয় নেয়। মানবিক কারণে বাংলাদেশ তাদের আশ্রয় দিয়েছে। বর্তমানে কক্সবাজারে দশ লাখের বেশি রোহিঙ্গা বাস করছে। এর ফলে স্থানীয় পরিবেশ ও অর্থনীতির ওপর চাপ সৃষ্টি হয়েছে। এই সংকটের স্থায়ী সমাধান হলো রোহিঙ্গাদের নিরাপদ ও মর্যাদাপূর্ণ প্রত্যাবাসন।",
      translation: "The Rohingya crisis is a major humanitarian and economic challenge for Bangladesh. In 2017, hundreds of thousands of Rohingyas took shelter in Bangladesh after facing persecution in Myanmar. Bangladesh gave them shelter on humanitarian grounds. At present, more than one million Rohingyas are living in Cox's Bazar. This has created pressure on the local environment and economy. The permanent solution to this crisis is the safe and dignified repatriation of the Rohingyas.",
    },
  ],
  enToBn: [
    {
      topic: "education",
      title: "শিক্ষার মূল্য",
      text: "Education is the most powerful weapon which we can use to change the world. It opens our eyes to the truth and frees us from ignorance and superstition. An educated person can earn a living with dignity and contribute to society. Education also teaches us tolerance and respect for others. A nation that neglects education can never prosper. So we must give the highest priority to education.",
      translation: "শিক্ষা সবচেয়ে শক্তিশালী অস্ত্র, যা দিয়ে আমরা পৃথিবীকে বদলে দিতে পারি। এটি সত্যের প্রতি আমাদের চোখ খুলে দেয় এবং অজ্ঞতা ও কুসংস্কার থেকে আমাদের মুক্ত করে। একজন শিক্ষিত মানুষ মর্যাদার সাথে জীবিকা অর্জন করতে পারে এবং সমাজে অবদান রাখতে পারে। শিক্ষা আমাদের সহনশীলতা ও অন্যের প্রতি শ্রদ্ধাবোধও শেখায়। যে জাতি শিক্ষাকে অবহেলা করে, সে জাতি কখনো উন্নতি করতে পারে না। তাই আমাদের শিক্ষাকে সর্বোচ্চ অগ্রাধিকার দিতে হবে।",
    },
    {
      topic: "environment",
      title: "পরিবেশদূষণ",
      text: "Environmental pollution is a serious threat to the existence of life on earth. Air, water and soil are being polluted day by day by human activities. Industrial waste, harmful smoke and the excessive use of plastic are the main causes. Polluted water causes diseases like cholera and diarrhoea. Many plants and animals are disappearing because of pollution. If we do not take steps now, our future generations will have to pay a heavy price.",
      translation: "পরিবেশদূষণ পৃথিবীতে জীবনের অস্তিত্বের জন্য এক গুরুতর হুমকি। মানুষের নানা কর্মকাণ্ডের ফলে বায়ু, পানি ও মাটি দিন দিন দূষিত হচ্ছে। শিল্পকারখানার বর্জ্য, ক্ষতিকর ধোঁয়া এবং প্লাস্টিকের অতিরিক্ত ব্যবহার এর প্রধান কারণ। দূষিত পানির কারণে কলেরা ও ডায়রিয়ার মতো রোগ হয়। দূষণের কারণে অনেক উদ্ভিদ ও প্রাণী বিলুপ্ত হয়ে যাচ্ছে। এখনই পদক্ষেপ না নিলে আমাদের ভবিষ্যৎ প্রজন্মকে চড়া মূল্য দিতে হবে।",
    },
    {
      topic: "science",
      title: "মোবাইল ফোন",
      text: "The mobile phone has become an essential part of our daily life. It helps us communicate with anyone, anywhere, at any time. Today a smartphone works as a camera, a computer, a bank and a library at the same time. Students can use it to learn new things online. However, excessive use of mobile phones harms our eyes, sleep and concentration. We should use this wonderful device wisely and in moderation.",
      translation: "মোবাইল ফোন আমাদের দৈনন্দিন জীবনের একটি অপরিহার্য অংশ হয়ে উঠেছে। এটি যেকোনো সময়, যেকোনো স্থান থেকে যে কারও সাথে যোগাযোগ করতে আমাদের সাহায্য করে। আজ একটি স্মার্টফোন একই সাথে ক্যামেরা, কম্পিউটার, ব্যাংক ও গ্রন্থাগারের কাজ করে। শিক্ষার্থীরা অনলাইনে নতুন বিষয় শিখতে এটি ব্যবহার করতে পারে। তবে মোবাইল ফোনের অতিরিক্ত ব্যবহার আমাদের চোখ, ঘুম ও মনোযোগের ক্ষতি করে। এই বিস্ময়কর যন্ত্রটি আমাদের বুদ্ধিমত্তার সাথে ও পরিমিতভাবে ব্যবহার করা উচিত।",
    },
    {
      topic: "society",
      title: "দয়া",
      text: "Kindness is a virtue that makes the world a better place. A kind word can bring comfort to a person in distress. We do not need to be rich to be kind; we only need a caring heart. When we help others, we also find peace and happiness in our own minds. Kindness should be shown not only to human beings but also to animals. A society full of kind people is a society full of peace.",
      translation: "দয়া এমন একটি গুণ, যা পৃথিবীকে আরও সুন্দর করে তোলে। একটি সদয় কথা বিপদগ্রস্ত মানুষকে সান্ত্বনা দিতে পারে। দয়ালু হতে আমাদের ধনী হওয়ার প্রয়োজন নেই; প্রয়োজন শুধু একটি সহানুভূতিশীল হৃদয়। আমরা যখন অন্যকে সাহায্য করি, তখন নিজের মনেও শান্তি ও আনন্দ খুঁজে পাই। দয়া শুধু মানুষের প্রতি নয়, পশুপাখির প্রতিও দেখানো উচিত। দয়ালু মানুষে ভরা সমাজ শান্তিতে ভরা সমাজ।",
    },
    {
      topic: "health",
      title: "শারীরিক ব্যায়াম",
      text: "Physical exercise is essential for a healthy life. It keeps our body fit and our mind fresh. Regular exercise improves blood circulation and strengthens our muscles. It also helps us to control weight and prevent diseases like diabetes and heart disease. Walking, swimming, cycling and playing games are good forms of exercise. Everyone should spend at least thirty minutes a day on some kind of physical activity.",
      translation: "সুস্থ জীবনের জন্য শারীরিক ব্যায়াম অপরিহার্য। এটি আমাদের শরীরকে সুস্থ ও মনকে সতেজ রাখে। নিয়মিত ব্যায়াম রক্তসঞ্চালন বাড়ায় এবং মাংসপেশিকে শক্তিশালী করে। এটি ওজন নিয়ন্ত্রণে রাখতে এবং ডায়াবেটিস ও হৃদ্‌রোগের মতো রোগ প্রতিরোধে সাহায্য করে। হাঁটা, সাঁতার, সাইকেল চালানো ও খেলাধুলা ভালো ব্যায়াম। প্রত্যেকের উচিত প্রতিদিন অন্তত ত্রিশ মিনিট কোনো না কোনো শারীরিক পরিশ্রমে ব্যয় করা।",
    },
    {
      topic: "bangladesh",
      title: "বাংলাদেশের প্রাকৃতিক সৌন্দর্য",
      text: "Bangladesh is a land of natural beauty. Green fields, countless rivers and blue skies make the country look like a painted picture. The Sundarbans, the largest mangrove forest in the world, is home to the Royal Bengal Tiger. Cox's Bazar has the longest natural sea beach in the world. The hills of Sylhet and Chittagong are covered with tea gardens and forests. Every season adorns the country with a different beauty.",
      translation: "বাংলাদেশ প্রাকৃতিক সৌন্দর্যের লীলাভূমি। সবুজ মাঠ, অসংখ্য নদী আর নীল আকাশ দেশটিকে যেন একটি আঁকা ছবির মতো করে তুলেছে। বিশ্বের বৃহত্তম ম্যানগ্রোভ বন সুন্দরবন রয়েল বেঙ্গল টাইগারের আবাসস্থল। কক্সবাজারে রয়েছে বিশ্বের দীর্ঘতম প্রাকৃতিক সমুদ্রসৈকত। সিলেট ও চট্টগ্রামের পাহাড়গুলো চা-বাগান ও বনে ঢাকা। প্রতিটি ঋতু দেশটিকে ভিন্ন ভিন্ন সৌন্দর্যে সাজিয়ে তোলে।",
    },
    {
      topic: "economy",
      title: "কৃষি",
      text: "Agriculture is the backbone of the economy of Bangladesh. A large portion of our people depend directly or indirectly on agriculture for their livelihood. Rice, jute, wheat, potatoes and vegetables are our main crops. The use of modern technology, high-yielding seeds and irrigation has increased production a lot. However, our farmers often do not get fair prices for their crops. The government should take proper steps to protect the interests of farmers.",
      translation: "কৃষি বাংলাদেশের অর্থনীতির মেরুদণ্ড। আমাদের জনগণের একটি বড় অংশ জীবিকার জন্য প্রত্যক্ষ বা পরোক্ষভাবে কৃষির ওপর নির্ভরশীল। ধান, পাট, গম, আলু ও শাকসবজি আমাদের প্রধান ফসল। আধুনিক প্রযুক্তি, উচ্চফলনশীল বীজ ও সেচের ব্যবহার উৎপাদন অনেক বাড়িয়েছে। তবে আমাদের কৃষকেরা প্রায়ই তাঁদের ফসলের ন্যায্য মূল্য পান না। কৃষকদের স্বার্থ রক্ষায় সরকারের যথাযথ পদক্ষেপ নেওয়া উচিত।",
    },
    {
      topic: "international",
      title: "যুদ্ধ ও শান্তি",
      text: "War is the greatest enemy of mankind. It destroys the lives, homes and hopes of millions of people. Women, children and the elderly suffer the most in any war. The money spent on weapons could be used to fight poverty, hunger and disease. History shows that disputes are never solved permanently through war. Only dialogue, understanding and mutual respect can bring lasting peace to the world.",
      translation: "যুদ্ধ মানবজাতির সবচেয়ে বড় শত্রু। এটি লক্ষ লক্ষ মানুষের জীবন, ঘরবাড়ি ও আশা ধ্বংস করে দেয়। যেকোনো যুদ্ধে নারী, শিশু ও বৃদ্ধরাই সবচেয়ে বেশি কষ্ট পায়। অস্ত্রের পেছনে যে অর্থ ব্যয় হয়, তা দিয়ে দারিদ্র্য, ক্ষুধা ও রোগের বিরুদ্ধে লড়াই করা যেত। ইতিহাস সাক্ষী, যুদ্ধের মাধ্যমে কখনো বিরোধের স্থায়ী সমাধান হয় না। কেবল আলোচনা, বোঝাপড়া ও পারস্পরিক শ্রদ্ধাই বিশ্বে স্থায়ী শান্তি আনতে পারে।",
    },
    {
      topic: "daily",
      title: "গ্রামের জীবন",
      text: "Life in a village is simple and peaceful. Villagers rise early in the morning and go to work in the fields. They breathe fresh air and eat fresh food. People in the village know one another and help one another in times of need. However, villages often lack good roads, hospitals and educational institutions. If these facilities are ensured, people will not have to rush to cities for a better life.",
      translation: "গ্রামের জীবন সহজ-সরল ও শান্তিময়। গ্রামের মানুষ ভোরে ঘুম থেকে উঠে মাঠে কাজ করতে যায়। তারা নির্মল বাতাসে শ্বাস নেয় এবং টাটকা খাবার খায়। গ্রামের মানুষ একে অপরকে চেনে এবং প্রয়োজনের সময় একে অপরকে সাহায্য করে। তবে গ্রামে প্রায়ই ভালো রাস্তাঘাট, হাসপাতাল ও শিক্ষাপ্রতিষ্ঠানের অভাব থাকে। এসব সুবিধা নিশ্চিত করা গেলে উন্নত জীবনের আশায় মানুষকে শহরে ছুটতে হবে না।",
    },
    {
      topic: "society",
      title: "শৃঙ্খলা",
      text: "Discipline means obeying rules and regulations. It is necessary in every sphere of life, at home, at school and in society. A disciplined person can do his work properly and on time. Without discipline, a family, an institution or a nation cannot run smoothly. Soldiers are trained in strict discipline, and that is why they can face any danger. Students should learn discipline from an early age to become good citizens.",
      translation: "শৃঙ্খলা মানে নিয়মকানুন মেনে চলা। ঘরে, বিদ্যালয়ে ও সমাজে, জীবনের প্রতিটি ক্ষেত্রেই এটি প্রয়োজন। একজন শৃঙ্খলাপরায়ণ মানুষ তার কাজ সঠিকভাবে ও সময়মতো করতে পারে। শৃঙ্খলা ছাড়া একটি পরিবার, প্রতিষ্ঠান বা জাতি সুষ্ঠুভাবে চলতে পারে না। সৈনিকদের কঠোর শৃঙ্খলায় প্রশিক্ষণ দেওয়া হয়, তাই তারা যেকোনো বিপদের মোকাবিলা করতে পারে। ভালো নাগরিক হওয়ার জন্য শিক্ষার্থীদের ছোটবেলা থেকেই শৃঙ্খলা শেখা উচিত।",
    },
    {
      topic: "science",
      title: "দৈনন্দিন জীবনে বিজ্ঞান",
      text: "Science has changed our way of living completely. From the moment we wake up to the time we go to bed, we enjoy the gifts of science. Electric lights, fans, refrigerators and gas stoves have made our life comfortable. Modern medicine has saved countless lives from deadly diseases. Fast transport has made travelling easy and quick. Truly, it is difficult to imagine modern life without science.",
      translation: "বিজ্ঞান আমাদের জীবনযাত্রা সম্পূর্ণ বদলে দিয়েছে। ঘুম থেকে ওঠা থেকে শুরু করে ঘুমাতে যাওয়া পর্যন্ত আমরা বিজ্ঞানের দান উপভোগ করি। বৈদ্যুতিক বাতি, পাখা, ফ্রিজ ও গ্যাসের চুলা আমাদের জীবনকে আরামদায়ক করেছে। আধুনিক চিকিৎসাবিজ্ঞান অসংখ্য মানুষকে প্রাণঘাতী রোগ থেকে বাঁচিয়েছে। দ্রুতগামী যানবাহন ভ্রমণকে সহজ ও দ্রুত করেছে। সত্যিই, বিজ্ঞান ছাড়া আধুনিক জীবন কল্পনা করা কঠিন।",
    },
    {
      topic: "environment",
      title: "বন্যা",
      text: "Flood is a common natural disaster in Bangladesh. Almost every year, heavy rainfall and water from upstream cause floods in many parts of the country. Crops are destroyed, houses are washed away and roads go under water. People suffer from a scarcity of food and pure drinking water. Waterborne diseases break out in the affected areas. Proper river management and early warning systems can reduce the damage caused by floods.",
      translation: "বন্যা বাংলাদেশের একটি সাধারণ প্রাকৃতিক দুর্যোগ। প্রায় প্রতিবছর ভারী বর্ষণ ও উজান থেকে আসা পানির কারণে দেশের অনেক অঞ্চলে বন্যা হয়। ফসল নষ্ট হয়, ঘরবাড়ি ভেসে যায় এবং রাস্তাঘাট পানিতে তলিয়ে যায়। মানুষ খাদ্য ও বিশুদ্ধ খাবার পানির অভাবে কষ্ট পায়। দুর্গত এলাকায় পানিবাহিত রোগ ছড়িয়ে পড়ে। সঠিক নদী ব্যবস্থাপনা ও আগাম সতর্কীকরণ ব্যবস্থা বন্যার ক্ষয়ক্ষতি কমাতে পারে।",
    },
    {
      topic: "education",
      title: "একজন আদর্শ শিক্ষক",
      text: "A good teacher is a true friend, philosopher and guide to his students. He does not only teach lessons from books but also shapes the character of his students. He is patient, kind and fair to everyone in the class. He inspires students to ask questions and think freely. Students remember a good teacher throughout their lives. Indeed, teachers are the builders of a nation.",
      translation: "একজন ভালো শিক্ষক তাঁর ছাত্রদের প্রকৃত বন্ধু, দার্শনিক ও পথপ্রদর্শক। তিনি শুধু বইয়ের পাঠই পড়ান না, ছাত্রদের চরিত্রও গঠন করেন। তিনি ধৈর্যশীল, দয়ালু এবং শ্রেণির সবার প্রতি ন্যায়পরায়ণ। তিনি শিক্ষার্থীদের প্রশ্ন করতে ও স্বাধীনভাবে চিন্তা করতে অনুপ্রাণিত করেন। শিক্ষার্থীরা সারা জীবন একজন ভালো শিক্ষককে মনে রাখে। সত্যিই, শিক্ষকরাই জাতির কারিগর।",
    },
    {
      topic: "economy",
      title: "তৈরি পোশাক শিল্প",
      text: "The readymade garment industry is the largest export sector of Bangladesh. It earns the major share of our foreign currency. Millions of people, most of whom are women, work in this sector. The industry has played a vital role in reducing poverty and empowering women. However, workers' safety and fair wages are still matters of concern. The industry must ensure a safe working environment to maintain its position in the world market.",
      translation: "তৈরি পোশাক শিল্প বাংলাদেশের সবচেয়ে বড় রপ্তানি খাত। আমাদের বৈদেশিক মুদ্রার সিংহভাগ এই খাত থেকেই আসে। এই খাতে লক্ষ লক্ষ মানুষ কাজ করে, যাদের বেশির ভাগই নারী। দারিদ্র্য হ্রাস ও নারীর ক্ষমতায়নে এই শিল্প গুরুত্বপূর্ণ ভূমিকা পালন করেছে। তবে শ্রমিকদের নিরাপত্তা ও ন্যায্য মজুরি এখনো উদ্বেগের বিষয়। বিশ্ববাজারে নিজের অবস্থান ধরে রাখতে এই শিল্পকে নিরাপদ কর্মপরিবেশ নিশ্চিত করতে হবে।",
    },
    {
      topic: "society",
      title: "বন্ধুত্ব",
      text: "A true friend is a great blessing in life. He shares our joys and sorrows and stands by us in times of danger. A friend in need is a friend indeed. We should choose our friends carefully because bad company can ruin our life. A good friend always gives us good advice and helps us to correct our mistakes. True friendship is based on trust, honesty and sacrifice.",
      translation: "একজন প্রকৃত বন্ধু জীবনের এক বিরাট আশীর্বাদ। সে আমাদের সুখ-দুঃখের ভাগী হয় এবং বিপদের সময় আমাদের পাশে দাঁড়ায়। বিপদেই প্রকৃত বন্ধুর পরিচয়। আমাদের সাবধানে বন্ধু নির্বাচন করা উচিত, কারণ অসৎ সঙ্গ আমাদের জীবন নষ্ট করে দিতে পারে। একজন ভালো বন্ধু সবসময় আমাদের সৎ পরামর্শ দেয় এবং আমাদের ভুল শোধরাতে সাহায্য করে। প্রকৃত বন্ধুত্ব বিশ্বাস, সততা ও ত্যাগের ওপর প্রতিষ্ঠিত।",
    },
    {
      topic: "health",
      title: "ফাস্টফুড",
      text: "Fast food has become very popular among young people today. Burgers, pizzas and fried chicken are tasty and quick to get. But most fast food contains too much fat, salt and sugar. Eating such food regularly can lead to obesity, high blood pressure and heart disease. It also lacks the vitamins and minerals that our body needs. We should eat home-made, balanced food to stay healthy.",
      translation: "আজকাল তরুণদের মধ্যে ফাস্টফুড খুব জনপ্রিয় হয়ে উঠেছে। বার্গার, পিৎজা ও ভাজা মুরগি সুস্বাদু এবং দ্রুত পাওয়া যায়। কিন্তু বেশির ভাগ ফাস্টফুডে অতিরিক্ত চর্বি, লবণ ও চিনি থাকে। নিয়মিত এ ধরনের খাবার খেলে স্থূলতা, উচ্চ রক্তচাপ ও হৃদ্‌রোগ হতে পারে। এতে আমাদের শরীরের প্রয়োজনীয় ভিটামিন ও খনিজেরও অভাব থাকে। সুস্থ থাকতে আমাদের ঘরে তৈরি সুষম খাবার খাওয়া উচিত।",
    },
    {
      topic: "international",
      title: "জাতিসংঘ",
      text: "The United Nations was founded in 1945 after the Second World War. Its main aim is to maintain international peace and security. At present, 193 countries are members of this organisation. The UN works to protect human rights, fight poverty and provide humanitarian aid. Its agencies, such as UNICEF and WHO, work for children and public health around the world. Although it has limitations, the UN remains the most important international organisation.",
      translation: "দ্বিতীয় বিশ্বযুদ্ধের পর ১৯৪৫ সালে জাতিসংঘ প্রতিষ্ঠিত হয়। এর প্রধান লক্ষ্য আন্তর্জাতিক শান্তি ও নিরাপত্তা বজায় রাখা। বর্তমানে ১৯৩টি দেশ এই সংস্থার সদস্য। জাতিসংঘ মানবাধিকার রক্ষা, দারিদ্র্যের বিরুদ্ধে লড়াই এবং মানবিক সহায়তা প্রদানে কাজ করে। ইউনিসেফ ও বিশ্ব স্বাস্থ্য সংস্থার মতো এর অঙ্গসংস্থাগুলো সারা বিশ্বে শিশু ও জনস্বাস্থ্যের জন্য কাজ করে। সীমাবদ্ধতা থাকা সত্ত্বেও জাতিসংঘ এখনো সবচেয়ে গুরুত্বপূর্ণ আন্তর্জাতিক সংস্থা।",
    },
    {
      topic: "bangladesh",
      title: "বিজয় দিবস",
      text: "The 16th of December is our Victory Day. On this day in 1971, the Pakistani forces surrendered at the Racecourse Maidan in Dhaka. After nine months of bloody war, Bangladesh emerged as an independent country. The day is celebrated with great enthusiasm all over the country. People pay tribute to the martyrs at the National Memorial in Savar. The day reminds us of the supreme sacrifice of our freedom fighters.",
      translation: "১৬ই ডিসেম্বর আমাদের বিজয় দিবস। ১৯৭১ সালের এই দিনে ঢাকার রেসকোর্স ময়দানে পাকিস্তানি বাহিনী আত্মসমর্পণ করে। নয় মাসের রক্তক্ষয়ী যুদ্ধের পর বাংলাদেশ একটি স্বাধীন দেশ হিসেবে আত্মপ্রকাশ করে। সারা দেশে মহা উৎসাহে দিনটি উদযাপিত হয়। মানুষ সাভারের জাতীয় স্মৃতিসৌধে শহীদদের প্রতি শ্রদ্ধা জানায়। এই দিনটি আমাদের মুক্তিযোদ্ধাদের সর্বোচ্চ আত্মত্যাগের কথা মনে করিয়ে দেয়।",
    },
    {
      topic: "daily",
      title: "যানজট",
      text: "Traffic jams have become a part of daily life in Dhaka. People waste several hours on the road every day. Students cannot reach their schools on time, and office workers become exhausted before starting work. The main causes are the large number of vehicles, narrow roads and disregard for traffic rules. Traffic jams also increase air pollution and fuel consumption. Better public transport and strict traffic laws can ease this problem.",
      translation: "যানজট ঢাকার দৈনন্দিন জীবনের অংশ হয়ে উঠেছে। মানুষ প্রতিদিন রাস্তায় কয়েক ঘণ্টা নষ্ট করে। শিক্ষার্থীরা সময়মতো বিদ্যালয়ে পৌঁছাতে পারে না, আর অফিসকর্মীরা কাজ শুরুর আগেই ক্লান্ত হয়ে পড়েন। অতিরিক্ত যানবাহন, সরু রাস্তা এবং ট্রাফিক আইন না মানাই এর প্রধান কারণ। যানজট বায়ুদূষণ ও জ্বালানি খরচও বাড়ায়। উন্নত গণপরিবহন ও কঠোর ট্রাফিক আইন এই সমস্যা লাঘব করতে পারে।",
    },
    {
      topic: "proverbs",
      title: "ইচ্ছা থাকলে উপায় হয়",
      text: "Where there is a will, there is a way. A person with a strong will can overcome any difficulty. History is full of examples of people who succeeded against all odds. Many great men were born poor, yet they reached the top through determination and hard work. Failure cannot stop a determined person; it only makes him stronger. So we should never lose heart in the face of difficulties.",
      translation: "ইচ্ছা থাকলে উপায় হয়। দৃঢ় ইচ্ছাশক্তিসম্পন্ন মানুষ যেকোনো বাধা অতিক্রম করতে পারে। ইতিহাস এমন অনেক মানুষের দৃষ্টান্তে ভরা, যাঁরা সব প্রতিকূলতা সত্ত্বেও সফল হয়েছেন। অনেক মহান ব্যক্তি দরিদ্র পরিবারে জন্মেছিলেন, তবুও দৃঢ় সংকল্প ও কঠোর পরিশ্রমের মাধ্যমে তাঁরা শীর্ষে পৌঁছেছেন। ব্যর্থতা একজন দৃঢ়প্রতিজ্ঞ মানুষকে থামাতে পারে না, বরং তাকে আরও শক্তিশালী করে তোলে। তাই বাধার মুখে আমাদের কখনো হতাশ হওয়া উচিত নয়।",
    },
    {
      topic: "science",
      title: "তথ্যপ্রযুক্তি ও তরুণ সমাজ",
      text: "Information technology has opened up new opportunities for the young people of Bangladesh. Many young men and women are now earning foreign currency through freelancing. They work for clients abroad while sitting at home. Mobile financial services have brought banking to the doorsteps of rural people. Government services are also becoming available online. With proper training and internet facilities, our youth can turn the country into a technology hub.",
      translation: "তথ্যপ্রযুক্তি বাংলাদেশের তরুণদের জন্য নতুন সম্ভাবনার দ্বার খুলে দিয়েছে। অনেক তরুণ-তরুণী এখন ফ্রিল্যান্সিংয়ের মাধ্যমে বৈদেশিক মুদ্রা আয় করছেন। তাঁরা ঘরে বসেই বিদেশি গ্রাহকদের জন্য কাজ করেন। মোবাইল আর্থিক সেবা গ্রামের মানুষের দোরগোড়ায় ব্যাংকিং সেবা পৌঁছে দিয়েছে। সরকারি সেবাও এখন অনলাইনে পাওয়া যাচ্ছে। সঠিক প্রশিক্ষণ ও ইন্টারনেট সুবিধা পেলে আমাদের তরুণরা দেশকে একটি প্রযুক্তিকেন্দ্রে পরিণত করতে পারবে।",
    },
    {
      topic: "environment",
      title: "প্লাস্টিক দূষণ",
      text: "Plastic has become one of the biggest threats to our environment. It is cheap and convenient, so we use it everywhere. But plastic does not decompose easily and remains in nature for hundreds of years. Plastic waste blocks drains and causes waterlogging in cities. It also pollutes rivers and seas and kills fish and other sea creatures. We should reduce the use of plastic and use jute or cloth bags instead.",
      translation: "প্লাস্টিক আমাদের পরিবেশের জন্য সবচেয়ে বড় হুমকিগুলোর একটি হয়ে উঠেছে। এটি সস্তা ও সুবিধাজনক, তাই আমরা সব জায়গায় এটি ব্যবহার করি। কিন্তু প্লাস্টিক সহজে পচে না এবং শত শত বছর প্রকৃতিতে থেকে যায়। প্লাস্টিক বর্জ্য নালা বন্ধ করে দেয় এবং শহরে জলাবদ্ধতা সৃষ্টি করে। এটি নদী ও সমুদ্র দূষিত করে এবং মাছ ও অন্যান্য সামুদ্রিক প্রাণী মেরে ফেলে। আমাদের প্লাস্টিকের ব্যবহার কমিয়ে তার বদলে পাট বা কাপড়ের ব্যাগ ব্যবহার করা উচিত।",
    },
    {
      topic: "society",
      title: "মা-বাবার প্রতি কর্তব্য",
      text: "Parents are our greatest well-wishers on earth. They bring us up with endless love and sacrifice. They work hard day and night to fulfil our needs and to make our future bright. It is our sacred duty to respect and obey them. When they grow old, we must take care of them as they took care of us in our childhood. Those who neglect their parents can never be truly happy in life.",
      translation: "মা-বাবা পৃথিবীতে আমাদের সবচেয়ে বড় শুভাকাঙ্ক্ষী। তাঁরা সীমাহীন ভালোবাসা ও ত্যাগের মধ্য দিয়ে আমাদের লালনপালন করেন। আমাদের প্রয়োজন মেটাতে এবং ভবিষ্যৎ উজ্জ্বল করতে তাঁরা দিনরাত কঠোর পরিশ্রম করেন। তাঁদের সম্মান করা ও তাঁদের কথা মেনে চলা আমাদের পবিত্র দায়িত্ব। তাঁরা যখন বৃদ্ধ হন, তখন আমাদের তাঁদের যত্ন নিতে হবে, যেমন তাঁরা শৈশবে আমাদের যত্ন নিয়েছিলেন। যারা মা-বাবাকে অবহেলা করে, তারা জীবনে কখনো প্রকৃত সুখী হতে পারে না।",
    },
    {
      topic: "economy",
      title: "পর্যটন শিল্প",
      text: "Bangladesh has great potential in the tourism sector. The country has beautiful beaches, hills, forests, rivers and many historical sites. If developed properly, tourism can earn a large amount of foreign currency and create jobs for thousands of people. But poor communication, lack of security and inadequate facilities discourage foreign tourists. The government and the private sector should work together to develop this industry. Proper publicity can also attract more visitors from abroad.",
      translation: "পর্যটন খাতে বাংলাদেশের বিপুল সম্ভাবনা রয়েছে। দেশটিতে রয়েছে সুন্দর সমুদ্রসৈকত, পাহাড়, বন, নদী ও অনেক ঐতিহাসিক স্থান। সঠিকভাবে বিকশিত হলে পর্যটন প্রচুর বৈদেশিক মুদ্রা আয় করতে এবং হাজার হাজার মানুষের কর্মসংস্থান সৃষ্টি করতে পারে। কিন্তু দুর্বল যোগাযোগব্যবস্থা, নিরাপত্তার অভাব ও অপর্যাপ্ত সুযোগ-সুবিধা বিদেশি পর্যটকদের নিরুৎসাহিত করে। এই শিল্পের বিকাশে সরকার ও বেসরকারি খাতকে একসঙ্গে কাজ করতে হবে। যথাযথ প্রচারণাও বিদেশ থেকে আরও বেশি পর্যটক আকর্ষণ করতে পারে।",
    },
    {
      topic: "international",
      title: "মানবাধিকার",
      text: "Human rights are the basic rights that every person deserves simply because he or she is a human being. These include the right to life, liberty and education, and freedom of speech. The Universal Declaration of Human Rights was adopted by the United Nations in 1948. Unfortunately, human rights are still violated in many parts of the world. War, poverty and discrimination deprive millions of people of their basic rights. Every state must respect and protect the rights of its citizens.",
      translation: "মানবাধিকার হলো সেই মৌলিক অধিকার, যা প্রত্যেক মানুষ শুধু মানুষ হওয়ার কারণেই পাওয়ার যোগ্য। এর মধ্যে রয়েছে জীবনের অধিকার, স্বাধীনতার অধিকার, শিক্ষার অধিকার ও বাক্‌স্বাধীনতা। ১৯৪৮ সালে জাতিসংঘ সর্বজনীন মানবাধিকার ঘোষণাপত্র গ্রহণ করে। দুর্ভাগ্যবশত, বিশ্বের অনেক জায়গায় এখনো মানবাধিকার লঙ্ঘিত হচ্ছে। যুদ্ধ, দারিদ্র্য ও বৈষম্য লক্ষ লক্ষ মানুষকে তাদের মৌলিক অধিকার থেকে বঞ্চিত করছে। প্রতিটি রাষ্ট্রকে অবশ্যই তার নাগরিকদের অধিকারের প্রতি শ্রদ্ধাশীল হতে হবে এবং তা রক্ষা করতে হবে।",
    },
  ],
};
