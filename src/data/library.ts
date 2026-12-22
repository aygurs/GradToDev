import {
  Braces,
  Brackets,
  Cloud,
  CodeXml,
  Component,
  Computer,
  FileCode2,
  GitBranch,
  Globe,
  LayoutDashboard,
  Network,
  ShieldCheck,
  Terminal,
  Bug,
  Workflow,
  Quote,
  ArrowDownUp,
  BriefcaseBusiness,
  Layers,
  type LucideIcon,
} from 'lucide-react';

export type CategoryId = 'core' | 'apis' | 'frontend' | 'professional';

export const categories: {
  id: CategoryId;
  title: string;
  navTitle: string;
  icon: LucideIcon;
  topics: string[];
}[] = [
  {
    id: 'core',
    title: 'Core JavaScript & TypeScript',
    navTitle: 'JavaScript & TypeScript',
    icon: CodeXml,
    topics: [
      'js-core-syntax',
      'js-array-methods',
      'js-string-methods',
      'objects-destructuring',
      'ts-basics-narrowing',
      'ts-generics-utilities',
    ],
  },
  {
    id: 'apis',
    title: 'Async & APIs',
    navTitle: 'Async & APIs',
    icon: Cloud,
    topics: ['async-fetch', 'api-http-basics', 'api-auth-errors'],
  },
  {
    id: 'frontend',
    title: 'Frontend & UI',
    navTitle: 'Frontend & UI',
    icon: Computer,
    topics: [
      'html-semantics-good-practices',
      'css-layout-animations',
      'frontend-components-events',
      'react-ui-patterns',
    ],
  },
  {
    id: 'professional',
    title: 'Professional skills',
    navTitle: 'Professional skills',
    icon: BriefcaseBusiness,
    topics: [
      'debugging-testing-quality',
      'professional-dev-workflows',
      'node-tooling-runtime',
      'dsa-problem-solving',
      'system-design-web',
      'security-performance-reliability',
    ],
  },
];

export type BookDesign = { colour: string; icon?: LucideIcon; symbol?: string };

const bookDesigns: Record<string, BookDesign> = {
  'js-core-syntax': { colour: 'gold', symbol: 'JS' },
  'js-array-methods': { colour: 'lavender', icon: Brackets },
  'js-string-methods': { colour: 'mint', icon: Quote },
  'objects-destructuring': { colour: 'peach', icon: Braces },
  'ts-basics-narrowing': { colour: 'blue', symbol: 'TS' },
  'ts-generics-utilities': { colour: 'sage', symbol: '<T>' },
  'async-fetch': { colour: 'lavender', icon: ArrowDownUp },
  'api-http-basics': { colour: 'blue', icon: Globe },
  'api-auth-errors': { colour: 'sage', icon: ShieldCheck },
  'html-semantics-good-practices': { colour: 'peach', icon: FileCode2 },
  'css-layout-animations': { colour: 'lavender', icon: LayoutDashboard },
  'frontend-components-events': { colour: 'mint', icon: Component },
  'react-ui-patterns': { colour: 'blue', symbol: 'React' },
  'debugging-testing-quality': { colour: 'gold', icon: Bug },
  'professional-dev-workflows': { colour: 'sage', icon: GitBranch },
  'node-tooling-runtime': { colour: 'mint', icon: Terminal },
  'dsa-problem-solving': { colour: 'peach', icon: Workflow },
  'system-design-web': { colour: 'lavender', icon: Network },
  'security-performance-reliability': { colour: 'blue', icon: ShieldCheck },
};

export const getBookDesign = (id: string): BookDesign =>
  bookDesigns[id] ?? { colour: 'mint', icon: Layers };
export const getCategory = (id: string) =>
  categories.find((category) => category.topics.includes(id));
