# UX review

Neon Bay update: the `/experimental3d` route now uses a steampunk espionage terminal in SVG/CSS, with a tuning and interception mission. The references below to the old scene (video, portal, energy and signals) are historical. The diagnosis and the current validation script are in [Experimental3D/README.md](./src/Pages/Experimental3D/README.md).

## Direction

The site presents the professional track record and a study lab. The copy should lead to real evidence: experience, code, demos and the résumé. Do not use fictional testimonials, unsourced metrics or promises of results.

## Reviewed pages

| Route | Changes |
| --- | --- |
| `/` | Study lab, professional introduction and skills ribbon. |
| `/portfolio` | Content hierarchy, track record, studies, résumé and direct contact. |
| `/agency` | Forma: conceptual agency with a green visual direction, mobile menu, filterable gallery, details in a dialog and expandable notes. |
| `/landing` | Interface study labeled as such, real evidence, FAQ and contact without a fake "sent" state. |
| `/pomodoro` | Initial guidance, more compact layout, shortcuts that respect fields and buttons, data restoration and cycles linked to the selected task. |
| `/generative` | Explicit controls, real pause, immersive mode, help, capped resolution and animation stopped in hidden tabs. |
| `/experimental3d` | Scene pause, labeled controls, reusable ribbon with the portal state and navigation to other studies. |
| `/admin/chat` | Permission derived from the current user and a navigation exit in restricted-access or unavailable states. |
| Other paths | 404 page with navigation alternatives, instead of silently showing the home page. |

## Shared components

- `Ribbon`: ribbons in different tones, paused by button, hover or focus, and respecting reduced motion. The decorative copy is hidden from screen readers.
- `StudyGuide`: study context, next experiment and access to the code.
- Text can be selected and copied. Shared buttons have a keyboard focus indicator.

## Important behaviors

- The landing form prepares an email in the visitor's mail app. It does not send messages through the API and does not claim delivery. Direct email and LinkedIn are offered as alternatives.
- When the Pomodoro is reopened, saved data is loaded before the initial write. The timer comes back paused, keeping the remaining time.
- A cycle with no linked task is not automatically credited to the first task in the list.
- Ribbons were not added to the Pomodoro focus area or over the generative art.
- The old `/custom` demo route, which had no content of its own, now falls through to the 404 handling.

## Verification

Build, TypeScript and lint were run. The code review and local HTTP responses do not replace interaction tests in the browser.

Before publishing, check manually:

1. Navigation between pages, anchors and the résumé download.
2. Every page at 360 px, 768 px and desktop, in the available themes.
3. Ribbons: pause, resume, keyboard and the reduced-motion preference.
4. Landing: invalid fields, opening the draft and alternatives when there is no mail app.
5. Pomodoro: create two tasks, select the second, complete a cycle and confirm only it got credit. Reload and check tasks, cycles and remaining time.
6. Generative art: pause, change settings, switch tabs and enter/leave immersive mode with Esc.
7. Dock: pause video and effects, toggle portal, energy and signal.
8. Administration: visitor, regular user, administrator and unavailable backend. Real users are not needed to review the public pages.

Sign-in, message delivery and external services need their own validation against a test backend environment. This review started locally; the release preparation is recorded at the end.

## Forma and responsiveness round

### Code fixes

- The Container component referenced a class that did not exist; it now uses the class actually declared in the CSS Module.
- Lab cards: grid children can shrink, height follows the content, headers and tags wrap. Hover preview is disabled on touch.
- Portfolio: study grid in two columns, one on phones; the menu switches to the compact version on tablets. Expanded experiences no longer have a hard 800 px limit.
- Landing: expanded FAQ answers are no longer capped at 300 px.
- Pomodoro: tabs with accessible labels and arrow, Home and End navigation; tasks, playlist, statistics and buttons fit long content.
- Chat: modals use the available height; the message area scrolls without pushing the input out of the panel. The conversation list no longer requires a 280 px minimum width.
- Authentication: sign-up form in a single column on small screens and a modal whose height is bounded by the dynamic viewport.
- Generative art: bottom panel on phones and scrollable controls on short screens.
- Dock: wrapping controls, reserved top space and action buttons with a minimum height.
- Guides between studies: the width accounts for outer margins, so it never exceeds the viewport.

### Coverage and limits

Build, TypeScript, lint and local HTTP responses were checked. CSS Module references were audited in 86 components. This verifies code and integration; it does not prove appearance or behavior in the browser.

The built-in browser did not start due to an environment failure. Visual and interactive inspection is still pending, including confirming that no content is clipped.

Matrix for the next check:

| Screen | Routes and states |
| --- | --- |
| 320, 360 and 390 px | Every route, cards, open menus, forms, long text and buttons. |
| 768 and 1024 px | Column changes, compact navigation and settings panels. |
| 1440 and 1920 px | Max width, alignment, images and spacing between sections. |
| 844 × 390 px | Modals, panels and controls in landscape. |
| 200% zoom | Reading, wrapping, focus and access to actions. |

On Forma, test the three filters, the four dialogs, Esc, focus return, the mobile menu and the two expandable notes. On the Pomodoro, open the three tabs and the settings modals. On the chat, check the list, the conversation and the message field against a test backend. Repeat the routes that offer themes in light and dark modes.

### Legacy code noticed

ReplyModal and Confetti import missing CSS files, but they are not used by the current routes. AdvancedProfilePhoto also has a missing class reference and belongs to the old hero. These components were kept; a separate cleanup can remove them once it is confirmed they will not be reused.

## Micro-interactions

- Copy email in the portfolio, landing and Forma contacts: confirmation only after the copy actually completes. If permission is denied or the API is missing, a selectable field allows copying manually.
- Buttons and links get brightness feedback while clicked or tapped, without shifting the layout. High-contrast mode uses the system outline.
- Lazy-loaded routes have an accessible loading state, with no fake progress or artificial wait. After eight seconds, guidance appears to wait or return to the lab.
- Deleted tasks can be restored in reverse order, with their data and progress. There is no undo deadline while the page stays open. Leaving or reloading the page ends that recovery history; tasks already restored stay in local storage.
- Undo restores the task selection only if it was active and no other task is selected. It does not start the timer.

Automated tests for the task logic: `npm run test:tasks`. Six scenarios cover deletion, restoration, multiple deletions, missing identifier, duplicate prevention and recovery into an empty list.

Pending manual checks:

1. Copy the email and paste it into an editor; repeat with clipboard permission blocked.
2. Browse with a slow network and cache disabled to see the loading state; check that already-loaded pages get no artificial delay.
3. Delete two tasks and undo twice; check progress, active selection and persistence after reloading.
4. Check click/tap, keyboard navigation, screen reader and high-contrast mode.

## Release preparation — 2026-09-21

- Reproducible install with `npm ci` and `npm --prefix backend ci`.
- `npm run build:full`, `npm run lint` and the six `npm run test:tasks` tests passed.
- The build preview responded on the public routes, the admin route and the fallback. This verifies file delivery, not authentication or visual rendering.
- The résumé and local images were included in the build. The `.env.local` and `backend/config.env` configuration files stay out of Git.
- npm reported zero vulnerabilities in the frontend and eight moderate ones in the backend. No automatic dependency update was applied in this release.
- Fixed the scroll container that kept its position when entering the portfolio and the wrapping of the "Produtividade" tag on the cards.
- Visual inspection and the manual tests described above are still pending due to the built-in browser failure.

The release follows `DEPLOYMENT.md`: push to `main` and the existing GitHub Pages workflow. To undo, run `git revert` on this delivery's commit and publish the revert, preserving history.
