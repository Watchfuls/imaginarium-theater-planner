# Published strategy guidance

The public **Strategy Guide** has three sections: Reaction Blessings, Mystery
Caches and General Tips. Challenge Setup shows the selected opening characters'
trial weapon and artifact set, with an optional note for a relevant limitation.
There are no public rating forms or personal-note fields.

## Maintaining the content

`src/data/theater-strategy.json` is the published source. It contains the three
sections and `trialBuilds`, keyed by season number and then character name.
Season-specific blessing entries have a `season` value; omit it for guidance
that applies to every rotation. Trial equipment never falls back across seasons.
Do not substitute recommended equipment for an unverified trial loadout.

Run `npm.cmd run dev` on Windows. The Strategy Guide's development-only
**Edit published guidance** control edits titles, priorities, effects and notes,
and can add entries. Challenge Setup's **Edit trial builds** control edits the
weapon, artifact set and note. The draft is saved under
`itp-strategy-editor-draft-v1` in the development browser only. Storage failure
is reported rather than claiming the draft was saved.

Use **Export strategy JSON**, replace `src/data/theater-strategy.json` with the
export, run the checks, then commit and publish through the existing Pages
workflow. Browser drafts do not publish changes. The production build ignores
the editor draft and omits all author editing/export controls.

## Content sources and qualifications

- User request, 1 December 2026: publish the author's guidance only; explicitly
  explain that the Mystery Cache pool can run out, leaving blessing levels.
- User's `Imaginarium Theater 6.0.md` and `6.1.md`: early choice-control caches,
  paid cache value, recruitment/blessing discounts, combat income, raw blessing
  damage versus character buffs, and planning the Lunar stages late in the run.
- Latest `Imaginarium Theater 7.2.md` and `Imaginarium Theater Season 30.md`:
  character allocation, Energy/Favonius, borrowing, supports, team-dependent
  blessings and mechanic counters. Source folder:
  `C:/Users/gregh/Documents/Genshin/Imaginarium Theater Guides`.
- [Fandom's event catalog](https://genshin-impact.fandom.com/wiki/Imaginarium_Theater/Events):
  concise effect/name checks for the listed blessing branches and cache
  families. Retrieved search content on 1 December 2026; direct page access was
  blocked. The table includes historical variants. The UI avoids copying old
  numeric values or presenting every historical variant as a current offer;
  readers should match the actual offered effect. Priorities are conditional
  editorial guidance derived from the user's notes, not source-provided tiers.
- [Character Trial](https://genshin-impact.fandom.com/wiki/Character_Trial):
  trial equipment can differ by event/context. Older-season equipment was not
  used to fill Season 30's trial data. KQM recommended-build pages were examined
  before the user clarified the scope; none of those recommended builds were
  substituted for trial equipment.

## Season 30 trial equipment — user supplied

The user directly provided these on 1 December 2026:

| Character | Trial weapon | Artifact set |
| --- | --- | --- |
| Arlecchino | Ballad of the Fjords R1 | 4pc Fragment of Harmonic Whimsy |
| Bennett | Sapwood Blade R1 | 4pc Noblesse Oblige |
| Furina | Fleuve Cendre Ferryman R1 | 4pc Golden Troupe |
| Xingqiu | Sacrificial Sword R1 | 2pc Noblesse Oblige + 2pc Heart of Depth |
| Navia | Tidal Shadow R1 | 4pc Nighttime Whispers in the Echoing Woods |
| Illuga | Favonius Lance R1 | 4pc Silken Moon's Serenade |

The user also specified that the four-star trials are C0, and that Illuga's
off-field Geo application requires C2. His card therefore warns that this
trial's Silken Moon's Serenade uptime is limited. This is user-supplied current
trial information, not an inferred recommended build.

## Verification

- `npm.cmd test`: includes data validation, combined filtering, season isolation
  and exact-season trial equipment tests.
- `npm.cmd run test:browser`: existing planner-wide regression suite.
- `node scripts/strategy-browser-checks.mjs`: isolated development/production
  browser checks for guidance filters, author draft persistence, trial gear
  editing, mobile fit and production read-only controls. It uses fresh browser
  contexts and never modifies real saved plans.

Latest validation: production build and all 128 unit tests pass; the focused
strategy browser checks pass, including actual portrait loading and all six
user-confirmed loadouts. Existing planner-wide browser checks pass through
planning, backups, navigation, mobile and sticky-header coverage, then stop
at the old Act 8 assertion expecting two cooking-pot gauge badges. Current
Season 30 Act 8 is Radiant Moongecko, so that Season 29-specific fixture needs
a separate update. No gameplay data was changed to satisfy that assertion.

Opening trial-character names link to their direct CrimsonWitch build pages
and open in a new tab with noopener/noreferrer. The six Season 30 URLs were
checked against the public site navigation and returned HTTP 200 on
1 December 2026. These are general build-guide links; the equipment shown
on the planner cards remains the user-confirmed trial equipment.

Character names throughout the roster, setup, assignments, recruitment and notable-character lists link to CrimsonWitch build guides in a new tab. Shared URL aliases in src/characterBuildGuides.ts cover abbreviated display names. Selection controls keep guide activation separate from selection; scripts/character-guide-browser-checks.mjs verifies those interactions.

Challenge Setup places Opening Character Trial Builds directly below Boss preview. Both use arrow controls: bosses collapse to a single scrolling icon row, while trial builds collapse to the title. Trial equipment uses local icons with hover/focus labels, including separate icons for mixed artifact sets. Equipment PNGs in src/assets/trial-equipment come from enka.network/ui; artifact IDs were checked against theBowja/genshin-db. Run scripts/compact-preview-browser-checks.mjs for layout, icon loading, controls and button alignment checks.

## WIP content revision

User requested the live Strategy Guide be labelled WIP, with all previously implemented blessing/cache guidance removed. Both published entry arrays and their previous introductions are cleared; the standalone cache advice callout is also removed. General Tips is the initial tab. Trial builds remain unchanged.

Tip sources: General Tips in Imaginarium Theater Season 30.md (eight points, including the Season 30 enemy-counter subpoints) is the primary source. General Tips in Imaginarium Theater 7.2.md and 6.22.md supplies the recurring topics of alternate teammates/reaction buffs, reaction-dependent characters (Mualani), and checking buff damage. Earlier General Tips in 6.2.md, 6.1.md, 6.0.md and 5.8B.md repeat these topics. The historical outline topics are lightly expanded into readable sentences without importing old-season lineups or numerical claims. Source folder: C:/Users/gregh/Documents/Genshin/Imaginarium Theater Guides.

## General Tips document update — 2 December 2026

Expanded General Tips from the user-approved Google Doc, Imaginarium Theater – General Guide Notes:
https://docs.google.com/document/d/160f808pgkXZz3lSKBqZHNh8BnjPJZH8Os76Uj_yolpo/edit

Merged overlapping planning, defensive-role, borrowing, blessing and equipment advice into existing cards. Added Monolith utility (Season 30 only), support artifact sets, Arcana timing and rewind-checkpoint reminders. Existing IDs, trial builds and season-specific enemy tips are preserved. Blessing and Mystery Cache sections remain WIP.

The source explicitly marks several mechanics for verification. Deferred exact cache prices/reward pools, blessing-level formulas, doubled guest-star bonuses, rewind counts/checkpoint examples, and unnamed character/enemy examples. Cache-specific advice remains deferred alongside the WIP cache section. These are editorial follow-ups, not published claims. The general tips are paraphrased from the user's notes without independent mechanics research.
