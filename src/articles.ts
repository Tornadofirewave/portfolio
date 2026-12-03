export const disciplines = [
  "Art",
  "UI/UX",
  "Design",
  "Programming",
  "Narrative",
  "Production",
] as const;

export type Discipline = (typeof disciplines)[number];

const subtagDisciplines = {
  "Game Design": "Design",
  "Level Design": "Design",
  "System Design": "Design",
  "Narrative Design": "Narrative",
} as const satisfies Record<string, Discipline>;

export type ArticleTag = Discipline | keyof typeof subtagDisciplines;

export function matchesDiscipline(tags: readonly ArticleTag[], discipline: Discipline) {
  const parents: Readonly<Partial<Record<ArticleTag, Discipline>>> = subtagDisciplines;
  return tags.some((tag) => (parents[tag] ?? tag) === discipline);
}

type ArticleListItem = string | { label: string; text: string };

type ArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ArticleTable = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type ArticleSection = {
  heading: string;
  videoId?: string;
  images?: readonly ArticleImage[];
  imageLayout?: "wide";
  passages: readonly (string | readonly ArticleListItem[] | { subheading: string } | ArticleTable)[];
};

type ArticleQuote = {
  text: string;
  speaker: string;
  source: string;
};

export type PortfolioArticle = {
  id: string;
  product: string;
  projectContext?: string;
  title: string;
  date: string;
  featured?: boolean;
  description: string;
  overview: string;
  contributions: readonly string[];
  featuredMedia: { kind: "video" | "image"; sectionIndex: number };
  thumbnail: string;
  tags: readonly ArticleTag[];
  award?: string;
  collaborators?: readonly string[];
  introLead?: string;
  intro?: readonly string[];
  quote?: ArticleQuote;
  sections: readonly ArticleSection[];
};

