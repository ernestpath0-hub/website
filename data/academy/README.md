# ErnestPath Academy: course and lesson architecture

The Academy has one shared teaching engine and course-specific curriculum/content. Add courses and lessons as data; do not build a new lesson player for each course.

## Shared architecture

- `types/academy.ts` — common contracts for curriculum metadata and the `LearningLesson` teaching-content format.
- `components/academy/learning/` — shared ERNEST Learning Loop renderer, lesson player, code playground and recall components.
- `data/academy/curricula/index.ts` — registry of course curricula.
- `data/academy/catalog.ts` — common lookup layer that resolves a course + lesson slug to curriculum metadata and authored content.
- `app/academy/learn/[courseSlug]/[lessonSlug]/page.tsx` — one dynamic route for every course and lesson.

## Course-specific data

Every course lives under:

```text
data/academy/courses/<course-slug>/
  curriculum.ts
  index.ts
  lessons/
    index.ts
    <module-slug>/
      <lesson-slug>.ts
      <another-lesson-slug>.ts
```

Each individual lesson file exports `curriculumLesson` metadata. Once the lesson has been fully written, the same file can also export `learningLesson: LearningLesson` with its teaching content and six ERNEST stages.

The module arrays in `lessons/index.ts` define the exact sequence. `curriculum.ts` assembles those arrays into the course curriculum. `index.ts` exposes the course curriculum and authored lesson content to the shared catalog.

## Current courses and sequence

### MERN Stack — 109 lessons

1. HTML Foundations
2. CSS Foundations and Layout
3. JavaScript Foundations
4. Git and GitHub
5. React Foundations and Frontend Engineering
6. Node.js Foundations
7. Express.js and Server Development
8. MongoDB and Mongoose
9. HTTP, REST APIs and API Design
10. Frontend and Backend Integration
11. End-to-End Full-Stack Project

This follows the requested prerequisite order: browser markup and styling first, programming fundamentals next, version control, frontend framework, backend runtime and framework, database, API design, integration, and finally a complete project from requirements through deployment and documentation.

### Digital Marketing for Freelancers — 30 lessons

1. Positioning & Portfolio (10 lessons): freelancing and marketing foundations, niche, offer, positioning, personal brand, LinkedIn, portfolio, case studies and proof.
2. Pricing & Pitching (10 lessons): pricing models, estimation, packages, discovery calls, proposals, follow-up, outreach and closing.
3. Finding & Keeping Clients (10 lessons): lead sources, marketplaces, lead qualification, networking, onboarding, scope, communication, payment practices, retention and a client-acquisition capstone.

The Digital Marketing sequence retains the original course's three phases while adding prerequisite lessons needed to teach each phase in a useful order.

## Authored content vs curriculum roadmap

- **Curriculum lesson:** an individual lesson entry with title, objective, duration, level and availability.
- **Authored lesson:** a complete learning experience that contains the teaching material and activities.

Currently, the three existing JavaScript lessons (Arrays, `map()`, and `filter()`) remain authored and available. The other 136 entries are individual planned lesson files, not completed lesson scripts. They appear in the ordered curriculum as coming soon until their ERNEST lesson content is authored.

## Add another course

1. Create `data/academy/courses/<new-course-slug>/`.
2. Create one lesson file per lesson under `lessons/<module-slug>/`.
3. Export the ordered lesson metadata arrays from `lessons/index.ts`.
4. Assemble modules in `curriculum.ts`.
5. Export the curriculum and authored lesson array from the course `index.ts`.
6. Register the curriculum in `data/academy/curricula/index.ts` and authored lessons in `data/academy/catalog.ts`.

The same `LearningLesson` type, lesson player, six-stage renderer, navigation and route work for every course. No course-specific UI architecture is required.
