# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## MOST IMPORTANT EXECUTION INSTRUCTIONS
- All communication with users must be conducted in Japanese!!
- The documents created must be in Japanese!!
- Only the content of CLAUDE.md should be written in English !!

### Development Workflow : Feature Development Process

When the user says: "continue implementing"

1) Check the contents of `docs/*.md`

2) Check the contents of `docs/progress.md`

3) Execute `.claude/commands/speckit.implement.md`

4) Update the progress to `docs/progress.md` and `specs/.../tasks.md`.

## Project Overview

**Vanilla Kanban** is a lightweight task management board built entirely with vanilla JavaScript, HTML5, and CSS3—no frameworks, no build tools, no npm. The project serves as a learning exercise to master DOM manipulation, Web APIs, and data structure synchronization without framework abstractions.

## Technical Constraints

**Critical rules that must be followed:**

1. **No npm/package.json**: No dependencies or build tools allowed
2. **No frameworks**: Pure JavaScript (ES6+), no React/Vue/etc.
3. **DOM manipulation**: Use `document.createElement()` and `appendChild()` instead of `innerHTML` for XSS prevention and performance learning
4. **Event delegation**: Attach listeners to parent elements (column/board level), not individual task elements

## Project Architecture

### Data Flow Pattern

The codebase follows a **single source of truth** pattern:

- **JS data structure** (array of columns/tasks) is the authoritative state
- **DOM** is a view layer that reflects the JS state
- **LocalStorage** persists the JS state

**Never read from DOM to update state.** Always update the JS data first, then reflect changes to DOM and LocalStorage.

### Planned Module Structure

```
/
├── index.html          # Main HTML structure
├── style.css           # Flexbox layout, CSS variables for theming
├── js/
│   ├── app.js          # Application entry point
│   ├── store.js        # Data management & LocalStorage operations
│   ├── view.js         # DOM rendering
│   └── dnd.js          # Drag & Drop logic
└── docs/               # Design documentation
```

### Data Schema

LocalStorage stores an array of column objects:

```json
[
  {
    "id": "col_1710001",
    "title": "To Do",
    "tasks": [
      { "id": "task_1710001", "content": "Task description" }
    ]
  }
]
```

- Array order determines display order
- IDs generated via `Date.now() + random string` (no uuid library)

### Core Web APIs Used

- `window.localStorage` - Data persistence
- HTML5 Drag and Drop API - `dragstart`, `dragover`, `drop` events
- `dataset` - Data attributes for element identification

## Development Workflow (Specify System)

This repository uses the **Specify workflow** for feature development. The workflow enforces a spec-first approach with multiple stages.

### Specify Commands

Available via `/speckit.*` skills:

- `/speckit.specify` - Create/update feature specification from natural language
- `/speckit.clarify` - Identify underspecified areas and ask clarification questions
- `/speckit.plan` - Generate implementation plan with architecture decisions
- `/speckit.tasks` - Generate actionable, dependency-ordered task list
- `/speckit.checklist` - Generate custom checklist for current feature
- `/speckit.implement` - Execute tasks from tasks.md
- `/speckit.taskstoissues` - Convert tasks to GitHub issues
- `/speckit.analyze` - Cross-artifact consistency analysis
- `/speckit.constitution` - Create/update project constitution

### Feature Development Process

1. **Specify**: Start with `/speckit.specify` to create a spec from user requirements
2. **Clarify**: Use `/speckit.clarify` to resolve ambiguities
3. **Plan**: Run `/speckit.plan` to design implementation approach
4. **Tasks**: Generate tasks with `/speckit.tasks`
5. **Implement**: Execute with `/speckit.implement`

Feature artifacts live in `specs/[###-feature-name]/`:
- `spec.md` - Feature specification
- `plan.md` - Implementation plan
- `tasks.md` - Task breakdown
- `research.md`, `data-model.md`, `contracts/` - Design artifacts

### Constitution Template

The `.specify/memory/constitution.md` is currently a template placeholder. Update it with project-specific principles as the project evolves.

## Development Sprints

The project is organized into 4 sprints (see [docs/sprint.md](docs/sprint.md)):

1. **Sprint 1**: Static UI + data structure definition (2-3h)
2. **Sprint 2**: State management + CRUD operations (3-4h)
3. **Sprint 3**: Drag & Drop implementation (4-5h) - most complex
4. **Sprint 4**: Refactoring + UX improvements (2-3h)

## Core Features (MVP)

From [docs/product.md](docs/product.md):

- Create unlimited columns and tasks
- Drag & drop tasks between columns
- Data persists in LocalStorage (survives browser close)
- Edit and delete tasks
- No login required

## Implementation Guidelines

### ID Generation
```javascript
// No external libraries - use timestamp + random
const id = `task_${Date.now()}${Math.random().toString(36).substr(2, 9)}`;
```

### State Update Pattern
```javascript
// 1. Update JS data model
columns[0].tasks.push(newTask);

// 2. Update DOM
renderColumn(columns[0]);

// 3. Persist to LocalStorage
saveToLocalStorage(columns);
```

### Drag & Drop Flow

1. `dragstart`: Store dragged element ID
2. `dragover`: Validate drop zone, show placeholder
3. `drop`: Calculate array indices, update data model via `splice()`, re-render DOM, save to LocalStorage

## Documentation Structure

- `docs/product.md` - Product vision and requirements (Why)
- `docs/tech.md` - Technology stack and constraints (How)
- `docs/structure.md` - Data schema and logic flow (What)
- `docs/sprint.md` - Development sprint breakdown

## Active Technologies
- JavaScript (ES6+)、HTML5、CSS3 + なし（Pure Vanilla - 外部ライブラリ禁止） (001-static-ui-data)
- LocalStorage（Sprint 2で実装予定、Sprint 1ではダミーデータのみ） (001-static-ui-data)
- JavaScript (ES6+) - トランスパイラなし + なし（Pure Vanilla JS） (002-state-crud)
- LocalStorage（キー: `vanilla-kanban`） (002-state-crud)

## Recent Changes
- 001-static-ui-data: Added JavaScript (ES6+)、HTML5、CSS3 + なし（Pure Vanilla - 外部ライブラリ禁止）
