# Quality gates and migration plan

Installation measurement: 2026-10-06. React 19 / Vite / TypeScript, Express / Firebase Admin and Node tests, managed by npm. ESLint 9.39.5. Sources in src/, backend/src/ and api/. The @src, @components, @assets, @pages, @theme, @hooks and @context aliases are resolved by the existing tsconfigs.

The three CommonJS rules were copied unchanged from [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit/tree/main/templates/eslint). The original verifier lives in tests/qualityRules.verify.mjs and is part of npm test. .prettierignore protects the copies. The mjs configs are adaptations of the same vendor's examples.

## Scope and limits

- 350 physical line ceiling, including comments and blank lines; tests are explicitly included. No ceiling was raised.
- The vendor ignores ALL files named index.*, types.*, interfaces.*, constants.*, dtos.*, enums.* and vo.*, even if they contain implementation. This is a real limitation of the copied rule, not proof that those files are small. We did not change the plugin to hide this limitation.
- UI in src/Pages, src/components and the src/main.tsx entry must not import backend/src. Backend routes and api/ must not import config/firebase.ts directly; they must use repositories. quality/no-direct-data-access enforces the current relative names/aliases, import-x checks the real resolution.
- Single database client: db in backend/src/config/firebase.ts. Middleware and infrastructure services remain legitimate consumers.
- No logging adapter existed at installation time. The refactoring stage will create explicit adapters for browser, backend and serverless; only those files may use console.
- The fast lint does not build a TypeScript program. npm run lint:types is the separate stage with projectService, never added to pre-commit.
- Absolute Vite assets only resolve when the file actually exists under public/. Two missing CSS files are real diagnostics, not excluded from the rule.

## Measured baseline (installation, before refactoring)

Fast: 171 warnings, 0 errors. With types: 1078 warnings, 0 errors. Rules with zero violations start as error; the rest carry a baseline count next to the configuration and stay as warn during the migration.

| Rule (fast lint) | Warnings |
| --- | ---: |
| complexity | 42 |
| quality/no-direct-console | 39 |
| max-statements | 37 |
| max-lines-per-function | 24 |
| quality/max-lines | 8 |
| quality/no-direct-data-access | 6 |
| import-x-debt/no-restricted-paths | 6 |
| max-depth | 4 |
| import-x/no-unresolved | 2 |
| max-params | 2 |
| max-nested-callbacks | 1 |

| Rule (typed lint, includes fast) | Warnings |
| --- | ---: |
| @typescript-eslint/no-unsafe-member-access | 590 |
| @typescript-eslint/no-unsafe-argument | 188 |
| @typescript-eslint/no-unsafe-assignment | 77 |
| complexity | 42 |
| quality/no-direct-console | 39 |
| max-statements | 37 |
| @typescript-eslint/no-unsafe-call | 24 |
| max-lines-per-function | 24 |
| @typescript-eslint/no-misused-promises | 16 |
| quality/max-lines | 8 |
| @typescript-eslint/no-floating-promises | 8 |
| quality/no-direct-data-access | 6 |
| import-x-debt/no-restricted-paths | 6 |
| max-depth | 4 |
| @typescript-eslint/restrict-template-expressions | 2 |
| import-x/no-unresolved | 2 |
| max-params | 2 |
| @typescript-eslint/no-unsafe-return | 2 |
| max-nested-callbacks | 1 |

