# Font replacement baseline

Baseline commit: `01c7332` (`baseline`) on branch `font-premium`.

Commands were run from `frontend/` before font changes:

| Check | Result | Notes |
| --- | --- | --- |
| `npm install` | PASS | Completed successfully; npm reported 4 existing vulnerabilities (2 moderate, 2 high). |
| `npm run build` | PASS | Production build completed. |
| `npm run lint` | PASS | Lint completed. |
| `npm run test --if-present` | NOT AVAILABLE | No test script is defined in `package.json`. |

Baseline screenshots: 15 files in `font-proof/before/`, covering the home page, navigation, an event page, login, and footer at 375px, 768px, and 1440px.

No baseline test or lint failures were reported. The four npm audit findings were present before the font dependencies were added.
