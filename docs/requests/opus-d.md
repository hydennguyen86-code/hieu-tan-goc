# Opus-D: requests / findings for Fable

1. **tests/e2e/smoke.js line 43 now fails (not caused by Opus-D).** It asserts the map node `p7-braking` has `data-state="soon"` (lesson not written yet). Opus-A has since written `lessons/p7-braking/lesson.js`, so the node is `locked`. Proposal: assert on a lesson that stays unwritten, or accept `locked|soon`.
2. Note for test writers (no change needed): arrays created inside the `vm` context of `tests/helpers.js` fail `assert.deepEqual` against plain arrays (different realm). Spread them first (`[...arr]`) or JSON round-trip.
3. Manifest: no change requested. c7-molecules summary links to c7-elements + c7-valence; c7-valence links to c7-molecules + c7-elements.
