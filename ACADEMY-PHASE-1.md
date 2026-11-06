# ErnestPath Academy — Phase 1

This update adds the first self-paced learning experience while preserving the existing Academy landing and course overview pages.

## Routes

- `/academy` — existing Academy hub
- `/academy/mern-stack` — existing MERN course overview, now with a **Start learning free** CTA
- `/academy/learn/mern-stack/javascript-arrays` — Arrays lesson
- `/academy/learn/mern-stack/javascript-map` — `map()` lesson
- `/academy/learn/mern-stack/javascript-filter` — `filter()` lesson

## Phase 1 experience

- Responsive lesson reader with a collapsible desktop curriculum and mobile lesson drawer
- Beginner-first explanations that start with a problem and build a mental model
- Code examples and an editable JavaScript playground
- Browser-isolated code execution using a sandboxed iframe
- Recall challenge with answer feedback and explanation
- Previous / next lesson navigation
- Manual lesson completion interaction

## Current limitations (intentional for Phase 1)

- The lesson engine is reusable and lives in `components/academy/learning/`.
- Shared lesson and curriculum contracts live in `types/academy.ts`.
- Course curriculum maps live in `data/academy/curricula/<course>.ts`.
- Actual lesson teaching content lives in `data/academy/lessons/<subject>/`.
- `data/academy/catalog.ts` connects course curricula to published lesson content and resolves dynamic lesson routes.
- Lesson completion is currently an in-page interaction only; it is not synced to an account or persisted.
- The MERN and Digital Marketing curriculum maps now contain 90 and 30 lesson entries respectively. Only the three JavaScript pilot lessons currently have complete authored learning content; the rest are clearly marked as planned.
- The playground is for JavaScript console exercises. HTML/CSS live preview and a richer editor can be added after learner feedback.
- No authentication, admin authoring, analytics, or database progress tracking has been introduced.

## Add a lesson

### Add a course

1. Add the public course information to `lib/courses.ts` if it needs a public overview page.
2. Create `data/academy/curricula/<course-slug>.ts` and define modules and ordered lesson metadata from foundations to advanced/capstone topics.
3. Register the curriculum in `data/academy/catalog.ts`.
4. Create lesson content files under `data/academy/lessons/<subject>/` and register their content collection in `lessonContentByCourse`.

### Add a lesson

1. Add its curriculum metadata to the correct module with `status: 'planned'`.
2. Author its `LearningLesson` content in the relevant subject folder using the shared contract from `types/academy.ts`.
3. Change the curriculum entry to `status: 'available'` when the complete lesson is ready.

The shared route, lesson player, stage renderer, and navigation do not need course-specific changes. Planned lessons appear as upcoming curriculum items but cannot be opened until lesson content is published.


## ERNEST Learning Loop engine (architecture upgrade)

The lesson player now uses a reusable six-stage learning flow:

1. **Explore** — a scenario and decision prompt with feedback.
2. **Reason** — why the concept exists, when to use it, and trade-offs.
3. **Notice** — a step-through input/output transformation visual.
4. **Experiment** — editable JavaScript playground plus task prompts.
5. **Strengthen** — retrieval prompt and recall challenge.
6. **Transfer** — unfamiliar application task, a separate independent code workspace, requirements, hint, and learner self-check.

### Reusable implementation

- `components/academy/learning/learning-loop.tsx` contains shared stage navigation and stage renderers.
- `components/academy/learning/lesson-player.tsx` coordinates stage navigation, stage completion, lesson progress, and course navigation.
- Lesson content is separated into `data/academy/lessons/javascript/`; `data/academy/javascript-lessons.ts` remains as a backward-compatible re-export. Shared contracts live in `types/academy.ts`.
- The `map()` lesson is the first fully authored example with a discount scenario, transformation visual, experiment tasks, retrieval prompts, and marks-to-grades transfer challenge.

### Current Phase 1 boundaries

- Stage completion and lesson completion are held in React state for the current page session. They are not yet persisted across refreshes or devices.
- The transfer checklist is a learner self-assessment, not an automated code grader.
- The visual transformation is a guided conceptual visual, not a JavaScript execution tracer.
- The playground remains a JavaScript console playground. HTML/CSS live preview, execution timeouts, and richer sandbox controls remain future work.
- The three pilot JavaScript lessons continue to use the same shared player and stage engine.


## Curriculum and lesson separation upgrade

The Academy now separates three independent concerns:

- **Engine:** shared UI and interactions for the six ERNEST stages.
- **Curriculum:** ordered course/module/lesson metadata, including planned versus available lessons.
- **Lesson content:** actual teaching material authored independently from the curriculum and engine.

Current curriculum registries include MERN Stack and Digital Marketing for Freelancers. The MERN curriculum is ordered from web foundations through JavaScript, React, backend, databases and full-stack capstone work. Only the three existing JavaScript lessons are marked available; other entries are explicitly planned, not represented as completed lesson content.


## Course curriculum and lesson content separation

The Academy now has three independent layers:

- **Learning engine:** `components/academy/learning/` — reusable ERNEST stage renderers and lesson player.
- **Curriculum:** `data/academy/curricula/` — ordered modules and lesson metadata for each course. `curricula/index.ts` is the lightweight registry used by course UI.
- **Lesson content:** `data/academy/lessons/<subject>/` — authored teaching content, examples, activities and challenges.

`data/academy/catalog.ts` is the content resolver. It connects a course's curriculum to authored lesson content and exposes only lessons marked available with matching content. Planned lessons appear in the course roadmap and lesson sidebar as coming soon; they cannot be opened until the complete content is authored and published.

Current curriculum metadata: MERN Stack (90 lessons) and Digital Marketing for Freelancers (30 lessons). Current fully authored and available lessons: JavaScript Arrays, `map()`, and `filter()`.


## Course-wise curriculum and per-lesson data layout

Course curriculum and lesson content are organized per course under `data/academy/courses/<courseSlug>/`. Each lesson has its own file under `lessons/<moduleSlug>/<lessonSlug>.ts`; module arrays define the intended teaching order. The shared lesson engine and TypeScript contracts remain course-agnostic.

Current ordered curricula:
- MERN Stack: 109 lesson entries across HTML, CSS, JavaScript, Git/GitHub, React, Node.js, Express, MongoDB, APIs, frontend/backend integration and an end-to-end full-stack project.
- Digital Marketing for Freelancers: 30 lesson entries across positioning/portfolio, pricing/pitching and finding/keeping clients.

Only the three previously authored JavaScript lessons are currently marked available. The remaining 136 entries are planned curriculum metadata awaiting full lesson authoring.
