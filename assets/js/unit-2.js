/* =====================================================================
 UNIT 2 CONTENT DATA (Facts & Figures 4 — How? Why?)
 ===================================================================== */
window.UNITS = window.UNITS || {};
window.UNITS.u2 = {
  id: "u2",
  num: 2,
  title: "How? Why?",
  faTitle: "چگونه؟ چرا؟",
  emoji: "❓",
  lessons: [
    /* ================= LESSON 1: WHY DO WE YAWN? ================= */
    {
      id: "l1",
      num: 1,
      emoji: "🥱",
      title: "Why Do We Yawn?",
      faSubtitle: "چرا خمیازه می‌کشیم؟",
      tag: "Body · Science",
      readTime: "3 دقیقه",
      audioFile: "./assets/audio/unit2-l1.mp3",
      beforeYouRead: [
        { q: "1. You open your mouth when you yawn.", ans: "T" },
        { q: "2. It hurts when you yawn.", ans: "F" },
        { q: "3. Many kinds of animals yawn.", ans: "T" },
      ],
      passage: [
        "Bears yawn. Camels yawn. Most mammals yawn. Why do we yawn? No one really knows the answer.",
        "We do know that everyone yawns in the same way. First you open your mouth slowly. Your mouth stays open for about five seconds. Then you quickly close your mouth.",
        "We also know that yawning is contagious, or catching. When you see someone yawn, you yawn, too. Many people say that they yawn because they are bored or tired. This might be true. However, we know that people also yawn when they are excited or nervous. Olympic runners, for example, often yawn before a race. Why is that?",
        "Some scientists believe that yawning makes you more alert. When you yawn, you breathe more deeply. You also stretch the muscles in your face and neck. Maybe this makes you feel more alert.",
        "Scientists don't spend much time studying yawning. That is probably because yawning doesn't hurt. It is just something we do.",
      ],
      keyWords: [
        {
          en: "yawn",
          fa: "خمیازه کشیدن",
          hint: "open your mouth wide and breathe in deeply",
        },
        {
          en: "quickly",
          fa: "به سرعت / سریع",
          hint: "fast",
        },
        {
          en: "contagious",
          fa: "مسری / واگیردار",
          hint: "catching; spreads from one person to another",
        },
        {
          en: "bored",
          fa: "حوصله‌سربر / بی‌حوصله",
          hint: "not interested",
        },
        {
          en: "might",
          fa: "ممکن است / شاید",
          hint: "maybe is",
        },
        {
          en: "however",
          fa: "با این حال / اما",
          hint: "but",
        },
        {
          en: "excited",
          fa: "هیجان‌زده",
          hint: "very happy and full of energy",
        },
        {
          en: "race",
          fa: "مسابقه (دو و غیره)",
          hint: "a contest to see who is fastest",
        },
        {
          en: "alert",
          fa: "هوشیار / گوش‌به‌زنگ",
          hint: "awake and able to act quickly",
        },
        {
          en: "deeply",
          fa: "عمیق / به طور عمیق",
          hint: "far down or taking in a lot of air",
        },
        {
          en: "stretch",
          fa: "کشیدن / کش آمدن",
          hint: "make longer or pull tight",
        },
        {
          en: "muscles",
          fa: "ماهیچه‌ها / عضلات",
          hint: "body parts that help you move",
        },
      ],
      vocabA: {
        bank: [
          "alert",
          "bored",
          "contagious",
          "deeply",
          "excited",
          "however",
          "might",
          "muscles",
          "quickly",
          "race",
          "stretch",
          "yawn",
        ],
        items: [
          {
            parts: [
              "1. ",
              ", we know that people also yawn when they are ",
              " or nervous.",
            ],
            answers: ["however", "excited"],
          },
          {
            parts: ["2. We also know that yawning is ", ", or catching."],
            answers: ["contagious"],
          },
          {
            parts: [
              "3. Some scientists believe that yawning makes you more ",
              ".",
            ],
            answers: ["alert"],
          },
          {
            parts: [
              "4. Many people say they yawn because they are ",
              " or tired.",
            ],
            answers: ["bored"],
          },
          {
            parts: [
              "5. Olympic runners, for example, often yawn before a ",
              ".",
            ],
            answers: ["race"],
          },
          {
            parts: ["6. You also ", " the ", " in your face and neck."],
            answers: ["stretch", "muscles"],
          },
          {
            parts: ["7. Then you ", " close your mouth."],
            answers: ["quickly"],
          },
          {
            parts: ["8. When you yawn, you breathe more ", "."],
            answers: ["deeply"],
          },
          {
            parts: ["9. This ", " be true."],
            answers: ["might"],
          },
          {
            parts: ["10. Bears ", "."],
            answers: ["yawn"],
          },
        ],
      },
      vocabB: {
        bank: [
          "alert",
          "boring",
          "contagious",
          "deep",
          "excited",
          "however",
          "might",
          "muscles",
          "quickly",
          "race",
          "stretch",
          "yawn",
        ],
        items: [
          {
            parts: [
              "1. Soccer players have strong leg ",
              " because they run a lot.",
            ],
            answers: ["muscles"],
          },
          {
            parts: ["2. I ", " go to the party, but I'm not sure."],
            answers: ["might"],
          },
          {
            parts: ["3. Headaches are not ", "."],
            answers: ["contagious"],
          },
          {
            parts: ["4. Airplane pilots need to be ", " on the job."],
            answers: ["alert"],
          },
          {
            parts: ["5. A kiwi is a bird. ", ", it doesn't have wings."],
            answers: ["however"],
          },
          {
            parts: ["6. Children can't sleep when they are ", "."],
            answers: ["excited"],
          },
          {
            parts: ["7. He doesn't like to swim in ", " water."],
            answers: ["deep"],
          },
          {
            parts: ["8. Swimmers are tired after a long ", "."],
            answers: ["race"],
          },
          {
            parts: ["9. Do you breathe ", " when you are afraid?"],
            answers: ["quickly"],
          },
          {
            parts: ["10. Do you cover your mouth when you ", "?"],
            answers: ["yawn"],
          },
          {
            parts: [
              "11. You should ",
              " in the morning. It's good for your muscles.",
            ],
            answers: ["stretch"],
          },
          {
            parts: [
              "12. He thinks traveling is ",
              ", but I think it's exciting.",
            ],
            answers: ["boring"],
          },
        ],
      },
      vocabReview: {
        type: "match",
        title: "Part C: Vocabulary Review — Antonyms",
        desc: "برای هر کلمه در ستون چپ، متضاد آن را در ستون راست انتخاب کنید.",
        pairs: [
          { a: "slowly", b: "quickly" },
          { a: "large", b: "small" },
          { a: "same", b: "different" },
          { a: "above", b: "below" },
          { a: "open", b: "close" },
          { a: "bored", b: "interested" },
          { a: "before", b: "after" },
          { a: "cool", b: "warm" },
          { a: "no one", b: "everyone" },
          { a: "true", b: "false" },
        ],
      },
      comp: {
        type: "tf",
        title: "Comprehension: True / False",
        items: [
          {
            q: "1. Many different kinds of mammals yawn.",
            ans: "T",
            exp: "Bears, camels, and most mammals yawn.",
          },
          {
            q: "2. People only yawn when they are bored.",
            ans: "F",
            exp: "People also yawn when they are tired, excited, or nervous.",
          },
          {
            q: "3. When you yawn, your breathing changes.",
            ans: "T",
            exp: "When you yawn, you breathe more deeply.",
          },
          {
            q: "4. You can't yawn when you are excited.",
            ans: "F",
            exp: "People also yawn when they are excited or nervous.",
          },
          {
            q: "*5. Some people yawn quickly, and some people yawn very slowly.",
            ans: "F",
            inf: true,
            exp: "The text says everyone yawns in the same way: slowly open, stay open about 5 seconds, then quickly close.",
          },
          {
            q: "6. Scientists don't know why people yawn.",
            ans: "T",
            exp: "No one really knows the answer to why we yawn.",
          },
          {
            q: "7. Runners never yawn before a race.",
            ans: "F",
            exp: "Olympic runners often yawn before a race.",
          },
          {
            q: "8. You stretch your neck muscles when you yawn.",
            ans: "T",
            exp: "You stretch the muscles in your face and neck.",
          },
        ],
      },
      mainIdea: {
        options: [
          "1. Many kinds of animals yawn, but we don't know why.",
          "2. Scientists want to know why yawning is contagious.",
          "3. All animals yawn in the same way.",
        ],
        ans: 0,
      },
      questions: [
        {
          q: "1. How do people yawn?",
          a: "First you open your mouth slowly, keep it open for about five seconds, and then quickly close your mouth.",
        },
        {
          q: "2. What happens to your muscles when you yawn?",
          a: "You stretch the muscles in your face and neck.",
        },
        {
          q: "3. What usually happens when you see someone yawn?",
          a: "You usually yawn, too, because yawning is contagious.",
        },
        {
          q: "4. How long does a yawn last?",
          a: "Your mouth stays open for about five seconds.",
        },
        {
          q: "*5. Why do Olympic runners yawn before a race?",
          a: "They are probably excited or nervous, and yawning might help them breathe more deeply and feel more alert.",
          inf: true,
        },
        {
          q: "*6. What other things are contagious?",
          a: "Colds, the flu, and some other illnesses are contagious; laughing and smiling can also seem contagious.",
          inf: true,
        },
      ],
    },

    /* ================= LESSON 2: WHY DO PEOPLE LAUGH? ================= */
    {
      id: "l2",
      num: 2,
      emoji: "😂",
      title: "Why Do People Laugh?",
      faSubtitle: "چرا مردم می‌خندند؟",
      tag: "Health · Psychology",
      readTime: "3 دقیقه",
      audioFile: "./assets/audio/unit2-l2.mp3",
      beforeYouRead: [
        { q: "1. When you laugh, you stretch the muscles in your face.", ans: "T" },
        { q: "2. Laughing makes you more alert.", ans: "D" },
        { q: "3. It hurts when you laugh.", ans: "F" },
      ],
      passage: [
        "Do you laugh every day? Most people do. Scientists say that people laugh about 17 times a day. That is a lot of laughter.",
        "In India, there are hundreds of laughter clubs. The people in these clubs get together every morning. First they stretch their hands above their heads. Then they pretend to laugh. Soon everyone is laughing naturally. People say they feel good after laughing together.",
        "Scientists believe that laughter is good for you. Why? For one thing, laughter is good exercise. When you laugh, you exercise many muscles in your body. Scientists say that one hundred laughs equals ten minutes of running. When you laugh, you also breathe deeply. This helps you relax. That's good for you, too.",
        "Why do we laugh? That is a hard question to answer. We know that people laugh more often in a group. They don't laugh very often when they are alone. Many scientists believe that we use laughter to connect to other people. Laughter helps us feel part of a group.",
        "In English, people say that laughter is the best medicine. Some think that laughter helps sick people get well. Do you think so, too?",
      ],
      keyWords: [
        { en: "laugh", fa: "خندیدن", hint: "make happy sounds when something is funny" },
        { en: "clubs", fa: "باشگاه‌ها / کانون‌ها", hint: "groups of people who meet regularly" },
        { en: "pretend", fa: "وانمود کردن", hint: "act as if something is true" },
        { en: "soon", fa: "به‌زودی / طولی نمی‌کشد", hint: "in a short time" },
        { en: "naturally", fa: "به‌طور طبیعی", hint: "in a normal, real way" },
        { en: "exercise", fa: "ورزش / تمرین بدنی", hint: "physical activity for health" },
        { en: "equals", fa: "برابر است با", hint: "is the same as" },
        { en: "relax", fa: "آرام شدن / استراحت کردن", hint: "stop being nervous or tense" },
        { en: "hard", fa: "دشوار / سخت", hint: "not easy" },
        { en: "connect", fa: "ارتباط برقرار کردن / وصل کردن", hint: "join together or link" },
        { en: "medicine", fa: "دارو / درمان", hint: "something you take to get well" },
        { en: "well", fa: "سالم / خوب", hint: "not sick" },
      ],
      vocabA: {
        bank: [
          "clubs",
          "connect",
          "equals",
          "exercise",
          "hard",
          "laugh",
          "medicine",
          "naturally",
          "pretend",
          "relax",
          "soon",
          "well",
        ],
        items: [
          {
            parts: [
              "1. When you laugh, you also breathe deeply. This helps you ",
              ".",
            ],
            answers: ["relax"],
          },
          { parts: ["2. That is a ", " question to answer."], answers: ["hard"] },
          {
            parts: ["3. For one thing, laughter is good ", "."],
            answers: ["exercise"],
          },
          {
            parts: ["4. In India, there are hundreds of laughter ", "."],
            answers: ["clubs"],
          },
          {
            parts: ["5. In English, people say that laughter is the best ", "."],
            answers: ["medicine"],
          },
          { parts: ["6. Do you ", " every day?"], answers: ["laugh"] },
          {
            parts: ["7. Laughter helps sick people get ", "."],
            answers: ["well"],
          },
          {
            parts: [
              "8. Many scientists believe that we use laughter to ",
              " to other people.",
            ],
            answers: ["connect"],
          },
          {
            parts: [
              "9. First they stretch their hands above their heads. Then they ",
              " to laugh.",
            ],
            answers: ["pretend"],
          },
          {
            parts: ["10. ", " everyone is laughing ", "."],
            answers: ["soon", "naturally"],
          },
          {
            parts: [
              "11. Scientists say that one hundred laughs ",
              " ten minutes of running.",
            ],
            answers: ["equals"],
          },
        ],
      },
      vocabB: {
        bank: [
          "clubs",
          "connect",
          "equals",
          "exercise",
          "hard",
          "laugh",
          "medicine",
          "natural",
          "pretend",
          "relax",
          "soon",
          "well",
        ],
        items: [
          {
            parts: ["1. In the movies, actors ", " to be someone else."],
            answers: ["pretend"],
          },
          { parts: ["2. It's hard to ", " before a test."], answers: ["relax"] },
          { parts: ["3. Five plus ten ", " fifteen."], answers: ["equals"] },
          {
            parts: ["4. You need to ", " a telephone before you can use it."],
            answers: ["connect"],
          },
          {
            parts: [
              "5. Playing soccer, walking, and bicycling are types of ",
              ".",
            ],
            answers: ["exercise"],
          },
          {
            parts: ["6. You should go to a doctor when you don't feel ", "."],
            answers: ["well"],
          },
          {
            parts: ["7. It's ", " to laugh when you hear something funny."],
            answers: ["natural"],
          },
          {
            parts: ["8. You can buy ", " in a drugstore or pharmacy."],
            answers: ["medicine"],
          },
          {
            parts: ["9. Many high school students belong to school ", "."],
            answers: ["clubs"],
          },
          {
            parts: [
              "10. I think science is easy, but my brother thinks it is ",
              ".",
            ],
            answers: ["hard"],
          },
          {
            parts: ["11. I like her stories because they make me ", "."],
            answers: ["laugh"],
          },
          {
            parts: ["12. The bus should be here ", ". It's never late."],
            answers: ["soon"],
          },
        ],
      },
      vocabReview: {
        type: "mc",
        title: "Part C: Vocabulary Review — Multiple Choice",
        desc: "بهترین گزینه را برای کامل کردن هر جمله انتخاب کنید.",
        items: [
          {
            q: "1. Most birds have _____. Only the kiwi doesn't.",
            options: ["a. beaks", "b. feet", "c. wings", "d. muscles"],
            ans: 2,
          },
          {
            q: "2. Laughing and yawning make you feel _____.",
            options: ["a. tired", "b. alert", "c. bored", "d. sick"],
            ans: 1,
          },
          {
            q: "3. When you breathe deeply, you pull in your _____.",
            options: ["a. leg", "b. arm", "c. stomach", "d. feet"],
            ans: 2,
          },
          {
            q: "4. In the evening, it gets _____ in the desert.",
            options: ["a. cool", "b. hot", "c. cold", "d. icy"],
            ans: 0,
          },
          {
            q: "5. It's hard to relax when you are _____.",
            options: ["a. bored", "b. tired", "c. happy", "d. afraid"],
            ans: 3,
          },
          {
            q: "6. It's good to _____ before and after you exercise.",
            options: ["a. fly", "b. stretch", "c. sleep", "d. swim"],
            ans: 1,
          },
        ],
      },
      comp: {
        type: "tfni",
        title: "Comprehension: True / False / No Information",
        items: [
          {
            q: "1. There are laughter clubs in many countries.",
            ans: "NI",
            exp: "The text only mentions laughter clubs in India.",
          },
          {
            q: "2. Laughter is a kind of exercise.",
            ans: "T",
            exp: "The passage says laughter is good exercise for many muscles.",
          },
          {
            q: "3. You need to stretch before you laugh.",
            ans: "NI",
            exp: "People in Indian laughter clubs stretch first, but the text does not say you need to stretch before laughing.",
          },
          {
            q: "4. People laugh more often when they are alone.",
            ans: "F",
            exp: "They don't laugh very often when they are alone; they laugh more in a group.",
          },
          {
            q: "5. All mammals laugh.",
            ans: "NI",
            exp: "The passage does not say whether other mammals laugh.",
          },
          {
            q: "6. Laughter clubs help people feel good.",
            ans: "T",
            exp: "People say they feel good after laughing together.",
          },
          {
            q: "7. Laughter might help us connect to other people.",
            ans: "T",
            exp: "Many scientists believe we use laughter to connect to other people.",
          },
        ],
      },
      mainIdea: {
        options: [
          "1. Laughter helps you relax.",
          "2. Laughter is good for you.",
          "3. People laugh every day.",
        ],
        ans: 1,
      },
      questions: [
        {
          q: "1. How many times a day do people laugh?",
          a: "Scientists say people laugh about 17 times a day.",
        },
        {
          q: "2. At a laughter club, what do people do first?",
          a: "First they stretch their hands above their heads.",
        },
        {
          q: "3. Why is laughter good for you?",
          a: "It is good exercise, exercises many muscles, helps you breathe deeply and relax, and might help sick people get well.",
        },
        {
          q: "4. What happens to your muscles when you laugh?",
          a: "You exercise many muscles in your body.",
        },
        {
          q: "5. What happens to your breathing when you laugh?",
          a: "You breathe deeply.",
        },
        {
          q: "*6. Why do scientists think that laughter helps us connect to other people?",
          a: "Because people laugh more often in a group than when they are alone.",
          inf: true,
        },
        {
          q: "*7. What kind of things make people laugh?",
          a: "Funny jokes, stories, movies, and spending time with friends often make people laugh.",
          inf: true,
        },
      ],
    },

    /* ================= LESSON 3: WHY IS THE SEA SALTY? ================= */
    {
      id: "l3",
      num: 3,
      emoji: "🌊",
      title: "Why Is the Sea Salty?",
      faSubtitle: "چرا دریا شور است؟",
      tag: "Earth · Nature",
      readTime: "3 دقیقه",
      audioFile: "./assets/audio/unit2-l3.mp3",
      beforeYouRead: [
        { q: "1. A lake is different from a sea.", ans: "T" },
        { q: "2. Most water is salty.", ans: "T" },
        { q: "3. There is a lot of water in the world.", ans: "T" },
      ],
      passage: [
        "There is a lot of salt on the Earth, and it mixes very well with water.",
        "There is some salt in all water. Water on the land runs into lakes and rivers. The water from most lakes goes into rivers. These rivers run into the seas and oceans. They carry a little salt with them. Some of the ocean water moves into the air and clouds. It evaporates. Salt cannot evaporate. It stays in the ocean.",
        "The water in the oceans has more salt than the water in rivers. Ocean water is about 3½% (three and a half percent) salt. Some seas have more salt than others.",
        "Some lakes do not have a river to carry the water and salt away. Some of the water evaporates, but the salt cannot. These lakes are very salty. There are two famous lakes like this. They are the Dead Sea in the Middle East and the Great Salt Lake in the state of Utah in the United States. They are much saltier than the Atlantic Ocean and the Pacific Ocean.",
      ],
      keyWords: [
        { en: "salt", fa: "نمک", hint: "white mineral found in seawater and used in food" },
        { en: "Earth", fa: "زمین / کره زمین", hint: "world" },
        { en: "mixes", fa: "مخلوط می‌شود / قاطی می‌کند", hint: "puts together so things combine" },
        { en: "oceans", fa: "اقیانوس‌ها", hint: "seas" },
        { en: "carry", fa: "حمل کردن / بردن", hint: "hold and move something from place to place" },
        { en: "moves", fa: "حرکت می‌کند / می‌رود", hint: "goes from one place to another" },
        { en: "clouds", fa: "ابرها", hint: "white or gray masses of water in the sky" },
        { en: "evaporates", fa: "تبخیر می‌شود", hint: "changes from liquid water into air/gas" },
        { en: "percent", fa: "درصد", hint: "part out of 100 (%)" },
        { en: "famous", fa: "مشهور / معروف", hint: "many people know about it" },
      ],
      vocabA: {
        bank: [
          "carry",
          "clouds",
          "Earth",
          "evaporates",
          "famous",
          "mixes",
          "moves",
          "oceans",
          "percent",
          "salt",
        ],
        items: [
          {
            parts: ["1. Ocean water is about three and a half ", " salt."],
            answers: ["percent"],
          },
          {
            parts: [
              "2. There is a lot of ",
              " on the ",
              ", and it ",
              " very well with water.",
            ],
            answers: ["salt", "Earth", "mixes"],
          },
          {
            parts: ["3. They ", " a little salt with them."],
            answers: ["carry"],
          },
          {
            parts: ["4. There are two ", " lakes like this."],
            answers: ["famous"],
          },
          {
            parts: ["5. These rivers run into the seas and ", "."],
            answers: ["oceans"],
          },
          {
            parts: ["6. Some of the ocean water ", " into the air and ", "."],
            answers: ["moves", "clouds"],
          },
          { parts: ["7. It ", "."], answers: ["evaporates"] },
        ],
      },
      vocabB: {
        bank: [
          "carry",
          "clouds",
          "Earth",
          "evaporates",
          "famous",
          "mix",
          "moves",
          "ocean",
          "percent",
          "salt",
        ],
        items: [
          {
            parts: [
              "1. Two of the students always ",
              " the chairs into our room.",
            ],
            answers: ["carry"],
          },
          {
            parts: ["2. The ", " is round. It ", " around the sun."],
            answers: ["Earth", "moves"],
          },
          { parts: ["3. Many people put ", " on their food."], answers: ["salt"] },
          { parts: ["4. Muhammad Ali was a ", " boxer."], answers: ["famous"] },
          {
            parts: [
              "5. Some people put sugar in their coffee. Then they ",
              " it with a spoon.",
            ],
            answers: ["mix"],
          },
          {
            parts: ["6. Some of the water in a swimming pool ", "."],
            answers: ["evaporates"],
          },
          {
            parts: ["7. The Pacific ", " is bigger than the Atlantic Ocean."],
            answers: ["ocean"],
          },
          {
            parts: ["8. There are beautiful white ", " in the sky today."],
            answers: ["clouds"],
          },
          {
            parts: ["9. Eighty ", " of the students are men."],
            answers: ["percent"],
          },
        ],
      },
      vocabReview: {
        type: "mc",
        title: "Part C: Vocabulary Review — Odd One Out",
        desc: "کلمه‌ای را که با دو کلمه دیگر هماهنگ نیست انتخاب کنید.",
        items: [
          {
            q: "1. Which word does not belong with the other two?",
            options: ["zoo", "aquarium", "university"],
            ans: 2,
          },
          {
            q: "2. Which word does not belong with the other two?",
            options: ["lake", "snow", "ice"],
            ans: 0,
          },
          {
            q: "3. Which word does not belong with the other two?",
            options: ["yawn", "laugh", "fly"],
            ans: 2,
          },
          {
            q: "4. Which word does not belong with the other two?",
            options: ["together", "modern", "new"],
            ans: 0,
          },
          {
            q: "5. Which word does not belong with the other two?",
            options: ["polar bear", "dolphin", "ocean"],
            ans: 2,
          },
          {
            q: "6. Which word does not belong with the other two?",
            options: ["hour", "travel", "fly"],
            ans: 0,
          },
          {
            q: "7. Which word does not belong with the other two?",
            options: ["cool", "warm", "thick"],
            ans: 2,
          },
          {
            q: "8. Which word does not belong with the other two?",
            options: ["scientist", "teacher", "salty"],
            ans: 2,
          },
        ],
      },
      comp: {
        type: "tf",
        title: "Comprehension: True / False",
        items: [
          { q: "1. Salt mixes with water.", ans: "T" },
          {
            q: "*2. Clouds have salt in them.",
            ans: "F",
            inf: true,
            exp: "Salt cannot evaporate, so it stays in the ocean and does not go into the clouds.",
          },
          { q: "3. Water on the land moves into lakes and rivers.", ans: "T" },
          { q: "4. There is salt in rivers.", ans: "T" },
          {
            q: "5. Rivers have more salt than oceans.",
            ans: "F",
            exp: "Oceans have more salt than rivers.",
          },
          {
            q: "6. Salt evaporates.",
            ans: "F",
            exp: "Salt cannot evaporate.",
          },
          {
            q: "7. Ocean water is about 2¼% salt.",
            ans: "F",
            exp: "Ocean water is about 3½% salt.",
          },
          { q: "8. The Great Salt Lake is in the United States.", ans: "T" },
        ],
      },
      mainIdea: {
        options: [
          "1. The sea is salty because water evaporates and salt doesn't.",
          "2. The sea is salty because rivers run into oceans.",
          "3. Water moves from the land to rivers to oceans to clouds and to the land again.",
        ],
        ans: 0,
      },
      questions: [
        {
          q: "1. What does salt mix well with?",
          a: "Salt mixes very well with water.",
        },
        {
          q: "2. Is there salt in lakes and rivers?",
          a: "Yes, there is some salt in all water.",
        },
        {
          q: "3. Where does river water go?",
          a: "Rivers run into the seas and oceans.",
        },
        {
          q: "4. Where does some of the ocean water go?",
          a: "Some of it evaporates and moves into the air and clouds.",
        },
        {
          q: "5. Where does the salt in the ocean go?",
          a: "It stays in the ocean because salt cannot evaporate.",
        },
        {
          q: "6. Does river water or ocean water have more salt?",
          a: "Ocean water has more salt than river water.",
        },
        {
          q: "7. Why are some lakes very salty?",
          a: "They do not have a river to carry the water and salt away. Water evaporates, but the salt stays.",
        },
        {
          q: "8. Name two famous salty lakes.",
          a: "The Dead Sea and the Great Salt Lake.",
        },
        {
          q: "9. What is Utah? Where is it?",
          a: "Utah is a state in the United States.",
        },
        {
          q: "10. Which is saltier, the Atlantic Ocean or the Dead Sea?",
          a: "The Dead Sea is much saltier.",
        },
        {
          q: "*11. Are there fish in the Dead Sea?",
          a: "No, the Dead Sea is too salty for fish to live in.",
          inf: true,
        },
      ],
    },

    /* ================= LESSON 4: HOW CAN A PLANT KILL? ================= */
    {
      id: "l4",
      num: 4,
      emoji: "🍄",
      title: "How Can a Plant Kill?",
      faSubtitle: "یک گیاه چگونه می‌تواند بکشد؟",
      tag: "Plants · Nature",
      readTime: "3 دقیقه",
      audioFile: "./assets/audio/unit2-l4.mp3",
      beforeYouRead: [
        { q: "1. Plants need water.", ans: "T" },
        { q: "2. People use plants for medicine.", ans: "T" },
        { q: "3. Some plants can kill.", ans: "T" },
      ],
      passage: [
        "People kill. Animals kill. Animals and people kill for food, or they kill their enemies. People and animals can move around and find something to kill. They can run away from an enemy. They can kill it if it is necessary.",
        "Many kinds of animals eat plants. The plants cannot run away from their enemies. Some plants are poisonous. If an animal eats part of the plant, it gets sick or dies. Animals learn to stay away from these plants. There are many kinds of plants that make poison. Most of them grow in the desert or in the tropics.",
        "Farmers use many kinds of poison on their farms. Most of these poisons come from petroleum, but petroleum is expensive. Scientists collect poisonous plants and study them. Maybe farmers can use cheap poison from plants instead of expensive poison from petroleum.",
      ],
      keyWords: [
        { en: "enemies", fa: "دشمنان", hint: "not friends" },
        { en: "if", fa: "اگر", hint: "in case that" },
        { en: "kinds", fa: "انواع / گونه‌ها", hint: "types or sorts" },
        { en: "poisonous", fa: "سمی", hint: "can make sick or kill" },
        { en: "grow", fa: "رشد کردن / روییدن", hint: "get bigger; live as plants" },
        { en: "tropics", fa: "مناطق گرمسیری / استوایی", hint: "hot, wet parts of the world" },
        { en: "farmers", fa: "کشاورزان", hint: "people who grow food or raise animals" },
        { en: "farms", fa: "مزرعه‌ها", hint: "land for growing food" },
        { en: "expensive", fa: "گران", hint: "costs a lot" },
        { en: "collect", fa: "جمع‌آوری کردن", hint: "gather together" },
        { en: "cheap", fa: "ارزان", hint: "not expensive" },
        { en: "instead of", fa: "به جایِ", hint: "in place of" },
      ],
      vocabA: {
        bank: [
          "cheap",
          "collect",
          "enemies",
          "expensive",
          "farmers",
          "farms",
          "grow",
          "if",
          "instead of",
          "kinds",
          "poisonous",
          "tropics",
        ],
        items: [
          {
            parts: ["1. Many ", " of animals eat plants."],
            answers: ["kinds"],
          },
          {
            parts: [
              "2. Animals and people kill for food, or they kill their ",
              ".",
            ],
            answers: ["enemies"],
          },
          {
            parts: ["3. ", " use many kinds of poison on their ", "."],
            answers: ["farmers", "farms"],
          },
          {
            parts: ["4. Scientists ", " poisonous plants and study them."],
            answers: ["collect"],
          },
          { parts: ["5. Some plants are ", "."], answers: ["poisonous"] },
          {
            parts: [
              "6. Maybe farmers can use ",
              " poison from plants ",
              " expensive poison from petroleum.",
            ],
            answers: ["cheap", "instead of"],
          },
          {
            parts: ["7. Most of them ", " in the desert or in the ", "."],
            answers: ["grow", "tropics"],
          },
          {
            parts: ["8. They can kill it ", " it is necessary."],
            answers: ["if"],
          },
          {
            parts: [
              "9. Most of these poisons come from petroleum, but petroleum is ",
              ".",
            ],
            answers: ["expensive"],
          },
        ],
      },
      vocabB: {
        bank: [
          "cheap",
          "collect",
          "enemy",
          "expensive",
          "farm",
          "farmers",
          "grow",
          "if",
          "instead of",
          "kind",
          "poisonous",
          "tropics",
        ],
        items: [
          {
            parts: ["1. David's parents have a big ", ". They are ", "."],
            answers: ["farm", "farmers"],
          },
          { parts: ["2. A Mercedes Benz is an ", " car."], answers: ["expensive"] },
          {
            parts: ["3. Please come to the Student Union at 12:00 ", " you can."],
            answers: ["if"],
          },
          {
            parts: ["4. Malaysia, Togo, and Nigeria are in the ", "."],
            answers: ["tropics"],
          },
          {
            parts: [
              "5. Please write the answers on a piece of paper ",
              " in the book.",
            ],
            answers: ["instead of"],
          },
          {
            parts: ["6. Ali, please ", " all the students' papers."],
            answers: ["collect"],
          },
          {
            parts: [
              "7. Some things we use in the garden are ",
              ". We must keep these things away from children.",
            ],
            answers: ["poisonous"],
          },
          {
            parts: ["8. People are the only ", " of polar bears."],
            answers: ["enemy"],
          },
          { parts: ["9. What ", " of car do you have?"], answers: ["kind"] },
          {
            parts: ["10. ", " clothes are not usually very good."],
            answers: ["cheap"],
          },
          {
            parts: [
              "11. Children ",
              " very fast. They need new clothes every few months.",
            ],
            answers: ["grow"],
          },
        ],
      },
      vocabReview: {
        type: "fillBank",
        title: "Part C: Vocabulary Review",
        desc: "کلمه مناسب را از بانک انتخاب کرده و در جای‌خالی قرار دهید.",
        bank: [
          "believe",
          "bored",
          "cooler",
          "describe",
          "during",
          "group",
          "hard",
          "lonely",
          "save",
          "scientists",
          "show",
          "size",
          "store",
          "together",
        ],
        items: [
          {
            parts: ["1. Can you ", " an aquarium? Tell me about one."],
            answers: ["describe"],
          },
          {
            parts: [
              "2. Some ",
              " teach at universities, and some work in laboratories.",
            ],
            answers: ["scientists"],
          },
          {
            parts: [
              "3. Don't walk to class every day. Buy a bicycle. You can ",
              " time.",
            ],
            answers: ["save"],
          },
          {
            parts: ["4. I don't ", " you. It isn't true."],
            answers: ["believe"],
          },
          {
            parts: [
              "5. Keiko is ",
              ". She wants to see her friends and family.",
            ],
            answers: ["lonely"],
          },
          {
            parts: ["6. Sam is ", ". He doesn't have anything to do."],
            answers: ["bored"],
          },
          {
            parts: ["7. Maria and Tony usually study ", "."],
            answers: ["together"],
          },
          {
            parts: ["8. It is ", " under a tree than in the sun."],
            answers: ["cooler"],
          },
          {
            parts: ["9. A camel is about the same ", " as a large horse."],
            answers: ["size"],
          },
          {
            parts: ["10. It's ", " to learn a new language."],
            answers: ["hard"],
          },
        ],
      },
      comp: {
        type: "mc",
        title: "Comprehension: Multiple Choice",
        items: [
          {
            q: "1. Animals and people kill their _____.",
            options: ["a. poisons", "b. enemies", "c. plants", "d. farmers"],
            ans: 1,
          },
          {
            q: "2. _____ cannot move around.",
            options: ["a. Plants", "b. Animals", "c. Farmers", "d. Scientists"],
            ans: 0,
          },
          {
            q: "3. An animal _____ if it eats a poisonous plant.",
            options: [
              "a. gets sick or dies",
              "b. runs away",
              "c. moves around",
              "d. studies the poison",
            ],
            ans: 0,
          },
          {
            q: "4. Most poisonous plants grow in the desert or in the _____.",
            options: [
              "a. farms",
              "b. tropics",
              "c. Arctic Circle",
              "d. laboratories",
            ],
            ans: 1,
          },
          {
            q: "5. _____ use many kinds of poisons.",
            options: ["a. Scientists", "b. Workers", "c. Farmers", "d. Animals"],
            ans: 2,
          },
          {
            q: "6. Most of these poisons come from _____.",
            options: [
              "a. plants",
              "b. deserts",
              "c. petroleum",
              "d. the tropics",
            ],
            ans: 2,
          },
          {
            q: "7. Scientists _____ poisonous plants.",
            options: ["a. use", "b. run away from", "c. buy", "d. collect"],
            ans: 3,
          },
          {
            q: "8. Poison from plants is _____ than poison from petroleum.",
            options: [
              "a. cheaper",
              "b. more afraid",
              "c. more expensive",
              "d. cooler",
            ],
            ans: 0,
          },
        ],
      },
      mainIdea: {
        options: [
          "1. Some plants make poisons, and maybe farmers can use them.",
          "2. Plants make poison because they cannot run away from their enemies.",
          "3. Scientists study poisonous plants because farmers want to use them.",
        ],
        ans: 0,
      },
      questions: [
        {
          q: "1. Why do people and animals kill?",
          a: "They kill for food, or they kill their enemies.",
        },
        {
          q: "2. Can plants run away from an enemy?",
          a: "No, plants cannot run away from their enemies.",
        },
        {
          q: "3. What happens to an animal that eats a poisonous plant?",
          a: "It gets sick or dies.",
        },
        {
          q: "4. What do animals learn about these plants?",
          a: "Animals learn to stay away from poisonous plants.",
        },
        {
          q: "5. Where do most poisonous plants grow?",
          a: "Most of them grow in the desert or in the tropics.",
        },
        {
          q: "*6. Why do farmers use poison on their farms?",
          a: "To kill insects, pests, or harmful plants that damage their crops.",
          inf: true,
        },
        {
          q: "7. Where do most poisons come from?",
          a: "Most of them come from petroleum.",
        },
        {
          q: "8. Why do scientists collect and study poisonous plants?",
          a: "So that farmers can maybe use cheap poison from plants instead of expensive poison from petroleum.",
        },
      ],
    },

    /* ================= LESSON 5: HEARING-IMPAIRED PEOPLE ================= */
    {
      id: "l5",
      num: 5,
      emoji: "🤟",
      title: "How Do Many Hearing-Impaired People Talk?",
      faSubtitle: "بسیاری از افراد کم‌شنوا چگونه صحبت می‌کنند؟",
      tag: "Language · People",
      readTime: "4 دقیقه",
      audioFile: "./assets/audio/unit2-l5.mp3",
      beforeYouRead: [
        { q: "1. You can spell a word with your hands.", ans: "T" },
        {
          q: '2. The signs Y-E-S mean "yes" in American Sign Language (ASL).',
          ans: "T",
        },
        { q: "3. ASL is the only sign language in the world.", ans: "F" },
      ],
      passage: [
        'Hearing-impaired people cannot hear sounds well. How do they "hear" words?',
        "Many hearing-impaired people use sign language. They talk with their hands. Two hearing-impaired people can talk to each other. They both use sign language. Sometimes a person who can hear interprets for hearing-impaired people. The person listens to someone talking, and then he or she makes hand signs.",
        "There are two kinds of hand signs. Some hand signs are for whole words. For example, there is one hand sign for the word love. There are hand signs for different actions, things, and ideas. Some of the signs are very easy, for example, the signs for eat, milk, and house. You can see what they mean. Others are more difficult, for example, the signs for star, egg, and week.",
        "The second kind of hand sign is fingerspelling. In fingerspelling, there is a sign for every letter in the alphabet. For example, to fingerspell the word love, a person makes four different signs. It is much slower to fingerspell, but it is useful for signing names and technical words. People can use both kinds of hand signs together.",
        "Each country has its own sign language. For example, American Sign Language (ASL) is very different from British Sign Language. Using sign language is almost like a dance. The whole body talks. Sign languages are beautiful.",
      ],
      keyWords: [
        {
          en: "hearing-impaired",
          fa: "کم‌شنوا / ناشنوا",
          hint: "cannot hear sounds well",
        },
        { en: "sign", fa: "اشاره / علامت / تابلو", hint: "a gesture or symbol with meaning" },
        { en: "each other", fa: "یکدیگر / همدیگر", hint: "one another" },
        { en: "both", fa: "هر دو", hint: "two of them" },
        {
          en: "interprets",
          fa: "ترجمه (شفاهی/اشاره‌ای) می‌کند",
          hint: "translates spoken words into another language or signs",
        },
        { en: "whole", fa: "تمام / کل", hint: "all of it" },
        { en: "ideas", fa: "ایده‌ها / فکرها", hint: "thoughts in your mind" },
        { en: "difficult", fa: "سخت / دشوار", hint: "not easy" },
        { en: "star", fa: "ستاره", hint: "a bright point of light in the night sky" },
        { en: "dance", fa: "رقص / رقصیدن", hint: "moving the body gracefully" },
        { en: "example", fa: "مثال / نمونه", hint: "one thing that shows what a group is like" },
      ],
      vocabA: {
        bank: [
          "both",
          "dance",
          "difficult",
          "each other",
          "example",
          "hearing-impaired",
          "ideas",
          "interprets",
          "sign",
          "star",
          "whole",
        ],
        items: [
          {
            parts: ["1. Two hearing-impaired people can talk to ", "."],
            answers: ["each other"],
          },
          {
            parts: ["2. Some hand signs are for ", " words."],
            answers: ["whole"],
          },
          {
            parts: ["3. ", " people cannot hear sounds well."],
            answers: ["hearing-impaired"],
          },
          {
            parts: [
              "4. Sometimes a person who can hear ",
              " for hearing-impaired people.",
            ],
            answers: ["interprets"],
          },
          {
            parts: ["5. Many hearing-impaired people use ", " language."],
            answers: ["sign"],
          },
          {
            parts: [
              "6. Others are more ",
              ", for example, the signs for ",
              ", egg, and week.",
            ],
            answers: ["difficult", "star"],
          },
          { parts: ["7. They ", " use sign language."], answers: ["both"] },
          {
            parts: [
              "8. There are hand signs for different actions, things, and ",
              ".",
            ],
            answers: ["ideas"],
          },
          {
            parts: ["9. A sign language is almost like a ", "."],
            answers: ["dance"],
          },
        ],
      },
      vocabB: {
        bank: [
          "both",
          "dance",
          "difficult",
          "each other",
          "example",
          "hearing-impaired",
          "idea",
          "interprets",
          "sign",
          "stars",
          "whole",
        ],
        items: [
          {
            parts: ["1. Mary cannot hear very well. She is ", "."],
            answers: ["hearing-impaired"],
          },
          {
            parts: [
              "2. Ali works for the government. He ",
              " Arabic and English.",
            ],
            answers: ["interprets"],
          },
          {
            parts: ['3. A large ', ' on the wall says "No Smoking."'],
            answers: ["sign"],
          },
          {
            parts: ["4. Masako and Carlos speak English to ", "."],
            answers: ["each other"],
          },
          {
            parts: ["5. Nadia and David ", " study engineering."],
            answers: ["both"],
          },
          {
            parts: ["6. You cannot see the ", " in the sky during the daytime."],
            answers: ["stars"],
          },
          {
            parts: ["7. Japanese is a ", " language. It's not easy."],
            answers: ["difficult"],
          },
          {
            parts: [
              "8. The ",
              " class is here today. No one stayed at home.",
            ],
            answers: ["whole"],
          },
          {
            parts: ["9. There is a ", " for students on Saturday."],
            answers: ["dance"],
          },
          {
            parts: ["10. The class wants to have a party. It's a good ", "."],
            answers: ["idea"],
          },
        ],
      },
      vocabReview: {
        type: "fillBank",
        title: "Part C: Vocabulary Review",
        desc: "کلمه مناسب را از بانک انتخاب کرده و در جای‌خالی قرار دهید.",
        bank: [
          "cheaper",
          "clouds",
          "collection",
          "enemies",
          "evaporates",
          "expensive",
          "famous",
          "if",
          "instead of",
          "kind",
          "poisonous",
          "tropics",
        ],
        items: [
          {
            parts: ["1. There are a lot of ", " in the sky today."],
            answers: ["clouds"],
          },
          {
            parts: ["2. Mahatma Gandhi is a very ", " person."],
            answers: ["famous"],
          },
          {
            parts: ["3. The weather is hot and wet in the ", "."],
            answers: ["tropics"],
          },
          {
            parts: ["4. Please tell me ", " I talk too fast."],
            answers: ["if"],
          },
          {
            parts: ["5. What ", " of bicycle do you have?"],
            answers: ["kind"],
          },
          {
            parts: ["6. Water ", " into the air."],
            answers: ["evaporates"],
          },
          {
            parts: ["7. A bicycle is ", " than a car."],
            answers: ["cheaper"],
          },
          {
            parts: ["8. Are apartments cheap or ", " in your city?"],
            answers: ["expensive"],
          },
          {
            parts: ["9. Some kinds of plants and snakes are ", "."],
            answers: ["poisonous"],
          },
          {
            parts: ["10. My friend has a big ", " of stamps."],
            answers: ["collection"],
          },
        ],
      },
      comp: {
        type: "tfni",
        title: "Comprehension: True / False / No Information",
        items: [
          {
            q: "1. Hearing-impaired people cannot hear sounds well.",
            ans: "T",
          },
          {
            q: "2. A person who interprets for hearing-impaired people cannot hear.",
            ans: "F",
            exp: "Sometimes a person who can hear interprets by listening and making hand signs.",
          },
          {
            q: "3. There are more signs for whole words than for letters.",
            ans: "NI",
            exp: "The text describes both kinds of signs, but it does not directly compare the total number of whole-word signs and letter signs.",
          },
          {
            q: "4. Japanese Sign Language is the same as American Sign Language.",
            ans: "F",
            exp: "Each country has its own sign language.",
          },
          {
            q: "5. Fingerspelling is useful for names and technical words.",
            ans: "T",
          },
          {
            q: "6. It is difficult for children to learn sign language.",
            ans: "NI",
            exp: "The passage does not mention children learning sign language.",
          },
        ],
      },
      mainIdea: {
        options: [
          "1. Sign language helps hearing-impaired people talk, but it is difficult to learn.",
          "2. There are two kinds of sign language.",
          "3. A sign language is a beautiful language that helps hearing-impaired people talk to others.",
        ],
        ans: 2,
      },
      questions: [
        {
          q: "1. How do many hearing-impaired people talk?",
          a: "They use sign language and talk with their hands.",
        },
        {
          q: "2. How does a person interpret for hearing-impaired people?",
          a: "The person listens to someone talking and then makes hand signs.",
        },
        {
          q: "*3. How many signs are used for fingerspelling in English?",
          a: "26 signs — one for every letter in the English alphabet.",
          inf: true,
        },
        {
          q: "4. Why are some word signs easy?",
          a: "Because you can see what they mean (for example, eat, milk, and house).",
        },
        {
          q: "5. When do people use fingerspelling?",
          a: "They use it for signing names and technical words.",
        },
        {
          q: "6. Is American Sign Language the same as British Sign Language?",
          a: "No, they are very different.",
        },
        {
          q: "7. Why is using sign language almost like dancing?",
          a: "Because the whole body talks.",
        },
        {
          q: "*8. Why are sign languages beautiful?",
          a: "Because expressive hand and body movements communicate ideas almost like a dance.",
          inf: true,
        },
      ],
    },
  ],

  /* ================= BONUS: WORD STUDY, ACTIVITY, DICTIONARY ================= */
  bonus: {
    railTitle: "Word Study",
    railTag: "Grammar · Dictionary",
    heroTitle: "Word Study, Activity & Dictionary",
    heroSubtitle:
      "سرنخ‌های بافتی، ساخت سوال در زمان حال، there is / there are، پسوند -er، کلمات مرکب، جدول جستجوی کلمات و شکل‌های واژگان در یونیت ۲.",
    tabs: [
      {
        id: "context",
        label: "سرنخ‌های بافتی",
        sections: [
          {
            type: "mc",
            key: "u2_ctx",
            title: "Context Clues — حدس معنی از بافت جمله",
            desc: "بدون دیکشنری، معنی کلمه برجسته (پررنگ در کتاب) را از روی جمله انتخاب کنید.",
            items: [
              {
                q: "1. Some shoes stretch after you wear them for a while. (stretch)",
                options: [
                  "a. get thicker",
                  "b. get longer",
                  "c. get shorter",
                  "d. weigh more",
                ],
                ans: 1,
              },
              {
                q: "2. Fish live in lakes, rivers, and oceans. They don't live on land. (oceans)",
                options: ["a. seas", "b. north", "c. trees", "d. south"],
                ans: 0,
              },
              {
                q: "3. We often read about Queen Elizabeth II in the newspaper. She is a very famous woman. (famous)",
                options: [
                  "a. many people like her",
                  "b. no one knows her",
                  "c. many people know about her",
                  "d. many people believe her",
                ],
                ans: 2,
              },
              {
                q: "4. It is easy to make a salad. Mix some lettuce, tomatoes, and cucumber. (Mix)",
                options: ["a. put together", "b. eat", "c. save", "d. store"],
                ans: 0,
              },
              {
                q: "5. Indonesia, the Philippines, Senegal, and Cuba are in the tropics. (tropics)",
                options: [
                  "a. hot, dry parts of the world",
                  "b. cold, dry parts of the world",
                  "c. cold, wet parts of the world",
                  "d. hot, wet parts of the world",
                ],
                ans: 3,
              },
              {
                q: "6. I feel relaxed with my friends. I don't feel relaxed during a test. (relaxed)",
                options: ["a. tired", "b. cold", "c. not nervous", "d. thick"],
                ans: 2,
              },
              {
                q: "7. Walking and swimming are good exercise. Watching TV and driving a car are not good exercise. (exercise)",
                options: [
                  "a. physical activity",
                  "b. sounds",
                  "c. ways to get to work",
                  "d. ways to travel",
                ],
                ans: 0,
              },
              {
                q: "8. That plant is poisonous. Don't eat it. (poisonous)",
                options: ["a. smells bad", "b. is cool", "c. can kill", "d. is green"],
                ans: 2,
              },
              {
                q: "9. It is important to be alert when you drive a car. (alert)",
                options: [
                  "a. able to swim",
                  "b. able to act quickly",
                  "c. able to smell",
                  "d. able to talk",
                ],
                ans: 1,
              },
              {
                q: "10. Both Isamu and Kumiko are from Japan. They come from the city of Tokyo. (Both)",
                options: [
                  "a. the two of them",
                  "b. not any",
                  "c. the five of them",
                  "d. all of them",
                ],
                ans: 0,
              },
              {
                q: "11. Swimming is difficult for me. I can't do it for very long. (difficult)",
                options: ["a. easy", "b. thick", "c. not easy", "d. cool"],
                ans: 2,
              },
              {
                q: "12. Mr. Baker is 75. He can't hear sounds very well. He is hearing impaired. (hearing impaired)",
                options: [
                  "a. can't see well",
                  "b. can't walk well",
                  "c. can't hear well",
                  "d. can't run well",
                ],
                ans: 2,
              },
              {
                q: "13. Tom can eat a whole pizza. I can eat only a few pieces. (whole)",
                options: [
                  "a. all of it",
                  "b. part of it",
                  "c. some of it",
                  "d. one piece of it",
                ],
                ans: 0,
              },
            ],
          },
        ],
      },
      {
        id: "wordstudy",
        label: "Word Study (گرامر)",
        sections: [
          {
            type: "revealList",
            title: "a. Forming Questions: Present Tense",
            desc: "برای فعل be شکل فعل (am/is/are) را قبل از فاعل بگذارید. برای سایر فعل‌ها، do یا does را اول جمله آورده و از شکل ساده فعل استفاده کنید.",
            btnLabel: "نمایش سوال",
            items: [
              {
                q: "1. A large house is expensive.",
                a: "Is a large house expensive?",
              },
              {
                q: "2. Bill does his homework in the afternoon.",
                a: "Does Bill do his homework in the afternoon?",
              },
              {
                q: "3. Rivers run toward the ocean.",
                a: "Do rivers run toward the ocean?",
              },
              {
                q: "4. Many people drink coffee.",
                a: "Do many people drink coffee?",
              },
              {
                q: "5. Mary is a good tennis player.",
                a: "Is Mary a good tennis player?",
              },
              {
                q: "6. Kiwis are strange birds.",
                a: "Are kiwis strange birds?",
              },
              { q: "7. I am late.", a: "Am I late?" },
              { q: "8. The test is difficult.", a: "Is the test difficult?" },
              { q: "9. She dances well.", a: "Does she dance well?" },
              { q: "10. They exercise every day.", a: "Do they exercise every day?" },
            ],
          },
          {
            type: "fillInput",
            key: "u2_thereis",
            title: "b. There Is / There Are",
            desc: "در جای‌خالی اول there is یا there are و در جای‌خالی دوم it یا they بنویسید.",
            items: [
              {
                parts: ["1a. ", " a kiwi in the zoo."],
                ans: "there is",
                placeholder: "there is / there are",
                width: 140,
              },
              {
                parts: ["1b. ", " sleeps during the day."],
                ans: "it",
                placeholder: "it / they",
                width: 90,
              },
              {
                parts: ["2a. ", " a chair beside the window."],
                ans: "there is",
                placeholder: "there is / there are",
                width: 140,
              },
              {
                parts: ["2b. ", " is blue."],
                ans: "it",
                placeholder: "it / they",
                width: 90,
              },
              {
                parts: ["3a. ", " wonderful mountains in India."],
                ans: "there are",
                placeholder: "there is / there are",
                width: 140,
              },
              {
                parts: ["3b. ", " are in the north."],
                ans: "they",
                placeholder: "it / they",
                width: 90,
              },
              {
                parts: ["4a. ", " many muscles in your face."],
                ans: "there are",
                placeholder: "there is / there are",
                width: 140,
              },
              {
                parts: ["4b. ", " help you laugh."],
                ans: "they",
                placeholder: "it / they",
                width: 90,
              },
              {
                parts: ["5a. ", " a large farm near here."],
                ans: "there is",
                placeholder: "there is / there are",
                width: 140,
              },
              {
                parts: ["5b. ", " grows fruit trees."],
                ans: "it",
                placeholder: "it / they",
                width: 90,
              },
            ],
          },
          {
            type: "fillInput",
            key: "u2_er",
            title: "c. -er = A Person",
            desc: "به یکی از کلمات (play, work, farm, box, interpret, speak, listen, sing) پسوند -er اضافه کنید (در صورت نیاز جمع ببندید).",
            items: [
              {
                parts: [
                  "1. Keiko is an ",
                  ". She speaks both Japanese and English.",
                ],
                ans: "interpreter",
                placeholder: "word + er",
              },
              {
                parts: [
                  "2. Mr. and Mrs. Clark are ",
                  ". They have a large cotton farm.",
                ],
                ans: "farmers",
                placeholder: "word + ers",
              },
              {
                parts: [
                  "3. Sarah Green is a famous ",
                  ". She sings in Europe and North America.",
                ],
                ans: "singer",
                placeholder: "word + er",
              },
              {
                parts: [
                  "4. In the morning class, five students speak Arabic. In the afternoon class, there are seven Arabic ",
                  ".",
                ],
                ans: "speakers",
                placeholder: "word + ers",
              },
              {
                parts: [
                  "5. Bill is not a good ",
                  ". He talks all the time and doesn't listen.",
                ],
                ans: "listener",
                placeholder: "word + er",
              },
              {
                parts: ["6. Abdullah is a very good soccer ", "."],
                ans: "player",
                placeholder: "word + er",
              },
            ],
          },
          {
            type: "fillBank",
            key: "u2_compound",
            title: "d. Compound Words — کلمات مرکب",
            desc: "کلمه مرکب مناسب را از بانک انتخاب کرده و در جای‌خالی قرار دهید (مثل sun + light = sunlight).",
            bank: [
              "bedroom",
              "daytime",
              "seafood",
              "stoplight",
              "summertime",
              "sunlight",
              "underline",
              "yellowtail",
            ],
            items: [
              {
                parts: ["1. Gina likes fish and other ", "."],
                answers: ["seafood"],
              },
              {
                parts: [
                  "2. Read each sentence. Put a circle around the subject. ",
                  " the verb.",
                ],
                answers: ["underline"],
              },
              {
                parts: [
                  "3. Most people work during the ",
                  ". Some work at night.",
                ],
                answers: ["daytime"],
              },
              {
                parts: [
                  "4. Be careful when you drive. If the ",
                  " is red, you must stop.",
                ],
                answers: ["stoplight"],
              },
              {
                parts: [
                  "5. People eat in the dining room. They sleep in the ",
                  ".",
                ],
                answers: ["bedroom"],
              },
            ],
          },
          {
            type: "revealList",
            title: "e. Writing — تمرین نوشتاری",
            desc: "با اطلاعات واقعی خود به سوال‌ها پاسخ دهید و در صورت نیاز نمونه پاسخ را ببینید.",
            btnLabel: "نمایش نمونه",
            items: [
              {
                q: "1. Which lesson in Unit 2 is the most interesting to you? Why?",
                a: "Sample: Lesson 2 (Why Do People Laugh?) is the most interesting to me because laughter is good exercise and helps us relax.",
              },
              {
                q: "2. What information in Unit 2 is new for you?",
                a: "Sample: I didn't know that 100 laughs equal 10 minutes of running, or that ocean water is about 3½% salt.",
              },
              {
                q: '3. Think of something you know about. Write a "How" or a "Why" question about it. Then answer the question.',
                a: "Sample: Why do we need sleep? We need sleep to rest our body and help our brain stay alert.",
              },
            ],
          },
        ],
      },
      {
        id: "dictionary",
        label: "Dictionary (شکل واژگان)",
        sections: [
          {
            type: "fillInput",
            key: "u2_wordforms",
            title: "Learning Word Forms — اسم و فعل",
            desc: "شکل اسم (relax) یا شکل فعلِ هر یک از اسم‌های زیر را بنویسید.",
            items: [
              {
                parts: ["1. What is the noun form of the verb relax? ", ""],
                ans: "relaxation",
                placeholder: "noun...",
              },
              {
                parts: ["2. Noun: description → Verb: ", ""],
                ans: "describe",
                placeholder: "verb...",
              },
              {
                parts: ["3. Noun: belief → Verb: ", ""],
                ans: "believe",
                placeholder: "verb...",
              },
              {
                parts: ["4. Noun: weight → Verb: ", ""],
                ans: "weigh",
                placeholder: "verb...",
              },
              {
                parts: ["5. Noun: excitement → Verb: ", ""],
                ans: "excite",
                placeholder: "verb...",
              },
              {
                parts: ["6. Noun: evaporation → Verb: ", ""],
                ans: "evaporate",
                placeholder: "verb...",
              },
              {
                parts: ["7. Noun: interpretation → Verb: ", ""],
                ans: "interpret",
                placeholder: "verb...",
              },
            ],
          },
          {
            type: "mc",
            key: "u2_wordforms_mc",
            title: "Choose the Correct Word Form",
            desc: "گزینه درست (اسم یا فعل) را برای کامل کردن هر سوال انتخاب کنید.",
            items: [
              {
                q: "a. What causes _____?",
                options: ["boredom", "bore"],
                ans: 0,
              },
              {
                q: "b. What do farmers use to _____ the land?",
                options: ["fertilizer", "fertilize"],
                ans: 1,
              },
              {
                q: "c. What is the _____ between exercise and yawning?",
                options: ["connection", "connect"],
                ans: 0,
              },
              {
                q: "d. What do plants need to _____?",
                options: ["growth", "grow"],
                ans: 1,
              },
              {
                q: "e. Is _____ good for you?",
                options: ["laughter", "laugh"],
                ans: 0,
              },
            ],
          },
        ],
      },
      {
        id: "activity",
        label: "Activity Page",
        sections: [
          {
            type: "revealList",
            title: "a. Word Search Answer Key (کتاب صفحه ۶۶)",
            desc: "موقعیت ۱۲ کلمه پنهان در جدول جستجوی کلمات (۹ ردیف × ۱۰ ستون) را بررسی کنید.",
            btnLabel: "نمایش موقعیت",
            items: [
              { q: "1. medicine", a: "Row 1, Columns 1–8 (across)" },
              { q: "2. relax", a: "Row 2, Columns 4–8 (across)" },
              { q: "3. alert", a: "Row 3, Columns 2–6 (across)" },
              { q: "4. poison", a: "Row 5, Columns 1–6 (across)" },
              { q: "5. kind", a: "Row 6, Columns 7–10 (across)" },
              { q: "6. laugh", a: "Row 7, Columns 1–5 (across)" },
              { q: "7. well", a: "Row 8, Columns 7–10 (across)" },
              { q: "8. enemy", a: "Row 9, Columns 2–6 (across)" },
              { q: "9. mix", a: "Column 1, Rows 1–3 (down)" },
              { q: "10. evaporate", a: "Column 2, Rows 1–9 (down)" },
              { q: "11. sign", a: "Column 4, Rows 5–8 (down)" },
              { q: "12. exercise", a: "Column 8, Rows 1–8 (down)" },
            ],
          },
          {
            type: "match",
            key: "u2_action",
            title: "b. Action! — افعال حرکتی",
            desc: "هر فعل از فعالیت صفحه ۶۶ را به توضیح کوتاه آن وصل کنید.",
            pairs: [
              { a: "carry", b: "hold and move something" },
              { a: "yawn", b: "open mouth wide when tired" },
              { a: "exercise", b: "move your body to stay healthy" },
              { a: "mix", b: "put things together with a spoon" },
              { a: "swim", b: "move through water" },
              { a: "dance", b: "move your body to music" },
              { a: "relax", b: "rest and stop feeling tense" },
              { a: "connect", b: "join two things together" },
              { a: "fly", b: "move through the air" },
              { a: "catch", b: "grab something moving toward you" },
              { a: "breathe", b: "pull air in and out of lungs" },
            ],
          },
        ],
      },
    ],
  },
};
