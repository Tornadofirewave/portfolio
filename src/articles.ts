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
  passages: readonly (string | readonly string[] | { subheading: string })[];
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
      "Flamebound’s parry mechanic started with a question. While I was watching a friend play Expedition 33, he told me the parry felt unsatisfying. I wanted to figure out why and see if I could make the reward feel better.",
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
          "I wanted a successful parry to earn the player something to do. In the first prototype, the mage flashes yellow when it’s time to parry. Deflect every hit in the enemy’s attack and you get a chance to counter.",
          "My friend had found Expedition 33’s automatic counterattack underwhelming. In Flamebound, you mash the parry button to go all in while the enemy is off guard. Each press adds a little less damage than the last, keeping the counterattack in balance.",
        ],
      },
      {
        heading: "Middle Stages",
        videoId: "LB05QYl8paE",
        passages: [
          "Hurray, we got it working! But why did it feel like I was parrying wet noodles?",
          { subheading: "Making parries feel punchy" },
          "I watched GDC talks and Game Maker’s Toolkit, then replayed short clips from Expedition 33 to see what made each parry feel weighty. I used hitstop, layered sound effects, chromatic aberration, visual distortion, and particles to make the impact of a successful parry feel immediate.",
          "I also slowed the game down briefly at the start of the counterattack, giving players a moment to switch from defending to attacking.",
          { subheading: "Showing who needs to parry" },
          "Each of the three party members got their own parry key. Players now had to read who was being attacked as well as when to press the key.",
          "I gave each character a distinct glow color during their parry window. A quiet tick tells players when the window opens, and I tuned projectile speed to give them time to recognize the attack and react.",
        ],
      },
      {
        heading: "Late Stage",
        videoId: "8o6o0l4QMxE",
        passages: [
          "It’s time to POLISH.",
          "I scaled the parry effects with the damage the attack would have dealt, so stopping a heavy hit feels heavier than stopping a light one. The parry sound also rises in pitch with each successive deflection, up to a cap.",
          "Playtesters sometimes forgot they could counterattack after parrying a full attack. I added a burst of particles as the slowdown kicks in and a message saying the enemy is caught off guard. That made it clearer when it was time to go on the offensive.",
        ],
      },
      {
        heading: "Extension: Defense Is The Best Offense",
        videoId: "3oUg5H8LhnA",
        passages: [
          "I used parrying in a Collaboration skill, where party members team up for an attack. One character throws a projectile that ricochets off the enemy. Each time you parry it back, it moves faster and hits harder. The attack ends after enough bounces, or early if you miss a parry.",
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
