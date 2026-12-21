export interface PrayerCategory {
  id: string;
  title: string;
  intro: string;
  prayers: string[];
}

export interface PrayerFaq {
  question: string;
  answer: string;
}

export const PRAYER_CATEGORIES: PrayerCategory[] = [
  {
    id: "birthday-prayer-for-a-friend",
    title: "Birthday Prayer for a Friend",
    intro:
      "Lift up someone you cherish with this sincere prayer asking for peace, health, and steady joy.",
    prayers: [
      "Lord, thank You for the gift of my friend's life. Bless their new year with clear direction, restful sleep, and quiet joy in every season.",
      "Father, surround my friend with loyal people, open doors of honest opportunity, and guard their heart with lasting peace today and always.",
      "Heavenly Father, reward every kindness my friend has shown others. Pour fresh strength, good health, and deep contentment over their coming twelve months.",
      "God, guide my friend's steps in the year ahead—steady them when days feel heavy and multiply their gratitude when blessings arrive.",
      "Lord, may my friend walk into this new age knowing how deeply they are valued by You and cherished by everyone who knows them.",
    ],
  },
  {
    id: "birthday-prayer-for-a-daughter",
    title: "Birthday Prayer for a Daughter",
    intro:
      "Cover her steps in grace with this loving blessing seeking wisdom, courage, and protection.",
    prayers: [
      "Lord, thank You for entrusting us with our daughter. Shield her path, strengthen her confidence, and fill her year with joyful purpose.",
      "Father, bless our daughter with discerning wisdom, genuine friendships, and a spirit that stays kind and courageous wherever she goes.",
      "God, watch over every dream our daughter carries in her heart. Guide her choices and keep her safe under Your gentle care.",
      "Heavenly Father, grant our daughter peace that outlasts stress, health that sustains her energy, and laughter that fills her days.",
      "Lord, remind our daughter today how wonderfully made she is, and let Your favor rest upon everything she puts her hands to.",
    ],
  },
  {
    id: "birthday-prayer-for-a-son",
    title: "Birthday Prayer for a Son",
    intro:
      "Speak strength and integrity over his future with these heartfelt blessings for your son.",
    prayers: [
      "Lord, thank You for the blessing of our son. Grant him steady courage, clear focus, and a heart anchored in kindness and truth.",
      "Father, protect our son in every journey this year, prosper his honest work, and surround him with wise, encouraging mentors.",
      "God, give our son patience when things move slowly, humility when success comes, and peace in every quiet evening.",
      "Heavenly Father, bless our son with strong health, resilient faith, and friendships that sharpen and uplift him all year long.",
      "Lord, guide our son's footsteps into the purpose You prepared for him, and let him always feel our love and Your grace.",
    ],
  },
  {
    id: "birthday-prayer-for-a-wife",
    title: "Birthday Prayer for a Wife",
    intro:
      "Honor your life partner with a tender blessing asking for rest, joy, and abundant grace.",
    prayers: [
      "Lord, thank You for my wonderful wife and the warmth she brings to our home. Bless her with deep rest, radiant health, and joy.",
      "Father, pour back into my wife all the patience, care, and love she gives so freely. Let this new year be gentle and deeply fulfilling for her.",
      "God, protect my wife's heart from worry, refresh her spirit daily, and fulfill the quiet hopes she holds close.",
      "Heavenly Father, thank You for walking beside us in marriage. Grant my wife laughter, peace, and every good blessing this year.",
      "Lord, let my wife feel treasured today and carried by Your faithful grace through every single month ahead.",
    ],
  },
  {
    id: "birthday-prayer-for-a-husband",
    title: "Birthday Prayer for a Husband",
    intro:
      "When you want a sincere prayer for my husband on his birthday, speak strength, wisdom, and peace over his year ahead.",
    prayers: [
      "Lord, thank You for my husband's steady love and hard work. Bless his new year with good health, wisdom, and well-earned peace.",
      "Father, strengthen my husband's hands in his daily work, calm his mind in busy seasons, and keep joy alive in our home.",
      "God, protect my husband wherever he travels, guide every big decision he faces, and reward his quiet generosity.",
      "Heavenly Father, grant my husband restorative rest, faithful friendships, and moments of pure pride and gratitude this year.",
      "Lord, walk closely with my husband through every challenge and celebration in the twelve months ahead.",
    ],
  },
  {
    id: "birthday-prayer-for-a-mother",
    title: "Birthday Prayer for a Mother",
    intro:
      "Give thanks for her lifelong care with this grateful prayer for your mother.",
    prayers: [
      "Lord, thank You for my mother's sacrifices, prayers, and steady love. Bless her with strong health, comfort, and peaceful days.",
      "Father, surround my mother with joy today and let her feel the harvest of every seed of kindness she has planted in our family.",
      "God, refresh my mother's body and spirit, lift any quiet burdens she carries, and fill her home with warmth and laughter.",
      "Heavenly Father, grant my mother many more bright years of grace, clear strength, and sweet moments with everyone who loves her.",
      "Lord, repay my mother's tenderness tenfold and keep her wrapped in Your gentle protection all year long.",
    ],
  },
  {
    id: "birthday-prayer-for-a-father",
    title: "Birthday Prayer for a Father",
    intro:
      "Ask for health, peace, and joy with this respectful blessing for your father.",
    prayers: [
      "Lord, thank You for my father's wisdom, patience, and steady provision. Bless his new year with strong health and deep peace.",
      "Father, grant my dad restful days, joyful family gatherings, and the quiet satisfaction of knowing how deeply he is appreciated.",
      "God, watch over my father's steps, renew his energy each morning, and keep his spirit light and hopeful.",
      "Heavenly Father, reward my dad's quiet faithfulness with laughter, comfort, and abundant grace in the year ahead.",
      "Lord, hold my father close today and bless every new chapter waiting for him.",
    ],
  },
  {
    id: "short-birthday-prayers",
    title: "Short Birthday Prayers",
    intro:
      "Share quick, heartfelt blessings with these short birthday prayers made for texts, toasts, and family notes.",
    prayers: [
      "May God bless your new year with steady peace, strong health, and unexpected joy.",
      "Lord, thank You for this precious life—guide their steps and guard their heart all year.",
      "Praying that God's grace lights up every morning and calms every evening of your new age.",
      "May the Lord prosper your work, protect your home, and fill your days with quiet gratitude.",
      "Wishing you a year wrapped in God's favor, answered prayers, and lasting peace.",
    ],
  },
  {
    id: "birthday-prayer-for-someone-far-away",
    title: "Birthday Prayer for Someone Far Away",
    intro:
      "Bridge the miles with a comforting birthday prayer for someone far away when you cannot celebrate in person.",
    prayers: [
      "Lord, even though miles separate us today, please wrap my loved one in Your nearness, comfort, and joyful celebration.",
      "Father, watch over them in a faraway city—provide kind community, safe travels, and peace that feels like home.",
      "God, let them feel every ounce of love and prayer crossing the distance toward them on their special day.",
      "Heavenly Father, strengthen their heart when homesickness visits, and bless the path You have placed beneath their feet.",
      "Lord, keep them healthy, hopeful, and protected until the day we get to celebrate together in person again.",
    ],
  },
  {
    id: "prayer-for-the-birthday-celebrant",
    title: "Prayer for the Birthday Celebrant",
    intro:
      "Lift up the guest of honor with a warm prayer for the birthday celebrant during a toast, church gathering, or family dinner.",
    prayers: [
      "Lord, thank You for the life of our birthday celebrant today. Crown their new year with strong health, steady joy, and clear purpose.",
      "Father, bless the celebrant as they step into a brand-new age—guide every decision, protect their home, and surround them with true friends.",
      "God, we celebrate Your faithfulness in the life of today's celebrant. Pour peace over their heart and fresh energy over their work.",
      "Heavenly Father, grant the birthday celebrant restful nights, bright mornings, and abundant grace for every chapter ahead.",
      "Lord, thank You for every year You have carried our celebrant—may this next year overflow with answered prayers and quiet gratitude.",
    ],
  },
  {
    id: "birthday-prayer-wishes-for-a-friend",
    title: "Birthday Prayer Wishes for a Friend",
    intro:
      "Send thoughtful birthday prayer wishes for a friend that blend warm celebration with sincere faith and encouragement.",
    prayers: [
      "Wishing you a joyful celebration and praying that God's peace, favor, and kindness follow you into every room this year, my friend.",
      "Happy birthday! Praying that the Lord strengthens your heart, blesses your work, and surrounds you with loyal friendship all year long.",
      "May God answer the quiet prayers you carry and turn this new year into your brightest season yet, dear friend.",
      "Sending warm birthday prayer wishes for strong health, calm mornings, and unexpected blessings at every turn.",
      "Thankful to walk through life with a friend like you—may the Lord guard your steps and multiply your joy today and always.",
    ],
  },
];

export const PRAYER_FAQS: PrayerFaq[] = [
  {
    question: "What is a good birthday prayer?",
    answer:
      "A good birthday prayer begins with gratitude for the person's life and asks for peace, health, and wisdom in their coming year. Keep the wording natural and sincere—two or three honest sentences spoken from the heart carry far more warmth than formal language.",
  },
  {
    question: "How do you pray for someone on their birthday?",
    answer:
      "Thank God for one specific quality you admire in them, ask for protection over their health and relationships, and pray for clarity in whatever season they are entering. You can whisper it in private or write it inside a short text message.",
  },
  {
    question: "What is a short birthday blessing?",
    answer:
      "A short birthday blessing is a one- or two-sentence prayer wishing someone God's peace, favor, and joy—such as 'May the Lord bless your new year with steady health, gentle mornings, and lasting peace.' It fits neatly in WhatsApp messages and gift tags.",
  },
  {
    question: "What is a birthday prayer for a friend?",
    answer:
      "A birthday prayer for a friend thanks God for their loyalty and asks that their kindness return to them multiplied through health, peace, and joyful milestones. Pair it with warm everyday wishes from our main collection on the home page.",
  },
];

