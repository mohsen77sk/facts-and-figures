/* =====================================================================
 1. COMPLETE UNIT 1 CONTENT DATA (Facts & Figures 4)
 ===================================================================== */
const LESSONS = [
  {
    id: "l1",
    num: 1,
    emoji: "🥝",
    title: "The Kiwi",
    faSubtitle: "کیوی — پرنده‌ی عجیب و بدون پرواز نیوزیلند",
    tag: "New Zealand · Bird",
    readTime: "3 دقیقه",
    audioFile: "./assets/audio/unit1-l1.mp3",
    beforeYouRead: [
      { q: "1. The kiwi is a kind of bird.", ans: "T" },
      { q: "2. The kiwi is very big.", ans: "F" },
      { q: "3. The kiwi lives in New Zealand.", ans: "T" },
    ],
    passage: [
      "The kiwi lives only in New Zealand. It is a very strange bird because it cannot fly. The kiwi is the same size as a chicken. It has no wings or tail. It does not have feathers like other birds. Its feathers look like hair. Each foot has four toes. Its beak is very long.",
      "A kiwi likes to have a lot of trees around it. It sleeps during the day because the sunlight hurts its eyes. It can smell things very well. It smells things better than most birds do. The kiwi's eggs are very big.",
      "There are only a few kiwis in New Zealand now. People do not often see them. The government says that people cannot kill kiwis. New Zealanders want their kiwis to live.",
      'There is a picture of a kiwi on New Zealand money. People from New Zealand are sometimes called "kiwis."',
    ],
    keyWords: [
      {
        en: "strange",
        fa: "عجیب / غیرعادی",
        hint: "unusual; different from others",
      },
      {
        en: "size",
        fa: "اندازه / سایز",
        hint: "how big or small something is",
      },
      { en: "wings", fa: "بال‌ها", hint: "parts a bird uses to fly" },
      { en: "tail", fa: "دم", hint: "back part of an animal's body" },
      { en: "feathers", fa: "پرها", hint: "soft covering on a bird" },
      { en: "beak", fa: "منقار", hint: "hard mouth of a bird" },
      { en: "during", fa: "در طولِ", hint: "at the time of" },
      {
        en: "hurts",
        fa: "آزار می‌دهد / درد می‌کند",
        hint: "causes pain",
      },
      {
        en: "smell",
        fa: "بو کشیدن",
        hint: "to sense odors with the nose",
      },
      {
        en: "government",
        fa: "دولت",
        hint: "group that leads a country",
      },
      { en: "kill", fa: "کشتن", hint: "to end a life" },
      { en: "only", fa: "فقط / تنها", hint: "just; no more than" },
    ],
    vocabA: {
      bank: [
        "during",
        "hurts",
        "strange",
        "fly",
        "government",
        "kill",
        "smell",
        "wings",
        "tail",
        "only",
        "feathers",
        "beak",
        "size",
      ],
      items: [
        {
          parts: [
            "1. It sleeps ",
            " the day because the sunlight ",
            " its eyes.",
          ],
          answers: ["during", "hurts"],
        },
        {
          parts: ["2. It is a very ", " bird because it cannot ", "."],
          answers: ["strange", "fly"],
        },
        {
          parts: ["3. The ", " says that people cannot ", " kiwis."],
          answers: ["government", "kill"],
        },
        {
          parts: ["4. It can ", " things very well."],
          answers: ["smell"],
        },
        {
          parts: ["5. It has no ", " or ", "."],
          answers: ["wings", "tail"],
        },
        {
          parts: ["6. The kiwi lives ", " in New Zealand."],
          answers: ["only"],
        },
        {
          parts: ["7. It does not have ", " like other birds."],
          answers: ["feathers"],
        },
        { parts: ["8. Its ", " is very long."], answers: ["beak"] },
        {
          parts: ["9. The kiwi is the same ", " as a chicken."],
          answers: ["size"],
        },
      ],
    },
    vocabB: {
      bank: [
        "kill",
        "feathers",
        "government",
        "fly",
        "wings",
        "smells",
        "hurts",
        "tail",
        "beak",
        "strange",
        "only",
        "size",
      ],
      items: [
        { parts: ["1. Cats and dogs ", " birds."], answers: ["kill"] },
        {
          parts: ["2. A bluebird has blue ", "."],
          answers: ["feathers"],
        },
        {
          parts: ["3. Some students have a scholarship from their ", "."],
          answers: ["government"],
        },
        {
          parts: ["4. An airplane can ", " because it has ", "."],
          answers: ["fly", "wings"],
        },
        {
          parts: ["5. What are you cooking? It ", " good."],
          answers: ["smells"],
        },
        {
          parts: ["6. My leg ", ". I can't walk on it."],
          answers: ["hurts"],
        },
        { parts: ["7. Most cats have a long ", "."], answers: ["tail"] },
        {
          parts: ["8. A person has a mouth. A bird has a ", "."],
          answers: ["beak"],
        },
        {
          parts: [
            "9. Some students are very ",
            ". They want to learn English, but they don't come to class.",
          ],
          answers: ["strange"],
        },
        {
          parts: [
            "10. I cannot buy this shirt. I have ",
            " three dollars.",
          ],
          answers: ["only"],
        },
        {
          parts: ["11. What ", " shoes do you wear?"],
          answers: ["size"],
        },
      ],
    },
    comp: {
      type: "tf",
      title: "Comprehension: True / False",
      items: [
        {
          q: "1. Kiwis live in Australia and New Zealand.",
          ans: "F",
          exp: "They live only in New Zealand.",
        },
        {
          q: "2. A kiwi has a tail but no wings.",
          ans: "F",
          exp: "It has no wings or tail.",
        },
        {
          q: "3. A kiwi has a big beak.",
          ans: "T",
          exp: "Its beak is very long.",
        },
        {
          q: "4. It sleeps during the day because the sunlight hurts its eyes.",
          ans: "T",
          exp: "Correct — stated directly in paragraph 2.",
        },
        {
          q: "*5. You can see a kiwi in some zoos in New Zealand.",
          ans: "T",
          exp: "Inference: yes, people can see them in some zoos/sanctuaries.",
          inf: true,
        },
        {
          q: "6. The New Zealand government does not want all the kiwis to die.",
          ans: "T",
          exp: "The government says people cannot kill kiwis.",
        },
        {
          q: "7. A kiwi is like most other birds.",
          ans: "F",
          exp: "It is a very strange bird.",
        },
      ],
    },
    mainIdea: {
      options: [
        "1. The kiwi is a strange New Zealand bird.",
        "2. The kiwi sleeps during the day and has no tail or wings.",
        "3. New Zealanders like kiwis.",
      ],
      ans: 0,
    },
    questions: [
      {
        q: "1. Where does the kiwi live?",
        a: "It lives only in New Zealand.",
      },
      {
        q: "2. What is a kiwi?",
        a: "It is a very strange bird because it cannot fly.",
      },
      {
        q: "3. How big is a kiwi?",
        a: "It is the same size as a chicken.",
      },
      {
        q: "4. Does a kiwi have feathers?",
        a: "Yes, but they look like hair.",
      },
      {
        q: "5. Does it have a tail and wings?",
        a: "No, it has no wings or tail.",
      },
      {
        q: "*6. How many toes does it have?",
        a: "Eight toes in total (each foot has four toes).",
        inf: true,
      },
      { q: "7. When does a kiwi sleep?", a: "It sleeps during the day." },
      {
        q: "8. Can most birds smell?",
        a: "Not as well as the kiwi. The kiwi smells things better than most birds do.",
      },
      {
        q: "9. Why can't people kill kiwis?",
        a: "There are only a few kiwis left, and the government wants them to live.",
      },
      {
        q: "*10. Why does New Zealand have a picture of a kiwi on its money?",
        a: "Because it is a unique and beloved symbol of New Zealand.",
        inf: true,
      },
    ],
  },
  {
    id: "l2",
    num: 2,
    emoji: "🐪",
    title: "The Camel",
    faSubtitle: "شتر — سازگار با زندگی در بیابان",
    tag: "Desert · Mammal",
    readTime: "3 دقیقه",
    audioFile: "./assets/audio/unit1-l2.mp3",
    beforeYouRead: [
      { q: "1. Camels live in hot places.", ans: "T" },
      { q: "2. The camel has a tail.", ans: "T" },
      { q: "3. All camels have two humps on their backs.", ans: "F" },
    ],
    passage: [
      "The camel can go without water for a long time. Some people think it stores water in its hump. This is not true. It stores food in its hump. The camel's body changes the food into fat. Then the fat is stored in the hump. A camel cannot store the fat all over its body. Fat all over an animal's body keeps the animal warm. Camels live in the desert. They do not want to be warm during the day.",
      "The desert is very hot. The camel gets hotter and hotter during the day. It stores this heat in its body because the nights are cool.",
      "The Arabian camel has one hump. The Bactrian camel of Central Asia has two humps. It also has long, thick hair, because the winters are cold in Central Asia.",
      "There is a lot of sand in the desert. The camel has long eyelashes. The eyelashes keep the sand out of the camel's eyes.",
      "Arabic has about 150 words to describe a camel. Many people who speak Arabic need all these words because the camel is very important to them.",
    ],
    keyWords: [
      { en: "stores", fa: "ذخیره می‌کند", hint: "keeps for later use" },
      { en: "all over", fa: "در سرتاسرِ", hint: "everywhere on" },
      {
        en: "desert",
        fa: "بیابان / صحرا",
        hint: "very dry, sandy place",
      },
      { en: "heat", fa: "گرما", hint: "noun for hot" },
      { en: "cool", fa: "خنک", hint: "a little cold" },
      { en: "also", fa: "همچنین", hint: "too; in addition" },
      { en: "thick", fa: "ضخیم / پرپشت", hint: "not thin" },
      { en: "eyelashes", fa: "مژه‌ها", hint: "hairs around the eyes" },
      { en: "about", fa: "حدودِ / تقریباً", hint: "more or less" },
      { en: "describe", fa: "توصیف کردن", hint: "to tell about" },
    ],
    vocabA: {
      bank: [
        "about",
        "describe",
        "camel",
        "eyelashes",
        "stores",
        "desert",
        "also",
        "thick",
        "all over",
        "heat",
        "cool",
      ],
      items: [
        {
          parts: ["1. Arabic has ", " 150 words to ", " a camel."],
          answers: ["about", "describe"],
        },
        {
          parts: ["2. The ", " can go without water for a long time."],
          answers: ["camel"],
        },
        {
          parts: ["3. The camel has long ", "."],
          answers: ["eyelashes"],
        },
        {
          parts: ["4. Some people think it ", " water in its hump."],
          answers: ["stores"],
        },
        { parts: ["5. Camels live in the ", "."], answers: ["desert"] },
        {
          parts: [
            "6. It ",
            " has long, ",
            " hair, because the winters are cold in Central Asia.",
          ],
          answers: ["also", "thick"],
        },
        {
          parts: ["7. A camel cannot store the fat ", " its body."],
          answers: ["all over"],
        },
        {
          parts: [
            "8. It stores this ",
            " in its body because the nights are ",
            ".",
          ],
          answers: ["heat", "cool"],
        },
      ],
    },
    vocabB: {
      bank: [
        "store",
        "cool",
        "also",
        "describe",
        "all over",
        "eyelashes",
        "desert",
        "thick",
        "heat",
        "camels",
        "about",
      ],
      items: [
        {
          parts: [
            "1. We ",
            " milk, fruit, and vegetables in the refrigerator.",
          ],
          answers: ["store"],
        },
        {
          parts: [
            "2. Fall is ",
            " in Canada. Winter is cold. Winter is ",
            " cold in Russia.",
          ],
          answers: ["cool", "also"],
        },
        {
          parts: ["3. Can you ", " an elephant? What does it look like?"],
          answers: ["describe"],
        },
        {
          parts: ["4. There are different animals ", " the world."],
          answers: ["all over"],
        },
        {
          parts: ["5. Some people have long ", " around their eyes."],
          answers: ["eyelashes"],
        },
        {
          parts: ["6. It does not rain very much in the ", "."],
          answers: ["desert"],
        },
        {
          parts: [
            "7. Mark's dictionary is very ",
            ". It has more than 1,000 pages.",
          ],
          answers: ["thick"],
        },
        {
          parts: ["8. We cook food with ", " from a stove."],
          answers: ["heat"],
        },
        {
          parts: ["9. Not many people ride on ", " now. They use cars."],
          answers: ["camels"],
        },
        {
          parts: ["10. Tom is ", " 25 years old. Maybe he is 24 or 27."],
          answers: ["about"],
        },
      ],
    },
    comp: {
      type: "mc",
      title: "Comprehension: Multiple Choice",
      items: [
        {
          q: "1. The camel can go without ___ for a long time.",
          options: ["a. food", "b. water", "c. fat", "d. heat"],
          ans: 1,
        },
        {
          q: "2. It stores ___ in its hump.",
          options: ["a. water", "b. heat", "c. food", "d. hair"],
          ans: 2,
        },
        {
          q: "3. The ___ camel has one hump.",
          options: ["a. Arabian", "b. Bactrian", "c. desert", "d. fat"],
          ans: 0,
        },
        {
          q: "4. Long ___ keep sand out of the camel's eyes.",
          options: [
            "a. thick hairs",
            "b. humps",
            "c. eyelashes",
            "d. ears",
          ],
          ans: 2,
        },
        {
          q: "5. The Bactrian camel has long, thick hair because ___.",
          options: [
            "a. it lives in a hot desert",
            "b. it stores fat in its hump",
            "c. winters are cold in Central Asia",
            "d. the sand gets in its eyes",
          ],
          ans: 2,
        },
      ],
    },
    mainIdea: {
      options: [
        "1. There are two kinds of camels.",
        "2. The camel has a good body for life in the desert.",
        "3. The camel stores food in its hump.",
      ],
      ans: 1,
    },
    questions: [
      { q: "1. Where do camels live?", a: "They live in the desert." },
      {
        q: "2. What does a camel store in its hump?",
        a: "It stores food (which changes into fat) in its hump.",
      },
      {
        q: "3. The camel doesn't store fat all over its body. Why?",
        a: "Because fat all over keeps an animal warm, and camels do not want to be warm during the day.",
      },
      {
        q: "4. Why does it store heat during the day?",
        a: "Because the desert nights are cool.",
      },
      {
        q: "5. Which kind of camel has one hump? Which has two?",
        a: "The Arabian camel has one hump; the Bactrian camel of Central Asia has two.",
      },
      {
        q: "6. Why does a Bactrian camel have long, thick hair?",
        a: "Because winters are cold in Central Asia.",
      },
      {
        q: "7. Why does a camel need long eyelashes?",
        a: "To keep the sand out of its eyes.",
      },
      {
        q: "8. Why does Arabic have 150 words to describe a camel?",
        a: "Because the camel is very important to many people who speak Arabic.",
      },
    ],
  },
  {
    id: "l3",
    num: 3,
    emoji: "🐻‍❄️",
    title: "The Polar Bear",
    faSubtitle: "خرس قطبی — شکارچی بزرگ قطب شمال",
    tag: "Arctic · Mammal",
    readTime: "3 دقیقه",
    audioFile: "./assets/audio/unit1-l3.mp3",
    beforeYouRead: [
      { q: "1. Polar bears eat fish.", ans: "T" },
      { q: "2. Polar bears have long, thick hair.", ans: "T" },
      { q: "3. Polar bears like hot weather.", ans: "F" },
    ],
    passage: [
      "The polar bear is a very big white bear. We call it the polar bear because it lives inside the Arctic Circle near the North Pole. There are no polar bears at the South Pole.",
      "The polar bear lives in the snow and ice. At the North Pole, there is only snow, ice, and water. There is not any land. People cannot see the polar bear in the snow very well because its coat is yellow-white. It has a very warm coat because the weather is cold north of the Arctic Circle.",
      "This bear is three meters long, and it weighs 450 kilos (kilograms). It can stand up on its back legs because it has very wide feet. It can use its front legs like arms. The polar bear can swim very well. It can swim 120 kilometers out into the water. It catches fish and sea animals for food. It goes into the sea when it is afraid.",
      "Some people want to kill the polar bear for its beautiful white coat. The governments of the United States and Russia say that no one can kill polar bears now. They do not want all of these beautiful animals to die.",
    ],
    keyWords: [
      {
        en: "polar bear",
        fa: "خرس قطبی",
        hint: "big white bear of the Arctic",
      },
      {
        en: "North Pole",
        fa: "قطب شمال",
        hint: "northernmost point on Earth",
      },
      {
        en: "South Pole",
        fa: "قطب جنوب",
        hint: "southernmost point on Earth",
      },
      { en: "snow", fa: "برف", hint: "soft frozen white rain" },
      { en: "ice", fa: "یخ", hint: "frozen water" },
      { en: "warm", fa: "گرم", hint: "having comfortable heat" },
      { en: "weighs", fa: "وزن دارد", hint: "how heavy something is" },
      {
        en: "wide",
        fa: "پهن / عریض",
        hint: "broad; large from side to side",
      },
      { en: "swim", fa: "شنا کردن", hint: "move through water" },
      {
        en: "catches",
        fa: "شکار می‌کند / می‌گیرد",
        hint: "grabs or captures",
      },
      { en: "afraid", fa: "ترسیده", hint: "feeling fear" },
    ],
    vocabA: {
      bank: [
        "snow",
        "ice",
        "polar bear",
        "afraid",
        "warm",
        "South",
        "swim",
        "North",
        "catches",
        "weighs",
        "wide",
      ],
      items: [
        {
          parts: ["1. The polar bear lives in the ", " and ", "."],
          answers: ["snow", "ice"],
        },
        {
          parts: ["2. The ", " is a very big white bear."],
          answers: ["polar bear"],
        },
        {
          parts: ["3. It goes into the sea when it is ", "."],
          answers: ["afraid"],
        },
        {
          parts: [
            "4. It has a very ",
            " coat because the weather is cold.",
          ],
          answers: ["warm"],
        },
        {
          parts: ["5. There are no polar bears at the ", " Pole."],
          answers: ["South"],
        },
        {
          parts: ["6. The polar bear can ", " very well."],
          answers: ["swim"],
        },
        {
          parts: [
            "7. It lives inside the Arctic Circle near the ",
            " Pole.",
          ],
          answers: ["North"],
        },
        {
          parts: ["8. It ", " fish and sea animals for food."],
          answers: ["catches"],
        },
        {
          parts: [
            "9. This bear is three meters long, and it ",
            " 450 kilos.",
          ],
          answers: ["weighs"],
        },
        {
          parts: [
            "10. It can stand up on its back legs because it has very ",
            " feet.",
          ],
          answers: ["wide"],
        },
      ],
    },
    vocabB: {
      bank: [
        "bears",
        "weigh",
        "warm",
        "afraid",
        "swim",
        "south",
        "ice",
        "snow",
        "North",
        "wide",
        "catch",
      ],
      items: [
        {
          parts: ["1. There are brown and black ", " in North America."],
          answers: ["bears"],
        },
        {
          parts: ["2. How much do you ", "? Fifty kilos?"],
          answers: ["weigh"],
        },
        {
          parts: ["3. Winter is cold. Spring is ", ". Fall is cool."],
          answers: ["warm"],
        },
        {
          parts: ["4. Sometimes children are ", " of animals."],
          answers: ["afraid"],
        },
        {
          parts: ["5. Do you like to ", " in a swimming pool?"],
          answers: ["swim"],
        },
        { parts: ["6. Italy is ", " of France."], answers: ["south"] },
        {
          parts: ["7. Do you want some ", " in your soft drink?"],
          answers: ["ice"],
        },
        {
          parts: ["8. There is ", " all over Canada in the winter."],
          answers: ["snow"],
        },
        {
          parts: ["9. The Sahara Desert is in ", " Africa."],
          answers: ["North"],
        },
        {
          parts: ["10. Tenth Street is a ", " street."],
          answers: ["wide"],
        },
        { parts: ["11. Can you ", " the ball?"], answers: ["catch"] },
      ],
    },
    vocabReview: {
      type: "ck",
      title: "Part C: Vocabulary Review — Camel (C) or Kiwi (K)?",
      items: [
        { text: "1. stores heat in its body", ans: "C" },
        { text: "2. hump", ans: "C" },
        { text: "3. tail", ans: "C" },
        { text: "4. big eggs", ans: "K" },
        { text: "5. goes without water", ans: "C" },
        { text: "6. long, thick hair", ans: "C" },
        { text: "7. eyelashes", ans: "C" },
        { text: "8. beak", ans: "K" },
        { text: "9. desert", ans: "C" },
        { text: "10. wing", ans: "K" },
        { text: "11. hair on its body", ans: "C" },
        { text: "12. feather", ans: "K" },
      ],
    },
    comp: {
      type: "mc",
      title: "Comprehension: Multiple Choice",
      items: [
        {
          q: "1. The polar bear lives ___.",
          options: [
            "a. at the South Pole",
            "b. in warm countries",
            "c. near the North Pole",
            "d. on land",
          ],
          ans: 2,
        },
        {
          q: "2. At the North Pole, there is no ___.",
          options: ["a. ice", "b. water", "c. snow", "d. land"],
          ans: 3,
        },
        {
          q: "3. People cannot see the polar bear in the snow very well because ___.",
          options: [
            "a. it has a yellow-white coat",
            "b. it goes under the snow",
            "c. it can run very fast",
            "d. it goes into the water",
          ],
          ans: 0,
        },
        {
          q: "4. The polar bear ___ for food.",
          options: [
            "a. catches land animals",
            "b. looks for trees",
            "c. catches sea animals and fish",
            "d. looks for fruit and vegetables",
          ],
          ans: 2,
        },
        {
          q: "5. When the polar bear is afraid, it ___.",
          options: [
            "a. goes into the sea",
            "b. goes under the snow",
            "c. runs away",
            "d. stands up on its wide feet",
          ],
          ans: 0,
        },
        {
          q: "6. The governments of Russia and the United States say that ___.",
          options: [
            "a. the polar bear is beautiful",
            "b. the polar bear has a warm coat",
            "c. no one can kill the polar bear",
            "d. the polar bear cannot live near the North Pole",
          ],
          ans: 2,
        },
      ],
    },
    mainIdea: {
      options: [
        "1. People like to kill polar bears because they have beautiful coats.",
        "2. Polar bears live north of the Arctic Circle in the snow and ice.",
        "3. Polar bears live north of the Arctic Circle, eat fish and sea animals, and have warm, yellow-white coats.",
      ],
      ans: 2,
    },
    questions: [
      {
        q: "1. Why do we call the big white bear the polar bear?",
        a: "Because it lives inside the Arctic Circle near the North Pole.",
      },
      {
        q: "2. Why can't people see the polar bear very well?",
        a: "Because its coat is yellow-white, matching the snow.",
      },
      {
        q: "3. Why does it have a warm coat?",
        a: "Because the weather is cold north of the Arctic Circle.",
      },
      {
        q: "4. How much does it weigh?",
        a: "It weighs 450 kilos (kilograms).",
      },
      {
        q: "5. What does it eat?",
        a: "It catches fish and sea animals for food.",
      },
      {
        q: "6. Where does it go when it is afraid?",
        a: "It goes into the sea.",
      },
      {
        q: "7. Why do some people want to kill the polar bear?",
        a: "For its beautiful white coat.",
      },
      {
        q: "8. What do the governments of Russia and the United States say?",
        a: "No one can kill polar bears now.",
      },
      {
        q: "*9. Can a polar bear live near New Zealand?",
        a: "No, New Zealand is too warm and far from the Arctic.",
        inf: true,
      },
      {
        q: "*10. Why doesn't a polar bear eat fruit and vegetables?",
        a: "Because plants, fruit, and vegetables cannot grow in the snow and ice of the North Pole.",
        inf: true,
      },
    ],
  },
  {
    id: "l4",
    num: 4,
    emoji: "🦛",
    title: "The Hippopotamus",
    faSubtitle: "اسب آبی — پستاندار بزرگ رودخانه‌های آفریقا",
    tag: "Africa · River",
    readTime: "3 دقیقه",
    audioFile: "./assets/audio/unit1-l4.mp3",
    beforeYouRead: [
      { q: "1. The hippopotamus is big.", ans: "T" },
      { q: "2. It lives in the snow and ice.", ans: "F" },
      { q: "3. It has wings and a tail.", ans: "F" },
    ],
    passage: [
      "The hippopotamus, or hippo, lives in the hot part of Africa. It is a mammal. That is, its babies are born alive, and they drink milk from the mother's body.",
      "The hippopotamus is a large animal. It weighs four tons. Its stomach is seven meters long, and it eats only plants. It is a mammal, but it spends a lot of time in the water.",
      "During the day, it sleeps beside a river or a lake. Sometimes it wakes up. Then it goes under the water to get some plants for food. It can close its nose and stay under water for ten minutes. Its ears, eyes, and nose are high up on its head. It can stay with its body under the water and only its ears, eyes, and nose above the water. Then it can breathe the air.",
      "At night, the hippo walks on the land and looks for food. It never goes very far from the water.",
      "A baby hippo often stands on its mother's back. The mother looks for food underwater. The baby rides on her back above the water.",
    ],
    keyWords: [
      {
        en: "mammal",
        fa: "پستاندار",
        hint: "babies are born alive and drink milk",
      },
      { en: "alive", fa: "زنده", hint: "living; not dead" },
      { en: "large", fa: "بزرگ", hint: "big" },
      { en: "stomach", fa: "معده", hint: "organ that holds food" },
      {
        en: "plants",
        fa: "گیاهان",
        hint: "living things like grass and trees",
      },
      { en: "spends", fa: "می‌گذراند", hint: "passes time" },
      { en: "beside", fa: "کنارِ", hint: "at the side of" },
      { en: "lake", fa: "دریاچه", hint: "large body of fresh water" },
      { en: "stay", fa: "ماندن", hint: "remain in a place" },
      { en: "high", fa: "بالا", hint: "far up" },
      { en: "above", fa: "بالایِ", hint: "over; higher than" },
      { en: "breathe", fa: "نفس کشیدن", hint: "take air in and out" },
    ],
    vocabA: {
      bank: [
        "large",
        "beside",
        "lake",
        "mammal",
        "stomach",
        "plants",
        "stay",
        "above",
        "breathe",
        "spends",
        "high",
      ],
      items: [
        {
          parts: ["1. The hippopotamus is a ", " animal."],
          answers: ["large"],
        },
        {
          parts: ["2. During the day, it sleeps ", " a river or a ", "."],
          answers: ["beside", "lake"],
        },
        { parts: ["3. It is a ", "."], answers: ["mammal"] },
        {
          parts: [
            "4. Its ",
            " is seven meters long, and it eats only ",
            ".",
          ],
          answers: ["stomach", "plants"],
        },
        {
          parts: [
            "5. It can close its nose and ",
            " under water for ten minutes.",
          ],
          answers: ["stay"],
        },
        {
          parts: [
            "6. It can stay with its body under the water and only its ears, eyes, and nose ",
            " the water.",
          ],
          answers: ["above"],
        },
        { parts: ["7. Then it can ", " the air."], answers: ["breathe"] },
        {
          parts: [
            "8. It is a mammal, but it ",
            " a lot of time in the water.",
          ],
          answers: ["spends"],
        },
        {
          parts: ["9. Its eyes, ears, and nose are ", " up on its head."],
          answers: ["high"],
        },
      ],
    },
    vocabB: {
      bank: [
        "mammal",
        "stomach",
        "breathe",
        "plants",
        "beside",
        "spend",
        "stays",
        "above",
        "Lake",
        "large",
        "high",
      ],
      items: [
        {
          parts: ["1. The camel is a ", ", but the kiwi is a bird."],
          answers: ["mammal"],
        },
        {
          parts: ["2. Food goes from your mouth into your ", "."],
          answers: ["stomach"],
        },
        {
          parts: [
            "3. How do you smell a beautiful flower? You ",
            " in through your nose.",
          ],
          answers: ["breathe"],
        },
        {
          parts: [
            "4. Hippos eat ",
            ". Polar bears eat fish and sea animals.",
          ],
          answers: ["plants"],
        },
        {
          parts: ["5. I want to talk to you. Please sit ", " me."],
          answers: ["beside"],
        },
        {
          parts: [
            "6. Tom likes to ",
            " his free time in the Student Union. He ",
            " there a few hours every day.",
          ],
          answers: ["spend", "stays"],
        },
        {
          parts: ["7. Birds can fly ", " the trees."],
          answers: ["above"],
        },
        {
          parts: ["8. ", " Geneva is a beautiful lake in Switzerland."],
          answers: ["Lake"],
        },
        {
          parts: ["9. The polar bear is a ", " animal. It is very big."],
          answers: ["large"],
        },
        {
          parts: ["10. New York City has a lot of ", " buildings."],
          answers: ["high"],
        },
      ],
    },
    vocabReview: {
      type: "mc",
      title: "Part C: Vocabulary Review (Multiple Choice)",
      items: [
        {
          q: "1. Can you ___ a polar bear? What does it look like?",
          options: ["a. north", "b. describe", "c. catch", "d. store"],
          ans: 1,
        },
        {
          q: "2. Many birds fly ___ in the winter to a warmer place.",
          options: ["a. hurt", "b. wing", "c. south", "d. wide"],
          ans: 2,
        },
        {
          q: "3. These birds fly ___ in the summer to a cooler place.",
          options: ["a. north", "b. wing", "c. south", "d. wide"],
          ans: 0,
        },
        {
          q: "4. Roses ___ beautiful.",
          options: ["a. swim", "b. catch", "c. smell", "d. hurt"],
          ans: 2,
        },
        {
          q: "5. The kiwi is a ___ bird.",
          options: ["a. strange", "b. warm", "c. hurt", "d. wide"],
          ans: 0,
        },
        {
          q: "6. My hand ___. I can't write.",
          options: ["a. flies", "b. catches", "c. smells", "d. hurts"],
          ans: 3,
        },
      ],
    },
    comp: {
      type: "tfni",
      title: "Comprehension: True / False / No Information",
      items: [
        {
          q: "1. Hippo babies are born alive.",
          ans: "T",
          exp: "Hippos are mammals; their babies are born alive.",
        },
        {
          q: "2. Hippos eat plants.",
          ans: "T",
          exp: "It eats only plants.",
        },
        {
          q: "3. Hippos live under water.",
          ans: "F",
          exp: "They sleep beside rivers/lakes and walk on land at night.",
        },
        {
          q: "4. A hippo can close its eyes.",
          ans: "NI",
          exp: "The passage only mentions closing its nose.",
        },
        {
          q: "5. A hippo breathes under water.",
          ans: "F",
          exp: "It keeps its nose above water to breathe air.",
        },
        {
          q: "6. A hippo looks for food on the land during the day.",
          ans: "F",
          exp: "It looks for food on land at night.",
        },
        {
          q: "7. A hippo has long eyelashes to keep water out of its eyes.",
          ans: "NI",
          exp: "No information about hippo eyelashes in the text.",
        },
      ],
    },
    mainIdea: {
      options: [
        "1. The hippopotamus is a large African animal that spends a lot of time in the water and eats plants.",
        "2. The hippopotamus has its eyes, ears, and nose high up on its head.",
        "3. The hippopotamus walks on the land at night, and it sleeps during the day.",
      ],
      ans: 0,
    },
    questions: [
      {
        q: "1. Where does the hippopotamus live?",
        a: "In the hot part of Africa.",
      },
      {
        q: "*2. Is a kiwi a mammal?",
        a: "No, a kiwi is a bird (it lays eggs).",
        inf: true,
      },
      { q: "3. How long is a hippo's stomach?", a: "Seven meters long." },
      { q: "4. Does a hippo eat meat?", a: "No, it eats only plants." },
      {
        q: "5. Why does a hippo go under water?",
        a: "To get plants for food.",
      },
      {
        q: "6. How can it stay under water for ten minutes?",
        a: "It can close its nose.",
      },
      {
        q: "*7. Can it breathe under water? Why?",
        a: "No, because it is a mammal and must breathe air above water.",
        inf: true,
      },
      {
        q: "8. What does it do at night?",
        a: "It walks on the land and looks for food.",
      },
      {
        q: "9. Where does a baby hippo ride?",
        a: "On its mother's back above the water.",
      },
      {
        q: "*10. Is a bear a mammal?",
        a: "Yes, bears are mammals.",
        inf: true,
      },
    ],
  },
  {
    id: "l5",
    num: 5,
    emoji: "🐬",
    title: "The Dolphin",
    faSubtitle: "دلفین — پستاندار اجتماعی و باهوش دریا",
    tag: "Ocean · Mammal",
    readTime: "3 دقیقه",
    audioFile: "./assets/audio/unit1-l5.mp3",
    beforeYouRead: [
      { q: "1. Dolphins are mammals.", ans: "T" },
      { q: "2. Dolphins live in water.", ans: "T" },
      { q: "3. Dolphins can swim very well.", ans: "T" },
    ],
    passage: [
      "Can dolphins talk? Maybe they can't talk with words, but they talk with sounds. They show their feelings with sounds.",
      'Dolphins travel in a group. We call a group of fish a "school." They don\'t study, but they travel together. Dolphins are mammals, not fish, but they swim together in a school.',
      'Dolphins talk to the other dolphins in the school. They give information. They tell when they are happy or sad or afraid. They say "Welcome" when a dolphin comes back to the school. They talk when they play.',
      "They make a few sounds above water. They make many more sounds under water. People cannot hear these sounds because the sounds are very, very high. Scientists make tapes of the sounds and study them.",
      "Sometimes people catch dolphins for a large aquarium. (An aquarium is a zoo for fish.) People can watch the dolphins in a show. Dolphins don't like to be away from their school in an aquarium. They are sad and lonely.",
      "There are many stories about dolphins. They help people. Sometimes they save somebody's life. Dolphin meat is good, but people don't like to kill them. They say that dolphins bring good luck. Many people believe this.",
    ],
    keyWords: [
      { en: "sounds", fa: "صداها", hint: "things you can hear" },
      { en: "show", fa: "نشان دادن", hint: "to let others see" },
      { en: "feelings", fa: "احساسات", hint: "happy, sad, afraid, etc." },
      {
        en: "travel",
        fa: "سفر / حرکت کردن",
        hint: "go from place to place",
      },
      { en: "group", fa: "گروه", hint: "three or more together" },
      { en: "together", fa: "با هم", hint: "with each other" },
      {
        en: "scientists",
        fa: "دانشمندان",
        hint: "people who study nature",
      },
      { en: "lonely", fa: "تنها", hint: "sad from being alone" },
      { en: "save", fa: "نجات دادن", hint: "rescue from danger" },
      { en: "luck", fa: "شانس", hint: "good fortune" },
      {
        en: "believe",
        fa: "باور داشتن",
        hint: "think something is true",
      },
    ],
    vocabA: {
      bank: [
        "travel",
        "group",
        "save",
        "dolphins",
        "lonely",
        "show",
        "feelings",
        "Scientists",
        "believe",
        "together",
        "sounds",
        "luck",
      ],
      items: [
        {
          parts: ["1. Dolphins ", " in a ", "."],
          answers: ["travel", "group"],
        },
        {
          parts: ["2. Sometimes they ", " somebody's life."],
          answers: ["save"],
        },
        { parts: ["3. Can ", " talk?"], answers: ["dolphins"] },
        { parts: ["4. They are sad and ", "."], answers: ["lonely"] },
        {
          parts: ["5. They ", " their ", " with sounds."],
          answers: ["show", "feelings"],
        },
        {
          parts: ["6. ", " make tapes of their sounds and study them."],
          answers: ["Scientists"],
        },
        { parts: ["7. Many people ", " this."], answers: ["believe"] },
        {
          parts: ["8. They don't study, but they travel ", "."],
          answers: ["together"],
        },
        {
          parts: [
            "9. Maybe they can't talk with words, but they talk with ",
            ".",
          ],
          answers: ["sounds"],
        },
        {
          parts: ["10. They say dolphins bring good ", "."],
          answers: ["luck"],
        },
      ],
    },
    vocabB: {
      bank: [
        "dolphin",
        "lonely",
        "travel",
        "show",
        "together",
        "group",
        "believe",
        "Scientists",
        "feels",
        "save",
        "sounds",
      ],
      items: [
        {
          parts: ["1. The ", " is a mammal, but it lives in the sea."],
          answers: ["dolphin"],
        },
        {
          parts: [
            "2. Many students at a large university feel ",
            ". They don't have many friends.",
          ],
          answers: ["lonely"],
        },
        {
          parts: ["3. Do you like to ", " to different countries?"],
          answers: ["travel"],
        },
        { parts: ["4. Please ", " me your picture."], answers: ["show"] },
        {
          parts: ["5. Children like to play ", " in the snow."],
          answers: ["together"],
        },
        {
          parts: ["6. There is a ", " of Omani students in our class."],
          answers: ["group"],
        },
        {
          parts: ["7. Is it true? Do you ", " it?"],
          answers: ["believe"],
        },
        {
          parts: ["8. ", " study animals and many other things."],
          answers: ["Scientists"],
        },
        {
          parts: ["9. She ", " happy today because it's warm outside."],
          answers: ["feels"],
        },
        {
          parts: [
            "10. You must ",
            " your money. Don't spend it on a new car.",
          ],
          answers: ["save"],
        },
        {
          parts: ["11. It is difficult to pronounce some English ", "."],
          answers: ["sounds"],
        },
      ],
    },
    vocabReview: {
      type: "body",
      title:
        "Part C: Vocabulary Review — Animal's Body, Person's Body, or Both?",
      items: [
        { text: "eyelashes", ans: "Both" },
        { text: "hump", ans: "Animal" },
        { text: "wing", ans: "Animal" },
        { text: "feather", ans: "Animal" },
        { text: "tail", ans: "Animal" },
        { text: "leg", ans: "Both" },
        { text: "beak", ans: "Animal" },
        { text: "stomach", ans: "Both" },
        { text: "nose", ans: "Both" },
        { text: "hand", ans: "Person" },
        { text: "arm", ans: "Person" },
        { text: "eyes", ans: "Both" },
      ],
    },
    comp: {
      type: "mc",
      title: "Comprehension: Multiple Choice",
      items: [
        {
          q: "1. Dolphins talk with ___.",
          options: [
            "a. words",
            "b. their hands",
            "c. sounds",
            "d. music",
          ],
          ans: 2,
        },
        {
          q: "2. Dolphins talk when they ___.",
          options: ["a. play", "b. listen", "c. show", "d. kill"],
          ans: 0,
        },
        {
          q: "3. They make more sounds ___.",
          options: [
            "a. above water",
            "b. under water",
            "c. for tapes",
            "d. in school",
          ],
          ans: 1,
        },
        {
          q: "4. Scientists study ___ of dolphins.",
          options: ["a. shows", "b. schools", "c. aquariums", "d. tapes"],
          ans: 3,
        },
        {
          q: "5. Dolphins like to be ___.",
          options: [
            "a. at an aquarium",
            "b. in their school",
            "c. lonely",
            "d. on a tape",
          ],
          ans: 1,
        },
        {
          q: "6. What sentence is not true?",
          options: [
            "a. A dolphin can save a person's life.",
            "b. People like to watch dolphins.",
            "c. Dolphins always bring good luck.",
            "d. A dolphin can talk with sounds.",
          ],
          ans: 2,
        },
      ],
    },
    mainIdea: {
      options: [
        "1. Dolphins use words to show how they feel and to give information.",
        "2. Dolphins travel together and talk with sounds.",
        "3. Dolphins live in the sea and in aquariums.",
        "4. The dolphin is a mammal, and scientists can tape it.",
      ],
      ans: 1,
    },
    questions: [
      {
        q: "1. Can dolphins talk?",
        a: "Not with words, but they talk with sounds.",
      },
      {
        q: "2. What is a school of dolphins?",
        a: "A group of dolphins swimming together.",
      },
      {
        q: "3. What do dolphins talk about?",
        a: "They give information and show feelings (happy, sad, afraid).",
      },
      {
        q: '4. When do they say "Welcome"?',
        a: "When a dolphin comes back to the school.",
      },
      {
        q: "5. Do they make more sounds above water or under water?",
        a: "Under water.",
      },
      {
        q: "6. Can people hear dolphin sounds? Why?",
        a: "No, because the sounds are very, very high.",
      },
      {
        q: "7. How does a dolphin feel in an aquarium?",
        a: "Sad and lonely.",
      },
      {
        q: "*8. Do dolphins bring good luck?",
        a: "Many people believe that story, though it is not scientifically proven.",
        inf: true,
      },
      {
        q: "*9. Dolphins are not fish. What is the difference between dolphins and fish?",
        a: "Dolphins are mammals: babies are born alive, drink milk, and breathe air.",
        inf: true,
      },
    ],
  },
];

