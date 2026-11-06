import type { CourseCurriculum } from '@/types/academy';
import { htmlLessons } from './lessons';
import { cssLessons } from './lessons';
import { javascriptLessons } from './lessons';
import { git_githubLessons } from './lessons';
import { reactLessons } from './lessons';
import { nodejsLessons } from './lessons';
import { expressLessons } from './lessons';
import { mongodbLessons } from './lessons';
import { apisLessons } from './lessons';
import { integrationLessons } from './lessons';
import { full_stack_projectLessons } from './lessons';

export const mernStackCurriculum: CourseCurriculum = {
  courseSlug: "mern-stack",
  title: "MERN Stack",
  description: "A complete, ordered path from HTML and CSS foundations through JavaScript, Git, React, Node.js, Express, MongoDB, API design, integration and end-to-end full-stack projects.",
  modules: [
    { slug: "html", title: "HTML Foundations", description: "Understand how the web works and build semantic, accessible HTML documents.", lessons: htmlLessons },
    { slug: "css", title: "CSS Foundations and Layout", description: "Style semantic HTML and create responsive layouts from first principles.", lessons: cssLessons },
    { slug: "javascript", title: "JavaScript Foundations", description: "Learn programming fundamentals, browser interaction and modern JavaScript before React.", lessons: javascriptLessons },
    { slug: "git-github", title: "Git and GitHub", description: "Track code changes and collaborate through a reliable version-control workflow.", lessons: git_githubLessons },
    { slug: "react", title: "React Foundations and Frontend Engineering", description: "Build component-based interfaces and manage state, navigation and data.", lessons: reactLessons },
    { slug: "nodejs", title: "Node.js Foundations", description: "Understand server-side JavaScript, runtime APIs, modules and asynchronous execution.", lessons: nodejsLessons },
    { slug: "express", title: "Express.js and Server Development", description: "Build maintainable HTTP servers and organize backend application logic.", lessons: expressLessons },
    { slug: "mongodb", title: "MongoDB and Mongoose", description: "Design document data models and persist application data reliably.", lessons: mongodbLessons },
    { slug: "apis", title: "HTTP, REST APIs and API Design", description: "Understand HTTP and design predictable, documented and testable APIs.", lessons: apisLessons },
    { slug: "integration", title: "Frontend and Backend Integration", description: "Connect React interfaces to backend APIs and manage real application workflows.", lessons: integrationLessons },
    { slug: "full-stack-project", title: "End-to-End Full-Stack Project", description: "Plan, build, test, deploy and document a complete production-style application.", lessons: full_stack_projectLessons },
  ],
};
