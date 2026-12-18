import type { Tier as SourceTier } from "./legacy-data";

// Additional expressions and variants from the opening-puzzle review.
export const ONLINE_REVIEW_GROUPS: Record<string, [SourceTier, string[]][]> = {
  talking: [
    [1, ["chattering"]],
    [
      2,
      [
        "schmooze|shmooze|schmoose|shmoose",
        "confab",
        "babbling|babble",
        "spouting",
        "jawing away",
        "yack away",
        "rattling off",
      ],
    ],
    [
      4,
      [
        "confabulate|confabulation",
        "claver|clavering",
        "chaffer",
        "jawbone|jawboning",
        "blither",
        "twaddle",
        "smatter",
        "maunder|maundering",
        "tittle tattling",
      ],
    ],
  ],
  embarrassing: [
    [1, ["that is mortifying"]],
    [
      2,
      [
        "mortifying",
        "lost aura",
        "aura loss|negative aura",
        "i can't show my face",
      ],
    ],
    [4, ["hang my head in shame"]],
  ],
  rich: [
    [
      2,
      [
        "big bank",
        "big bread",
        "major bread",
        "heavy pockets",
        "deep-pocketed",
        "stacking paper",
        "stackin cash",
        "caked",
      ],
    ],
    [
      4,
      [
        "nob",
        "man of means|woman of means|person of means",
        "mogul",
        "tycoon",
        "as rich as croesus",
      ],
    ],
  ],
  excellent: [
    [1, ["clutch", "on fleek", "top of the line", "A plus|a+", "stellar"]],
    [
      2,
      [
        "gucci",
        "understood the assignment",
        "first class",
        "smashing",
        "nifty",
        "groovy",
        "neat",
        "spiffy",
        "bang-up",
        "deluxe",
        "purr",
      ],
    ],
    [
      4,
      [
        "spiffing",
        "fantabulous",
        "corking",
        "slap-up",
        "ripping",
        "top-flight",
        "top-hole",
        "topping",
      ],
    ],
  ],
  money: [
    [1, ["big bucks", "straight cash"]],
    [
      2,
      [
        "megabucks|mega bucks",
        "a bundle|bundle of money",
        "a pile|pile of money",
        "cold hard cash",
        "cold cash",
        "ready cash",
        "fat wad",
        "bank notes|banknotes",
      ],
    ],
    [4, ["a pot of money"]],
  ],
  laughing: [
    [1, ["roflol", "roflcopter"]],
    [
      2,
      [
        "chuckle|chuckling",
        "giggle|giggling",
        "snicker|snickering",
        "snigger|sniggering",
        "cackle|cackling",
        "bray|braying",
        "sending me",
        "roaring with laughter",
        "howling|howled laughing",
        "break up laughing",
      ],
    ],
    [
      4,
      [
        "titter|tittering",
        "cachinnate|cachinnating",
        "convulsed with laughter",
      ],
    ],
  ],
  friend: [
    [1, ["my brotha"]],
    [2, ["crony", "my pal", "our mate", "my homedog"]],
    [4, ["compay", "my old mucker", "old chum"]],
  ],
  partying: [
    [1, ["party time"]],
    [
      2,
      [
        "high jinks|hijinks|high jinx",
        "reveling|revelling",
        "a night on the razz",
        "hitting the party",
        "weekend rager",
        "at the rave",
        "throwing a house party",
        "partying it up",
      ],
    ],
    [4, ["revelry", "bacchanal|bacchanalia", "a night on the tiles"]],
  ],
  leaving: [
    [1, ["i'm heading off", "gotta head out"]],
    [2, ["make a quick exit", "clear out", "step out", "off i go"]],
    [4, ["be on my merry way", "skive off"]],
  ],
  tired: [
    [1, ["knackered af", "deadass tired"]],
    [
      2,
      [
        "worn out",
        "completely spent",
        "out of steam",
        "run down",
        "ready to flop",
      ],
    ],
    [4, ["flagging", "drooping", "fagged"]],
  ],
  angry: [
    [1, ["big pissed", "so pressed"]],
    [
      2,
      [
        "blow a stack",
        "lost my temper",
        "getting heated",
        "giving evils",
        "in a fit",
        "raising my hackles",
        "grinding my teeth",
      ],
    ],
    [4, ["breathing smoke", "choleric", "cross as two sticks"]],
  ],
};

export const ONLINE_REVIEW_ALIASES: Partial<Record<string, readonly string[]>> =
  {
    "rich:motion": [
      "he's got motion",
      "she's got motion",
      "they got motion",
      "has motion",
    ],
    "rich:breaded": ["breaded out", "breaded af"],
    "rich:breaded up": ["breaded all the way up"],
    "rich:motion man": ["motion men", "motionmen", "a motion man"],
    "rich:bag getter": ["bag getters", "baggetters"],
    "talking:chinwag": ["chin wagging"],
    "talking:yak": ["yack"],
    "talking:chit chat": ["chit chatting"],
    "embarrassing:cringe": ["cringe moment", "cringe cringe"],
    "embarrassing:facepalm": ["face-palmed"],
    "excellent:goated": ["goat tier"],
    "excellent:fire": ["fyah"],
    "money:a wad": ["wad of bills", "wad of notes"],
    "money:racks": ["rack after rack"],
    "laughing:belly laugh": ["bellylaugh", "bellylaughing"],
    "laughing:I'm crying": ["crying my eyes out laughing"],
    "laughing:I'm dead": ["im ded", "ded"],
    "friend:pookie": ["pookie bear"],
    "friend:bff": ["bffz"],
    "partying:at a sesh": ["at the sesh"],
    "leaving:deuces": ["duces"],
    "leaving:gtg": ["gotta go now"],
    "angry:blow your top": ["blew my top", "blown my top"],
    "angry:spitting feathers": ["spit feathers"],
  };
