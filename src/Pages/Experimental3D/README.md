# Neon Bay

Interactive fiction at `/experimental3d`. The historical URL was kept; there is no 3D engine and no connection to real espionage systems.

## Three-stage mission

1. **Asterion archive:** explore four documents on a fictional corporate
   server. `RELAY_PROTOCOL.txt` holds the relay clue; selecting
   `BLACK_TIDE.nb` and opening the receiver starts the signals stage.
2. **Interception:** the floor plan and the previous instruments were kept.
   Recovering the three sectors unlocks the access control button; the user
   can read the last message before continuing.
3. **Access control:** isolate surveillance, set the relays to A → C,
   B → A, C → B and open the gates in order with `088`, `104` and `116`.
   The recovered keys stay visible, so nothing has to be memorized. Errors point
   to the missing requirement and never remove progress. The matrix locks after
   the first gate to keep the passage powered.

After the three gates, confirming the extraction shows a report and the option
to replay. Restarting at any stage or typing `reset` in the terminal clears all
state, unmounts the receiver and starts a new session in the archive. Reloading
the route also starts over; switching language keeps the progress. The mission
stays on the same URL, with internal screens and focus handed over between stages.

The cabinet uses CSS and the passage uses SVG. Only the gates animate when
opening, respecting reduced motion. There are no requests to fictional servers,
no external command execution and no credential storage.

Mission files: `missionState.ts` (rules and transitions), `missionCopy.ts`
(PT/EN), `mission.module.css`, `components/GateCamera.tsx`, `index.tsx`
(orchestration) and `SignalConsole.tsx` (previous receiver).

## Diagnosis of the previous version

Code inspection found sources of continuous work:

- A 2,040,978-byte video playing in a loop with filters, even without interaction.
- Large layers with blur, blend, particles and animated gradients.
- A mouse listener that read geometry and changed variables on several backgrounds on every move.
- A floating panel, pulsing lights and a moving ribbon all at once.

These are likely causes of compositing and paint cost. FPS, GPU and CPU profiles were not measured: the built-in browser did not start due to an environment failure.

## Cinematic experience

Pick a sector → scan → tune → intercept → read the file.

- Three fictional messages form a short story.
- Quality is computed from the frequency distance: `max(0, 100 - distance * 8)`. Interception requires a scan and a quality of at least 84%.
- Optional assisted tuning, keyboard navigation, focus routed to the receiver and the message, and state announced to screen readers.
- Local SVG map with a rotating radar, per-sector crosshair, floor plan/signal layers and an extraction route revealed when the mission is complete.
- Oscilloscope computed from the frequency and signal quality, a brass instrument and a panel of ciphered fragments.
- Scan and interception have three stages of 650 ms each. They are simulated narrative sequences, not real network processing. They can be aborted or completed immediately. Switching targets cancels the previous operation.
- Only one stage timeout is active during an operation. It is cleared when leaving, switching targets, aborting or hiding the tab. Resuming restarts the wait for the current stage. Stale callbacks are rejected by identifier and stage.
- Radar and oscilloscope use CSS transform animations. There is no video, 3D library, per-frame JavaScript loop or blur effect. Motion can be paused; with reduced motion, sequences complete without waiting. Motion stops when the tab is hidden.
- Short synthesized sound, off by default and enabled by an explicit action. The audio context is closed when leaving the route.
- Immersive mode collapses the intro and footer; the exit button and Esc restore the layout.
- Local terminal: `scan`, `tune 88`, `assist`, `intercept`, `target b02`, `cancel`, `reset` and `help`. Input is never executed as JavaScript nor sent to the backend.
- In-memory state: leaving the route, reloading or restarting clears the mission. Changing the language does not reset progress.
- The old video was kept in public, but the page does not reference it. It therefore stays in the published bundle without being requested by this route.

## Organization

- `consoleState.ts`: pure rules, sectors and a history limited to the last four actions.
- `copy.ts`: PT/EN content loaded with the route.
- `cinematicCopy.ts`: PT/EN cinematic labels and sequences.
- `commands.ts`: restricted command-line parser.
- `useConsoleAudio.ts`: on-demand synthesized sounds.
- `components/SectorMap.tsx`: map and selectable points.
- `components/SignalScope.tsx`: deterministic SVG waveform.
- `SignalConsole.tsx`: receiver layout and accessibility.
- `styles.module.css`: isolated dark theme and breakpoints.

The four components of the previous scene and their unused translations were removed; they can be recovered from Git history.

## Validation

`npm run build`, `npm run lint`, `npm run test:neon` and `npm run test:tasks`.

The Neon Bay tests cover tuning rules, the mission, history, sequences, cancellation, stale callbacks, commands and static map rendering. The `cinema.paused` regression is covered by rendering the three sectors with the radar active and paused, with no translation props coming from the page.

The rendering test uses React and Vite in memory; it catches composition failures but does not replace visual inspection in the browser. The built-in browser still does not start in this environment.

### Mission validation — 2026-09-29

Build, lint and 20 Neon Bay tests passed. The new tests cover progression
requirements, wrong codes, gate order, matrix lock and two full cycles with a
restart. The initial archive render is also covered.

Headless Chrome with Playwright could run in this environment: full mission,
error feedback, extraction, restart, switching to English and the `reset`
command were verified with no JavaScript errors. Archive and control layouts
were checked between 320 and 1440 px with no horizontal overflow; desktop and
phone screenshots were inspected. This updates the browser limitation recorded
in earlier reviews. Screen readers and physical devices were not tested.

The mission was also completed in English with animations enabled, cancellation
and immediate completion of sequences. Relays and codes were operated by
keyboard; focus reached the extraction confirmation. Switching language kept
the matrix and the isolation, and restarting during a scan cancelled the
previous operation.

Pending visual and interactive checks:

1. 320, 390, 768, 1024 and 1440 px; landscape and 200% zoom.
2. Complete the mission manually and with assisted tuning.
3. Keyboard only; check focus after scanning, tuning, selecting and intercepting.
4. Reopen files, switch language, restart and leave/return to the route.
5. Reduced-motion preference, effect turned off and hidden tab.
6. In the Network panel, confirm the MP4 is absent; in the profiler, compare paint and idle CPU with the previous version.
7. Abort scans, switch targets during an operation, complete without animation and use the local commands.
8. Toggle sound, enter/leave immersive mode and test Esc.