const BONUS_DATA = {
  pronouns: {
    bank: ["my", "your", "her", "his", "its", "our", "their"],
    items: [
      {
        parts: ["1. The camel stores food in ", " hump."],
        answers: ["its"],
      },
      {
        parts: ["2. Maria likes ", " classes this year."],
        answers: ["her"],
      },
      { parts: ["3. I use ", " dictionary every day."], answers: ["my"] },
      {
        parts: ["4. Polar bears use ", " front legs like arms."],
        answers: ["their"],
      },
      {
        parts: ["5. Do you have ", " cassette tapes with you?"],
        answers: ["your"],
      },
      {
        parts: ["6. Scientists listen to ", " tapes."],
        answers: ["their"],
      },
      {
        parts: ["7. Carlos and his family swim in ", " pool every day."],
        answers: ["their"],
      },
      { parts: ["8. David drives ", " car to class."], answers: ["his"] },
      {
        parts: ["9. We go to the university on ", " bicycles."],
        answers: ["our"],
      },
      {
        parts: ["10. A baby hippo rides on ", " mother's back."],
        answers: ["its"],
      },
    ],
  },
  presentTense: [
    {
      q: "1. We catch fish and eat them. → (a polar bear)",
      a: "A polar bear catches fish and eats them.",
    },
    {
      q: "2. Mike usually flies home. → (they)",
      a: "They usually fly home.",
    },
    {
      q: "3. Betty has a beautiful plant in her living room. → (I)",
      a: "I have a beautiful plant in my living room.",
    },
    {
      q: "4. David likes dolphin shows. → (people)",
      a: "People like dolphin shows.",
    },
    {
      q: "5. They travel only in the summer. → (we)",
      a: "We travel only in the summer.",
    },
    {
      q: "6. You play in the water. → (a dolphin)",
      a: "A dolphin plays in the water.",
    },
    {
      q: "7. We go swimming in a lake in summer. → (they)",
      a: "They go swimming in a lake in summer.",
    },
    {
      q: "8. I usually finish my work early. → (Tom)",
      a: "Tom usually finishes his work early.",
    },
    {
      q: "9. People are born alive. → (a mammal)",
      a: "A mammal is born alive.",
    },
    {
      q: "10. Ali does his homework in the afternoon. → (Ann and Bill)",
      a: "Ann and Bill do their homework in the afternoon.",
    },
  ],
  comparisons: [
    {
      parts: ["1. A kiwi is ", " a bluebird. (strange)"],
      ans: "stranger than",
    },
    {
      parts: [
        "2. A Bactrian camel's hair is ",
        " an Arabian camel's hair. (thick)",
      ],
      ans: "thicker than",
    },
    { parts: ["3. Oman is ", " Switzerland. (hot)"], ans: "hotter than" },
    { parts: ["4. Italy is ", " France. (warm)"], ans: "warmer than" },
    {
      parts: ["5. Saudi Arabia is ", " Kuwait. (large)"],
      ans: "larger than",
    },
    { parts: ["6. Marie is ", " Masako. (tall)"], ans: "taller than" },
    { parts: ["7. John is ", " Robert. (fat)"], ans: "fatter than" },
    {
      parts: ["8. My sister is ", " my brother. (young)"],
      ans: "younger than",
    },
    { parts: ["9. Ice is ", " water. (cold)"], ans: "colder than" },
    {
      parts: ["10. A dolphin is ", " a polar bear. (small)"],
      ans: "smaller than",
    },
  ],
  crossword: {
    rows: 8,
    cols: 9,
    words: [
      {
        id: "a1",
        dir: "across",
        num: 1,
        r: 0,
        c: 0,
        word: "MAMMALS",
        clue: "1. Camels, humans, and dolphins are all ___.",
      },
      {
        id: "a2",
        dir: "across",
        num: 2,
        r: 3,
        c: 1,
        word: "FEELINGS",
        clue: "2. Both dolphins and humans have these.",
      },
      {
        id: "a6",
        dir: "across",
        num: 6,
        r: 5,
        c: 6,
        word: "SEA",
        clue: "6. A large body of water.",
      },
      {
        id: "a9",
        dir: "across",
        num: 9,
        r: 7,
        c: 1,
        word: "CAMEL",
        clue: "9. This land mammal lives in the desert and has a hump.",
      },
      {
        id: "d2",
        dir: "down",
        num: 2,
        r: 3,
        c: 1,
        word: "FINS",
        clue: "2. This helps a dolphin to swim.",
      },
      {
        id: "d3",
        dir: "down",
        num: 3,
        r: 0,
        c: 3,
        word: "MY",
        clue: "3. Possessive form of I.",
      },
      {
        id: "d4",
        dir: "down",
        num: 4,
        r: 0,
        c: 6,
        word: "SOUNDS",
        clue: "4. Scientists study the ___ dolphins make under water.",
      },
      {
        id: "d7",
        dir: "down",
        num: 7,
        r: 3,
        c: 4,
        word: "LARGE",
        clue: "7. A hippopotamus is not small; it's ___.",
      },
      {
        id: "d8",
        dir: "down",
        num: 8,
        r: 3,
        c: 8,
        word: "SEA",
        clue: "8. Same as #6 across.",
      },
    ],
  },
  antonyms: [
    { a: "high", b: "low" },
    { a: "same", b: "different" },
    { a: "long", b: "short" },
    { a: "big", b: "small" },
    { a: "true", b: "false" },
    { a: "hot", b: "cold" },
    { a: "inside", b: "outside" },
    { a: "up", b: "down" },
  ],
};

window.UNITS = window.UNITS || {};
window.UNITS.u1 = {
  id: "u1",
  num: 1,
  title: "Animals",
  faTitle: "حیوانات",
  emoji: "🐾",
  lessons: LESSONS,
  bonus: BONUS_DATA,
};
