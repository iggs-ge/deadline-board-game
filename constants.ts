import { Terminal, Database, Server, Settings, Code2, Users, Layers, ShieldAlert, Cpu, Bug, Zap, AlertTriangle, Coffee, ClipboardList, Timer, ArrowUpCircle, Flame, Lock } from "lucide-react";

export const NAV_LINKS = [
  { label: "The Game", href: "#game" },
  { label: "Deep Dive", href: "#deep-dive" },
  { label: "All Cards", href: "#all-cards" },
  { label: "Rules", href: "#rules" },
  { label: "Components", href: "#components" },
  { label: "How to Play", href: "#how-to-play" },
  { label: "FAQ", href: "#faq" },
];

export const MECHANICS = [
  {
    title: "Dual-Sided Tokens",
    description: "Resources for building (Resource side) or penalties from Code Review (Warning side). Same tokens, two purposes.",
    icon: Layers,
    color: "text-accent-fe",
    borderColor: "border-accent-fe/20",
    bgHover: "hover:bg-accent-fe/5"
  },
  {
    title: "Features with Deadlines",
    description: "Every feature has a strict 2-turn limit. Ship it or lose everything you invested. Just like real life.",
    icon: ShieldAlert,
    color: "text-accent-do",
    borderColor: "border-accent-do/20",
    bgHover: "hover:bg-accent-do/5"
  },
  {
    title: "Code Reviews",
    description: "Specialists flip tokens to Warning side and place on opponents' features. Costs 2 tokens total to attack.",
    icon: Code2,
    color: "text-accent-be",
    borderColor: "border-accent-be/20",
    bgHover: "hover:bg-accent-be/5"
  },
  {
    title: "Role Drafting",
    description: "Every round, everyone picks a new role. Today's Front-End Dev is tomorrow's Agile Coach.",
    icon: Users,
    color: "text-accent-db",
    borderColor: "border-accent-db/20",
    bgHover: "hover:bg-accent-db/5"
  }
];

export const COMPONENTS_LIST = [
  { count: "9", name: "Role Cards", desc: "Asymmetric abilities" },
  { count: "80", name: "Feature Cards", desc: "From Bug Fixes to Epics" },
  { count: "160", name: "Velocity Tokens", desc: "Dual-sided poker chips" },
  { count: "50", name: "Event Cards", desc: "Server crashes & pizza parties" },
  { count: "6", name: "Player Boards", desc: "Dual-layer recessed boards" },
];

export const TESTIMONIALS = [
  {
    quote: "I've played 200+ board games. DEADLINE is genuinely clever—the mechanics actually feel like managing a sprint.",
    author: "Alex C.",
    role: "Senior Engineer at Netflix",
    avatar: "https://ui-avatars.com/api/?name=Alex+C&background=10B981&color=fff&size=100"
  },
  {
    quote: "Finally, a game where 'it works on my machine' is a valid excuse. The Tech Debt mechanic is brutally realistic.",
    author: "Sarah J.",
    role: "CTO at StartupInc",
    avatar: "https://ui-avatars.com/api/?name=Sarah+J&background=3B82F6&color=fff&size=100"
  },
  {
    quote: "Our team bought it for game night. Now we have 'retrospectives' about our gameplay strategy. Very meta.",
    author: "Marcus R.",
    role: "Engineering Manager",
    avatar: "https://ui-avatars.com/api/?name=Marcus+R&background=8B5CF6&color=fff&size=100"
  }
];

export const FAQS = [
  {
    question: "Do I need to know about software development?",
    answer: "No. While the theme is dripping with dev humor, the mechanics are pure strategy. If you enjoy games like Catan or Ticket to Ride, you'll love this. But if you ARE a developer, you'll appreciate the pain of a 'Merge Conflict' event card."
  },
  {
    question: "Is it too complicated to learn?",
    answer: "We designed it to be taught in 10 minutes. The turn structure is simple: Draw Event, Get Resources, Build Features. The complexity comes from player interaction, not rules overhead."
  },
  {
    question: "What is the player count and time?",
    answer: "2-6 players. It scales beautifully. 2 players is a tactical duel, 6 players is chaotic fun. Games typically last 60-90 minutes."
  },
  {
    question: "Is this a cooperative game?",
    answer: "Absolutely not. It's competitive. You are racing to ship features. You can help others if it benefits you, but there is only one winner."
  }
];

export const STEPS = [
  {
    step: "01",
    title: "Draft Your Role",
    desc: "Will you be a Front-End wizard or a DevOps hero? Choose wisely each round based on your current hand.",
    icon: Users
  },
  {
    step: "02",
    title: "Gather Velocity",
    desc: "Collect the resources you need. Front-End (Green), Back-End (Blue), DB (Purple), or DevOps (Orange).",
    icon: Layers
  },
  {
    step: "03",
    title: "Ship Features",
    desc: "Spend resources to complete cards. Be careful—you only have 2 turns to finish or you rollback!",
    icon: Terminal
  },
  {
    step: "04",
    title: "Code Review",
    desc: "Attack opponents by adding Tech Debt to their features, blocking their points.",
    icon: ShieldAlert
  },
];

