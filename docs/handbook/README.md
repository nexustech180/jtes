# JTES Platform Handbook — deck source

`docs/JTES-Platform-Handbook.pptx` is generated from the scripts in this folder.
Edit the scripts, not the .pptx — a hand-edit is lost the next time anyone rebuilds.

## Rebuild

```
npm install pptxgenjs      # once
node build.js              # writes JTES-Platform-Handbook.pptx
```

Then copy the result over `docs/JTES-Platform-Handbook.pptx`.

## Layout

| File | Slides |
|---|---|
| `lib.js` | Palette, type scale and the card / step / table helpers every section uses |
| `build.js` | Deck setup, page numbering, section order |
| `s1_open.js` | Cover, how to use it, the three sites, architecture, tooling, data map |
| `s2_site.js` | Part 2 — the public jtes site, page by page |
| `s3_admin.js` | Part 3 — the fourteen admin panels and their task steps |
| `s4_editing.js` | Part 4 — Visual Edit Mode and the Site Content editor |
| `s5_learn.js` | Part 5 — JTES Learn, student side and admin side |
| `s6_ops.js` | Part 6 — deploying, configuration, security posture, troubleshooting |
| `s7_future.js` | Part 7 — change triggers, roadmap, domain migration, cost outlook |

## Two rules

1. **No secrets in the deck.** Configuration is described by name and by what breaks
   when it is missing — never by value. Keep it that way; a deck gets emailed around.
2. **Update it after the domain migration.** Slides 3, 51 and 52 name the current
   `*.jassan.workers.dev` addresses. They are wrong the moment Phase 1 lands, and
   slide 52 lists updating this handbook as a migration checklist item.

## Notes on the helpers

`steps()` measures its own text and grows each row to fit, so a longer description
pushes the rows below it down rather than overlapping them. `rowH` is a *minimum*,
not a fixed height. The character-width constant in `estLines()` (0.55 em) was
calibrated against rendered output — lower it and long descriptions start colliding.
