# Requests from Opus-A (p7-speed, p7-braking)

## 1. tests/e2e/smoke.js: stale assertion once p7-braking exists
- Line ~43 asserts `.map-node[data-lesson="p7-braking"]` has `data-state="soon"` (placeholder). Now that p7-braking is written,
  the node is `locked` (prerequisites p7-speed + p7-friction not yet passed), so `node tests/e2e/smoke.js` fails at that step.
- Proposal: assert `locked` instead of `soon` (or pick a lesson that will stay a placeholder, or check "not open").
- Verified: a copy of smoke.js with only that assertion changed to `'locked'` passes end to end (scratchpad/opus-a/smoke-patched.js).

## 2. (minor, optional) SVG text size on phones
- Widgets use a 640-unit viewBox like the gold lesson, so 14-unit labels render ~7-8 px at 390 px width. Layout does not break,
  but small labels are hard to read on a phone. Not blocking (v1 targets computers). Possible core option later: a CSS
  class or helper to switch a widget to a taller, narrower viewBox under ~480 px.