export const CREATOR_INFO = {
  name: "Giorgi",
  role: "Game Designer & Ex-Senior Dev",
  bio: "After 10 years of explaining why estimates are just guesses, I decided to turn the software development lifecycle into a game. DEADLINE is my love letter to spaghetti code, merge conflicts, and the feeling of finally shipping on Friday at 5 PM.",
};

// --- DEEP DIVE DATA ---

export const ROLES_DETAILS = [
  {
    type: "Specialist",
    title: "Front-End Developer",
    quote: "CSS is my love language.",
    icon: Layers,
    color: "text-accent-fe",
    ability: [
      "• Refill: 1 Front-End token + 1 any token",
      "• Code Review: Can review Front-End features (costs 2 Front-End tokens)",
      "• Bonus: Complete a Front-End feature → Draw 1 token (set aside)"
    ],
    stats: { attack: 4, defense: 2, utility: 2 }
  },
  {
    type: "Specialist",
    title: "Back-End Developer",
    quote: "It's always DNS.",
    icon: Server,
    color: "text-accent-be",
    ability: [
      "• Refill: 1 Back-End token + 1 any token",
      "• Code Review: Can review Back-End features (costs 2 Back-End tokens)",
      "• Bonus: Complete a Back-End feature → Draw 1 token (set aside)"
    ],
    stats: { attack: 4, defense: 2, utility: 2 }
  },
  {
    type: "Specialist",
    title: "Database Engineer",
    quote: "SELECT * FROM solutions;",
    icon: Database,
    color: "text-accent-db",
    ability: [
      "• Refill: 1 Database token + 1 any token",
      "• Code Review: Can review Database features (costs 2 Database tokens)",
      "• Bonus: Complete a Database feature → Draw 1 token (set aside)"
    ],
    stats: { attack: 4, defense: 2, utility: 2 }
  },
  {
    type: "Specialist",
    title: "DevOps Engineer",
    quote: "It works on my machine.",
    icon: Settings,
    color: "text-accent-do",
    ability: [
      "• Refill: 1 DevOps token + 1 any token",
      "• Code Review: Can review DevOps features (costs 2 DevOps tokens)", 
      "• Bonus: Complete a DevOps feature → Draw 1 token (set aside)"
    ],
    stats: { attack: 4, defense: 2, utility: 2 }
  },
  {
    type: "Generalist",
    title: "Team Lead",
    quote: "Let me unblock that for you.",
    icon: Users,
    color: "text-white",
    ability: [
      "• Refill: 2 any tokens",
      "• Authority: Once per turn, if you have fewer tokens than an opponent, that opponent must give you 1 token of their choice",
      "• Code Review: Cannot perform or receive Code Review"
    ],
    stats: { attack: 1, defense: 2, utility: 5 }
  },
  {
    type: "Generalist",
    title: "QA Engineer",
    quote: "I found 47 bugs. You're welcome.",
    icon: Bug,
    color: "text-accent-fe",
    ability: [
      "• Refill: 2 any tokens",
      "• Bonus: Complete any feature → Draw 1 token (set aside)",
      "• Code Review: Cannot perform or receive Code Review"
    ],
    stats: { attack: 0, defense: 3, utility: 5 }
  },
  {
    type: "Generalist", 
    title: "Product Owner",
    quote: "But what does the customer actually want?",
    icon: ClipboardList,
    color: "text-accent-db",
    ability: [
      "• Refill: 2 any tokens",
      "• Backlog Control: During Draw Features, look at top 2 cards, keep 1, put other on bottom",
      "• Code Review: Cannot perform or receive Code Review"
    ],
    stats: { attack: 0, defense: 1, utility: 5 }
  },
  {
    type: "Generalist",
    title: "Junior Developer", 
    quote: "Is this the right way to do it?",
    icon: Code2,
    color: "text-text-secondary",
    ability: [
      "• Refill: 2 any tokens",
      "• Quick Learner: Every Feature you complete earns +1 bonus Velocity token (your choice, goes to Set Aside)",
      "⚠ Vulnerability: CAN receive Code Review from any Specialist type"
    ],
    stats: { attack: 0, defense: 0, utility: 5 }
  },
  {
    type: "Generalist",
    title: "Agile Coach",
    quote: "Let's take that offline.",
    icon: Timer,
    color: "text-accent-do",
    ability: [
      "• Refill: 2 any tokens",
      "• Remove Blockers: Once per turn, clear 1 Tech Debt for free",
      "• Code Review: Cannot perform or receive Code Review"
    ],
    stats: { attack: 0, defense: 5, utility: 5 }
  }
];

