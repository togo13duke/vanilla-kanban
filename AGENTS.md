# Repository Guidelines

## MOST IMPORTANT EXECUTION INSTRUCTIONS
- All communication with users must be conducted in Japanese!!
- The documents created must be in Japanese!!
- Only the content of AGENTS.md should be written in English !!


### Development Workflow : Feature Development Process

When the user says: "continue implementing"

1) Check the contents of `docs/*.md`

2) Check the contents of `docs/progress.md`

3) Execute `.codex/prompts/speckit.implement.md`

4) Update the progress to `docs/progress.md` and `specs/.../tasks.md`.

## Project Structure & Module Organization
- Documentation lives in `docs/`:
  - `docs/product.md` (vision), `docs/tech.md` (stack/constraints), `docs/structure.md` (data flow), `docs/sprint.md` (milestones).
- Planned app layout (per `docs/tech.md`): `index.html`, `style.css`, and `js/` with `app.js`, `store.js`, `view.js`, `dnd.js`.
- No build system or package manager is used.

## Build, Test, and Development Commands
- `open index.html` (or double-click in Finder): run the app in a browser.
- There is no build step or automated test runner today.

## Coding Style & Naming Conventions
- Vanilla JS (ES6+), HTML5, and CSS3 only; do not introduce npm or frameworks.
- Prefer `document.createElement()` + `appendChild()` over `innerHTML`.
- Use event delegation at column/board level.
- Treat the JS data model as the single source of truth; persist to LocalStorage.
- ID pattern: `task_${Date.now()}${Math.random().toString(36).slice(2, 9)}` (no UUID libs).
- Follow existing formatting in the file you touch.

## Testing Guidelines
- No test framework is configured.
- If you add tests, place them under `tests/` and document how to run them in `README.md`.

## Commit & Pull Request Guidelines
- Git history currently only shows "Initial commit from Specify template"; no established convention.
- Use concise, imperative commit messages (e.g., "Add drag-and-drop placeholder").
- PRs should include a clear summary, reference any relevant `specs/` artifact, and attach screenshots for UI changes.

## Security & Configuration Notes
- App state persists in LocalStorage under the key `vanilla-kanban`.
- Do not store secrets; this is a client-only app.

## Specify Workflow (Agent Note)
- Use the spec-first workflow in `.specify/` when planning features (spec → plan → tasks → implement).

## Active Technologies
- JavaScript (ES6+) - no transpiler + None (Pure Vanilla JS) (004-ux-refactor)
- LocalStorage (key: `vanilla-kanban`) (004-ux-refactor)

## Recent Changes
- 004-ux-refactor: Added JavaScript (ES6+) - no transpiler + None (Pure Vanilla JS)
