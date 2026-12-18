import type { Tier as SourceTier } from "./legacy-data";

// Additional answers grouped by prompt and rarity.
export const WORD_REVIEW_GROUPS: Record<string, [SourceTier, string[]][]> = {
  money: [
    [1, ["cash on hand"]],
    [2, ["ready money", "small change", "a wedge", "red cents"]],
    [4, ["the ready", "pieces of eight"]],
  ],
  friend: [
    [1, ["my day one"]],
    [
      2,
      [
        "me old chum",
        "broheim",
        "brother bear",
        "bosom pal",
        "running buddy",
        "matey",
      ],
    ],
    [4, ["my old cock", "old chap", "butty bach"]],
  ],
  attractive: [
    [1, ["wicked fine", "fine fine"]],
    [
      2,
      [
        "drop-dead gorgeous",
        "a heart-stopper",
        "a whole baddie",
        "a total knockout",
      ],
    ],
    [4, ["a bit of a looker", "a fine figure of a man"]],
  ],
  leaving: [
    [1, ["gotta go", "i’m gone", "see ya", "catch you later alligator"]],
    [
      2,
      [
        "gotta make a move",
        "hit the trail",
        "call it a night",
        "time to roll",
        "out the door",
      ],
    ],
    [4, ["peg it", "cut stick", "show a clean pair of heels"]],
  ],
  lying: [
    [1, ["pure bs"]],
    [
      2,
      [
        "blowing hot air",
        "telling fibs",
        "feeding me a story",
        "talking a load of rubbish",
        "feeding me a crock",
        "pulling my chain",
        "spinning the truth",
        "taking liberties with the truth",
      ],
    ],
    [4, ["feeding me a pack of lies", "telling a load of tripe"]],
  ],
  excellent: [
    [1, ["straight fire", "a straight w"]],
    [2, ["goes hard", "got the sauce", "proper mint", "off the scale"]],
    [4, ["the berries"]],
  ],
  angry: [
    [1, ["fuming mad", "burned up"]],
    [
      2,
      [
        "throwing a hissy",
        "spitting rage",
        "up in arms",
        "hotheaded",
        "fit to burst",
        "losing my rag",
        "rage fit",
        "lost the head",
      ],
    ],
    [
      4,
      [
        "in a tearing rage",
        "cut up rough",
        "got a face like thunder",
        "out for blood",
      ],
    ],
  ],
  tired: [
    [1, ["done for", "absolutely wrecked"]],
    [
      2,
      [
        "running on vapor",
        "on my last legs",
        "can't keep my eyes open",
        "ready to keel over",
        "bone-tired",
        "wiped clean out",
      ],
    ],
    [4, ["dead dog tired", "knocked for six", "run ragged", "dead beat"]],
  ],
  rich: [
    [
      1,
      [
        "swimming in it",
        "has money money",
        "rolling in the money",
        "motion man|motionman|motion-man",
      ],
    ],
    [
      2,
      [
        "filthy with money",
        "absolutely loaded",
        "living like a king",
        "living like royalty",
        "money out the wazoo",
        "dripping in cash",
      ],
    ],
    [
      4,
      [
        "rolling in lucre",
        "living off the fat of the land",
        "on a gravy train",
      ],
    ],
  ],
  poor: [
    [1, ["flat out broke", "broke as fuck"]],
    [
      2,
      [
        "pockets turned out",
        "pocketbook empty",
        "all out of cash",
        "not got two pennies to rub together",
        "on the bones of my backside",
        "dust in my wallet",
        "skint as a kipper",
      ],
    ],
    [
      4,
      [
        "on the parish",
        "hasn't got a brass razoo",
        "poor as dirt",
        "down at heel",
      ],
    ],
  ],
  partying: [
    [1, ["going clubbing", "getting turnt up"]],
    [
      2,
      [
        "throw down at the club",
        "night on the town",
        "hit the dance floor",
        "raising hell",
        "party like it's 1999",
        "get your dance on",
      ],
    ],
    [
      4,
      [
        "on a pub crawl",
        "go on a knees up",
        "going on the spree",
        "raising Cain",
      ],
    ],
  ],
  laughing: [
    [1, ["deadass laughing", "i'm losing it"]],
    [
      2,
      [
        "in fits of giggles",
        "spit take",
        "can't stop wheezing",
        "crying real tears",
        "laughing out my nose",
      ],
    ],
    [
      4,
      [
        "nearly bust a rib",
        "shook with laughter",
        "splitting a seam",
        "hee-hawing",
        "laugh like a loon",
      ],
    ],
  ],
  talking: [
    [1, ["just yapping", "gossiping"]],
    [
      2,
      [
        "runnin my mouth",
        "gabbing on the phone",
        "going on a rant",
        "chewing somebody's ear off",
        "chitchatting",
      ],
    ],
    [
      4,
      [
        "flapping my cakehole",
        "yakking up a storm",
        "talking the hind legs off a donkey",
        "palavering",
        "rabbiting away",
      ],
    ],
  ],
  "showing off": [
    [1, ["flexed on them", "doing too much"]],
    [
      2,
      [
        "acting all that",
        "bigging myself up",
        "fishing for compliments",
        "preening",
        "making a song and dance of it",
      ],
    ],
    [4, ["strut like a peacock", "putting on a parade"]],
  ],
  embarrassing: [
    [1, ["yikes dude", "cringe city", "thats a big l"]],
    [
      2,
      [
        "in my flop era",
        "mortified",
        "i'd die of shame",
        "blush like a tomato",
        "cringeworthy moment",
        "feel like a right mug",
      ],
    ],
    [
      4,
      [
        "red as a beetroot",
        "wish the earth would swallow me",
        "crawl under a rock",
        "blush to the ears",
      ],
    ],
  ],
  drunk: [
    [1, ["drunk as fuck", "absolutely hammered", "boozed"]],
    [
      2,
      [
        "on a buzz",
        "half in the bag",
        "all liquored up",
        "tipsy as hell",
        "drunk as a skunk",
        "half shot",
      ],
    ],
    [
      4,
      [
        "potted",
        "bent",
        "toasted",
        "slopped",
        "tight as a boiled owl",
        "blithered",
        "elephants trunk",
        "as drunk as a lord",
      ],
    ],
  ],
  confused: [
    [1, ["i don't get it", "huh", "not adding up"]],
    [
      2,
      [
        "baffled",
        "my brain shorted out",
        "lost the plot",
        "at a dead loss",
        "it went right over my head",
      ],
    ],
    [
      4,
      [
        "confounded",
        "bemused",
        "buffaloed",
        "in a fuddle",
        "out at sea",
        "in a quandary",
      ],
    ],
  ],
  easy: [
    [1, ["too easy", "free win", "ez pz", "simple as that"]],
    [
      2,
      [
        "like shooting fish in a barrel",
        "a tap-in",
        "easy pickings",
        "an open goal",
        "a bunny",
        "a cakewalk",
      ],
    ],
    [
      4,
      [
        "as easy as shelling peas",
        "as easy as rolling off a log",
        "as easy as making mud pies",
        "a lead-pipe cinch",
      ],
    ],
  ],
  fast: [
    [1, ["quick smart", "running like hell", "real quick"]],
    [
      2,
      [
        "just like that",
        "with a quickness",
        "make it snappy",
        "in the time it takes to blink",
        "like a racehorse",
      ],
    ],
    [
      4,
      [
        "in less than no time",
        "like blue blazes",
        "in double-quick time",
        "in a New York minute",
        "in a tick",
        "like a streak of lightning",
      ],
    ],
  ],
  scared: [
    [1, ["so shook", "proper scared"]],
    [
      2,
      [
        "scared my socks off",
        "legit terrified",
        "shook to the core",
        "shaking in my shoes",
        "got the fright of my life",
        "made my hair stand on end",
        "didn't have the guts",
      ],
    ],
    [4, ["shat myself", "my heart was in my boots", "got the collywobbles"]],
  ],
  surprised: [
    [
      1,
      [
        "no frickin way",
        "shut up",
        "oh my gosh",
        "didn't expect that",
        "holy guacamole",
      ],
    ],
    [
      2,
      [
        "mind is blown",
        "hold the phone",
        "what the actual fuck",
        "you what",
        "well what do you know",
      ],
    ],
    [
      4,
      [
        "by gum",
        "golly gee",
        "holy mackerel",
        "holy Toledo",
        "land sakes",
        "land o' goshen",
        "well butter my biscuit",
      ],
    ],
  ],
};

