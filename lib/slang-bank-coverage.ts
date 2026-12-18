import type { Tier as SourceTier } from "./legacy-data";
import type { Tier } from "./tiers";

// Additional expressions by prompt. A pipe separates an answer from its aliases.
export const COVERAGE_GROUPS: Record<string, [SourceTier, string[]][]> = {
  money: [
    [1, ["change|spare change", "dollar bills|dollar bill", "singles"]],
    [
      2,
      [
        "cashish",
        "a wad|wad of cash",
        "filthy lucre",
        "pound notes|pound note",
      ],
    ],
    [
      4,
      [
        "bees and honey",
        "sovs|sov",
        "smackers|smacker",
        "smackeroos|smackeroo",
        "coppers",
      ],
    ],
  ],
  friend: [
    [1, ["brodie|brody"]],
    [
      2,
      [
        "bessie mate|bessie",
        "best mate",
        "chosen family",
        "brother from another mother",
        "sister from another mister",
        "cuzzo",
      ],
    ],
    [4, ["broham", "pards", "old sport"]],
  ],
  attractive: [
    [1, ["fine as fuck", "total ten"]],
    [2, ["hot stuff", "a babe and a half"]],
    [4, ["a bit of crumpet|crumpet", "fit as fuck|fit af", "dish of the day"]],
  ],
  leaving: [
    [1, ["im off", "i gotta go"]],
    [2, ["gotta split", "hit the door", "out of here|outta here"]],
    [4, ["beetle off", "toddle off", "scoot off", "make off"]],
  ],
  lying: [
    [1, ["straight up lying", "bullshit story"]],
    [2, ["bull dust|bulldust", "con job", "putting one over on you"]],
    [
      4,
      ["hoodwinking|hoodwink", "playing false", "cockamamie story", "bunkum"],
    ],
  ],
  excellent: [
    [1, ["absolute fire"]],
    [
      2,
      [
        "cracked",
        "no notes",
        "the real deal",
        "all killer no filler",
        "knocked it out of the park",
      ],
    ],
    [
      4,
      ["the dog's danglies", "bobby dazzler|a proper bobby dazzler", "swell"],
    ],
  ],
  angry: [
    [1, ["pissed the fuck off", "mad af", "salty af"]],
    [
      2,
      [
        "got me heated",
        "ready to blow",
        "lost your cool|losing your cool",
        "hissy fit|pitching a hissy fit",
      ],
    ],
    [4, ["having a conniption|conniption fit", "madder than a hornet"]],
  ],
  tired: [
    [1, ["dead ass tired", "feeling wiped"]],
    [2, ["battery's dead", "im wrecked", "all done in"]],
    [4, ["worn to a frazzle", "dogged out"]],
  ],
  rich: [
    [1, ["filthy stinking rich", "got stacks", "got bread"]],
    [2, ["balling hard", "got that paper", "swimming in dough"]],
    [4, ["well to do", "well fixed"]],
  ],
  poor: [
    [1, ["broke as hell", "dirt broke", "no dough"]],
    [
      2,
      [
        "down to my last penny",
        "not a cent to my name",
        "living paycheck to paycheck|paycheck to paycheck",
      ],
    ],
    [4, ["running on pocket lint", "without a red cent|not a red cent"]],
  ],
  partying: [
    [1, ["partyin", "out clubbing"]],
    [
      2,
      [
        "house party",
        "pre drinking|predrinking",
        "pop bottles|popping bottles",
        "get the function jumping",
      ],
    ],
    [4, ["kicking up your heels", "knees-up mother brown"]],
  ],
  laughing: [
    [1, ["laughing out loud"]],
    [2, ["im on the floor", "crying laughing rn", "rolling on the floor"]],
    [4, ["in kinks", "a fit of the giggles", "laugh yourself silly"]],
  ],
  talking: [
    [1, ["yap yap yap"]],
    [2, ["yapping nonstop", "running off at the mouth", "yakking away"]],
    [
      4,
      [
        "shooting your mouth off",
        "wagging your tongue",
        "jibber jabber",
        "blathering|blather",
      ],
    ],
  ],
  "showing off": [
    [1, ["flex on them", "flexin on em"]],
    [2, ["flexing the bag", "showing off your drip"]],
    [4, ["cock of the walk", "swanking about"]],
  ],
  embarrassing: [
    [1, ["big oof", "cringe af", "major fail"]],
    [2, ["caught in hd", "full body cringe", "wish the floor would open up"]],
    [4, ["the shame of it all"]],
  ],
};

// A null tier removes an answer whose usual sense does not fit the prompt.
export const COVERAGE_TIERS: Partial<Record<string, Tier | null>> = {
  "money:a pony": 3,
  "money:a monkey": 3,
  "money:cashola": 3,
  "money:blue faces": 2,
  "friend:broski": 2,
  "friend:lad": 2,
  "friend:me old mate": 3,
  "friend:our kid": 2,
  "friend:my dude": 1,
  "attractive:easy on the eye": 2,
  "attractive:silver fox": 1,
  "leaving:catch you later": 1,
  "leaving:make an exit": null,
  "leaving:quit the scene": 2,
  "lying:fake it": null,
  "lying:whopping great lie": 2,
  "excellent:first rate": 2,
  "excellent:the goods": 2,
  "excellent:amazeballs": 2,
  "excellent:a masterpiece": 2,
  "angry:throwing hands": null,
  "angry:out of my tree": null,
  "angry:spitting mad": 2,
  "tired:all tuckered out": 2,
  "tired:down for the count": 2,
  "tired:ready to pass out": 1,
  "rich:bougie": null,
  "rich:ran up a bag": 2,
  "poor:down and out": 2,
  "poor:poor as a church mouse": 2,
  "partying:afterparty": 1,
  "partying:disco dancing": 2,
  "partying:get the party started": 1,
  "laughing:laughing like a hyena": 2,
  "laughing:ctfu": 3,
  "laughing:lmbo": 2,
  "laughing:laughing fit": 2,
  "talking:rizz": null,
  "talking:chatty": 2,
  "talking:jabber": 2,
  "talking:blabber": 2,
  "talking:talk the ear off a corn stalk": 3,
  "showing off:weird flex": 1,
  "embarrassing:dying inside": 2,
  "embarrassing:got egg all over my face": 2,
};

export const COVERAGE_REMOVED_ALIASES: Partial<
  Record<string, readonly string[]>
> = {
  "poor:not a brass farthing": ["brass farthing"],
};
