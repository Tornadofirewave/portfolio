export const disciplines = [
  "Art",
  "UI/UX",
  "Design",
  "Programming",
  "Narrative",
  "Production",
] as const;

export type Discipline = (typeof disciplines)[number];

type ArticleListItem = string | { label: string; text: string };

export type ArticleSection = {
  heading: string;
  videoId?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  passages: readonly (string | readonly ArticleListItem[] | { subheading: string })[];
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
  featured?: boolean;
  description: string;
  thumbnail: string;
  tags: readonly Discipline[];
  award?: string;
  collaborators?: readonly string[];
  intro?: readonly string[];
  quote?: ArticleQuote;
  sections?: readonly ArticleSection[];
};

const articles: readonly PortfolioArticle[] = [
  {
    id: "flamebound",
    product: "Flamebound",
    title: "Building Flamebound’s Parry Mechanic",
    date: "2026-11-26",
    featured: true,
    description:
      "Flamebound’s parry mechanic started with a question. While I was watching a friend play Expedition 33, he told me the parry felt unsatisfying. So, I asked myself why? Could I make it feel even better?",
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
          "Each of the three party members got their own parry key. Players now had to read who was being attacked as well as when to press the key. This made them more identifiable, not only as characters, but as game mechanics.",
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
    product: "You're Gonna Be Famous",
    title: "Building a Baseball Minigame in Godot",
    date: "2026-11-26",
    description:
      "Having spent most of my game development experience working in Unity, You're Gonna Be Famous presented me with a new challenge: developing a physics-based baseball minigame in Godot and integrating it into an existing turn-based combat system.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792389896341-9fd90646-993c-4e06-9a74-0412dff8eff1.png",
    tags: ["Design", "Programming"],
    sections: [
      {
        heading: "Learning a New Engine",
        passages: [
          "This was my first project using Godot. I familiarized myself with its node-based architecture, scene composition, and physics systems by drawing parallels to my experience with Unity.",
          "Rather than learning game development from scratch, I learned how to translate my existing programming knowledge into a different engine while working within an established codebase.",
        ],
      },
      {
        heading: "Making Every Hit Count",
        image: {
          src: "https://www.image2url.com/r2/default/images/1792391240532-36937af7-4886-40dd-a8e5-ec413126731c.png",
          alt: "Baseball minigame prototype with a pitcher facing a batter.",
          width: 1919,
          height: 1079,
        },
        passages: [
          "The minigame began with a simple premise: swing the bat at the right moment.",
          "I developed a timing-based scoring system where the accuracy of the player's swing determines the quality of their hit. The closer the player gets to the ideal timing window, the better the outcome: Bunt, Single, Double, Triple, or Home Run.",
          "Rather than making batting a binary success-or-failure interaction, this system rewards precision and gives players room to develop mastery.",
        ],
      },
      {
        heading: "Keeping Players on Their Toes",
        passages: [
          "Once players understand the timing of a pitch, batting risks becoming predictable. To address this, I implemented four randomized pitch behaviors:",
          [
            { label: "Normal", text: "A straightforward pitch that establishes the player's timing expectations." },
            { label: "Changeup", text: "A variation in speed that disrupts the player's established rhythm." },
            { label: "Curveball", text: "A curved trajectory that challenges the player's ability to anticipate the ball's arrival." },
            { label: "Snakeball", text: "An oscillating trajectory that makes the ball's movement more difficult to anticipate." },
          ],
          "These variations encourage players to actively read the incoming ball rather than memorize a fixed timing window, creating variety without introducing additional controls.",
        ],
      },
      {
        heading: "Bringing It All Together",
        passages: [
          "The completed minigame combines physics-based movement, timing-based scoring, and randomized pitch behaviors within the game's existing turn-based combat system.",
          "Beyond developing the mechanic itself, this project taught me how to transfer my technical knowledge between engines and contribute gameplay systems within an unfamiliar development environment.",
        ],
      },
    ],
  },
  {
    id: "blink-paralysis",
    product: "Blink Paralysis",
    title: "Building a Horror Game in 48 Hours",
    date: "2026-01-26",
    description:
      "Our team of six had 48 hours to turn the jam theme “Don’t Blink” into a genuinely unsettling horror experience.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792390032214-bedbd6cc-3f39-42cb-976c-1fa72f0a4716.png",
    tags: ["Production", "Programming", "Design", "UI/UX", "Art"],
    award: "2nd Place / 36 Entries · Best Presentation Award",
    intro: [
      "As the lead developer of Blink Paralysis, I oversaw the project from conceptualization to submission, taking ownership of production, programming, game design, UI/UX, and the game's audiovisual direction.",
    ],
    sections: [
      {
        heading: "Designing Fear Through Observation",
        videoId: "ytM-0acojOQ",
        passages: [
          "Drawing inspiration from Five Nights at Freddy’s and anomaly-based horror games, I designed a gameplay loop around two distinct phases:",
          [
            { label: "Observation", text: "Players monitor their surroundings, identifying unusual visual and auditory occurrences." },
            { label: "Identification", text: "Players recall and report the anomalies they experienced." },
          ],
          "Rather than relying exclusively on jumpscares, I wanted to create tension through uncertainty, encouraging players to question whether something had actually changed or whether their minds were playing tricks on them.",
          "To keep subsequent rounds engaging, I designed a randomized difficulty progression system. As players advance, the range of possible anomaly counts increases, gradually raising the challenge while keeping each round unpredictable.",
        ],
      },
      {
        heading: "Turning Five Minutes Into a Few Clicks",
        passages: [
          "With only 48 hours to develop the game, every minute mattered.",
          "Initially, implementing an individual anomaly took approximately five minutes. Recognizing that this process would become a production bottleneck as our content library expanded, I developed custom tooling that reduced anomaly implementation to just a few clicks.",
          "This allowed us to spend less time on repetitive implementation and more time creating content, refining gameplay, and polishing the experience.",
        ],
      },
      {
        heading: "Designing an Interface for Horror",
        passages: [
          "As the sole UI/UX designer and engineer, I designed and implemented the game's interfaces across both gameplay phases.",
          "The challenge was balancing usability with atmosphere. Players needed to understand how to observe and report anomalies without the interface detracting from the tension of the experience.",
        ],
      },
      {
        heading: "Establishing a Cohesive Creative Direction",
        passages: [
          "I directed both the art and audio teams to establish a consistent horror atmosphere.",
          "Visual and auditory anomalies were equally important to the gameplay experience, meaning art and sound served not only an aesthetic purpose but a mechanical one. I worked with both teams to ensure their contributions supported the game's atmosphere and core gameplay loop.",
        ],
      },
      {
        heading: "Leading Six Developers in 48 Hours",
        passages: [
          "Alongside my development responsibilities, I organized the team's production schedule, coordinated communication across disciplines, and served as the central point of contact throughout the jam.",
          "My priority was ensuring that programming, art, audio, and design developed toward the same vision while maintaining a scope we could realistically deliver within two days.",
        ],
      },
      {
        heading: "The Results",
        passages: [
          "After 48 hours of development, Blink Paralysis placed **2nd among 36 entries** and received the **Best Presentation Award**.",
          "The experience reinforced the importance of production-aware design: sometimes, the most valuable thing a developer can build isn't another feature, but a system that enables the entire team to work more effectively.",
        ],
      },
    ],
  },
  {
    id: "undertale-talk-show",
    product: "University of California, Irvine",
    title: "Turning Unity Into a Stage: Undertale Talk Show",
    date: "2025-11-09",
    description:
      "For a Games & Society course at UCI, we were tasked with creating a short interview exploring three different interpretations of Undertale's narrative through a creative medium of our choice.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1795912302324-7b0b91c3-e0ab-4cc1-86af-e097afa5d6e1.png",
    tags: ["Programming", "Design", "Narrative"],
    collaborators: ["Lawrence Le", "David Smith"],
    intro: [
      "Rather than producing a conventional video, we decided to recreate Undertale's visual presentation within Unity, turning our narrative analysis into an animated, in-universe talk show.",
    ],
    sections: [
      {
        heading: "Three Perspectives, One Story",
        passages: [
          "Hosted by Mettaton, the talk show explores the meaning of Undertale through three characters, each presenting a different interpretation informed by their relationship with the game's protagonist.",
          [
            {
              label: "Toriel | The Impact of Our Actions",
              text: "How individual choices influence the lives of those around us, explored through characters as narrative devices.",
            },
            {
              label: "Asriel | The Indulgence of Curiosity",
              text: "How the desire to experience every possibility can prevent us from appreciating what we already have, explored through subjectification and emergent narratives.",
            },
            {
              label: "Sans | Learning to Let Go",
              text: "How clinging to past decisions prevents personal growth, explored through dialogue and emergent narratives.",
            },
          ],
          "The show concludes with a perfectly tied audience poll, causing Mettaton to malfunction. The joke reinforces our central argument: different interpretations of a story can coexist without invalidating one another.",
        ],
      },
      {
        heading: "Building a Cutscene System From Scratch",
        passages: [
          "Rather than hardcoding the entire presentation, I developed a custom, ScriptableObject-driven cutscene system in Unity.",
          "By authoring a sequence of ScriptableObjects, I could direct scenes through a collection of reusable actions:",
          [
            "Trigger character and object animations.",
            "Play looping animations.",
            "Enable and disable scene objects.",
            "Trigger dialogue events.",
            "Present dialogue through custom dialogue boxes that recreate Undertale's visual styling.",
          ],
          "This separated the content of each cutscene from the underlying systems responsible for executing it, allowing me to author different sequences without rewriting their core functionality.",
        ],
      },
      {
        heading: "Engineering for Creative Freedom",
        passages: [
          "With a script involving multiple characters, scene transitions, comedic interruptions, and animated sequences, I wanted to spend more time directing the presentation and less time programming individual moments.",
          "The cutscene system allowed me to approach the project more like a director, assembling reusable actions to control the timing, staging, dialogue, and animation of each scene.",
          "Although originally developed for a five-minute academic presentation, the system was designed with reusability in mind, making it applicable to future narrative-driven projects.",
        ],
      },
      {
        heading: "The Final Presentation",
        videoId: "VEZruhav1VI",
        passages: [
          "The project brought together narrative analysis, comedic writing, animation, and technical implementation to explore Undertale through a presentation that reflected the game's own personality.",
          "It was an opportunity to apply my programming experience beyond traditional gameplay development and explore how technical systems can empower storytelling.",
          "*Original Undertale characters and art assets credited to Toby Fox. Created as an academic project for GDIM 41: Games & Society at UCI.*",
        ],
      },
    ],
  },
];

export const sortedArticles = [...articles].sort((a, b) => {
  if (Boolean(a.featured) !== Boolean(b.featured)) {
    return a.featured ? -1 : 1;
  }

  return b.date.localeCompare(a.date);
});
