export const disciplines = [
  "Art",
  "UI/UX",
  "Design",
  "Programming",
  "Narrative",
  "Production",
] as const;

export type Discipline = (typeof disciplines)[number];

export type ArticleSection = {
  heading: string;
  videoId?: string;
  passages: readonly (string | readonly string[])[];
};

type ArticleQuote = {
  text: string;
  speaker: string;
  source: string;
};

export type PortfolioArticle = {
  id: string;
  product: string;
  title: string;
  date: string;
  description: string;
  thumbnail: string;
  tags: readonly Discipline[];
  quote?: ArticleQuote;
  sections?: readonly ArticleSection[];
};

const articles: readonly PortfolioArticle[] = [
  {
    id: "flamebound",
    product: "Flamebound",
    title: "Building Flamebound’s Parry Mechanic",
    date: "2026-11-26",
    description:
      "Flamebound began with the parrying mechanic from Expedition 33. As a big fan of the series, I wanted to watch my friend play through it. However, during his playthrough, he expressed dissatisfaction with the parrying mechanic. So, I gave myself the task to figure out why, and to try to make something even better!",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792389770042-0967b1d9-4f28-4169-b49a-f28c1fff9f05.png",
    tags: ["Design", "Programming", "UI/UX"],
    quote: {
      text: "Parry it!",
      speaker: "Maelle (Alicia) Dessendre",
      source: "Expedition 33",
    },
    sections: [
      {
        heading: "Early Stages",
        videoId: "RUonvoHhEhk",
        passages: [
          "Parrying began with two basic concepts:",
          [
            "Deflect an enemy’s attack by pressing a button at the right time.",
            "Be able to counterattack after parrying all of the enemy’s attacks.",
          ],
          "In the footage, the mage flashes yellow when the player has to parry. Then, once the player parries the incoming damage, they enter a state of counterattacking. During this state, the player mashes the parry button to rapidly attack the enemy, dealing more damage the more they attack. However, to ensure game balance, the damage gained begins to fall off the more they press the button.",
          "The addition of mashing the button resolves an issue I found within my friend’s user experience. My friend felt like the reward of completing a parry in Expedition 33 was lackluster, due to the counterattack not requiring any input from the player. So, my solution was to make the player mash, to give them the sensation of catching an enemy off guard and go all in.",
        ],
      },
      {
        heading: "Middle Stages",
        videoId: "LB05QYl8paE",
        passages: [
          "Hurray, we got it working! But, I feel like I’m parrying wet noodles? How do I make this feel better? And, can I make this mechanic even better somehow…?",
          "First, I began watching videos from GDC talks and Game Maker’s Toolkit, a popular game development YouTube channel. That built my foundational understanding of the effects necessary to make actions feel impactful, and the importance that those effects translated directly to what the player actively does.",
          "Then, I began studying Expedition 33’s parry system as a case study. By simply watching and rewatching short clips with close attention to detail, I learned the various tricks they used to make parrying feel powerful and punchy, and applied the following effects to Flamebound’s parrying system:",
          [
            "Hitstop",
            "Layered SFX",
            "Chromatic Aberration",
            "Visual Distortion",
            "Particles",
          ],
          "These effects, in tandem, created the punchy and powerful sensations I envisioned for Flamebound. However, while parrying felt good now, there was an additional level of depth that emerged during this period that took Flamebound to a truly fun experience. Taking a page out of Expedition 33’s book, I also added a slow-mo effect that occurs as the player enters the counterattack phase, giving the player just a moment to register what they have to do.",
          "Each party member was assigned their own parry keybind. So, if an attack comes towards one party member, the player has to understand which party member is being attacked and press an according key. This introduces three keybinds the player must manage during the duration of parrying, and makes each party member hold physical space in the player’s mind. This made them more identifiable, not only as characters, but as game mechanics.",
          "However, this introduced new challenges. The player’s mind has to understand what attack is targeting who, so I built out a visual language that many people register in less than a second. Color. With each party member designed and glowing a distinct color during the parry window, players were able to effectively understand which character they had to parry for in an attack. To further help players understand the parry window, I added a minor tick SFX to indicate the moment the window opens, alongside having projectiles travel at a certain speed to allow the player to register the incoming attacks.",
        ],
      },
      {
        heading: "Late Stage",
        videoId: "8o6o0l4QMxE",
        passages: [
          "It’s time to POLISH.",
          "This begins with fine-tuning the earlier effects mentioned. With this being a pixel art game, and combat to have a really punchy feel, I often strayed closer to the more intensive side with effects. Chromatic aberration, hitstop, billboard particles, visual distortions, screen shake, and progressive SFX. Each parry SFX progressively pitches up to a certain point to give some rewarding feedback to the player. When parrying, the camera experiences chromatic aberration, and paired with screen shake really gives a weight to each attack. Billboard particles that angle themselves based on the direction the attack came from. Hitstop with each parry giving a moment for the impact to register. Distortions around the player to give some physical weight in the environment of the attack. And the finishing touch? Each effect scales based on how much the attack would deal to the player, heavier attacks giving higher effects than lighter ones to make enemies seem even more daunting.",
          "However, a common issue we came across before this stage was that players often forgot what they were supposed to do while entering the counterattack phase. So, I added two indicators: omni-directional billboard particles on the slow-mo counterattack activation and text that states the enemy is caught off guard. These unique indicators resolved the issue of playtesters forgetting they could counterattack after successfully parrying a full attack.",
        ],
      },
      {
        heading: "Extension: Defense Is The Best Offense",
        videoId: "3oUg5H8LhnA",
        passages: [
          "So, a coup-de-grace to the parrying mechanic. Another feature of Flamebound is the Collaboration skill, allowing party members to work together to execute a powerful attack. These attacks are irregular from normal skills. Instead of requiring the player to do a set of QTEs, I decided to make a partner skill that recalls the player’s skills of parrying. A character throws a projectile, and the projectile begins to bounce off the enemy. The player parries the object again and again, the object gaining speed, with each bounce dealing higher and higher damage. Upon bouncing enough, the projectile bounces away, marking the end of the attack. If the player misses a parry, the attack ends early.",
        ],
      },
    ],
  },
  {
    id: "glass-soldier",
    product: "You're Going To Be Famous!",
    title: "Building a Physics-Based Baseball Minigame",
    date: "2026-11-26",
    description:
      "Developed a physics-based baseball minigame inside an existing turn-based combat system, including timing-based scoring and randomized pitch behaviors.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792389896341-9fd90646-993c-4e06-9a74-0412dff8eff1.png",
    tags: ["Programming"],
  },
  {
    id: "blink-paralysis",
    product: "Blink Paralysis",
    title: "Building Blink Paralysis in 48 Hours",
    date: "2026-11-26",
    description:
      "Developed and led a team of six to create a multi-phase Five Nights at Freddy's-esque anomaly game within a 48-hour game jam, from conceptualization to finalization.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792390032214-bedbd6cc-3f39-42cb-976c-1fa72f0a4716.png",
    tags: ["Design", "Production"],
  },
];

export const articlesByDate = [...articles].sort((a, b) => b.date.localeCompare(a.date));
