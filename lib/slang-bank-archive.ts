import type { Tier as SourceTier } from "./legacy-data";

// Additional prompt-specific answers from the archive vocabulary pass.
export const ARCHIVE_VOCABULARY: Record<string, [SourceTier, string[]][]> = {
  money: [
    [2, ["a fat stack|fat stacks"]],
    [4, ["poppy", "brown pennies", "green stuff"]],
  ],
  friend: [
    [1, ["brotherman"]],
    [2, ["play cousin|play cousins", "work bestie"]],
    [4, ["my old china", "old bean", "old fruit", "cocker", "sistren"]],
  ],
  attractive: [
    [1, ["a straight ten"]],
    [2, ["hot tamale", "good enough to eat", "a whole buffet", "a knock-out"]],
    [4, ["belle of the ball", "a beauty queen", "absolute smokeshow"]],
  ],
  leaving: [
    [1, ["catch ya later", "gotta jet"]],
    [2, ["do a disappearing act", "make myself scarce", "clocking out"]],
    [
      4,
      [
        "make a hasty retreat",
        "do the midnight flit|midnight flit",
        "toddle along",
        "shuffle off",
      ],
    ],
  ],
  lying: [
    [1, ["that's some bs"]],
    [2, ["spinning a tall tale", "selling you a pup"]],
    [
      4,
      [
        "speaking with a forked tongue|forked tongue",
        "having you on",
        "stringing you along",
        "drawing the longbow",
        "talking through your arse",
      ],
    ],
  ],
  excellent: [
    [1, ["that slaps", "absolute banger"]],
    [2, ["off the charts", "hits different", "pure fire", "one for the books"]],
    [4, ["peachy", "just the ticket"]],
  ],
  angry: [
    [1, ["lost it"]],
    [2, ["hit the ceiling", "madder than hell"]],
    [
      4,
      [
        "got a cob on|in a cob",
        "got my hackles up|hackles up",
        "purple with rage",
        "madder than a cut snake",
      ],
    ],
  ],
  tired: [
    [2, ["running on nothing", "doggone tired", "all worn out"]],
    [4, ["wrung out", "absolutely banjaxed", "wabbit", "deadbeat tired"]],
  ],
  rich: [
    [1, ["got bands"]],
    [2, ["got cake", "made out like a bandit", "has a fat wallet"]],
    [4, ["richer than god", "well breeched", "rolling in the readies"]],
  ],
  poor: [
    [2, ["strapped for dough", "short on scratch", "got cobwebs in my wallet"]],
    [
      4,
      [
        "bare-arsed broke",
        "not a bean to my name",
        "not a pot to piss in or a window to throw it out of",
        "poorer than a church mouse",
      ],
    ],
  ],
  partying: [
    [2, ["tear up the club", "getting messy", "out on the drink"]],
    [4, ["piss-up|pissup", "hooley|hoolie", "throw a shindig"]],
  ],
  laughing: [
    [1, ["crying with laughter"]],
    [
      2,
      [
        "dying at this",
        "can't stop laughing",
        "im dying laughing",
        "got the giggles",
        "im in tears",
        "this sent me",
      ],
    ],
    [
      4,
      [
        "in pleats",
        "laughing fit to burst",
        "fit to split",
        "howling with mirth",
      ],
    ],
  ],
  talking: [
    [1, ["chatty patty"]],
    [2, ["flapping my gums", "talking your face off", "yakking it up"]],
    [4, ["chaw the rag", "blithering on", "prating|prate", "chewin' the fat"]],
  ],
  "showing off": [
    [1, ["flexing on the haters", "flaunting it"]],
    [2, ["stunting hard", "acting flash"]],
    [4, ["playing the big shot", "blowing one's own horn", "swanking it"]],
  ],
  embarrassing: [
    [1, ["that was cringe", "big cringe", "peak cringe"]],
    [2, ["painfully cringe", "secondhand cringe", "swallowed by the floor"]],
    [
      4,
      [
        "blush to the roots of my hair",
        "face like a beetroot",
        "want the earth to open up",
        "want to sink through the floor",
      ],
    ],
  ],
};