const articles: readonly PortfolioArticle[] = [
  {
    id: "flamebound",
    overview: "Flamebound is a character-driven RPG. Its timing-based parry system lets players turn a successful defense into an active counterattack.",
    contributions: [
      "Designed and implemented a multi-hit parry and a button-mash counterattack with diminishing damage per press.",
      "Assigned separate parry inputs to three party members and tuned glow colors, audio cues, and projectile speeds to make attacks readable.",
      "Built hitstop, layered audio, and visual effects that scale with the incoming hit, then added clearer counterattack prompts based on playtest feedback.",
      "Extended the mechanic into a Collaboration skill with a ricocheting projectile that gains speed and damage on each parry.",
    ],
    featuredMedia: { kind: "video", sectionIndex: 2 },
    product: "Flamebound",
    title: "Building Flamebound’s Parry Mechanic",
    date: "2026-11-26",
    featured: true,
    description:
      "Flamebound’s parry mechanic started with a question. While I was watching a friend play Expedition 33, he told me the parry felt unsatisfying. So, I asked myself why? Could I make a version of the mechanic that my friend enjoys?",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792389770042-0967b1d9-4f28-4169-b49a-f28c1fff9f05.png",
    tags: ["System Design", "Programming", "UI/UX"],
    quote: {
      text: "“Parry it!”",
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
          { subheading: "Making Parries Feel Punchy" },
          "I watched GDC talks and Game Maker’s Toolkit, then replayed short clips from Expedition 33 to see what made each parry feel weighty. I used hitstop, layered sound effects, chromatic aberration, visual distortion, and particles to make the impact of a successful parry feel immediate.",
          "I also slowed the game down briefly at the start of the counterattack, giving players a moment to switch from defending to attacking.",
          { subheading: "Showing Who Needs to Parry" },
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
        heading: "Extension: Defense Is the Best Offense",
        videoId: "3oUg5H8LhnA",
        passages: [
          "I used parrying in a Collaboration skill, where party members team up for an attack. One character throws a projectile that ricochets off the enemy. Each time you parry it back, it moves faster and hits harder. The attack ends after enough bounces, or early if you miss a parry.",
        ],
      },
    ],
  },
  {
    id: "glass-soldier",
    overview: "You’re Gonna Be Famous is a turn-based game with a physics-based baseball minigame built in Godot.",
    contributions: [
      "Built the batting minigame in Godot and integrated it into the existing turn-based combat system.",
      "Implemented swing timing and five hit outcomes, from bunt to home run.",
      "Programmed four randomized pitch behaviors that vary speed or trajectory.",
    ],
    featuredMedia: { kind: "image", sectionIndex: 1 },
    product: "You're Gonna Be Famous",
    title: "Building a Baseball Minigame in Godot",
    date: "2025-11-08",
    description:
      "Having spent most of my game development experience working in Unity, You're Gonna Be Famous presented me with a new challenge: developing a physics-based baseball minigame in Godot and integrating it into an existing turn-based combat system.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1792389896341-9fd90646-993c-4e06-9a74-0412dff8eff1.png",
    tags: ["System Design", "Programming"],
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
        images: [
          {
            src: "https://www.image2url.com/r2/default/images/1792391240532-36937af7-4886-40dd-a8e5-ec413126731c.png",
            alt: "Baseball minigame prototype with a pitcher facing a batter.",
            width: 1919,
            height: 1079,
          },
        ],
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
    overview: "Blink Paralysis is a horror game made by a six-person team in 48 hours. Players watch for visual and audio anomalies, then report what they noticed.",
    contributions: [
      "Led production from concept to submission, setting scope and coordinating the schedule across disciplines.",
      "Designed the observation and reporting loop and randomized difficulty progression.",
      "Built anomaly-authoring tools that reduced implementation from about five minutes to a few clicks per anomaly.",
      "Designed and implemented the interfaces for both gameplay phases and directed the art and audio teams.",
    ],
    featuredMedia: { kind: "video", sectionIndex: 0 },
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
        heading: "Designing Fear through Observation",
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
        heading: "Turning Five Minutes into a Few Clicks",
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
    overview: "An animated talk show built in Unity for a UCI Games & Society course. Three Undertale characters present different readings of the game’s story.",
    contributions: [
      "Built a ScriptableObject-driven cutscene system in Unity with reusable actions for animation, scene objects, and dialogue.",
      "Implemented custom dialogue boxes styled after Undertale.",
      "Used the system to stage the presentation and control the timing of dialogue, transitions, and animation.",
    ],
    featuredMedia: { kind: "video", sectionIndex: 3 },
    product: "University of California, Irvine",
    title: "Turning Unity into a Stage: Undertale Talk Show",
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
        heading: "Building a Cutscene System from Scratch",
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
  {
    id: "department-of-afterlife-management",
    overview: "A five-day solo game jam project about an afterlife clerk who investigates souls and decides whom to reincarnate while meeting daily quotas.",
    contributions: [
      "Designed and programmed the investigation, judgment, and quota systems, including returning souls whose lives change after reincarnation.",
      "Wrote NPC dialogue, backstories, and relationships. Created all visual assets, including characters, environments, interface elements, and branding.",
      "Designed the office as an interactive interface and implemented animations, sound cues, and pitch-varied dialogue audio.",
      "Built ScriptableObject tools in Unity to author NPC data and managed the project from prototype through submission.",
    ],
    featuredMedia: { kind: "video", sectionIndex: 0 },
    product: "D.A.M. (Department of Afterlife Management)",
    projectContext: "Jamsepticeye",
    title: "Building D.A.M. in Five Days",
    date: "2025-10-10",
    featured: true,
    description:
      "For my first-ever game jam, I challenged myself to independently develop a complete game within five days. The theme of Jamsepticeye was **\"Death is an Opportunity,\"** which led me to explore reincarnation as a second chance at life.",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1795914982874-412befdd-28ba-4664-b6d9-801a3a2140a0.png",
    tags: ["Design", "Programming", "UI/UX", "Art", "Narrative", "Production"],
    award: "Solo Developer | 5 Days | 67th Overall / 1,165 Entries",
    introLead:
      "Welcome, officer. Today begins your first day at the Department of Afterlife Management. Determine if the next few souls are worthy of reincarnation, or would be better off erased. Meet your quotas, or you may meet a similar fate.",
    intro: [
      "But what if that opportunity had to be earned? And what if someone else was responsible for deciding whether you deserved it?",
      "From this premise, D.A.M. was born | a morality-driven bureaucratic simulation inspired by Papers, Please. From programming and game design to original artwork, writing, UI/UX, and audio implementation, D.A.M. was an exercise in bringing every discipline of game development together under a single creative vision.",
    ],
    sections: [
      {
        heading: "Designing Moral Dilemmas",
        videoId: "nFKd2-BrGZ0",
        passages: [
          "Taking inspiration from Papers, Please, I designed a gameplay loop where players assume the role of an afterlife management officer, determining which souls deserve reincarnation and which should be dismissed from existence.",
          "I wanted to explore the game jam's theme from an unconventional perspective. Rather than giving the player an opportunity through death, I placed them in a position where they determine whether others deserve that opportunity.",
          "Players investigate each soul's achievements, personal history, and relationships before making their decision. However, they must also satisfy a daily quota of reincarnations and dismissals.",
          "Reincarnate too many souls with a negative influence on the world, or fail to meet the required quotas, and the player faces dismissal themselves.",
          "As the number of souls increases each day, players must balance their moral judgment against the demands of a bureaucratic system.",
        ],
      },
      {
        heading: "What Do We Do with a Second Chance?",
        images: [
          {
            src: "https://www.image2url.com/r2/default/images/1795914932763-1d1bd100-6e34-410c-8338-c7aa33f304ce.png",
            alt: "Dialogue with a soul at the D.A.M. service window.",
            width: 1919,
            height: 1079,
          },
          {
            src: "https://www.image2url.com/r2/default/images/1795915011817-b59149cb-793d-4d6b-bb4e-feb798ce92e2.png",
            alt: "A second example of NPC dialogue in D.A.M.",
            width: 1919,
            height: 1079,
          },
        ],
        passages: [
          "Every NPC was given a unique identity, backstory, and set of relationships.",
          "To further explore the theme of death as an opportunity, I designed a system where reincarnated characters could return having lived better or worse lives than their previous ones. Some characters consistently have a positive influence, while others are more inclined toward harmful behavior.",
          "Giving someone another chance doesn't necessarily mean they'll make better use of it. Through this system, players can witness the consequences of reincarnation and reconsider their judgment of familiar characters.",
          "This encourages players to evaluate the life a character has lived rather than relying entirely on their previous encounters with them.",
        ],
      },
      {
        heading: "Turning an Office into an Interface",
        images: [
          {
            src: "https://www.image2url.com/r2/default/images/1795915029626-0cb4531d-242e-445a-9044-287812908fd8.png",
            alt: "A newspaper article used to investigate a soul's history.",
            width: 1919,
            height: 1079,
          },
          {
            src: "https://www.image2url.com/r2/default/images/1795915080374-cee65ff4-1bf5-4ace-b232-ed674a6b2564.png",
            alt: "The telephone's relationship panel with heart ratings.",
            width: 1919,
            height: 1077,
          },
        ],
        passages: [
          "I wanted the player's workspace to function as an interface of its own. Rather than presenting information exclusively through conventional menus, I incorporated interactive objects into the office environment.",
          [
            "**Newspaper and documents |** Reveal a character's achievements, history, and relevant life events.",
            "**Rotary telephone |** Reveals personal relationships through a visual heart-based rating system.",
            "**Decision buttons |** Allow players to reincarnate or dismiss the soul in front of them.",
          ],
          "Interactive objects darken when available for selection, communicating their availability while preserving the appearance of a physical workspace.",
          "The consistent spatial layout allows players to develop familiarity with their investigative tools. While the characters and information change, the process of accessing that information remains consistent.",
          "I also designed the title screen around the same office imagery, establishing the game's bureaucratic identity before the player begins their first day.",
        ],
      },
      {
        heading: "Giving the Afterlife an Identity",
        passages: [
          "I created all of the game's visual assets, including character designs, environmental artwork, interactive objects, interface elements, and the game's branding.",
          { subheading: "Character Design" },
          "I established a visual language where every NPC has an object for a head, giving each soul a recognizable silhouette and individual identity without relying on conventional facial features.",
          { subheading: "Environmental Design" },
          "For the office environment, I used a centered lighting gradient and architectural framing to direct the player's attention toward the current NPC.",
          "Layered foreground and background elements allow characters to smoothly walk behind the office walls, creating the illusion of a physical service window within a two-dimensional environment.",
          "Religious and cultural imagery decorates the office, acknowledging the diversity of beliefs surrounding death and the afterlife while complementing the game's DMV-inspired atmosphere.",
          "Behind each character lies a dark void, into which characters fade when dismissed from existence.",
        ],
      },
      {
        heading: "Making Every Interaction Feel Physical",
        passages: [
          "I wanted the office to feel like a tangible workspace rather than a collection of menus.",
          "Opening a newspaper is accompanied by the sound of flipping paper as the document slides into view. Interacting with the telephone plays the sound of a rotary phone receiver alongside the relationship panel's entrance animation.",
          "I also created typewriter-style dialogue audio with randomized pitch variation, giving conversations a more expressive sound while reducing the repetition of individual audio samples.",
          "By pairing interface animations with recognizable sounds, I reinforced the physicality of otherwise simple interactions and strengthened the connection between the interface and the game's environment.",
        ],
      },
      {
        heading: "Engineering for Content Creation",
        passages: [
          "With only five days of development time, I needed an efficient way to create and manage NPCs.",
          "I developed a ScriptableObject-driven architecture in Unity, allowing character appearances, newspaper articles, relationships, and other NPC information to be authored as reusable data assets.",
          "By separating character content from gameplay logic, I could expand the game's roster without rewriting the systems responsible for presenting information or evaluating player decisions.",
          "This allowed me to dedicate more of my limited development time to character design, writing, and polish rather than repetitive implementation.",
        ],
      },
      {
        heading: "Managing Five Days of Development",
        passages: [
          "As the sole developer, I was responsible for managing the project's scope and allocating time across every development discipline.",
          "I divided production into three stages:",
          [
            "**Day 1 | Concept and Prototyping:** Establish the game's creative direction, design the core gameplay loop, and begin implementing its foundational systems.",
            "**Days 2–3 | Content Production:** Develop NPCs, character artwork, backstories, relationships, and supporting gameplay content.",
            "**Days 4–5 | Polish and Expansion:** Refine the gameplay experience, polish audiovisual feedback, and introduce additional characters where time permitted.",
          ],
          "By prioritizing the foundational gameplay systems before expanding the game's content, I was able to manage the scope of the project while reserving time for refinement.",
        ],
      },
      {
        heading: "The Results",
        passages: [
          "D.A.M. was submitted to Jamsepticeye, a game jam hosted by Ducky Dev and Jacksepticeye, alongside 1,165 submissions.",
          {
            headers: ["Category", "Placement", "Score"],
            rows: [
              ["Visuals", "55th", "4.375"],
              ["Overall", "67th", "3.938"],
              ["Creativity", "87th", "4.062"],
              ["Enjoyment", "110th", "3.750"],
              ["Theme", "136th", "3.875"],
            ],
          },
          "My first-ever game jam concluded with a placement in the **top 6% overall and top 5% in visuals.**",
          "Beyond the results themselves, D.A.M. taught me how to manage the complete development pipeline of a game, balancing creative ambition with technical feasibility and the realities of a production deadline.",
          "Most importantly, it gave me the opportunity to bring my experience across programming, design, art, audio, writing, UI/UX, and production together into a single, cohesive experience.",
        ],
      },
    ],
  },
  {
    id: "dead-mans-hand",
    overview: "A blackjack-inspired roguelike built solo in 48 hours. Players balance payouts, card sacrifices, and upgrades against a recurring financial target.",
    contributions: [
      "Designed the blackjack loop, graveyard card sacrifices, and upgrade economy around limited actions and recurring payments.",
      "Programmed hand evaluation, deck and graveyard management, payouts, upgrades, and round progression.",
      "Designed the play interface, projected earnings preview, and upgrade shop. Used available art and audio assets to focus jam time on gameplay and UI.",
    ],
    featuredMedia: { kind: "video", sectionIndex: 0 },
    product: "Dead Man's Hand",
    projectContext: "Fall 2025 VGDC ZotJam",
    title: "Building Dead Man's Hand",
    date: "2025-10-12",
    description:
      "For my second-ever game jam, I was given 48 hours to develop a game around the theme **\"Beyond the Grave.\"**",
    thumbnail:
      "https://www.image2url.com/r2/default/images/1795919237228-d23d2a59-b689-4fb8-bb19-72f1f3268c37.png",
    tags: ["Design", "Programming", "UI/UX", "Production"],
    award: "Solo Developer | 48 Hours | 8th Overall",
    intro: [
      "With a significantly shorter development window than my previous game jam, I utilized freely available art and audio assets to prioritize programming, systems design, and UI/UX.",
      "The result was Dead Man's Hand | a blackjack-inspired roguelike centered around resource management, sacrifice, and financial risk.",
    ],
    sections: [
      {
        heading: "Building upon Blackjack",
        videoId: "7T4Osp4NHTI",
        passages: [
          "Players begin with five cards and must determine which combination gets them closest to 21. Successfully reaching 21 rewards players with money, while failing to do so incurs a financial penalty.",
          "With limited hands and discards available each round, players must carefully consider which cards to play and which to preserve.",
          "However, playing or discarding a card doesn't mark the end of its usefulness. Instead, those cards enter the graveyard, where they gain an entirely new purpose.",
        ],
      },
      {
        heading: "Calling from Beyond the Grave",
        images: [
          {
            src: "https://www.image2url.com/r2/default/images/1795919932676-b9832c20-b1f5-4f3f-8165-8be06119d1f5.png",
            alt: "Call From Beyond interface for selecting graveyard cards and previewing earnings.",
            width: 1915,
            height: 1074,
          },
        ],
        passages: [
          "To incorporate the jam's theme into the core gameplay, I designed a system where players can call upon previously used or discarded cards to modify their earnings.",
          [
            "**Numerical Cards |** Add a flat amount to earnings.",
            "**Royal Cards |** Multiply money earned.",
            "**Aces |** Multiply the base payout.",
          ],
          "Once called, a card is permanently burned.",
          "This gives every card two strategic purposes: its immediate value in reaching 21 and its potential value in the graveyard. Players must decide whether to sacrifice their resources now or preserve them for more demanding rounds.",
        ],
      },
      {
        heading: "Spending Money to Make Money",
        images: [
          {
            src: "https://www.image2url.com/r2/default/images/1795919903984-b0ac1467-c8c2-4c82-a7d1-47d913f7b3ef.png",
            alt: "Dead Man's Hand shop showing available upgrades, costs, and levels.",
            width: 1915,
            height: 1075,
          },
        ],
        passages: [
          "Players can reinvest their earnings into three types of upgrades:",
          [
            "Increase the number of cards that can be called from the graveyard.",
            "Increase the base payout for reaching 21.",
            "Reduce the financial penalty for failing to reach 21.",
          ],
          "However, players must also pay a financial blind every three rounds. Purchasing upgrades brings them further from their financial target, creating a tension between immediate survival and long-term earning potential.",
          "An investment is only worthwhile if the player survives long enough to benefit from it.",
        ],
      },
      {
        heading: "Designing a Game through UI",
        passages: [
          "As a card game, nearly every interaction in Dead Man's Hand takes place through its interface.",
          "I organized the layout around the player's hand, financial targets, remaining actions, deck, and graveyard, giving each resource a consistent location.",
          "The Call From Beyond interface displays card effects and projected earnings before players commit to sacrificing a card. Similarly, the upgrade shop communicates each upgrade's benefits, cost, and current level.",
          "By communicating the consequences of decisions before commitment, I wanted players to focus on developing strategies rather than performing calculations.",
        ],
      },
      {
        heading: "Programming Interconnected Systems",
        passages: [
          "I developed the systems responsible for hand evaluation, deck management, graveyard interactions, financial calculations, upgrades, and round progression.",
          "The primary technical challenge was ensuring these systems worked cohesively. Each financial modifier, sacrificed card, and purchased upgrade needed to be reflected in both the underlying gameplay calculations and the interface.",
        ],
      },
      {
        heading: "The Results",
        passages: [
          "Dead Man's Hand placed **8th overall** in the Fall 2025 VGDC ZotJam.",
          {
            headers: ["Category", "Placement", "Score"],
            rows: [
              ["Fun and Engagement", "7th", "3.667"],
              ["Overall", "8th", "3.472"],
              ["Creativity", "9th", "3.667"],
              ["Ambience", "10th", "3.222"],
              ["Theme Relevance", "12th", "3.333"],
            ],
          },
          "Dead Man's Hand taught me how to adapt my production strategy to tighter deadlines while creating strategic depth through interconnected, individually simple gameplay systems.",
        ],
      },
    ],
  },
  {
    id: "flamebound-level-design",
    overview: "A level-design case study for the Grotto, the second major area of Flamebound. The plan brings combat, puzzles, exploration, and character-driven story beats into one route map.",
    contributions: [
      "Mapped a reference level from Deltarune Chapter 4 and defined six room archetypes for Flamebound.",
      "Designed the Grotto’s main and optional routes, encounters, tutorials, gates, rewards, secrets, and story beats.",
      "Revised the layout in Miro after feedback, color-coding rooms and separating the main route from optional content to make progression easier for the team to read.",
    ],
    featuredMedia: { kind: "image", sectionIndex: 5 },
    product: "Flamebound",
    projectContext: "Level Design Case Study",
    title: "Designing the Player's Journey",
    date: "2026-11-20",
    description:
      "Through mentorship from industry veteran Ray Almaden, whose level design experience spans franchises such as The Last of Us, Uncharted, Far Cry, and Halo, I began developing a more structured understanding of how to design levels that engage players mechanically, visually, and narratively.",
    thumbnail:
      "https://cdn.phototourl.com/anon/2026-11-29-041075ed-b3ee-4f51-ba71-60fb3baf6e02.jpg",
    tags: ["Level Design", "Narrative"],
    intro: [
      "My goal was to apply these lessons to Flamebound, creating environments that balance meaningful exploration, engaging combat, mechanical progression, and character-driven storytelling.",
    ],
    sections: [
      {
        heading: "The Five Principles of Level Design",
        passages: [
          "One of the first lessons Ray introduced me to was five foundational principles for designing physical spaces.",
          [
            "**Metrics |** Establishing numerical measurements for objects and environments to maintain spatial consistency.",
            "**Scaling |** Understanding the size of environmental elements relative to the player and how those relationships influence their experience.",
            "**Framing |** Considering the player's journey as a sequence of compositions, deliberately directing their attention through the environment.",
            "**Break 90 / Rectilinear |** Breaking away from rectangular geometry to introduce distinctive environmental features, focal points, and landmarks.",
            "**Flatness |** Introducing elevation or the illusion of elevation to create spatial depth and more interesting environments.",
          ],
          "Although Flamebound is a top-down, two-dimensional RPG, these principles remain applicable. Environmental composition, relative scale, visual landmarks, and perceived elevation all contribute to how players interpret and navigate a space.",
        ],
      },
      {
        heading: "Designing the Experience before the Environment",
        passages: [
          "Before designing individual rooms, I learned to establish the purpose each room serves within the larger player experience.",
          "For Flamebound, I identified six primary room archetypes:",
          [
            "**Story |** Develop characters, relationships, and narrative progression.",
            "**Puzzle |** Introduce, reinforce, or challenge the player's understanding of mechanics.",
            "**Key |** Gate progression and encourage players to revisit previous areas.",
            "**Hub |** Provide a central location connecting multiple experiences.",
            "**Combat |** Challenge the player's mechanical understanding.",
            "**Boss |** Serve as a mechanical or narrative culmination.",
          ],
          "The challenge is not simply designing interesting rooms individually, but understanding how they work together.",
          "Too many consecutive story sequences can leave players mechanically disengaged, while uninterrupted combat can become exhausting. By deliberately alternating room types, I can create a rhythm between narrative development, mechanical engagement, and moments of reprieve.",
        ],
      },
      {
        heading: "Designing Freedom within Structure",
        passages: [
          "Another important lesson was that open environments do not need to be completely unrestricted to feel organic.",
          "Rather than designing one continuous space filled with content, I learned to compartmentalize larger environments into smaller pockets of authored experiences. Each pocket can have its own challenges, discoveries, rewards, and narrative moments while remaining connected to the larger area.",
          "I also learned to approach difficulty progression as a series of hills and valleys rather than a constant upward slope.",
          "Encounters gradually become more demanding, but moments of lower intensity allow players to recover, explore, and prepare for upcoming challenges.",
          "The goal is to create a sense of freedom while maintaining deliberate control over the pacing of the experience.",
        ],
      },
      {
        heading: "Case Study | Deltarune Chapter 4",
        imageLayout: "wide",
        images: [
          {
            src: "https://cdn.phototourl.com/anon/2026-11-29-9eb63b09-579e-431b-aa30-9ebc80b40866.png",
            alt: "Level progression diagram for the first major area in Deltarune Chapter 4.",
            width: 2048,
            height: 1372,
          },
        ],
        passages: [
          "Before applying these principles to Flamebound, I studied one of its primary inspirations, Deltarune Chapter 4.",
          "I mapped out the progression of its first major area, identifying room archetypes, mechanical introductions, narrative beats, progression gates, rewards, and opportunities for exploration.",
          "Through this exercise, I learned that linear progression is not inherently restrictive. What matters is how the player engages with the space along the way.",
          "Deltarune frequently recontextualizes previously visited areas through newly acquired abilities, keys, and optional encounters. Familiar environments become opportunities for new experiences rather than simply spaces the player has already completed.",
          "The exercise also helped me understand how narrative sequences can be distributed throughout a level without overwhelming its mechanical pacing.",
        ],
      },
      {
        heading: "First Application | Designing Flamebound's Grotto",
        imageLayout: "wide",
        images: [
          {
            src: "https://cdn.phototourl.com/anon/2026-11-29-ead07da9-f145-4bf1-a646-3675ac1259f0.png",
            alt: "First draft diagram of Flamebound's Grotto routes, encounters, and story sequences.",
            width: 2048,
            height: 1372,
          },
        ],
        passages: [
          "With these lessons in mind, I developed a complete conceptual level layout for Flamebound's second major area.",
          "I planned interconnected routes, optional encounters, mechanical tutorials, progression gates, secret bosses, and narrative sequences.",
          "Rather than treating narrative and gameplay as separate experiences, I began designing rooms around how they could reinforce one another. Character conflicts could influence mechanical challenges, while newly introduced mechanics could provide opportunities to revisit earlier environments.",
          "However, my first draft revealed a problem.",
          "I had packed so much information into the diagram that it became difficult to communicate the actual level progression. While the document was useful to me as its designer, it was overwhelming as a collaborative production resource.",
          "A level design document needs to be understandable to more than the person who created it.",
        ],
      },
      {
        heading: "Iterating on the Design Process",
        imageLayout: "wide",
        images: [
          {
            src: "https://cdn.phototourl.com/anon/2026-11-29-041075ed-b3ee-4f51-ba71-60fb3baf6e02.jpg",
            alt: "Second draft of the Grotto in Miro with color-coded rooms, routes, and planning notes.",
            width: 1932,
            height: 517,
          },
        ],
        passages: [
          "After receiving further feedback from Ray, I transitioned my level planning into Miro and reconsidered how I communicated design information.",
          "I established a color-coded visual language for different room types, organized progression into clearly defined sections, and separated the primary route from optional experiences.",
          "Rather than embedding entire narrative sequences into the layout, I reduced them to their essential story beats, reserving more detailed narrative discussions for dedicated documents and team meetings.",
          "This made the level progression easier to follow while preserving the creative intentions behind each room.",
          "I also introduced additional layers of planning through color-coded notes, allowing me to visualize:",
          [
            "Enemy distribution and encounter variety.",
            "Loot placement and reward frequency.",
            "Save points and moments of reprieve.",
            "Mechanical introductions and character progression.",
            "Optional content and progression requirements.",
          ],
          "With this structure, I could evaluate the area as a complete experience rather than a collection of individual rooms.",
        ],
      },
      {
        heading: "Connecting Narrative and Level Design",
        passages: [
          "For a character-driven RPG like Flamebound, level design is also a storytelling tool.",
          "The order in which players encounter challenges, discover new locations, and experience character interactions influences how they interpret the narrative.",
          "By planning story beats alongside combat, puzzles, exploration, and rewards, I can give important narrative moments room to breathe while maintaining mechanical engagement.",
          "My goal is for players to experience the story through their journey rather than simply between gameplay sequences.",
        ],
      },
      {
        heading: "What I Learned",
        passages: [
          "This process fundamentally changed how I approach level design.",
          "I learned to consider not only what exists within an environment, but why it exists, when the player encounters it, and how it contributes to the larger experience.",
          "Equally important, I learned that communicating a design is a skill of its own. A compelling level concept becomes significantly more useful when its progression, intentions, and requirements can be understood by the people responsible for bringing it to life.",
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