// New variants inherit the established answer and its rarity.
export const WORD_REVIEW_ALIASES: Partial<Record<string, readonly string[]>> = {
  "money:dosh": ["dosh money"],
  "money:benjamins": ["bennies"],
  "money:smackers": ["big smackers"],
  "friend:ride or die": ["my ride or die"],
  "friend:homeboy": ["my homeboy", "homeboys"],
  "friend:homegirl": ["my homegirl", "homegirls"],
  "friend:bro": ["bro bro", "my bro"],
  "attractive:smoke show": ["absolute smoke show", "total smokeshow"],
  "attractive:baddie": ["bad bitch"],
  "attractive:face card never declines": [
    "face card never declined",
    "face card never declining",
  ],
  "attractive:fine shit": ["fineshyt"],
  "leaving:gtg": ["got to go"],
  "leaving:skedaddle": ["skedaddling"],
  "leaving:im out": ["im out of here"],
  "lying:cap": ["capping hard", "straight capping", "big capping"],
  "lying:telling porkies": ["talking porkies"],
  "lying:bullshit": ["bullshittin"],
  "excellent:goated": ["goat status"],
  "excellent:s tier": ["s tier stuff"],
  "angry:crash out": ["they crashed out", "crashing tf out"],
  "angry:seeing red": ["see red"],
  "angry:hot under the collar": ["hot under my collar"],
  "tired:burnt out": ["burntout"],
  "tired:knackered": ["completely knackered", "proper knackered"],
  "rich:motion": ["got motion", "having motion", "big motion"],
  "rich:bag getter": ["baggetter", "a bag getter"],
  "rich:ballin": ["ballin out"],
  "poor:skint": ["totally skint", "absolutely skint"],
  "poor:broke": ["broke asf"],
  "partying:turn up": ["turned up"],
  "partying:pregaming": ["pre-gaming", "pre-gamed"],
  "partying:we outside": ["we're outside"],
  "laughing:rofl": ["rotfl"],
  "laughing:I'm dead": ["im dead laughing", "dead from laughing"],
  "talking:yap": ["yap away"],
  "talking:spill the tea": ["spill some tea"],
  "showing off:flex": ["flexed"],
  "showing off:humblebrag": ["humble bragging"],
  "embarrassing:facepalm": ["facepalming"],
  "drunk:three sheets to the wind": [
    "three sheets",
    "3 sheets to the wind",
    "three sheets in the wind",
  ],
  "drunk:tipsy": ["a bit tipsy", "getting tipsy"],
  "confused:clueless": ["totally clueless", "absolutely clueless"],
  "confused:brain buffering": ["brain's buffering", "my brain's buffering"],
  "confused:at a nonplus": ["at a non plus"],
  "easy:piece of cake": ["piece o cake", "a piece of cake"],
  "easy:ez": ["ezz", "ezpz"],
  "fast:in two shakes": ["two shakes", "two shakes of a lamb's tail"],
  "fast:pedal to the metal": ["with the pedal to the metal"],
  "fast:like a dose of salts": ["like a dose of the salts"],
  "scared:got the jitters": ["i got the jitters", "all jittery"],
  "scared:my blood ran cold": ["made my blood run cold"],
  "surprised:gobsmacked": ["absolutely gobsmacked", "completely gobsmacked"],
  "surprised:holy moly": ["holy molie"],
  "surprised:no way": ["no freaking way", "no fucking way"],
};
