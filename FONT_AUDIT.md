# Font audit

Audit captured before changing typography. Computed samples were inspected with Chrome DevTools at 1440px; sizes are CSS pixels.

## Fonts and sources found

| Source | Font or family | Finding |
| --- | --- | --- |
| `frontend/index.html` | Space Grotesk, Inter | Google Fonts stylesheet loaded Space Grotesk 500/700 and Inter 400/500. |
| `frontend/src/styles/globals.css` | Space Grotesk, Inter | Global declarations and utility classes referenced both families. |
| `frontend/tailwind.config.js` | Space Grotesk, Inter | `fontFamily.display` and `fontFamily.body` mapped to the old families. |
| `frontend/src/components/common/AurixLogo.jsx` | Space Grotesk | Inline SVG `fontFamily` set the wordmark family. |
| `frontend/src/components/animations/SectionReveal.jsx` | System font stack | Inline font-family fallback; not a separately loaded web font. |
| `frontend/src/` | `font-display` utility | Used on headings as well as body copy, labels, and buttons; each use needs to follow its semantic role. |
| `frontend/package.json` and lock file | None before this change | No font packages were present at baseline. |
| Icon package | `lucide-react` | SVG icon library, not a text font; retained unchanged. |

No other HTML entry files, font provider links, `@font-face` declarations, or text-font packages were found at baseline.

## Computed-style samples

| Element | Computed family | Weight | Size / line height | Notes |
| --- | --- | ---: | --- | --- |
| AURIX wordmark | Space Grotesk | 700 | 32px / 51.2px | SVG text; -1px letter spacing. |
| Navigation link | Inter | 500 | 14px / 20px | |
| Hero heading (`h1`) | Space Grotesk | 700 | 16px / 17.6px | Visible word spans apply their own sizing. |
| Countdown digits | Space Grotesk | 700 | 30px / 33px | |
| Body paragraph (hero tagline) | Space Grotesk | 400 | 20px / 22px | Incorrectly used display family. |
| Button / CTA link | Space Grotesk | 600 | 14px / 15.4px | Incorrectly used display family. |
| Login input | Inter | 400 | 14px / 20px | |
| Form label | Inter | 400 | 12px / 16px | 3.6px letter spacing. |
| Event card title | Space Grotesk | 700 | 20px / 22px | |
| Footer link | Inter | 400 | 14px / 20px | |

## Replacement decision

Replace Space Grotesk with Unbounded for display text (headings, wordmark, hero title, countdown digits, and section titles). Replace Inter and every other text-font reference with Manrope for body text, navigation, controls, labels, and buttons. Preserve `lucide-react` and other SVG icons; they are not font-family replacements.
