export interface WishCategory {
  id: string;
  group: "recipient" | "tone" | "scenario";
  title: string;
  intro: string;
  wishes: string[];
  linkToPrayer?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  linkToPrayer?: boolean;
}

export const WISH_CATEGORIES: WishCategory[] = [
  // === RECIPIENT GROUP (19) ===
  {
    id: "birthday-wishes-for-a-friend",
    group: "recipient",
    title: "Birthday Wishes for a Friend",
    intro:
      "Whether you are sending quick friend birthday wishes or writing a thoughtful note, these birthday wishes friend messages celebrate every shared laugh.",
    wishes: [
      "Happy birthday! Hope you get to relax, eat something amazing, and spend the day with people who make you happy. You deserve it!",
      "So glad you were born! Here is to another year of honest conversations, spontaneous plans, and memories we will still laugh about decades from now.",
      "Another year older and somehow still my favorite person to grab coffee with. Have a bright and unforgettable celebration!",
      "No big speech needed today—just wanted to say how grateful I am for our friendship. Enjoy every minute!",
      "Hope today treats you to your favorite food, zero stress, and the kind of joy that lingers all year long.",
      "Thank you for making ordinary days feel lighter just by showing up. Wishing you health, clarity, and endless laughter.",
      "Cheers to a friend who listens without judgment and celebrates every small victory. Enjoy your special day to the fullest!",
      "Inbox quiet, coffee warm, and zero chores on the schedule—that is my birthday wish for you today!",
    ],
  },
  {
    id: "birthday-wishes-for-a-best-friend",
    group: "recipient",
    title: "Birthday Wishes for a Best Friend",
    intro:
      "Your closest confidant deserves more than a generic line—share these best friend birthday wishes that capture years of loyalty and inside jokes.",
    wishes: [
      "Life would be half as funny and twice as hard without you in my corner. Wishing my favorite human the happiest celebration!",
      "Through every plot twist and late-night voice note, you have been my anchor. May this year reward your kindness tenfold.",
      "Here is to my partner in bad decisions and best-case scenarios—may your year ahead be as iconic as our group chat.",
      "Thank you for knowing what I am thinking before I say a word. Wishing you a day overflowing with love and zero chores.",
      "No matter how busy life gets, picking up right where we left off with you is my favorite superpower. Celebrate big today!",
      "You have carried so much grace into the world; today it is everyone else's turn to spoil you completely.",
      "May your next trip around the sun bring dream opportunities, deep rest, and plenty of excuses for us to celebrate.",
      "To the person who holds all my secrets and still likes me anyway: have the brightest, most joyful day imaginable.",
    ],
  },
  {
    id: "birthday-wishes-for-a-sister",
    group: "recipient",
    title: "Birthday Wishes for a Sister",
    intro:
      "Send warm sister birthday wishes that honor your lifelong bond, or pick from these birthday wishes sister lines for a sweet family text.",
    wishes: [
      "Having a sister like you means having a built-in ally for life. Wishing you a day as radiant and kind as you are.",
      "From childhood arguments to adult coffee dates, you are still my favorite person to call first. Have a wonderful celebration!",
      "May this year bring you confidence in every step, gentle days, and every dream you have quietly worked toward.",
      "Thank you for always telling me the truth with love and cheering me on louder than anyone else.",
      "Wishing my sister a year packed with sunshine, meaningful milestones, and moments that make you genuinely proud.",
      "You make our whole family warmer just by being yourself. Hope today brings you endless laughter and your favorite cake.",
      "No distance or busy schedule can ever dim what we share. Sending you the biggest hug on your special day!",
      "May your new age bring fresh energy, peaceful nights, and every little joy you rarely ask for yourself.",
    ],
  },
  {
    id: "birthday-wishes-for-a-brother",
    group: "recipient",
    title: "Birthday Wishes for a Brother",
    intro:
      "Looking for genuine brother birthday messages? These messages balance appreciation, humor, and pride for the guy who always has your back.",
    wishes: [
      "Proud of the person you have become and grateful to call you my brother. Wishing you a strong, successful year ahead!",
      "May your day be packed with good food, zero responsibilities, and plenty of reasons to celebrate.",
      "Thanks for all the advice, the terrible jokes, and the quiet ways you always show up when it counts.",
      "Here is to another year of chasing big goals, staying healthy, and never losing your sense of humor.",
      "Wishing my brother a milestone year filled with career wins, great company, and well-earned relaxation.",
      "Even when we disagree, I know you are always in my corner. Have an awesome celebration today!",
      "May the coming twelve months bring you clear focus, solid friendships, and adventures worth retelling.",
      "Cheers to you, bro—may your luck stay sharp, your weekends stay long, and your year be your best yet.",
    ],
  },
  {
    id: "birthday-wishes-for-a-daughter",
    group: "recipient",
    title: "Birthday Wishes for a Daughter",
    intro:
      "Express how proud you are with heartfelt daughter birthday messages that remind her how deeply loved and capable she is.",
    wishes: [
      "Watching you grow into your own kind, courageous self is the greatest privilege of our lives. Have a luminous year ahead!",
      "May you always trust your voice, chase what lights you up, and know you are endlessly loved.",
      "Wishing our wonderful daughter a day filled with laughter, sweet surprises, and dreams taking flight.",
      "You bring curiosity, warmth, and strength everywhere you go. Never dim that light for anyone.",
      "No matter how old you get, you will always be our greatest joy. Celebrate every moment of your special day!",
      "May this new year of life open doors you have hoped for and surround you with true friends.",
      "Thank you for filling our home with music, energy, and love. Wishing you the happiest celebration!",
      "Keep being bold, gentle, and unapologetically yourself—the best chapters of your story are just beginning.",
    ],
  },
  {
    id: "birthday-wishes-for-a-son",
    group: "recipient",
    title: "Birthday Wishes for a Son",
    intro:
      "Share encouraging son birthday messages that celebrate his character, resilience, and everything exciting waiting in his next year.",
    wishes: [
      "Seeing the integrity and kindness you carry into the world fills us with pride every single day. Enjoy your celebration!",
      "May this year bring you steady confidence, rewarding challenges, and moments of pure joy.",
      "Wishing our amazing son a day full of great food, loyal friends, and everything that makes you smile.",
      "You have a rare gift for lifting up everyone around you. May that same goodness return to you tenfold this year.",
      "Keep aiming high and staying grounded—we are cheering for you in every season of life.",
      "Here is to another year of learning, laughing, and building a life you truly love.",
      "No matter where your path leads, you will always have our unwavering support and love. Have a fantastic day!",
      "May your next twelve months be marked by good health, sharp focus, and unforgettable memories.",
    ],
  },
  {
    id: "birthday-wishes-for-mom",
    group: "recipient",
    title: "Birthday Wishes for Mom",
    intro:
      "Honor her warmth and sacrifice with touching mom birthday messages that put her comfort and happiness first today.",
    wishes: [
      "Thank you for being the steady heart of our family and turning every house into a home. Enjoy being pampered today, Mom!",
      "Wishing the woman who gives so endlessly a day of pure rest, laughter, and zero to-do lists.",
      "Every good thing in me started with your patience and wisdom. May this year bring you deep peace and joy.",
      "Mom, you deserve flowers, your favorite meal, and a whole year that treats you as gently as you treat everyone else.",
      "Grateful beyond words for your warm hugs, honest advice, and unconditional love. Have a radiant celebration!",
      "May your new year be filled with good health, sunny mornings, and plenty of reasons to smile.",
      "Thank you for every quiet sacrifice and every loud cheer from the sidelines. We love you more than words can hold.",
      "Today is all about celebrating you, Mom—relax, laugh, and let us take care of everything.",
    ],
  },
  {
    id: "birthday-wishes-for-dad",
    group: "recipient",
    title: "Birthday Wishes for Dad",
    intro:
      "Send appreciative dad birthday messages that thank him for his steady guidance, humor, and quiet strength.",
    wishes: [
      "Thank you for teaching me how to work hard, stay calm, and keep my sense of humor. Have a great celebration, Dad!",
      "Wishing the man who always knows how to fix everything a day with zero projects and maximum relaxation.",
      "Your steady presence and quiet generosity have shaped my whole life. May this year bring you health and joy.",
      "Here is to good coffee, great company, and another year of your legendary stories, Dad.",
      "No matter how old I get, I still value your advice more than anyone else's. Enjoy your special day!",
      "May the year ahead bring you peaceful mornings, fun travels, and plenty of time doing what you love.",
      "Thank you for always showing up for our family without ever asking for credit. Cheers to you today!",
      "Wishing my dad a milestone year filled with laughter, strong health, and well-deserved pride.",
    ],
  },
  {
    id: "birthday-wishes-for-a-husband",
    group: "recipient",
    title: "Birthday Wishes for a Husband",
    intro:
      "Celebrate your partner in life with romantic and sincere husband birthday messages tailored for the man you chose.",
    wishes: [
      "Every year with you feels richer, steadier, and sweeter than the last. Wishing my favorite person the happiest celebration!",
      "Thank you for being my safe place, my biggest supporter, and the person who still makes me laugh every day.",
      "Here is to another year of building our dreams side by side and finding joy in the quiet everyday moments.",
      "I fall in love with your kindness and strength all over again each year. Hope today brings you everything you wish for.",
      "Life is simply better with your hand in mine. Enjoy a relaxing, joy-filled day—you deserve the world.",
      "To my husband and best friend: may this new chapter bring you health, success, and endless reasons to smile.",
      "Thank you for the thousand little ways you care for us. Tonight, let me celebrate you properly!",
      "Growing older with you is the easiest yes I have ever said. Cheers to another unforgettable year together.",
    ],
  },
  {
    id: "birthday-wishes-for-a-wife",
    group: "recipient",
    title: "Birthday Wishes for a Wife",
    intro:
      "Make her feel cherished with thoughtful wife birthday messages that celebrate her grace, warmth, and partnership.",
    wishes: [
      "You bring beauty, laughter, and calm into every room you enter. Wishing my wonderful wife a day as lovely as you are!",
      "Thank you for making our life together feel like my favorite place to be. May this year fulfill your sweetest hopes.",
      "Every day beside you is a gift, and today is all about celebrating the light you bring into my world.",
      "To my stunning wife: may you feel deeply appreciated, endlessly loved, and completely spoiled today.",
      "Here is to more late-night talks, weekend escapes, and quiet mornings together in the year ahead.",
      "Your kindness and resilience inspire me daily. Wishing you health, joy, and every happiness you deserve.",
      "No words can fully capture how grateful I am to walk through life with you. Have a magical celebration!",
      "May this new age bring you peace, laughter, and time for all the things that make your heart sing.",
    ],
  },
  {
    id: "birthday-wishes-for-a-boyfriend",
    group: "recipient",
    title: "Birthday Wishes for a Boyfriend",
    intro:
      "Pick sweet or playful boyfriend birthday messages that let him know how much you adore having him in your life.",
    wishes: [
      "Life got noticeably brighter the day you walked into it. Wishing my favorite guy an unforgettable celebration!",
      "Thanks for the endless laughs, warm hugs, and making even grocery runs feel fun. Hope your day is amazing!",
      "May this year bring you big wins, zero stress, and plenty of excuses for us to celebrate together.",
      "You make being myself feel effortless. So grateful for another year with you by my side!",
      "Wishing my handsome boyfriend a day packed with his favorite food, good vibes, and lots of love.",
      "Here is to more road trips, late-night snacks, and inside jokes over the next twelve months.",
      "Proud of everything you are working toward—keep shining, and know I am always your biggest fan.",
      "Hope today feels as special as you make me feel every single week. Celebrate big!",
    ],
  },
  {
    id: "birthday-wishes-for-a-girlfriend",
    group: "recipient",
    title: "Birthday Wishes for a Girlfriend",
    intro:
      "Delight her with romantic girlfriend birthday messages that highlight her smile, warmth, and the memories you share.",
    wishes: [
      "You have a way of turning ordinary afternoons into my favorite memories. Wishing my amazing girlfriend the sweetest day!",
      "May your year ahead be filled with soft mornings, exciting adventures, and everything that makes you smile.",
      "So lucky to celebrate another trip around the sun with the kindest, funniest girl I know.",
      "Today is all about spoiling you—put your feet up and let me handle the rest!",
      "Thank you for bringing so much warmth, patience, and joy into my life. Have a radiant celebration!",
      "Here is to more coffee dates, spontaneous laughs, and chasing dreams together this year.",
      "You deserve every bit of happiness heading your way today and always. Stay just as wonderful as you are!",
      "Wishing my favorite person a day full of flowers, laughter, and sweet moments we will remember forever.",
    ],
  },
  {
    id: "birthday-wishes-for-a-coworker",
    group: "recipient",
    title: "Birthday Wishes for a Coworker",
    intro:
      "Keep things warm and professional with coworker birthday messages that brighten Slack channels, team chats, and office notes.",
    wishes: [
      "Happy birthday! Hope you have a great day and manage to escape the meeting invites for once!",
      "Working alongside someone as dependable and upbeat as you makes every week better. Enjoy your special day!",
      "Hope you get to log off early, eat something incredible, and celebrate properly tonight!",
      "Cheers to another year of teamwork, smart wins, and keeping our team sane during busy weeks.",
      "So glad we get to work together—wishing you good health, career growth, and a very relaxing evening ahead.",
      "Thank you for always bringing positive energy and helpful ideas to the table. Have a great celebration!",
      "Zero urgent pings, maximum cake, and a fantastic year ahead—enjoy your day!",
      "Here is to a bright new chapter—hope today is packed with cake and zero spreadsheets!",
    ],
  },
  {
    id: "birthday-wishes-for-a-boss",
    group: "recipient",
    title: "Birthday Wishes for a Boss",
    intro:
      "Strike the right respectful tone with polished boss birthday messages that appreciate their leadership and mentorship.",
    wishes: [
      "Wishing you a wonderful celebration and a year ahead filled with continued success, good health, and well-earned rest.",
      "Thank you for your steady leadership, clear vision, and the supportive environment you build for our team every day.",
      "Hope you get a chance to step away from work today and enjoy quality time with family and friends.",
      "Grateful for your mentorship and encouragement throughout the year. Wishing you a bright and rewarding new chapter!",
      "May the coming twelve months bring you exciting milestones, smooth collaborations, and plenty of moments to celebrate.",
      "Your dedication sets the tone for all of us—wishing you a relaxing, joy-filled special day!",
      "Cheers to another year of inspiring leadership and meaningful achievements. Enjoy your celebration!",
      "Wishing you peace, prosperity, and a day completely free of urgent emails.",
    ],
  },
  {
    id: "birthday-wishes-for-a-cousin",
    group: "recipient",
    title: "Birthday Wishes for a Cousin",
    intro:
      "Celebrate your built-in childhood friend with fun and warm cousin birthday messages for family chats or texts.",
    wishes: [
      "Growing up with a cousin like you meant never running out of trouble or laughs. Have an awesome celebration!",
      "Wishing my favorite cousin a year packed with travel, good health, and every success you are chasing.",
      "Family gatherings are ten times better whenever you are around. Enjoy every minute of your special day!",
      "Here is to another year of keeping our family group chat entertained and making new memories together.",
      "So grateful that family gave me a lifelong friend in you. May this year bring you endless joy!",
      "Hope today brings you great food, zero stress, and plenty of reasons to celebrate big.",
      "No matter how busy life gets, you are always one of my favorite people to catch up with. Cheers to you!",
      "Wishing you bright mornings, bold opportunities, and a fantastic year ahead, cousin!",
    ],
  },
  {
    id: "birthday-wishes-for-a-granddaughter",
    group: "recipient",
    title: "Birthday Wishes for a Granddaughter",
    intro:
      "Send tender granddaughter birthday messages filled with pride, warmth, and blessings for her bright future.",
    wishes: [
      "You fill our lives with so much laughter and pride, sweetheart. Wishing our dear granddaughter a magical celebration!",
      "May your curiosity stay bright, your heart stay kind, and your year ahead be full of sweet adventures.",
      "Every time we see you, you amaze us even more. Enjoy a day packed with love, cake, and big smiles!",
      "Wishing our wonderful granddaughter confidence in every step and true friends by her side all year long.",
      "You are one of the greatest blessings of our family. Never forget how deeply you are cherished!",
      "May this new age bring exciting discoveries, gentle days, and every happiness you dream of.",
      "Sending you the warmest hugs and brightest wishes on your special day—shine on, dear!",
      "Here is to another year of watching you grow, laugh, and light up every room you enter.",
    ],
  },
  {
    id: "birthday-wishes-for-a-grandson",
    group: "recipient",
    title: "Birthday Wishes for a Grandson",
    intro:
      "Share proud grandson birthday messages that encourage his curiosity, kindness, and big dreams for the year ahead.",
    wishes: [
      "Watching you grow into such a smart, kind-hearted young man is our greatest joy. Have a fantastic celebration!",
      "May your year ahead be full of fun adventures, great friendships, and moments that make you proud.",
      "Wishing our amazing grandson strong health, steady courage, and a day overflowing with his favorite treats!",
      "You bring so much energy and warmth to our family. Keep chasing what excites you!",
      "No matter how tall you grow, you will always hold a huge place in our hearts. Enjoy your special day!",
      "May this next chapter bring you new skills, exciting wins, and plenty of reasons to laugh.",
      "Sending big hugs and endless encouragement to our wonderful grandson today and always!",
      "Here is to another great year ahead—stay curious, stay kind, and have the best time celebrating.",
    ],
  },
  {
    id: "birthday-wishes-for-a-niece",
    group: "recipient",
    title: "Birthday Wishes for a Niece",
    intro:
      "Brighten her day with cheerful niece birthday messages that celebrate her unique personality and spirit.",
    wishes: [
      "Wishing the sweetest, brightest niece a day packed with laughter, sparkles, and all her favorite things!",
      "You bring so much joy and creativity into our family. May this year be your most exciting one yet!",
      "So proud of the kind and confident person you are becoming. Have an unforgettable celebration!",
      "Hope your special day is full of sweet surprises, fun games, and big smiles from morning to night.",
      "Never stop dreaming big and asking great questions—the world needs your bright energy!",
      "Sending extra-big hugs to my favorite niece on her special day. Celebrate big!",
      "May your new year of life bring awesome friends, cool adventures, and lots of happy memories.",
      "Cheers to you, sweetie—may today be as wonderful and one-of-a-kind as you are!",
    ],
  },
  {
    id: "birthday-wishes-for-a-daughter-from-mom",
    group: "recipient",
    title: "Birthday Wishes for a Daughter from Mom",
    intro:
      "Share tender birthday messages for a daughter from mom that celebrate every season you have walked together.",
    wishes: [
      "From your very first breath to the remarkable woman you are today, being your mom is my greatest honor.",
      "No matter how old you grow, you will always be the sweet little girl who changed my world forever. Have a radiant day!",
      "Wishing my dear daughter a year of gentle mornings, bold dreams, and the quiet confidence that you are deeply loved.",
      "Watching you navigate life with grace and kindness fills this mom's heart with endless pride.",
      "May this new year bring you health, laughter, and every joy I have prayed over your life since day one.",
      "Thank you for our late-night talks, your warm hugs, and the bright spirit you bring into my life every single week.",
      "Whenever the world feels heavy, remember you always have a safe home in your mom's arms. Celebrate big today!",
      "Here is to another year of watching you shine—stay kind, stay brave, and never forget how cherished you are.",
    ],
  },
  {
    id: "birthday-wishes-for-a-daughter-in-law",
    group: "recipient",
    title: "Birthday Wishes for a Daughter-in-Law",
    intro:
      "Welcome her warmth into the family with thoughtful birthday messages for a daughter-in-law that feel genuine and appreciative.",
    wishes: [
      "We gained so much more than a daughter-in-law when you joined our family—we gained a true blessing. Have a wonderful day!",
      "Thank you for the love, patience, and warmth you bring into our family every single year. Wishing you endless joy!",
      "May this new chapter bring you strong health, exciting milestones, and plenty of moments to relax and feel spoiled.",
      "Seeing how happy you make our family fills our hearts with gratitude. Wishing you the brightest celebration today!",
      "You carry so much grace and kindness in everything you do. Hope your special day is as lovely as you are.",
      "Sending warm hugs and heartfelt wishes to a daughter-in-law we truly adore—may this year exceed every hope!",
      "Thank you for every thoughtful gesture, shared meal, and bright smile you bring to our gatherings.",
      "Here is to another wonderful trip around the sun filled with peace, laughter, and sweet family memories.",
    ],
  },
  {
    id: "birthday-wishes-for-a-dear-friend",
    group: "recipient",
    title: "Birthday Wishes for a Dear Friend",
    intro:
      "Send sincere birthday messages for a dear friend when you want to honor years of trust, kindness, and steady companionship.",
    wishes: [
      "To a dear friend who brings calm and clarity wherever they go—wishing you a peaceful and joy-filled year ahead.",
      "Good friends are rare, and a dear friend like you is a lifelong treasure. May today bring you endless reasons to smile!",
      "Thank you for every honest conversation, quiet encouragement, and memory we have built over the years.",
      "May this new year reward your generosity with good health, steady peace, and bright new opportunities.",
      "Even when life keeps us busy, knowing you are in my corner means the world to me. Celebrate well today!",
      "Wishing my dear friend a day of simple pleasures, favorite food, and warmth from everyone who loves you.",
      "Your kindness leaves a lasting mark on everyone lucky enough to know you. Have a truly memorable celebration!",
      "Cheers to another year of genuine friendship, shared laughter, and dreams coming quietly into bloom.",
    ],
  },
  {
    id: "birthday-wishes-for-a-sister-in-law",
    group: "recipient",
    title: "Birthday Wishes for a Sister-in-Law",
    intro:
      "Celebrate the warmth she brings to the family with sincere messages for your sister-in-law.",
    wishes: [
      "Thank you for bringing so much kindness, laughter, and calm into our family. Have a radiant celebration!",
      "So grateful that marriage gave us a sister-in-law who feels like a true friend. Enjoy every minute today!",
      "May this new year bring you restful mornings, exciting milestones, and plenty of moments to feel spoiled.",
      "Family gatherings are noticeably brighter whenever you are in the room. Happy birthday!",
      "Hope today treats you to your favorite food, zero chores, and lots of well-deserved relaxation.",
      "Cheers to a wonderful sister-in-law who always shows up with warmth and thoughtfulness!",
      "May the year ahead reward your generosity with strong health, joy, and sweet memories.",
      "Sending big hugs and the warmest wishes for an unforgettable year ahead!",
    ],
  },
  {
    id: "birthday-wishes-for-a-brother-in-law",
    group: "recipient",
    title: "Birthday Wishes for a Brother-in-Law",
    intro:
      "Send a friendly birthday message to brother in law that balances humor and genuine family appreciation.",
    wishes: [
      "Glad to have you as part of the family—thanks for the great humor and always lending a hand. Happy birthday!",
      "Hope today brings good food, zero projects, and plenty of time to relax and celebrate!",
      "Cheers to a brother-in-law who fits right into our chaotic family without even blinking.",
      "May this year bring you strong health, career wins, and weekends that feel twice as long.",
      "Thanks for all the laughs and solid advice over the years—enjoy your special day!",
      "Here is to good company, great stories, and another awesome trip around the sun.",
      "Hope you get spoiled tonight with your favorite meal and zero responsibilities!",
      "Proud to call you family—wishing you a bright, successful, and stress-free year ahead!",
    ],
  },
  {
    id: "birthday-wishes-for-a-woman",
    group: "recipient",
    title: "Birthday Wishes for a Woman",
    intro:
      "Graceful, empowering, and warm messages tailored to celebrate an inspiring woman on her birthday.",
    wishes: [
      "Here is to a remarkable woman who leads with grace, strength, and warmth—have a luminous celebration!",
      "May this next year honor everything you have built and open doors to new joy and peace.",
      "Your kindness and quiet resilience inspire everyone lucky enough to know you. Celebrate big today!",
      "Wishing you a day of pure pampering, genuine laughter, and zero items on your to-do list.",
      "May you step into this new age feeling confident, deeply valued, and excited for what comes next.",
      "Never stop chasing what lights you up—the world is brighter with your voice in it.",
      "Hope today wraps you in appreciation, flowers, and your favorite people!",
      "Cheers to your wisdom, your humor, and another extraordinary year ahead!",
    ],
  },
  {
    id: "birthday-wishes-for-my-mom",
    group: "recipient",
    title: "Birthday Wishes for My Mom",
    intro:
      "Personal, loving notes written from the heart when you want to thank your mom for everything she does.",
    wishes: [
      "Happy birthday, Mom! Everything good in my life started with your patience, warmth, and steady love.",
      "Thank you for always listening without judgment and making every house feel like home. Enjoy being spoiled today!",
      "No matter how old I grow, calling you first when good news happens will always be my favorite habit.",
      "Mom, you spend all year taking care of everyone else—today it is our turn to take care of you!",
      "Grateful beyond words for every sacrifice you made and every smile you brought to our family.",
      "May this new year bring you gentle mornings, strong health, and peace that stays close.",
      "Thank you for believing in me even on days I doubted myself. I love you so much, Mom!",
      "Wishing my wonderful mom a day full of laughter, flowers, and her favorite cake!",
    ],
  },
  {
    id: "birthday-wishes-for-a-nephew",
    group: "recipient",
    title: "Birthday Wishes for a Nephew",
    intro:
      "Send upbeat nephew birthday messages that cheer on his energy, humor, and everything ahead of him.",
    wishes: [
      "Wishing my awesome nephew a day packed with fun, great food, and zero homework!",
      "You always know how to make everyone around you laugh. Hope your celebration is twice as fun as you are!",
      "So proud to watch you grow stronger, smarter, and kinder every single year. Enjoy your special day!",
      "May this next year bring you cool new hobbies, loyal friends, and big wins in everything you try.",
      "Keep being curious, brave, and true to yourself—you have an incredible year ahead!",
      "Sending a huge high-five and the warmest wishes to my favorite nephew today.",
      "Hope your cake is huge and your year ahead is full of awesome adventures!",
      "Cheers to another great trip around the sun—have the absolute best time celebrating today!",
    ],
  },

  // === TONE / TYPE GROUP (13) ===
  {
    id: "simple-birthday-wishes",
    group: "tone",
    title: "Simple Birthday Wishes",
    intro:
      "Sometimes less is more—these simple birthday messages deliver genuine warmth in a clean, effortless sentence.",
    wishes: [
      "Wishing you a calm, joyful day and a healthy, rewarding year ahead.",
      "Hope today brings you simple pleasures, good company, and plenty of smiles.",
      "Sending my warmest wishes for a bright new chapter filled with peace and happiness.",
      "May this year be gentle, fulfilling, and full of moments that matter.",
      "Thinking of you today and wishing you all the very best in the year to come.",
      "Here is to good health, steady joy, and another wonderful year ahead.",
      "Wishing you a relaxing celebration surrounded by the people who care about you most.",
      "May your special day be light, happy, and the start of a great twelve months.",
    ],
  },
  {
    id: "short-birthday-wishes",
    group: "tone",
    title: "Short Birthday Wishes",
    intro:
      "Need punchy short birthday messages for a quick text, caption, or gift tag? Copy any of these concise lines.",
    wishes: [
      "Cheers to another bright year around the sun!",
      "Wishing you health, joy, and cake today!",
      "May this be your happiest, calmest year yet.",
      "Celebrate big today—you earned every smile!",
      "Sending warm hugs and best wishes your way.",
      "Here is to fresh starts and unforgettable moments.",
      "Hope today treats you as kindly as you treat others.",
      "Big love and bright wishes on your special day!",
    ],
  },
  {
    id: "special-birthday-wishes",
    group: "tone",
    title: "Special Birthday Wishes",
    intro:
      "When someone truly stands out, send special birthday messages that feel memorable, personal, and deeply appreciative.",
    wishes: [
      "Rare people like you make the world feel warmer just by being in it. Wishing you an extraordinary year ahead!",
      "May this milestone remind you how many lives you have quietly brightened along the way.",
      "You deserve a celebration that matches the generosity and grace you show everyone around you.",
      "Here is to a year where your hardest work blooms and your quietest hopes come true.",
      "Some people are unforgettable, and you are at the top of that list. Have a truly special celebration!",
      "May today wrap you in appreciation, laughter, and the warmth of everyone who cherishes you.",
      "Wishing you a year of rare clarity, deep fulfillment, and moments that take your breath away.",
      "Thank you for being one of a kind—may your next chapter be your most meaningful yet.",
    ],
  },
  {
    id: "touching-birthday-wishes-for-a-best-friend",
    group: "tone",
    title: "Touching Birthday Wishes for a Best Friend",
    intro:
      "Go deeper than casual banter with touching birthday messages for a best friend that express real gratitude for their presence.",
    wishes: [
      "You have stood beside me through seasons I never could have navigated alone. I am forever grateful for your heart.",
      "No matter how much time passes or how life shifts, having you as my best friend remains one of my truest blessings.",
      "Thank you for loving me on my messy days and celebrating my small wins like they were massive victories.",
      "I hope this year gives back to you even a fraction of the comfort and loyalty you give to me.",
      "Life feels safer, kinder, and infinitely more meaningful because you are in it. Have a beautiful celebration.",
      "When I count the things that actually matter in life, our friendship is always near the very top.",
      "May you never doubt how valued, respected, and deeply loved you are—today and every single day.",
      "Here is to growing older, wiser, and still calling each other first when anything big happens.",
    ],
  },
  {
    id: "wonderful-birthday-wishes",
    group: "tone",
    title: "Wonderful Birthday Wishes",
    intro:
      "Brighten anyone's morning with uplifting and wonderful birthday messages designed to spread instant optimism.",
    wishes: [
      "Wishing you a truly wonderful celebration filled with sunshine, laughter, and sweet surprises!",
      "May the year ahead unfold with wonderful opportunities, kind people, and peaceful evenings.",
      "Hope today is overflowing with good energy, great food, and moments you will treasure.",
      "Sending wonderful wishes for strong health, creative sparks, and endless reasons to smile.",
      "May every month of your new year bring a fresh reason to feel grateful and inspired.",
      "Wishing you a wonderful day from start to finish—you deserve nothing less!",
      "Here is to a bright horizon, warm friendships, and a wonderfully fulfilling year ahead.",
      "May your celebration sparkle with joy and set the tone for twelve amazing months.",
    ],
  },
  {
    id: "best-birthday-wishes",
    group: "tone",
    title: "Best Birthday Wishes",
    intro:
      "Looking for the best birthday messages that work anywhere? These versatile, heartfelt lines never miss the mark.",
    wishes: [
      "Wishing you the very best of health, peace, and success as you step into a brand-new year of life!",
      "May today bring you closer to the people you love and the dreams you have been building.",
      "Here is to leaving old worries behind and welcoming a year packed with fresh joy and momentum.",
      "You have grown so much and handled so much with grace—may this next chapter be your best one yet.",
      "Sending you the warmest wishes for laughter that hurts your cheeks and peace that steadies your heart.",
      "May every door meant for you open effortlessly in the coming twelve months. Celebrate well!",
      "Wishing you a day of pure delight and a year filled with meaningful moments.",
      "Cheers to you—may this year deliver your best memories, best health, and best days so far.",
    ],
  },
  {
    id: "funny-birthday-wishes",
    group: "tone",
    title: "Funny Birthday Wishes",
    intro:
      "Bring a real laugh with funny birthday messages that poke gentle fun at getting older without crossing the line.",
    wishes: [
      "Congratulations on surviving another year without needing a manual! Celebrate before your knees start predicting the weather.",
      "You are not getting older—you are just increasing in vintage value and selective hearing.",
      "May your cake be sweet, your gifts be returnable, and your back stay pain-free all year!",
      "At your age, blowing out all those candles might count as your cardio for the week.",
      "Forget the past, you cannot change it. Forget the future, you cannot predict it. Forget the present—I did not get you one!",
      "Cheers to being young enough to still make questionable choices and old enough to blame them on a long week.",
      "May your social battery last at least through dessert tonight. Enjoy your celebration!",
      "Another year wiser? Let us not exaggerate—another year funnier is plenty good enough.",
    ],
  },
  {
    id: "birthday-wishes-quotes",
    group: "tone",
    title: "Birthday Wishes Quotes",
    intro:
      "Original birthday quotes and inspirational birthday lines written like keepsake notes for a journal, toast, or caption.",
    wishes: [
      "Count your life by smiles, not tears; count your age by friends, not years.",
      "Every year is a blank page—write a story this time that makes you proud to read aloud.",
      "The best years are not behind you; they are waiting in every quiet morning you have yet to meet.",
      "Grow old with curiosity, laugh with abandon, and hold closely to the people who feel like home.",
      "A birthday is not a reminder of time passing, but a celebration of how much light you have added to the world.",
      "May your roots stay deep, your spirit stay light, and your joy outlast every passing season.",
      "Here is to becoming more of who you were always meant to be—fearless, gentle, and alive.",
      "Measure your year not by what you rushed through, but by the moments that made you pause and smile.",
    ],
  },
  {
    id: "birthday-wishes-for-me",
    group: "tone",
    title: "Birthday Wishes for Me",
    intro:
      "Celebrating your own milestone? Use these self-love birthday messages for me as social captions or personal affirmations.",
    wishes: [
      "Grateful for another year of growth, hard-won lessons, and the peace I have built for myself. Cheers to me!",
      "Stepping into a new age with clearer boundaries, softer mornings, and bigger dreams than ever.",
      "Thank you to everyone who walked with me this past year—here is to an even brighter chapter ahead!",
      "Celebrating myself today: proud of how far I have come and excited for where I am going.",
      "Another trip around the sun complete—wishing myself steady health, bold joy, and zero regrets.",
      "Today I am choosing rest, gratitude, and unapologetic excitement for my own future.",
      "May this new year bring me gentle days, loyal company, and dreams turned into reality.",
      "Leveling up today—thankful for every scar that taught me and every smile that stayed.",
    ],
  },
  {
    id: "christian-birthday-wishes",
    group: "tone",
    title: "Christian Birthday Wishes",
    intro:
      "Encourage someone's faith with uplifting Christian birthday messages rooted in grace, gratitude, and God's guidance.",
    wishes: [
      "May God's grace guide every step of your new year and fill your heart with lasting peace.",
      "Thanking God today for the gift of your life and the kindness you share with everyone around you.",
      "May the Lord bless you with strength for each challenge, wisdom for every choice, and joy in His presence.",
      "Wishing you a faith-filled celebration and a year overflowing with God's favor and protection.",
      "May you feel God's steady love surrounding you today and carrying you through every season ahead.",
      "Praying that this next year deepens your faith, widens your joy, and prospers the work of your hands.",
      "What a blessing it is to walk beside someone who reflects Christ's warmth so naturally. Enjoy your day!",
      "May His peace guard your heart and His joy be your strength all year long.",
    ],
  },
  {
    id: "birthday-wishes-and-blessings",
    group: "tone",
    title: "Birthday Wishes and Blessings",
    intro:
      "Combine warm celebration with spiritual peace using these thoughtful birthday messages and blessings for any loved one.",
    wishes: [
      "May blessings of health, harmony, and abundance follow you into every room you enter this year.",
      "Wishing you a blessed celebration surrounded by love, laughter, and the quiet comfort of peace.",
      "May your home stay warm, your table stay full, and your spirit stay hopeful through every month ahead.",
      "Sending heartfelt blessings for clarity in your decisions, joy in your work, and rest in your evenings.",
      "May every kindness you have planted in others bloom back into your own life this year.",
      "Wishing you protection on every journey and grace for every new beginning.",
      "May this new age bring gentle mornings, answered prayers, and unexpected moments of grace.",
      "Blessed to celebrate another year of your life—may goodness and mercy stay close to you always.",
    ],
  },
  {
    id: "birthday-wishes-and-blessings-for-a-friend",
    group: "tone",
    title: "Birthday Wishes and Blessings for a Friend",
    intro:
      "Send meaningful birthday messages and blessings for a friend when you want to wrap friendship in sincere prayerful hope. You can also explore dedicated blessings on our prayer collection.",
    linkToPrayer: true,
    wishes: [
      "May God bless our friendship with many more years of laughter, honesty, and shared grace.",
      "Wishing a dear friend a year crowned with good health, peaceful sleep, and answered prayers.",
      "Thankful for the blessing of your friendship—may favor and joy meet you at every turn this year.",
      "May your heart stay light, your burdens stay few, and your path be lit with clear purpose.",
      "Sending warm birthday blessings for strength in tough weeks and abundant gratitude in bright ones.",
      "May this new chapter bring you supportive people, calm mornings, and lasting fulfillment.",
      "Praying that every good seed you have sown returns to you as a harvest of joy this year, my friend.",
      "May you walk into this new year feeling deeply blessed, valued, and protected.",
    ],
  },
  {
    id: "birthday-wishes-bible-verses",
    group: "tone",
    title: "Birthday Wishes Bible Verses",
    intro:
      "Pair your message with timeless scripture using these comforting birthday messages Bible verses for cards, texts, and family notes.",
    wishes: [
      "\"The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you.\" — Numbers 6:24-25",
      "\"This is the day that the Lord has made; let us rejoice and be glad in it.\" — Psalm 118:24",
      "\"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.\" — Jeremiah 29:11",
      "\"Every good and perfect gift is from above, coming down from the Father of the heavenly lights.\" — James 1:17",
      "\"May he give you the desire of your heart and make all your plans succeed.\" — Psalm 20:4",
      "\"The Lord will keep you from all harm—he will watch over your life.\" — Psalm 121:7",
      "\"Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.\" — Joshua 1:9",
      "\"Delight yourself in the Lord, and he will give you the desires of your heart.\" — Psalm 37:4",
    ],
  },

  // === SCENARIO GROUP (5) ===
  {
    id: "birthday-wishes-at-work",
    group: "scenario",
    title: "Birthday Wishes at Work",
    intro:
      "Appropriate, friendly, and quick—these birthday messages at work fit team Slack channels, group emails, and office chats.",
    wishes: [
      "Wishing you a great celebration today and a productive, stress-free year ahead!",
      "So glad to have you on the team—hope you enjoy some well-earned cake and relaxation tonight.",
      "Cheers to another year of great collaboration! May your day be light on meetings and heavy on fun.",
      "Wishing you continued growth, exciting wins, and plenty of smiles both at work and at home.",
      "Hope your special day brings you great food, good company, and zero urgent pings!",
      "Thank you for always bringing professionalism and kindness to our team. Have a wonderful celebration!",
      "May this new year bring you rewarding projects and a great work-life balance.",
      "Here is to celebrating you today—enjoy your evening off the clock!",
    ],
  },
  {
    id: "birthday-wishes-during-difficult-times",
    group: "scenario",
    title: "Birthday Wishes During Difficult Times",
    intro:
      "When someone is going through illness, burnout, or hardship, gentle birthday messages during difficult times offer comfort without toxic positivity.",
    wishes: [
      "I know this season has been heavy, so today I am simply wishing you gentle moments, comfort, and rest.",
      "You do not have to force a big smile today—just know you are deeply loved and never walking alone.",
      "Wishing you quiet strength for today and brighter, lighter mornings waiting just ahead.",
      "Even in a hard chapter, your life is worth celebrating. Sending you warmth, patience, and steady support.",
      "May today bring you one small pocket of peace, a warm meal, and the reminder that better days are coming.",
      "Thinking of you with so much care today. Take things one breath at a time—I am right here beside you.",
      "You have shown more courage this year than most people ever see. Wishing you healing and gentle rest.",
      "No pressure to celebrate big—just sending a quiet hug and hopes for comfort in the year ahead.",
    ],
  },
  {
    id: "birthday-wishes-after-loss-of-a-loved-one",
    group: "scenario",
    title: "Birthday Wishes After Loss of a Loved One",
    intro:
      "Navigating a first celebration after grief takes tenderness—these birthday messages after loss of a loved one honor both sorrow and love.",
    wishes: [
      "I know today feels bittersweet without them here. Holding you extra close in my thoughts and wishing you gentle comfort.",
      "May you feel surrounded by love today and comforted by the sweetest memories you hold in your heart.",
      "There is no right way to spend today—whether you want quiet reflection or company, I am here for you.",
      "Wishing you peace on a tender day, and honoring the love that will always stay part of your story.",
      "Sending you warmth, grace, and room to feel everything today brings without any pressure.",
      "Even through grief, your life matters deeply to everyone around you. Thinking of you with love today.",
      "May gentle moments find you today, and may the year ahead bring soft healing step by step.",
      "Holding space for your heart today—wishing you strength, comfort, and quiet peace.",
    ],
  },
  {
    id: "birthday-wishes-for-whatsapp",
    group: "scenario",
    title: "Birthday Wishes for WhatsApp",
    intro:
      "Formatted to look crisp in chat bubbles—send these birthday messages for WhatsApp with a single tap.",
    wishes: [
      "🎉 Wishing you a super joyful celebration today! May your year ahead be packed with good health, laughs, and big wins.",
      "🥳 Another year brighter! Hope your phone blows up with love today and your cake tastes amazing.",
      "✨ Sending virtual hugs from afar—have the happiest celebration and an unforgettable year ahead!",
      "🎂 Quick text to say how grateful I am for you! Enjoy every single minute of your special day.",
      "🥂 Cheers to you today! Wishing you peace, adventure, and zero stress for the next 365 days.",
      "💛 Thinking of you on your big day—may good news and happy moments follow you all year!",
      "🎈 Hope today brings you your favorite people, your favorite food, and plenty of reasons to smile.",
      "🌟 Leveling up in style! Wishing you an awesome day and a phenomenal year to come.",
    ],
  },
  {
    id: "birthday-wishes-for-another-year-around-the-sun",
    group: "scenario",
    title: "Birthday Wishes for Another Year Around the Sun",
    intro:
      "Poetic and modern—these birthday messages for another year around the sun fit captions, toasts, and milestone reflections.",
    wishes: [
      "Cheers to another trip around the sun—may this orbit bring you warmer light and calmer skies!",
      "Celebrating another year around the sun with gratitude for the paths you walked and excitement for what comes next.",
      "May your next lap around the sun be full of curiosity, bold laughter, and people who cherish you.",
      "Here is to 365 fresh sunrises, new adventures, and growing into an even happier version of yourself.",
      "Another year around the sun, and you keep shining brighter every single orbit. Enjoy your celebration!",
      "Wishing you a golden new orbit filled with health, creativity, and peaceful nights.",
      "As you begin another trip around the sun, may you leave heavy worries behind and carry only what sparks joy.",
      "Cheers to the sun, the stars, and another unforgettable year of you being in this world!",
    ],
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What is the best message for a birthday?",
    answer:
      "The best birthday message is short, warm, and personal—name the person and one thing you genuinely love about them. Adding a shared memory or specific hope for their year ahead turns an ordinary line into a keepsake they will actually remember.",
  },
  {
    question: "How do you write a simple birthday wish?",
    answer:
      "Follow three quick steps: open with a warm wish for their celebration, mention one bright thing about who they are, and end with a hopeful wish for the coming year. For example: 'So grateful for your kindness—wishing you calm mornings, good health, and joy all year!'",
  },
  {
    question: "What is the nicest thing to say to someone on their birthday?",
    answer:
      "Tell them how their presence makes your life better, because feeling seen matters more than poetic phrasing. Try lines like 'Life feels lighter when you are around,' 'I am always proud of how hard you work,' or 'Thank you for always showing up with warmth.'",
  },
  {
    question: "What to say to make someone feel special on their birthday?",
    answer:
      "Combine one specific memory with one genuine compliment so your note feels written for them alone. Say things like 'I still laugh about our road trip,' 'You bring calm to every room,' or 'May this year reward your generosity tenfold.'",
  },
  {
    question: "How do you send a meaningful birthday prayer to someone?",
    answer:
      "Keep a birthday prayer focused on gratitude for their life, strength for the months ahead, and lasting peace in their heart. If you want ready-to-share blessings for family and friends, browse our full collection of",
    linkToPrayer: true,
  },
  {
    question: "When should you use short birthday wishes instead of long messages?",
    answer:
      "Use short birthday wishes for quick WhatsApp texts, team Slack channels, gift tags, and social media captions where clarity beats length. A punchy one-liner feels natural, reads instantly on mobile screens, and still delivers genuine warmth.",
  },
];

