import type { Topic, TopicContent, TopicSummary } from '../../types';

export const topics: TopicSummary[] = [
  {
    id: 'html-semantics-good-practices',
    title: 'HTML Semantics & Good Practices',
    description:
      'Learn semantic structure, forms, accessibility, metadata and HTML habits that make interfaces easier to use and maintain.',
    flashcardCount: 30,
    questionCount: 25,
  },
  {
    id: 'css-layout-animations',
    title: 'CSS Layout, Styling & Animations',
    description:
      'Practise CSS fundamentals, layout systems, responsive design, accessibility states, transitions, animations and maintainable styling.',
    flashcardCount: 32,
    questionCount: 25,
  },
  {
    id: 'js-core-syntax',
    title: 'JavaScript Core Syntax',
    description:
      'Build confidence with everyday JavaScript syntax, values, functions and control flow.',
    flashcardCount: 30,
    questionCount: 25,
  },
  {
    id: 'js-array-methods',
    title: 'JavaScript Array Methods',
    description:
      'Practise the methods used constantly in frontend, API and data transformation code.',
    flashcardCount: 29,
    questionCount: 25,
  },
  {
    id: 'js-string-methods',
    title: 'JavaScript String Methods',
    description:
      'Learn the string methods you need for validation, formatting, searching and parsing text.',
    flashcardCount: 28,
    questionCount: 25,
  },
  {
    id: 'objects-destructuring',
    title: 'Objects, Destructuring & Data Shaping',
    description: 'Learn how to read, copy, update and reshape objects safely.',
    flashcardCount: 27,
    questionCount: 25,
  },
  {
    id: 'async-fetch',
    title: 'Async JavaScript & Fetch',
    description:
      'Understand promises, async/await, fetch, loading states and common async mistakes.',
    flashcardCount: 28,
    questionCount: 25,
  },
  {
    id: 'api-http-basics',
    title: 'APIs & HTTP Basics',
    description: 'Learn how clients and servers communicate through HTTP requests and responses',
    flashcardCount: 33,
    questionCount: 25,
  },
  {
    id: 'api-auth-errors',
    title: 'API Auth, Errors & Security Basics',
    description:
      'Understand API keys, bearer tokens, validation errors, CORS and safer error handling',
    flashcardCount: 28,
    questionCount: 25,
  },
  {
    id: 'ts-basics-narrowing',
    title: 'TypeScript Basics & Narrowing',
    description: 'Learn the type system features that make JavaScript safer in real codebases',
    flashcardCount: 28,
    questionCount: 25,
  },
  {
    id: 'ts-generics-utilities',
    title: 'TypeScript Generics & Utility Types',
    description: 'Practise reusable typed functions, constraints and common utility types',
    flashcardCount: 28,
    questionCount: 25,
  },
  {
    id: 'frontend-components-events',
    title: 'Frontend Components, DOM & Events',
    description: 'Learn UI state, props, events and accessibility ideas used in component work',
    flashcardCount: 31,
    questionCount: 25,
  },
  {
    id: 'react-ui-patterns',
    title: 'React & UI Engineering Patterns',
    description: 'Practise the React and UI patterns junior developers use in real product code.',
    flashcardCount: 25,
    questionCount: 25,
  },
  {
    id: 'debugging-testing-quality',
    title: 'Debugging, Testing & Code Quality',
    description: 'Build practical habits for finding bugs, writing tests and keeping code readable',
    flashcardCount: 33,
    questionCount: 25,
  },
  {
    id: 'node-tooling-runtime',
    title: 'Node.js, Tooling & Runtime Fundamentals',
    description:
      'Learn the runtime and tooling knowledge that helps you work confidently in modern JS/TS projects.',
    flashcardCount: 25,
    questionCount: 25,
  },
  {
    id: 'dsa-problem-solving',
    title: 'DSA & Problem Solving',
    description:
      'Build the practical problem-solving basics that help in interviews and everyday code.',
    flashcardCount: 25,
    questionCount: 25,
  },
  {
    id: 'system-design-web',
    title: 'Web System Design Basics',
    description: 'Learn the practical architecture ideas behind real web applications',
    flashcardCount: 30,
    questionCount: 25,
  },
  {
    id: 'security-performance-reliability',
    title: 'Security, Performance & Reliability',
    description:
      'Learn the production-minded habits that separate code that works locally from code that survives real users.',
    flashcardCount: 25,
    questionCount: 25,
  },
  {
    id: 'professional-dev-workflows',
    title: 'Professional Dev Workflow',
    description: 'Practise the tools and habits used on real engineering teams',
    flashcardCount: 28,
    questionCount: 25,
  },
];

const contentModules = import.meta.glob<{ default: TopicContent }>(['./*.ts', '!./index.ts']);

export async function loadTopic(topic: TopicSummary): Promise<Topic> {
  const load = contentModules[`./${topic.id}.ts`];
  if (!load) throw new Error(`Missing content for ${topic.id}`);
  const { default: content } = await load();
  return { ...topic, ...content };
}
