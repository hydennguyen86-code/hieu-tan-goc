# Sonnet-E2E: findings (tester only, no app code changed)

Run: `node tests/e2e/full.js` (npm test 146/146 green; smoke.js red = known stale assertion, p7-braking 'soon' -> now 'locked'; not fixed).
Both viewports (1280x800, 390x844): 16/16 lessons walked through all 7 steps WITHOUT unlockAll, prerequisite chain opened by itself, 0 console errors, every auto task ticked by real interaction. ~438 screenshots docs/screenshots/e2e-*.png. Raw data: scratchpad/sonnet-e2e/results.json.
Environment: headless, no Internet: YouTube/PhET iframes not loaded; only hrefs, target=_blank and offline fallback were checked.

## Nặng
1. **Core, Parent page @390: horizontal scroll 129px** (page 519px wide; header, h1 and cards cut off). Table `.ptable` inside `.table-scroll` still widens the page. Steps: phone, Bố mẹ, pass gate. Image: docs/screenshots/e2e-parent-phone-phone.png. Suspect: css/app.css (.parent-profile / .table-scroll min-width), js/views.js parent table.
2. **Core/all lessons, SVG text unreadably small on phone**: Big-picture (summary) figures render text at about 4.5-5.4 px effective on 390px (all 16 lessons); why/explore figures 5-6.5px; c7-elements periodic table cell labels (group, Z, mass) about 6px. Images: e2e-p7-speed-summary-phone.png, e2e-c7-elements-explore-phone.png. Already noted by Opus-A (640-unit viewBox). Suspect: KL.svg / figure container (no narrow-viewBox option), every lesson's summary figure.

## Nhẹ
3. **m7-parallel (content/widget)**: explore widget draws hard-coded Vietnamese "lệch 15°" in the SVG, so it shows in EN mode (lessons/m7-parallel/widgets.js:228, uses txt() with no en). Also 'b' label overlaps "trượt xuống dọc c" in the why-step figure (lessons/m7-parallel/lesson.js:91, about 33% overlap; both viewports). Images: e2e-m7-parallel-why-desktop.png, e2e-m7-parallel-explore-used-en-desktop.png.
4. **m3-mul-div (content)**: why-step figure, labels "3 hàng, mỗi hàng 4"/"3 rows, 4 in each" overlap "3 × 4 = 12" (50%) and "4 rows..." vs "4 × 3 = 12" (85%) in VI+EN mode (lessons/m3-mul-div/lesson.js:19). Image: e2e-m3-mul-div-why-desktop.png / -phone.png.
5. **Core: profile name in EN mode**: "Hi Em Út!" greeting keeps Vietnamese name with diacritics (expected per spec, only a scanner false positive). No action.
6. **Naming**: parent screenshot name duplicated in my own script only (e2e-parent-phone-phone.png); no app issue.

## Gợi ý
7. **Core: import of a valid but empty backup** (`{"app":"kid-learning","schema":1,"profiles":{}}`) silently replaces ALL progress with no confirm and no diff warning (store.importJSON/normalize, views.js import). Garbage, wrong schema, array and non-JSON are rejected with data intact.
8. Review queue: live session shows 1 adjacent same-lesson pair per session (caused by re-queued "Quên" card at the end); queue from `KL.srs.due` itself has 0 adjacent pairs. Acceptable.
9. Videos: p7-speed 4/5 verified; s3-plant-parts has no verified video (3 search links); several c7/m3 lessons have only 1 verified video. All hrefs are youtube.com and open in a new tab.

## Checked OK
Locked chain (braking needs both speed AND friction; c7 and m3 chains), locked screen and deep-link block; needs-work (>30% first-try misses) keeps dependants locked, redo with all-right gives "Đã vững" and opens dependant; wrong answers each have own feedback, 2 misses show 2 videos; PhET href form and offline fallback; review after +4 days: 97 cards/11 lessons (g7), 36 cards/5 lessons (g3), 4 ratings, forgot-twice video, summary; parent gate (wrong/non-numeric rejected, re-locks), rename, unlock, export JSON (parseable, progress+cards), reset lesson, re-import restores, junk rejected, reload persists; profiles isolated; grade-3 font larger (20 vs 18px desktop, 18 vs 16.5 phone); map node counts (11 / 5 / 16 all), locked node click.
Language VI / VI+EN / EN: all 16 explore widgets in used state plus 6 lessons x 7 steps and home/map: only finding 3 (and the name).

## Content read (heuristics over all 16 + manual read of braking, sound, reflection, elements, molecules, fractions, day-night)
No scientific error found: braking numbers (11+9=20 m, 22+35 m), 340 m/s, 20-20000 Hz, helium in VIIIA, NaCl lattice callout, mirror "front-back" all correct. Not manually read in full: p7-friction, p7-speed, c7-atom, c7-valence, m7-*, m3-perimeter-area, s3-plant-parts.