| File | Typed warnings |
| --- | ---: |
| src/components/generative/PatternCanvas/InfiniteGenerator.ts | 770 |
| backend/src/routes/chat.ts | 30 |
| backend/src/routes/auth.ts | 25 |
| src/components/auth/SimpleAuthModal/GoogleLogin.tsx | 19 |
| src/services/chatService.ts | 19 |
| backend/src/routes/googleAuth.ts | 13 |
| backend/src/middleware/accountRateLimiter.ts | 11 |
| src/components/auth/LoginForm/index.tsx | 11 |
| src/components/auth/RegisterForm/index.tsx | 11 |
| src/components/auth/SimpleAuthModal/index.tsx | 10 |
| src/components/pomodoro/MusicPlaylist/index.tsx | 8 |
| backend/src/routes/contact.ts | 7 |
| backend/src/routes/portfolio.ts | 7 |
| backend/src/middleware/rateLimiter.ts | 6 |
| backend/src/routes/analytics.ts | 6 |
| src/components/pomodoro/MusicSettings/index.tsx | 6 |
| src/privacy/consent.ts | 6 |
| src/services/chatEvents.ts | 6 |
| src/Pages/Experimental3D/SignalConsole.tsx | 5 |
| src/components/chat/ConversationList/index.tsx | 5 |
| src/components/notifications/ChatNotifications/index.tsx | 5 |
| src/components/chat/WhatsAppChat/index.tsx | 4 |
| src/components/notifications/NotificationCenter/index.tsx | 4 |
| src/components/theme/DayBackground/index.tsx | 4 |
| src/context/PomodoroContext.tsx | 4 |
| backend/src/index.ts | 3 |
| src/components/chat/FloatingChatButton/index.tsx | 3 |
| src/components/chat/MessageInput/index.tsx | 3 |
| src/components/home/ModernHomePage/index.tsx | 3 |
| src/components/pomodoro/LofiPlayer/index.tsx | 3 |
| src/components/pomodoro/TimerControls/index.tsx | 3 |
| src/components/portfolio/PortfolioNav/index.tsx | 3 |
| src/components/theme/StarfieldBackground/index.tsx | 3 |
| backend/src/middleware/auth.ts | 2 |
| backend/src/routes/security.ts | 2 |
| backend/src/services/sessionService.ts | 2 |
| src/Pages/Chat/index.tsx | 2 |
| src/Pages/Experimental3D/index.tsx | 2 |
| src/components/chat/ModernChat/index.tsx | 2 |
| src/components/common/BackButton/index.tsx | 2 |
| src/components/common/CopyEmailButton/index.tsx | 2 |
| src/components/pomodoro/TaskList/index.tsx | 2 |
| src/config/app.config.ts | 2 |
| src/hooks/useAnalytics.ts | 2 |
| backend/src/middleware/adminAuth.ts | 1 |
| backend/src/middleware/cors.ts | 1 |
| backend/src/middleware/errorHandler.ts | 1 |
| backend/src/middleware/securityLogger.ts | 1 |
| backend/src/services/chatEvents.ts | 1 |
| backend/src/services/inputValidation.ts | 1 |
| src/Pages/AdminChat/index.tsx | 1 |
| src/Pages/AgencyStudio/index.tsx | 1 |
| src/Pages/Experimental3D/components/SectorMap.tsx | 1 |
| src/Pages/Experimental3D/consoleState.ts | 1 |
| src/Pages/Experimental3D/missionState.ts | 1 |
| src/Pages/GenerativeArt/index.tsx | 1 |
| src/Pages/Pomodoro/index.tsx | 1 |
| src/Pages/Portfolio/index.tsx | 1 |
| src/components/PrivacyControls/index.tsx | 1 |
| src/components/RouteEffects.tsx | 1 |
| src/components/auth/AccountControl/index.tsx | 1 |
| src/components/chat/MessageBubble/index.tsx | 1 |
| src/components/chat/ReplyModal/index.tsx | 1 |
| src/components/common/Button/index.tsx | 1 |
| src/components/common/HomeButton/index.tsx | 1 |
| src/components/common/Typography/index.tsx | 1 |
| src/components/generative/CosmicControlPanel/index.tsx | 1 |
| src/components/portfolio/AboutMe/index.tsx | 1 |
| src/components/theme/Confetti/index.tsx | 1 |
| src/components/theme/InteractiveParticles/index.tsx | 1 |
| src/components/theme/TransitionThemeEffect/index.tsx | 1 |
| src/i18n/en.ts | 1 |
| src/i18n/pt.ts | 1 |
| tests/security.test.mjs | 1 |

## Size batch: exactly three files

1. InfiniteGenerator.ts (4058 lines): state, update and drawing of multiple cosmic phenomena. Seams: each astronomical phenomenon, generation/events, shapes and collisions; explicit state types and payloads. Preserve the InfiniteGenerator and CosmicSettings exports and the public signatures (constructor, render, updateSettings). Compare Canvas commands and state with the previous reference under a deterministic RNG, including events and collisions.
2. SignalConsole.tsx (745): interception operation and UI panels. Seams: effect/control hooks and specialized panels. Preserve the SignalConsole default export, props and the focus, language, audio, cancellation and restart behaviors.
3. security.test.mjs (671): Express/Firebase/Google harness and authentication/chat/validation scenarios. Seams: shared harness and case groups per domain. Keep the original entry point, registration order and cleanup; there is no existing public export.

Each file will be split, validated with typecheck/test/lint and committed before the next one. Do not start a fourth file for size. Extracting repositories or logic for other rules may incidentally shrink other files; that will be reported separately.

## Risk decision

