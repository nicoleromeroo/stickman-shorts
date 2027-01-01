# Cartoon Shorts — daily production playbook (3D cartoon style, Nicole's voice)

Since 28 Nov 2026 the channel makes animated 3D-cartoon Shorts — **from 2 Dec 2026: 2 per day, 1 video per run**: flat 2D bean-head characters on camera-facing
cards in a colourful 3D world with ink outlines, depth of field and gliding cameras (engine: `engine3d/`, worked example:
`examples3d/eiffel/`). **The voice is ElevenLabs "Jarnathan – Confident and Versatile"**, made automatically: when a run pushes a `script.txt`, the GitHub
Action "Make voiceovers (ElevenLabs)" (`.github/workflows/voice.yml`, `tools/elevenlabs_voice.py`) turns it into
`voice_inbox/<YYYYMMDD>-slot<N>.mp3` within a few minutes and commits it. Nicole may upload her own recording with the same
name instead; an existing file is never overwritten. The old 2D stickman engine (`engine/`, `examples/`) and the Kokoro
voice are retired: never make stickman videos or use any other voice. Work autonomously; nobody is watching. Quality and truth beat
speed: queue fewer videos rather than a bad one.

## GROWTH PLAN v2 (25 Dec 2026) — this section wins over EVERY older rule below
Goal: break the ~1,000-view ceiling first (one Short > 3,000, then > 10,000), then 100 → 500 → 1,000 subscribers.
Organic growth only: never buy, trade or fake subscribers/views/comments.

### v2.1 FUNNIER (Nicole, 1 Jan 2027) — wins over the numbered points below where they differ
Nicole wants the videos to make people laugh and think "this is SO stupid… wait, why does that work?". Same lane, same truth rules, more comedy.

**Why white rails (29 Dec) got 21k when its neighbours got 1–1.8k** (`stats_deep.json`, first 4,277 views; one video, so a strong hint, not proof):
- The hook was NOT better: stay 54 %, normal for us. The difference is that people who stayed did not leave: watched 98 % (median 57 %).
  Retention at second 10: 112 % (median 75 %, crane 91 %, strawberries ~93 %). Halfway: 96 % (median 50 %). Over 100 % = replays.
- It stayed on ONE satisfying, silly, instantly readable action (roller, white paint, rail) for almost 8 seconds. The others cut to the rival or the next step at
  second 4–7 and lost 10–20 points right there ("Her neighbour is tucking…" −17, "She straps it on…" −20, "goes home for dinner" −10).
- Familiar object, no explaining needed, very short lines (Noon. / Thirty-two degrees.), only one comparison, and the joke (wedding) was ALSO visible: ribbon on the train, petals.
- Weak spot: 0 comments, 0 shares and 0 subscribers in that data. People watched, nobody reacted. That is what the comedy has to fix.
- Counter-example: the Pokémon video (13 Dec) was also watched 98 % and stopped at 1,018 views. Watching to the end is needed, not a guarantee.

**Rules from the 4 Jan video on:**
a) **Seconds 0–8 stay on the stupid act.** No cut to the rival, no new place, no backstory. It gets sillier inside those 8 s (another stroke, a second one, a bystander staring).
   The act must be satisfying to watch: painting, pouring, rolling, stamping, filling, marching.
b) **The narrator and hero are deadpan.** The hero never explains, never reacts, just carries on. The narrator says absurd things in a flat voice. No "haha", no "crazy", no puns that need explaining.
c) **The joke is a running gag, three times:** rival says it → it shows up as a picture in the middle → it comes back as the last line. At least 3 laughs per video, one before second 12,
   and at least 2 of them work with the sound off (an animal's stare, a prop, a face falling).
d) **Let the viewer think it's stupid:** hold the "why?" until about 60 %. Explain in max two short lines, using a picture from home.
e) The rival loses pride, never health. We laugh at a situation, never at a group, a country, a body or a job.
f) Still no "comment below" and no question to the audience. The last line should be one people want to quote or send to a friend.
g) Order of stories: go by the "FUNNY ORDER" in `ideas.md`. Animals are welcome (reindeer brought the most subscribers of any video in the 28-day table: 6).
h) Scoreboard: main target is now **watched ≥ 85 %** and retention at second 10 ≥ 100 %; stay ≥ 55 % is enough. Also log comments and shares per 1,000 views.
i) Scripts for 2 and 3 Jan are already voiced: keep them, don't re-voice. Only apply (a) and add silent visual gags.
**Decision point:** the "one Short above 3,000 / 10,000" test is passed. On 10 Jan compare the funny ones (4 Jan on) with 26 Dec–3 Jan and tell Nicole honestly if funnier did better, worse or the same.

**What our own 123 Shorts showed (15 Nov–22 Dec, `stats_deep.json` + Studio):**
- YouTube shows almost every Short to ~1,000 strangers, then stops. Best ever 2,091 views. Studio: 53.8 % stayed, 46.2 % swiped away (28 days).
- The audience is NOT Gen Z: 13–24 is about a third, **25–44 more than half**; 28 % of watch time is on TV, 97 % are new viewers, US first.
- Part 1 of a series ≈ 1,000 views, Part 3 and later ≈ 240. Shares: 0.2 per 1,000 views.
- Almost every first frame was the same: a calm kid standing with a phone and big yellow text on top.
- Viewers leave fastest from second 4 to 20 (setup). "Comment… / guess…" lines lose them ~1.5–2× faster than other lines.
- 2.2 words per second with 24 % silence; the winning channels speak at ~2.8 words per second without gaps.