export const FEATURE_EXAMPLES = [
  {
    name: "Bug Fix",
    points: 1,
    cost: ["Any"],
    type: "Trivial",
    color: "border-gray-500",
    typeBadge: "—",
    ability: "—",
    desc: "\"It's not a bug, it's a—\" No, it's definitely a bug."
  },
  {
    name: "Login Form",
    points: 2,
    cost: ["FE", "FE"],
    type: "Small", 
    color: "border-accent-fe",
    typeBadge: "FE",
    ability: "Draw 1",
    desc: "Username. Password. Submit. The holy trinity of authentication."
  },
  {
    name: "API Gateway",
    points: 5,
    cost: ["BE", "BE", "DO", "DO"],
    type: "Medium",
    color: "border-accent-be",
    typeBadge: "BE, DO",
    ability: "Draw 1, Immune",
    desc: "One door for all requests. The traffic cop of microservices."
  },
  {
    name: "Platform Overhaul",
    points: 13,
    cost: ["FE", "FE", "BE", "BE", "DB", "DB"],
    type: "Epic",
    color: "border-accent-db",
    typeBadge: "FE, BE, DB",
    ability: "Draw 4, Persistent",
    desc: "The big rewrite. This time it will be different. This time it will work."
  },
  {
     name: "Data Migration",
     points: 3,
     cost: ["DB", "DB", "DO"],
     type: "Simple",
     color: "border-accent-db",
     typeBadge: "DB, DO",
     ability: "Draw 1",
     desc: "Moving data from A to B without losing anything. Theoretically."
  },
  {
     name: "Cache Layer",
     points: 3,
     cost: ["BE", "DB"],
     type: "Simple",
     color: "border-accent-be",
     typeBadge: "BE, DB",
     ability: "Persistent",
     desc: "Remember things so the database doesn't have to. Until it expires."
  },
  {
     name: "Auth Service",
     points: 3,
     cost: ["BE", "BE", "DO"],
     type: "Simple",
     color: "border-accent-be",
     typeBadge: "BE, DO",
     ability: "Draw 1, Immune",
     desc: "The bouncer of your application. No JWT, no entry."
  },
  {
     name: "Full Stack Form",
     points: 5,
     cost: ["FE", "BE", "DB", "DO"],
     type: "Medium",
     color: "border-accent-fe",
     typeBadge: "FE, BE, DB, DO",
     ability: "Team Effort",
     desc: "Frontend collects it. Backend validates it. Database stores it."
  }
];

export const EVENT_EXAMPLES = [
  {
    name: "Context Switch",
    type: "Challenge",
    color: "text-red-500",
    icon: AlertTriangle,
    desc: "\"Can you jump on this quick call?\" There goes your flow state.",
    effect: "Return 1 Velocity token to IT Chapter"
  },
  {
    name: "Focused Work",
    type: "Positive",
    color: "text-green-500",
    icon: Zap,
    desc: "Noise-canceling headphones on. Slack notifications off. Let's do this.",
    effect: "Take 2 tokens of your choice from IT Chapter (set aside)"
  },
  {
    name: "Sprint Deadline",
    type: "Pacing",
    color: "text-yellow-400",
    icon: Timer,
    desc: "The sprint ends NOW. Ship it or shelve it. No extensions.",
    effect: "All players must complete or roll back any features at their time limit now"
  },
  {
     name: "Team Morale",
     type: "Positive",
     color: "text-green-500",
     icon: Coffee,
     desc: "Someone brought donuts. Productivity mysteriously increased.",
     effect: "Take 2 tokens of your choice from IT Chapter (set aside)"
  },
  {
     name: "Legacy Code",
     type: "Challenge",
     color: "text-red-500",
     icon: Bug,
     desc: "\"I didn't write this, but now it's my problem.\" — Every developer ever.",
     effect: "Your next completed feature this turn is worth -1 point (minimum 1)"
  },
  {
     name: "Rally",
     type: "Catch-Up",
     color: "text-blue-400",
     icon: ArrowUpCircle,
     desc: "Down but not out. Time to prove the burndown chart wrong.",
     effect: "If you are 10+ points behind the leader, score 3 points immediately"
  },
  {
     name: "Resource Surplus",
     type: "Positive",
     color: "text-green-500",
     icon: Layers,
     desc: "Budget approved! New hires incoming. The team is actually fully staffed.",
     effect: "Take 1 token of each type (FE, BE, DB, DO) from IT Chapter (set aside)"
  },
  {
     name: "Crunch Time",
     type: "Pacing",
     color: "text-yellow-400",
     icon: Flame,
     desc: "All hands on deck. Sleep is optional. Quality is... negotiable.",
     effect: "All players may complete one feature with 1 fewer token (min 1)"
  }
];

export const TOKEN_DETAILS = [
  {
    name: "Front-End",
    color: "bg-accent-fe",
    borderColor: "border-accent-fe",
    desc: "Resource: UI/UX work • Warning: Blocks features when Code Reviewed"
  },
  {
    name: "Back-End", 
    color: "bg-accent-be",
    borderColor: "border-accent-be",
    desc: "Resource: API/Server logic • Warning: Blocks features when Code Reviewed"
  },
  {
    name: "Database",
    color: "bg-accent-db",
    borderColor: "border-accent-db",
    desc: "Resource: Data storage/queries • Warning: Blocks features when Code Reviewed"
  },
  {
    name: "DevOps",
    color: "bg-accent-do",
    borderColor: "border-accent-do", 
    desc: "Resource: Deployment/Infrastructure • Warning: Blocks features when Code Reviewed"
  }
];