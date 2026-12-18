# Slang rebalance: source research log

Research date: 2026-11-09. This log distinguishes retrieved material from candidate sources that could not be accessed. It is not a claim that all entries have been verified online.

## Access limitation

A request to https://en.wiktionary.org/wiki/dawg failed in the default execution sandbox because it could not reach the configured proxy. Retrying outside that sandbox with inherited proxy and TLS verification returned **HTTP 403 Forbidden / CONNECT tunnel failed** from the environment proxy. The running HTTP policy was restricted and enforced, with no custom dictionary hosts.

A saved environment draft adds these research destinations while retaining the package-manager preset: en.wiktionary.org, www.merriam-webster.com, www.dictionary.com, www.collinsdictionary.com, dictionary.cambridge.org, greensdictofslang.com, www.urbandictionary.com, knowyourmeme.com, www.google.com. The draft save requires review/save and publication in environment settings. It does not prove runtime access changed. Full dictionary and web-search review remains blocked pending that change.

## Online sources actually inspected

### Community dictionary with explicit definitions

https://github.com/dinoducktank/slang_dictionary/blob/main/dictionary.py

Retrieved from its public raw GitHub URL. The small dictionary provides these short meanings:

- BRO: “my very good friend”.
- LOL: “laughing out loud”.
- CRINGE: “something very uncomfortable”.
- PEAK: “something deemed very good”.

The four corresponding entries are marked `community-definition-checked` and linked to this source. A small community repository is secondary evidence, not a peer-reviewed or professionally edited dictionary. In particular, CRINGE's discomfort definition supports the intended embarrassment context but does not establish every possible use of the word.

### Sources inspected but not used as meaning verification

- https://github.com/tumhi4/internet-slang-dictionary/blob/main/gen-z-slang.md — short list linking to a separate slang site; no substantive definitions in the retrieved file. Links were not treated as retrieved definitions.
- https://github.com/Obad0x/genz-dictionary/blob/main/routes/slangRoutes.js — frontend routes using generated definitions; excluded as linguistic evidence.
- https://github.com/code-kp/slangsync/blob/master/script.js — interface relying on an external Urban Dictionary API; the interface alone does not verify terms.
- https://github.com/mattbierner/urban-dictionary-word-list — README describes an April 2022 snapshot of entry names. A sample of `data/D.data` contains names only, including noise; appearance in this list is not meaning verification.
- https://github.com/Favour-create-bit/bizzyPedia-Dictionary/blob/main/script.js — narrow Nigerian music-culture vocabulary; not used as evidence for unrelated US/UK money or friendship senses.
- https://github.com/MakariSW/slangtionary and https://github.com/Murat-Sahin1/Know-Your-Slang — repository structures inspected; no definition-bearing source was retrieved for the current terms.

Repository searches were genuine requests to github.com/search. No blocked dictionary was accessed through a proxy or a rewritten host.

## Current editorial treatment

All other entries are explicitly marked `pending-web-review`. Their meanings and point tiers are editorial selections, not a claim of completed internet verification. User-requested context-dependent inclusions are annotated, notably:

- **jit**: regional address for a younger person/acquaintance, not inherently a close friend.
- **motion**: requested financial activity/income/hustle usage, not a literal currency denomination.
- **talent**: British informal collective reference to attractive people, not ordinary ability.
- **fine shit**: explicit appearance slang supplied by the user; spelling aliases share one score.
- **guy/fella**: familiar friendly address, included by request rather than presented as universal friendship synonyms.

The pending audit must check these senses, regional contexts, and remaining entries against actual definition-bearing sources before the research work can be described as complete. The game uses only curated deterministic matching; no live AI or external API judges answers.

## Vocabulary expansion — November 27, 2026

Direct requests to Wiktionary, Merriam-Webster, and Urban Dictionary returned HTTP 403 at the environment proxy. GitHub repository search, raw source files, and these definition-bearing datasets were accessible.