**What works in almost our exact cartoon style (checked 25 Dec, Nicole's examples):** Segment Zero (56 Shorts, median ~317K views, 22 above 1M) and
What If history. The second one is a natural experiment: its second-person cliffhanger series and what-ifs got ~3K views each; after it switched to
"why is this thing built so strangely" stories the median went to ~29K, with five above 2M. So: no more YOU videos, no series, no trivia.

1. **One lane: "It looks stupid. Then it works."** One person builds, drives or does something that looks wrong; someone laughs; then the weather, the
   hill, the weight or the night shows why it was right. Real engineering, machines, roads, buildings, ships, farms, rescue work: big things
   people pass in real life. Third person, present tense ("She sprays…", "He cuts…"). Take the **LANE CARDS** at the top of `ideas.md`, top first.
   No series, no what-ifs, no celebrity / film / game / song facts, no Gen Z trend hooks, no seasonal trivia (winter as a setting is great).
2. **Story shape (every video):**
   a) Line 1: the strange act, happening right now, on purpose. No name, no year, no question. b) What it costs or risks. c) The rival laughs, with ONE quotable joke.
   d) The rival's normal way wins first. e) Conditions get worse in steps (three gusts, three hills, midnight → 3 AM → sunrise). f) One kitchen-table
   comparison that explains it ("ever carried an umbrella in a storm?"), max two sentences. g) The strange thing works on screen, the normal one fails.
   h) **Last line = the rival's joke turned back on him.** Video ends on that word.
3. **One question stays open until the last third.** Never explain the trick early. Every line is something you can SEE happening; a line that only informs is deleted.
4. **Frame 0 = the strange act itself, big and moving, in a rich, bright, wide place** (machine or object fills the frame, person small or busy beside it).
   NO hook text on top, NO character posing, NO phone. A stranger must think "why would anyone do that?" with the sound off. Save it as `work/<dir>/frame0.jpg`,
   run `python3 tools/first_frames.py work/<dir>` and look: if it resembles a neighbour or isn't strange, redo the shot. Commit frame0.jpg.
5. **Spend the effort on the world:** the machine/object is the star and must be built in detail and really work (parts turn, bend, slide, freeze). Foreground,
   middle and background in every wide shot, saturated daylight or a strong night light, particles (snow, dust, sparks, spray). New set and new main colour every video.
   A cut or clear camera change at least every ~2.5 s, something moving in every shot.
6. **Word captions, every video:** `python3 tools/captions.py work/<dir>` after timing.py, then in story.js `import { capAt } from "./captions.js"` and return
   `capAt(f)` from hudAt. White, 1–3 words, centre of the frame. No other HUD text except a rare number or label, and the end card.
7. **No comment question, no "guess", no "comment", no recap, no "you see, scientists…".**
8. **Voice pace:** after copying the mp3 run `python3 tools/tighten_voice.py work/<dir>/voice.mp3` (pauses ≤ 0.22 s and 6 % faster, same pitch), THEN timing.py.
   This replaces "never edit or re-time the voice".
9. **Length 40–60 s, 110–150 words.**
10. **End card** `FOLLOW FOR DAILY LORE` only on the last 24 frames, smaller (size 90), top third, never over the final gag. Not spoken.
11. **Our own stories:** never use a topic, title pattern or line from Segment Zero, What If history or any other channel (list of taken topics in `ideas.md`). Study
    shape and craft only. YouTube refuses to monetise channels whose videos feel interchangeable: vary hero (women and men, ages, jobs), place, century, kind of
    test and kind of ending; titles without a fixed formula, never two in a row starting with the same word.
12. **Titles** 4–8 words naming the strange act ("She Watered Her Strawberries in a Freeze"). Description: line 1 what happens and why it works (unique, concrete), line 2
    `New lore every day → https://www.youtube.com/@nuggetsofknowledgee?sub_confirmation=1`, then what is cartoon and what is real, sources, music credit.
13. **Truth:** the mechanism must be real and sourced from pages you opened; the characters and the bet are cartoon and the description says so. Nobody gets hurt.
    If the rival's way works too in real life, say so in the description. Never invent a real person, date, number or quote.

**From 27 Dec: ONE video a day (slot2, 16:00), twice the work in it.** More uploads did not bring more views; one great video can. Two runs share it:
- **15:40 run = make it:** script for the day after tomorrow (research + voice), then tomorrow's video: set, machine, all shots, stills sheet, first-frame check. Commit `web/`, PLAN.md and frame0.jpg.
  Do not queue. Note at the end of PLAN.md what still looks weak.
- **20:40 run = make it better, then ship:** look at the stills as a bored stranger with a thumb on the screen; list the 3 weakest moments, fix them, then sound, full render, QA, queue, upload.
  If the 15:40 run left nothing, build the whole video.
- Exception 25 Dec: the 15:40 run builds and queues 26 Dec slot4 (RECENTLY DELETED finale), the 20:40 run builds and queues 26 Dec slot2 (strawberries). slot4 is retired afterwards.

