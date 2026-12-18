# Making project and contact links usable without JavaScript

**Scope:** A focused accessibility redesign of the portfolio homepage. The redesign was merged into the portfolio’s main branch. It is not a full WCAG audit or a claim of conformance.

## What changed

- **Content worked only after JavaScript revealed it.** The previous CSS made sections transparent until an observer ran. With JavaScript disabled, or when reading browser storage threw an error, neither of the two project cards nor any of the five contact links was visually drawn. Content is now visible by default. Theme switching still works for the current visit if saving the preference fails; its control is hidden when JavaScript is off.
- **Some text was too faint.** Updated the colors without changing the layout, and checked the primary button with and without hover. Selected examples are measured against the [WCAG 2.2 4.5:1 threshold for normal text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

| Text and background | Before | After |
| --- | ---: | ---: |
| Project metadata, light | 3.63:1 | 6.49:1 |
| Project metadata, dark | 2.95:1 | 6.53:1 |
| Hero chip, light | 4.24:1 | 5.29:1 |
| Primary button, dark | 3.05:1 | 6.12:1 |

- **Keyboard navigation and motion.** Added a visible first-Tab skip link and focus outlines. Project and Contact jumps clear the fixed header. The reduced-motion setting disables transitions, the status pulse and hover shifts. Both existing email links and all project destinations are unchanged.

## Verification

Retested the exact HTML from the live site against the revised file in Chromium at 360 and 1440 CSS pixels. All seven project cards/contact link elements were visible under both failure conditions on the revised page. Also checked keyboard skip navigation, heading offsets, theme persistence, reduced motion, no horizontal page overflow, and normal/hover text contrast in both themes. Tests ran locally with external resources blocked. This does not cover screen reader announcements, real phones, browser zoom, all color combinations, or other browsers.

To reproduce from the repository (requires Python and Git):

```sh
python -m pip install playwright
python -m playwright install chromium
mkdir -p /tmp/portfolio-audit
git show 7adbbca6509ba250a00062e6d836e10d31243a3d:index.html > /tmp/portfolio-audit/baseline.html
cp index.html /tmp/portfolio-audit/index.html
python -m http.server 8783 --bind 127.0.0.1 -d /tmp/portfolio-audit
```

In another terminal, run `python audit_test.py`. Set `CHROMIUM_PATH` only if using a custom Chromium installation.