- Open English WordNet supplied the informal money group, including *dinero*, *gelt*, and *boodle*, and corroborated older expressions such as *absquatulate*, *taradiddle*, and *guffaw*. [WordNet source files](https://github.com/globalwordnet/english-wordnet/tree/main/src/yaml)
- The Gen Z dataset corroborated terms and context such as *zaddy*, *dank*, *sksksk*, and *and I oop*. [Gen Z slang dataset](https://github.com/kaspercools/genz-dataset/blob/main/genz_slang.csv)
- The Slang Cheat Sheet corroborated informal address such as *pookie* and *gng* and the sign-off *ttyl*. [Slang Cheat Sheet](https://github.com/th3gh0s8/Slang-Cheat-Sheet/blob/main/README.md)

Entries supported by an inspected definition carry its source link in the answer audit. Other additions were selected editorially and retain pending source status. The bank groups answers by prompt, so a word can only score where its intended sense fits. The expansion excludes normalized duplicates already accepted under the same prompt.

## Regional, historical, and internet vocabulary pass

The environment proxy returned HTTP 403 for direct requests to Wiktionary, Green’s Dictionary of Slang, and Urban Dictionary. The pass used accessible definitions alongside editorial review.

- An Australian glossary provided definitions and examples for *motza*, *do the Harry*, *you beauty*, and *stuffed*. [Australian Slang and Idioms](https://github.com/chhua014/Australian_Slang_Idioms/blob/main/index.html)
- Open English WordNet supplied historical or informal senses for entries including *sugar*, *jabber*, *kibitz*, and *piffle*. [WordNet source files](https://github.com/globalwordnet/english-wordnet/tree/main/src/yaml)
- The Gen Z dataset documented *poggers* as an expression of excitement and *hot girl summer* as a phrase associated with going out and having fun. [Gen Z slang dataset](https://github.com/kaspercools/genz-dataset/blob/main/genz_slang.csv)

The Singlish word list inspected contained spellings without definitions. Singlish entries reviewed editorially retain pending source status. [Singlish word list](https://github.com/fabkravmaga/singlish-dictionary/blob/master/singlish.dictionary)

## Prompt and rarity audit — December 3, 2026

Reviewed the 15 prompt lists for additional slang, category fit, and recent additions whose scoring did not match the existing rarity scale. This pass removed six entries with weak prompt fit, including *rizz* under Talking and *bougie* under Rich. It also removed *brass farthing* as a standalone alias for *not a brass farthing*, where dropping the negation changes the meaning.

Open English WordNet corroborated the deception sense of *hoodwink* and *play false*, and the rapid-movement sense of *scoot*. Other additions were selected editorially, with their source status recorded in the answer audit. [WordNet source files](https://github.com/globalwordnet/english-wordnet/tree/main/src/yaml)

## Expanded puzzle rotation

Added prompt-specific banks for Drunk, Confused, and Easy, with one Underground answer per prompt. Open English WordNet corroborated the relevant senses of expressions including *blotto*, *squiffy*, *tiddly*, and *nonplussed*. Other additions retain editorial rarity assignments and pending source status as recorded in the current answer audit. [Open English WordNet adjective data](https://github.com/globalwordnet/english-wordnet/blob/main/src/yaml/adj.all.yaml)

## January puzzle rotation

Added Fast, Scared, and Surprised to the rotation beginning January 6, 2027. The answer banks include conversational phrases, idioms, and, for Surprised, natural exclamations. Open English WordNet corroborated the speed sense of *breakneck* and the surprise sense of *gobsmacked*. The rarity tiers are editorial estimates. [Open English WordNet adjective data](https://github.com/globalwordnet/english-wordnet/blob/main/src/yaml/adj.all.yaml)

## Word bank coverage review

Reviewed all 21 prompts for missing everyday slang, regional idioms, and variants of existing answers. New variants inherit the established answer's tier. Open English WordNet corroborated *slopped* for Drunk and *bemused* and *confounded* for Confused. The remaining additions carry their editorial review status in the answer audit. [Open English WordNet adjective data](https://github.com/globalwordnet/english-wordnet/blob/main/src/yaml/adj.all.yaml)

## Opening puzzle and current daily coverage

Reviewed the seven prompts in Puzzle #001 and the additional prompts in the current daily. Parsed Open English WordNet entries against each prompt's sense and compared candidate terms against the existing answer bank. Retrieved several public internet slang glossaries to check online usage. Terms with a matching definition carry a source link in the answer audit. Other additions were selected editorially. Rarity is an editorial estimate. [Open English WordNet](https://github.com/globalwordnet/english-wordnet/tree/main/src/yaml) · [SlangPedia](https://github.com/SlangPedia/slangpedia.github.io/blob/main/index.html) · [Gen Z slang dataset](https://github.com/kaspercools/genz-dataset/blob/main/genz_slang.csv)

The environment blocked direct access to Wiktionary, Green’s Dictionary of Slang, Urban Dictionary, Datamuse, and the Dictionary of Slang at Peevish.