**Scoreboard:** read `stats.md` → "Newest Shorts" every run (numbers arrive 2–3 days late). Target per video: stay ≥ 60 %, watched ≥ 75 %.
- stay < 55 % → frame 0 / line 1 failed: say why, change that next time. · stay fine, watched < 65 % → the middle explains too much or shows too little.
- any Short > 3,000 → note frame 0, line 1 and the joke under "What worked" at the top of `topics_log.md`.
**Decision point: 10 Jan 2027** (about 14 lane videos). If no Short has passed 3,000 views and the median stay rate is not above 57 %, tell Nicole plainly that this test
failed, what the numbers say, and propose the next one instead of carrying on.

## Schedule (Europe/Berlin) — 2 STORY slots per day (Nicole, 1 Dec 2026)
| slot tag | time  | format | priority |
|---|---|---|---|
| slot2 | 16:00 | LANE video (Growth Plan v2), the only video of the day | 1 |
| slot4 | 11:30 | retired from 27 Dec 2026 on | – |
- slot3 (20:00) is retired from 2 Dec 2026 on: don't write scripts or build videos for slot3 any more. Scripts already
  written for 2 Dec slot3 stay unused (their idea can go back into `ideas.md`).
- **Nicole, 28 Nov:** every video is a "story short" like `ideas.md` and `examples3d/eiffel/` ("The Man Who Sold the Eiffel
  Tower"). The old formats (pop culture, finance, what-if, series, facts) are paused; their rules further down stay only
  as a reference for drawing/sourcing limits. The running series THE LAST BUS is on hold.
- `publish_at` is ISO 8601 with the Berlin offset (`+01:00`, summer `+02:00`).
- Before pushing anything, `git pull --rebase` (the other run may have pushed in between).

## Gen Z first (REPLACED by Growth Plan v2, reference only) (Nicole, 1 Dec 2026 — views dropped after the switch to old history stories)
- **Both daily videos come from the "GEN Z TREND CARDS" at the top of `ideas.md`** (most urgent first, respect each
  card's "post between" window). Those cards are refreshed every Mon/Wed/Fri by the scheduled "Gen Z trend scan", which
  also writes `trends.md` (the ranked worldwide Gen Z trends with sources). Read `trends.md` at the start of every run.
- Only when no usable trend card is left (all used, expired or failed the fact-check) fall back to a classic story card,
  and then the hook must still start with **YOU** or something from the viewer's life, never with a year or "In 1859…".
  Her stats: "you"/challenge hooks keep ~70 %, news or abstract hooks lose half the viewers in the first second.
- If `trends.md` is older than 4 days (the scan failed), do a 5-minute check yourself: Netflix Global Top 10, the newest
  TikTok trend roundup, premieres/game launches in the next 14 days; add T-cards in the same format.
- Mark a used T-card by moving it to "## Done" with date + slot, like other ideas.
- Still off-limits: politics (conscription, elections, protests, wars), mental-health advice, anything about real living
  private people. The show/game/meme is named in words only, never drawn.

## Every video is a YOU video (REPLACED by Growth Plan v2, reference only) (Nicole, 2 Dec 2026 — "the logic of YOU videos, not fact videos")
- **The viewer is the main character from the first line to the last.** Second person all the way ("you", "your"), present
  tense, inside a situation from the viewer's life (phone, class, bed at 2 AM, a song stuck in your head, laughing in class).
  Not a narrator reading out a fact story with "you" only in the hook.
- Two patterns, both proven on this channel (`work/2026-11-15-slotA-scroll` "It's two AM. You said one more video… forty-seven
  videos ago." and `work/2026-11-16-slot2-hatmyth` "Put on a hat! You lose half your body heat through your head. Except, you don't."):
  1. **"Why do YOU…?"**: something the viewer does or feels → the surprising true reason → a twist about the viewer.
  2. **"YOU are there"**: drop the viewer into the true story ("You're at a girls' school in 1962…", "You're the ticket
     clerk…", "You just bought the Eiffel Tower") and let them live it: what you see, what your friends do, what happens to you.
- The story/fact must still connect back to the viewer's own life, and the **last line lands on YOU** (the twist turns
  back on the viewer: "Like that laugh almost jumped to you.", "It's the design.").
- Avoid: "In 1859, a man named…", third-person biographies, lists of facts, "Did you know…". Historical people may appear,
  but through your eyes ("your boss", "the man next to you").
- In the video, the same "you" character card stays the hero in every shot (a teen in today's clothes, or the period version of you).
- Truth rules are unchanged: put the viewer in a real event only in ways that don't change the facts.
- Example rewrite (4 Dec slot2): `work/2026-12-04-slot2-laughter/script.txt`.

## How a run works (in this order)
1. **Scripts (Stage A):** make sure scripts exist for **tomorrow and the day after** (Berlin dates; from 27 Dec only slot2). For each missing slot of
   those days: pick the story (Step 1), research + fact-check (Step 2), write the script (Step 3), and create
   `work/<YYYY-MM-DD>-<slot>-<slug>/` with `script.txt` (exactly the words to speak, one sentence per line, nothing else),
   `sources.md` (URLs, the facts used, True / Disputed / Legend) and a short `PLAN.md` (visual idea per sentence).
   Append the day's scripts to `scripts/<YYYY-MM-DD>.md`. Commit and push all new scripts in one push, tomorrow's first.
2. **Voiceovers:** the push starts the "Make voiceovers" Action. Poll with `git pull` every ~60 s (up to ~15 min) until
   `voice_inbox/<YYYYMMDD>-slot<N>.mp3` exists for the scripts you need now. If you have GitHub API access you may also
   trigger `voice.yml` (workflow_dispatch) and read its log. If an mp3 never arrives, check the Action log
   ("NOT ENOUGH CREDITS", "voice not found", 401) and report it to Nicole; never fall back to another voice.
3. **Build (Stage B):** a slot is buildable when its `script.txt` and its mp3 in `voice_inbox/` exist (also accept .wav/.m4a
   and names like `20261129_slot3`) and `video-<YYYYMMDD>-slot<N>` is neither on the `queue` branch nor in `state.json`.
   Build **tomorrow's slots first, then the day after's**, in priority order, **1 video per day, shared by the two runs as described in Growth Plan v2**; don't start a new video
   after the run has been going ~2.5 hours. Copy the mp3 to `work/<dir>/voice.mp3`, then run `python3 tools/tighten_voice.py work/<dir>/voice.mp3` (Growth Plan v2, point 8).
4. **Missing videos:** if a slot of tomorrow still has no video at the end of the 20:40 run, say so clearly in the summary
   ("29 Nov slot3 not made: …") with the reason.
- Credits: model `eleven_v3` (Nicole picked it from test clips, 28 Nov; ~1 credit per character, ~600 per video). Nicole is on the
  Starter plan (30k credits/month ≈ 50 videos). The Action prints the remaining credits in its log; warn Nicole in the summary when fewer than ~3,000 are left.

## Step 0 — setup
```
(cd engine && npm i -s --no-audit --no-fund @fontsource/luckiest-guy)   # font for on-screen text (no Kokoro model needed)
bash engine3d/setup.sh    # three.js + Playwright for the 3D engine
```

## Step 1 — pick the stories (`ideas.md`)
0. **Take ideas from `ideas.md` first** (the backlog, top = next). Re-verify every fact before using one. Move used ideas to
   "## Done" with the date and slot. Keep at least 10 unused ideas in the backlog: when it gets shorter, add new idea cards
   in exactly the same format (title, hook, twist, why it animates well, true/legend + source).
1. **What makes a perfect story idea** (Nicole loves this list style):
   - One surprising story with a **physical cause and effect you can show** (a collapse, a fall, a chase, a reveal, a sinking,
     a flood, an explosion of popcorn…), a clear everyman character, stakes that escalate, and an **ironic twist in the last line**.
   - A setting buildable from simple 3D shapes plus cartoon cards: towns, bridges, ships, castles, deserts, labs, palaces,
     farms, trains, factories, ancient cities.
   - Mix across the 3 daily videos: eras (ancient, medieval, 1600–1800s, 1900s, modern) and themes (con artists, disasters,
     animals, inventions/lucky accidents, weird laws, science, engineering fails, sport oddities, exploration).
   - **Title** 5–8 words, curiosity-driven ("The Soldier Who Never Left", "The War Australia Lost to Birds").
   - **Hook** = the first spoken sentence, a paradox stated as fact, no setup ("A man sold the Eiffel Tower. Twice.").
2. **Truth:** documented history is told as fact; a disputed account says so ("the best explanation is…"); folklore is
   framed as "Legend says…". Never present a viral legend as fact. Verify the key facts on pages you opened (Step 2).
   Record which it is in `sources.md` (True / Disputed / Legend).
3. Never repeat a story or near-duplicate from `topics_log.md` or `ideas.md` "Done".
4. Season rule: a seasonal story only if it fits the next ~10 days (Christmas stories only from 1 December; the 1914
   Christmas truce is a December story). Never more than one seasonal video a day.
5. **Off-limits:** real living people as characters, brand mascots/logos, anything graphic or gory (wars and disasters only
   from the absurd/human side, never casualties as a punchline), politics, mocking any group, sexual content. Historical
   people (long dead) may appear as generic cartoon characters with their name spoken.

### Reference only (paused formats)
4. FACTS slot (slot1) alternates "why" science and myth-busters day by day. CELEBRITY (slot4) and
   WHAT IF (slot5) have their own daily slots:
   - **Celebrity / singer / movie facts** (Nicole wants these): only globally famous people (A-list actors,
     top-charting singers) and big upcoming or current movies/series (e.g. a film releasing within ~3 weeks
     counts as "trending now"). Facts about their **public career only**: records, chart history, box office,
     how a famous film/song was made, behind-the-scenes production facts, early-career stories they told
     publicly. Every fact from a reputable source (official sites, Guinness, Billboard, Variety, BBC,
     Rolling Stone, studio press releases). Hedge anything not 100 % confirmed ("reportedly").
     NEVER: rumours, gossip, dating/relationships, family/children, health, body/looks, scandals, legal
     trouble, politics, anything mocking or negative, made-up quotes, song lyrics.
     **Drawing rules:** never draw the real person or a caricature of them; use generic stickmen
     ("a famous singer"), the name only as on-screen text, and neutral symbols (microphone, stage,
     clapperboard, trophy, ticket). Never draw movie posters, logos, album covers, or a character's
     signature costume/symbol (e.g. no mockingjay pin, no wand, no mask). Movie and person names are fine
     in text. Hook example: "This singer got rejected X times before…" / "The new X movie comes out
     in 5 days. Here's what most fans don't know…".
   - **Gaming facts** (Nicole wants these; they share slot4 with celebrity/movie): viral and trending video
     games: big releases (e.g. GTA 6, launching 19 Nov 2026), record-breaking trailers, launches and updates of
     games Gen Z / Gen Alpha actually play (Minecraft, Fortnite, Roblox, Pokémon, EA FC, Mario, Zelda…), and
     esports records. **Rotation:** a huge launch within ~2 weeks takes priority over celebrity/movie topics
     (GTA 6 launch week = gaming every day it is the clear top trend, but never the same angle twice);
     otherwise aim for about 2–3 gaming videos per week in slot4, and never two gaming videos in a row in other
     slots. Good angles: sales/viewing records, development time and team size, budget, map size, price then vs
     now, how a famous game was made, surprising design facts, "this game took X years…".
     Sources: official publisher/developer sites and press releases, Guinness World Records, The Game
     Awards, Circana/GfK charts, reputable gaming press (IGN, Eurogamer, The Verge, GamesIndustry.biz,
     Polygon, BBC). Leaks, insider claims and rumours are NOT facts: only use them clearly labelled as
     "rumoured" and never as the main hook; prefer confirmed info only.
     **Age-rated games (USK 18 / PEGI 18 / ESRB M, e.g. GTA):** talk only about records, money, production and
     the world/map; never show, describe or joke about crime, weapons, violence, drugs or sexual content, and
     don't encourage under-age players to buy them. No loot-box/skins-gambling content, no cheats/exploits,
     no piracy.
     **Drawing rules:** never draw game characters, logos, box art, maps, HUDs or signature items/vehicles from
     the game; use generic stickmen with a controller, a generic console/PC, a loading bar, a trophy, a
     calendar/countdown, money stacks. Game names only as on-screen text. Hook example: "GTA 6 comes out in
     3 days. It took longer to make than you've been in school…".
   - **What if…?** scenarios ("What if the internet went down for a week?", "What if all women
     disappeared tomorrow?", "What if you never slept?"). Base the consequences on real numbers
     (population shares, how many jobs/people depend on something) and keep it respectful: no violence,
     no gore, nothing that mocks or blames any group; the payoff shows how much the world depends on X.
5. FINANCE slot: rotate sub-themes (everyday costs, saving tricks, compound interest / investing basics,
   prices then vs now, salary/tax basics in Germany) so it never feels templated.
   **Nicole's favourite style (16 Nov):** "aha" money videos that change how a young viewer thinks. Two main
   formats; use them most days, alternating, and only fill in the other sub-themes in between:
   - **"Small money, big result" (investing starts small):** "What if you invest 50 € a month?", "Start at 16
     vs 26: who ends up richer?", "Your daily 3 € snack invested instead", "Skip one delivery order a week…",
     "What 25 € a month becomes by the time you retire". The message: you don't need a lot of money to start,
     time matters more than amount. Always show **money paid in vs final value** side by side (the gap is
     the payoff). Use a **sourced, conservative return assumption** (e.g. long-run average of a broad world
     stock index, after costs, from a reputable source; show it as "assumed ~X % a year" in an on-screen
     footnote) and say clearly that returns are not guaranteed, values go up and down, and the past is no
     promise. Do the maths in Python (monthly compounding). Never recommend a specific product, fund, broker
     or app, and never crypto; "a broad index fund / ETF" as a concept is fine. Don't repeat an amount + time
     combination that's already in topics_log (the 100 € / 30 years video exists): change the amount,
     starting age, duration or comparison.
   - **"Is it worth it?" (work and pay in Germany, real net numbers):** "Is full-time in Germany worth it?"
     (net pay per hour, full-time vs part-time vs minijob), "Your first apprenticeship salary: what's left?",
     "Gross 3,000 € → what actually lands in your account?", "Is a raise of 200 € really 200 €?", "Working
     Sundays/nights: how much extra?", "Student job vs minijob vs Werkstudent". Use **current-year**
     official numbers (tax brackets, Grundfreibetrag, social contribution rates from BMF, Deutsche
     Rentenversicherung, Krankenkassen, Destatis, Mindestlohn; the BMF tax calculator or a reputable
     Brutto-Netto calculator for net figures) and state the assumptions on screen (tax class I, no
     children, no church tax, average health insurance add-on…). Keep the twist honest, e.g. "you work 2.5×
     the hours but only take home 2× the money".
   Hooks for both: start mid-situation with a big number on screen ("50 € a month. That's one pizza a
   week.", "You just signed a full-time contract: 40 hours.").
6. SERIES slot: see Step 1b.
7. Audience: Gen Z / Gen Alpha. Plain spoken English, no slang overload.
8. Off-limits: real living people *except* the celebrity rules above (public-career facts, never drawn),
   game content beyond the gaming rules above,
   brands/logos/trademarked characters (drawn), politics, tragedies,
   medical or legal advice, gambling, crypto shilling, anything sexual or gory, content aimed
   at under-13s specifically.

## Step 1b — the SERIES slot (`series.md`) — paused, reference only
- One story series runs at a time, **5–7 episodes**, one episode per day, ~45–60 s each.
- Read `series.md`. If no series is running (or the last one finished), invent a new one and write its
  bible there first: title, premise (second-person "you" mystery/survival/adventure, PG, no gore),
  main characters with fixed looks (shirt colours, hair etc. so drawings stay consistent),
  setting, and a rough arc for all episodes, with a satisfying final episode.
- Each episode: from Episode 2 on, a 1-line cold open (this episode's big moment), then a 2-second recap line ("Last time, …"), one clear
  event, and a cliffhanger at the end. Last on-screen card: "PART <N+1> TOMORROW" (final episode: "THE END").
- Title format: `<Series title> (Part N) #shorts`. Same music preset for the whole series.
- After building, append to `series.md`: episode number, date, a 2–3 sentence summary, the cliffhanger.
- Facts in a story still have to be true if stated as facts; the story itself is fiction.

## Step 2 — research and fact-check
- Every number or claim must come from a page you actually opened with WebFetch
  (official stats, consumer orgs, universities, reputable press). Record URLs.
- Prefer current-year data. When unsure, hedge in the script ("scientists think", "about").
- Do the maths in Python and keep the numbers you speak consistent with on-screen numbers.
- Put assumptions in an on-screen footnote (HUD text via `hudAt`, Step 4).

## Step 3 — script (`work/<YYYY-MM-DD>-<slot>-<slug>/script.txt`)
**Retention rules (Nicole's feedback 15 Nov: earlier videos felt slow and "adult"):**
- **Hook in the first second, mid-action.** Line 1 drops the viewer into a situation they recognise
  ("It's 2 AM. You said one more video... 47 videos ago." / "Your Short just hit one million views.")
  — never an intro, never a dry fact like "Today in Munich the sun sets at…". Frame 0 must already
  show the situation plus a big on-screen text/number.
- **Win the first second (Nicole's stats 16 Nov: ~40 % swipe away, but those who stay watch ~78 %):** the swipe
  is the bottleneck, not the middle. Frame 0 = a character already moving + ≤5 big words (a number or a question),
  first spoken words are the most surprising thing in the video. Never open on a recap, intro, sepia still or
  title card. **Series:** cold open with the most dramatic moment of THIS episode (1 line), then "Last time…" recap
  in one short line, then the episode.
- **Hook patterns that worked (stay rate ~70 %):** a challenge the viewer can do right now ("Try to tickle yourself
  right now. Go on.") or a belief everyone knows, flipped in the same breath ("Put on a hat! You lose half your heat
  through your head. Except, you don't."). **Weak (46–53 %):** news statements ("The new X movie comes out this
  week…"), situations that aren't the viewer's real life ("Your Short hit one million views"), abstract what-ifs.
  Pop culture / gaming / what-if hooks must still start with YOU + a challenge, guess or surprise, not the news.
- **Gen Z / Gen Alpha interests first:** phones, social media, gaming, school, sleep, creators/YouTube,
  AI, money for things *they* buy (phones, sneakers, games, food), "what if" scenarios, gross/awe facts.
  Adult topics (heating bills, pensions, taxes) only with a teen angle.
- **Length 40–60 s, 110–150 words (Growth Plan v2).** Open a loop early, pay it off at the end.
- The ElevenLabs voice (eleven_v3) speaks only ~2.0 words/s incl. the pauses between lines (measured 28 Nov: 124 words = 62 s): 45 s ≈ 90 words, 50 s ≈ 100 words max.
  Plain text, one sentence per line, no stage directions, no emoji, no brackets.
- **Story structure (every video, told to YOU in second person, see "Every video is a YOU video"):** 1) Hook: the absurd fact about you or your world, sentence 1, no setup. 2) Setting in 1–2 lines: when, where,
  who, one concrete detail. 3) Escalation, 2–4 beats, each bigger; others doubt or mock; one exaggeration joke.
  4) Pivot: "But…" / "You see," reveals the real mechanism, often with an everyday analogy. 5) Twist/payoff: short, ironic,
  the last words of the video. Never describe what the viewer already sees.
- Numbers written as words in script.txt so the voice says them right; spell acronyms "P O V".
- Good references: `examples3d/eiffel/script.txt` (hook → setting → escalation → pivot → ironic twist as the last words).
- **Comment prompt — RETIRED 25 Dec by Growth Plan v2 point 7 (cost retention, brought almost no comments). Old rule:** one honest question answerable in one word: A or B, a number
  guess, yes/no, "comment 1, 2 or 3". Guess-type questions go early, before the reveal ("Guess before the end"); opinion
  questions ("Agree or disagree?", "Would you?") go in the last line. Show it as HUD text too (`hudAt`, Step 4), and make it the
  first line of the description. Mild controversy only if it is true ("most people get this wrong" must be a fact);
  never about politics, people or groups. Comments can't be pinned via the API, so the question lives in the video.

## Step 4 — the 3D cartoon video (`work/<dir>/web/`)
Read `examples3d/eiffel/web/` (world.js, story.js, props.js, index.html) and `engine3d/core.js` before the first video
of a run. Copy the example's `index.html` unchanged; write `world.js`, `story.js` (and `props.js` if you need new props).
1. **Timing:** `python3 engine3d/timing.py work/<dir>/voice.mp3 work/<dir>/script.txt --out work/<dir>` aligns the
   sentences to the pauses in the recording → `phrases.json` (frames per phrase), `words.json`, `timing.json`. Check that
   phrase boundaries fall on pauses; hand-fix a boundary if two sentences share one pause. FRAMES = round(duration × 30);
   the video is exactly as long as the voice. Every visual reaction lands 0–3 frames before its word.
2. **Shot plan in PLAN.md first:** one row per shot (frames, words, set, light, camera move, characters/poses/expressions,
   effect + SFX cue). Usually one shot per phrase. Frame 0 is already the hook image. Vary shot sizes (hook MCU → wide reveal
   → two-shot → insert close-up on the key object → reaction close-up → environment move for the payoff). Light presets
   `day`, `autumn`, `golden`, `interior` (add more in core.js LIGHTS if needed). Time jumps get a white flash (`flashAt`).
   The twist line gets a sting: music stops (Step 5), push-in with a little roll; the last physical payoff lands on the last word.
3. **World (`world.js`):** `export default function buildWorld(api)` builds the set from primitives with painted textures
   (`api.tbox` constant texel density, `frustum`, `cyl`, `sph`, `tree`, `building` (Haussmann block), `hills`, `P.*` painters:
   lattice, facade, shopfront, slate, grass, gravel, cobble, water, panel, carpet, parquet, cloth, wood, carriage, rails,
   signTex). Write new painters in the same flat-with-dark-seams style. Separate sets live far apart in one world
   (e.g. a room at x=1000, a countryside at z=2500). Return `{ update(state, f, shot) }` for animated parts (pivoted groups
   driven by 0..1 progress from `worldAt(f)`). Signs/text on planes must read correctly (not mirrored).
4. **Cast (`story.js` actorsAt):** characters are `K.person(outfit, opts)` cards (2.25 m, soles at the position).
   Outfits via `K.outfit(coat, {hat, cap/hair/bowler colour, moustache, skin, build})`; hats tophat/cap/hair/bonnet/bowler.
   Arms: `armL/armR` = up, raise, out, hold, hip, face, whisper; props via `heldL/heldR(p,hx,hy,u)` painters (envelope,
   suitcase, signs). Expressions: neutral stern grin laugh whistle nervous shock relief relief_open dazed pained smile
   smile_closed lick; `blush` 0..1. Every card gets idle tilt + `blinkAt` blinks; walks use `mode:"stroll"` + `walk()` phase.
   Card `key` must change only when the drawing changes (quantise with `q()`). Effects (puff, burst, steam, leaf,
   banknote, flakes) are small cards; `flat:true` cards lie on the ground (put them ≥0.08 m above any floor/path box).
   Generic characters only: the celebrity/game drawing rules in Step 1 still apply in full.
5. **Cameras/lens (`story.js`):** `camFromKeys` smootherstep glides (18–45 f), `easeOut` whips/reveals, `via` points for
   curved moves, 3–5° rolls on drama, `KICKS` on impacts; every hold creeps. `dofAt`: close-ups/mediums cInf 8–14 px with
   focus on the eyes, wides 0. **Vertical frame is narrow:** half-width at distance d with vfov v is
   d·tan(v/2)·0.5625 (4 m at fov 40 → ±0.8 m), so stage characters in depth, not side by side.
6. **HUD text (`hudAt(f)`):** `[{text, y, size, color, alpha, box}]` drawn in Luckiest Guy with a dark outline. Use it for
   the ≤5 big hook words on frame 0 (they stay ~2 s), the comment question, finance footnotes/assumptions and the series
   end card ("PART <N+1> TOMORROW" / "THE END"). (Growth Plan v2: running word captions are now required, hook words are gone.)
7. **Look check (mandatory):** render stills at each shot's middle plus key beats:
   `node engine3d/render.mjs work/<dir>/web work/<dir>/stills "5,60,..." 1` then
   `python3 engine3d/sheet.py work/<dir>/stills work/<dir>/stills/sheet.jpg 6` and look at it with Read. Fix: characters cut by
   the frame edge or too small, camera inside walls/props, props within ~2 m of the lens, raised arms hidden behind heads,
   flat cards under the floor, mirrored or unreadable text, HUD over faces. Repeat until clean. (~1.5–2 s per frame.)

## Step 5 — sound + build
- **Real music first (Nicole, 7 Dec 2026: "copyright-free music that fits the video").** `music_library/<preset>/` holds real
  recorded tracks by Kevin MacLeod (incompetech.com, CC BY 4.0, downloaded by the "Fetch music library" Action, list in
  `music_library/credits.json`). In audio.py use `music = pick_music(D, preset, seed, stop=F(twist_frame), workdir=W)`
  instead of `score(...)`: it takes a fitting track for that preset/mood that wasn't used in the last 12 videos, skips its
  quiet intro, loops/fades it, stops it at the twist, and writes `work/<dir>/music_credit.txt`. With no track for that mood
  it falls back to the synthesized `score()` automatically. **The licence requires the credit in the description:** run
  `python3 tools/add_credit.py work/<dir>` after writing meta.json and before queueing (it is idempotent). Never queue a
  video that has `music_credit.txt` without the credit in its description. Never use music from anywhere else.
- `work/<dir>/audio.py` (copy `examples3d/eiffel/audio.py`, but call `pick_music` as above) + SFX cues
  (whoosh, ting, thunk, creak, rustle, pop, shh, step, chuff, whistle, slide_down, scrape, ding_cash …) on the visual beats.
  Only synthesized audio. **Warm sound (Nicole, 2 Dec: the old music sounded too dry):** `score()` tames the highs and puts the music in
  a room reverb (`warm=True`, amount set per preset; the held-chord bed is only used where it suits); never turn it off.
  **Music must change from video to video (Nicole, 7 Dec 2026: "the music is always the same, change it").** The music
  engine was rebuilt on 7 Dec (v2): every preset is now a different band with its own instruments, groove, scale, tempo
  and a catchy repeating motif, and the key changes with the seed. Pick the preset that fits THIS video's topic and mood:
  | topic / mood | preset |
  |---|---|
  | Christmas, winter, snow, holidays | festive (sleigh bells + oom-pah) |
  | history, empires, ships, expeditions, big engineering | epic (taiko + brass + strings), or heroic for a triumph |
  | superheroes, movies, sport, big wins, comebacks | heroic (fanfare brass + driving strings) |
  | inventions, lucky accidents, odd science, funny animals | quirky (woodblocks + marimba) or upbeat (marimba + claps) |
  | con artists, heists, sneaky plans, weird laws | sly (swing walking bass + clarinet) |
  | money, deals, shopping, dance/music trends | funky (slap bass + organ) |
  | unexplained events, medical/science mysteries | mystery (music box + theremin + heartbeat) |
  | creepy legends, ghosts, eerie places | spooky (3/4 music-box waltz + theremin) |
  | disasters, chases, countdowns, danger | tense (ticking clock + nervous strings) |
  | games, internet, apps, AI, records | chip (8-bit), hype (trap 808) or synthwave (80s / retro tech) |
  | heart-warming animals, friendship, family | cozy (swung Rhodes + brushes) |
  | study, late night, sleep, chill everyday science | lofi (dusty beat + vinyl crackle) |
  | space, ocean, nature awe, dreams | dreamy (lydian bells, no drums) |
  **Rotation rule:** before writing audio.py run `python3 tools/music_check.py <preset> work/<dir>`. It fails when that
  preset was used in any of the last 4 videos: then take the topic's second choice or the next-closest mood from the table.
  Never use the same preset twice in a row, and use a new seed every video. Write the chosen preset and why in PLAN.md and
  add `| music: <preset>` at the end of the video's topics_log line. The series keeps its fixed preset.
- Levels are fixed by `engine3d/mix.py` (Nicole, 2 Dec: music at **5 %** of the voice level, −26 dB gated RMS (was 10 %); SFX ~15 % with
  peaks capped at 0.35× the voice peak — the voice must be easy to follow). Never raise them. The voice is only changed by `tools/tighten_voice.py` (shorter pauses).
- `bash engine3d/build.sh work/<dir>` renders all frames (resumable), mixes, masters to ~−14 LUFS and writes
  `work/<dir>/final.mp4` + `qa_sheet.jpg`. Look at the QA sheet; frozen spans ≥0.4 s or black frames need a fix.
  Run the render with Bash `run_in_background` and poll it (it takes ~30–45 min for 40 s); don't run other heavy jobs meanwhile.
- Check: duration 35–62 s, 1080×1920, audio present.

## Step 6 — metadata (`work/<dir>/meta.json`)
```json
{"title": "Why You Can't Tickle Yourself 🤔 #shorts",
 "description": "<1–2 sentence hook caption>\n\nSources: <short source names>\n\n#shorts #science #funfacts",
 "tags": ["shorts", "science", "fun facts"],
 "publish_at": "2026-11-17T06:00:00+01:00",
 "category_id": "27",
 "made_for_kids": false}
```
- Title ≤ 70 characters, curiosity hook, no clickbait lies, max one emoji.
- Description: caption + "Sources:" line + **2–4 hashtags** total plus `#shorts`.
- Finance videos: add "Not financial advice." to the description.

## Step 7 — queue for upload (the `queue` branch)
Releases are not available to this session; videos are queued by pushing them to the
`queue` branch. The GitHub Action (every 3 hours, at :23) uploads each folder, then removes it from that branch.
Tag = `video-<YYYYMMDD>-slot<N>` (date = publish day). Asset names MUST be `video.mp4` and `meta.json`.
```
QD=/tmp/queue-wt
rm -rf $QD; if git ls-remote --exit-code --heads origin queue >/dev/null; then
  git fetch --depth 1 origin queue && git worktree add -f $QD FETCH_HEAD
else   # branch is deleted when empty -> start a fresh one
  mkdir -p $QD && git -C $QD init -q -b queue
fi
for each finished video:
  python3 tools/add_credit.py work/<dir>   # music licence credit (no-op without library music)
  mkdir -p $QD/<tag> && cp work/<dir>/final.mp4 $QD/<tag>/video.mp4 && cp work/<dir>/meta.json $QD/<tag>/meta.json
cd $QD && git add -A && git commit -m "queue <date>" && git push origin HEAD:queue
cd - && (git worktree remove --force $QD 2>/dev/null || rm -rf $QD)
```
If the push is rejected (the Action just cleaned the branch), redo the fetch/worktree step and push again.
After pushing, **start the upload right away**: trigger the `upload.yml` workflow (workflow_dispatch on `main`,
GitHub MCP `actions_run_trigger` → `run_workflow`). GitHub's scheduled :23 runs are often skipped or delayed by hours,
so don't rely on them. A minute later, check `state.json` on main to confirm each tag shows up with mode "scheduled".
Push all videos of this run in one commit. Never put mp4/wav files on `main`.

## Step 8 — log + summary
Append one line per video to `topics_log.md`:
`- 2026-11-17 slot1 | A numbers | Black Friday deals | sources: which.co.uk …`
Commit `topics_log.md` and the `work/<dir>/` sources (script.txt, sources.md, PLAN.md, phrases.json, web/*.js, web/index.html,
audio.py, meta.json only — never frames, wav or mp4) and push. Leave the voice files in `voice_inbox/`.

Finish every run with one SendUserMessage: videos queued (title, publish time, the idea card: hook / twist / true or legend),
scripts written for the day after, slots skipped and why, ElevenLabs credits left, problems.

## If something fails
Skip that video, log the reason in `topics_log.md` under `## Problems`, and continue with the others.
Never queue a video whose facts you could not verify.