The InfiniteGenerator engine concentrated 770 warnings in the first typed measurement (734 type warnings and 36 fast ones), 4058 lines and more than 100 methods. A: fix everything while preserving behavior (the default stated in the prompt if there is no answer); B: explicit debt; C: change the scope, which would be a configuration change and not a fix. The question was sent to the user before implementation. With no answer after a reasonable opportunity, we follow A as the requested default. No ceiling relaxation or hiding of the engine.

## Waves and dispatch

Follow [parallel wave dispatch](https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/main/docs/prompts/05-parallel-wave-dispatch.md): implementers do not commit; the orchestrator captures HEAD right before each commit, one at a time in a fixed order. Independent reviewers work after the wave's commits. Isolated worktrees keep checks from including other agents' partial changes.

| Wave | ID | Files | Depends-on | Owner |
| --- | --- | --- | --- | --- |
| 0 | T00 | eslint.config.*, eslint.typed.config.mjs, eslint-rules/**, tests/qualityRules.verify.mjs, package*.json, .prettierignore, docs/QUALITY_GATES.md | none | orchestrator/tooling |
| 1 | T01 | src/components/generative/PatternCanvas/InfiniteGenerator.ts, src/components/generative/PatternCanvas/cosmic/**, tests/cosmic*.test.mjs, tests/cosmic/** | T00 | TypeScript/Canvas |
| 1 | T04 | backend/src/** except config/firebase.ts (only the logger import is allowed), api/**, tests/repository*.test.mjs | T00 | backend/security |
| 1 | T05 | src/** except src/components/generative/PatternCanvas/** and src/Pages/Experimental3D/**, tests/frontend*.test.mjs | T00 | React/TypeScript |
| 2 | T02 | src/Pages/Experimental3D/SignalConsole.tsx, src/Pages/Experimental3D/signal/** | T01 and wave 1 reviews | React/interception |
| 3 | T03 | tests/security.test.mjs, tests/security/** | T02 and review | tests/security |
| 4 | T06 | eslint.config.mjs, eslint.typed.config.mjs, docs/QUALITY_GATES.md | T03 and review | orchestrator/tooling |

T01, T04 and T05 are disjoint; commits go in the order T01, T04, T05. Before widening an uncertain scope, serialize and record it. Reviewers: TypeScript/Canvas for T01, security/Node for T04, React/TypeScript for T05/T02, security/tests for T03. Final full review by React/TypeScript and security/Node.

Independent review of T00: closed a gap in resolved imports in src/main.tsx and api/. The tests/qualityBoundaries.test.mjs test covers .js/.ts/extensionless files, binding aliases, namespaces, legitimate repositories and existing/missing Vite assets. The adaptation does not change production sources or the baseline count. .gitattributes also protects the CommonJS copies and the verifier on Windows checkouts.

## Gotchas (copy into every briefing)

1. The ceiling counts every line, including blank lines/comments, and the vendor exempts index.* by name; do not create an index.ts with implementation to get around the ceiling.
2. Preserve public exports/signatures, initialization order, Math.random, dates, callbacks, effects, focus and streams; an extraction is not a feature change.
3. Do not use any/assertions/suppressions to silence types; every payload must represent existing values. No new eslint-disable, relaxed rule or increased budget.
4. Firebase stays mockable in backend/dist/config/firebase.js. Repositories preserve queries, spread order, transactions, batch, timestamps and status/JSON.
5. role=admin does not mean chat owner: googleSub and the verified Google email determine the owner. Preserve middleware order, single-use nonce/TTL/audience, idempotent hash and receipts only for received messages/explicit IDs.
6. Promises in handlers/effects must preserve the existing execution and error handling; void alone does not handle rejection.
7. A new module can trade a size violation for complexity or widen an inferred return type. Check both tiers and typecheck, without lint cache.
8. Do not edit configs, the lockfile, docs or files from another task. Implementers do not commit; report scope/validation and stop.
9. Two legacy components import missing CSS. Investigate usage/history; do not invent styles or silently delete a public export. A non-mechanical fix becomes a separate item for human review.

## Verifiable criteria

- npm run lint: zero warnings not related to the remaining size batch or to non-mechanical items set aside for review.
- npm run lint:types: same criterion and zero type warnings.
- npm run typecheck: exit code 0; npm run build:backend: exit code 0.
- npm test: exit code 0, including the three-rule verifier and the render comparison.
- npm run build:full: exit code 0.
- Re-run lint after each file in the batch and at the end, report everything still above the ceiling; no new violation moved into extracted modules.
- Record every new suppression and non-mechanical item (or empty lists) and the independent reviews. Nothing will be published in this task without a new request.
