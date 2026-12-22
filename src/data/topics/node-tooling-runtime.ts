import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "node-tooling-runtime-extra-card-01-node-runtime",
      "front": "What is Node.js?",
      "back": "Node.js is a JavaScript runtime outside the browser. It is commonly used for servers, scripts, CLIs and build tooling.",
      "example": "node script.js"
    },
    {
      "id": "node-tooling-runtime-extra-card-02-npm",
      "front": "What is npm?",
      "back": "npm is the default package manager and registry ecosystem for Node projects. It installs dependencies and runs project scripts.",
      "example": "npm install\nnpm run dev"
    },
    {
      "id": "node-tooling-runtime-extra-card-03-package-json",
      "front": "What is package.json?",
      "back": "package.json describes a project, its scripts, dependencies, dev dependencies and metadata.",
      "example": "\"scripts\": { \"dev\": \"vite\" }"
    },
    {
      "id": "node-tooling-runtime-extra-card-04-lockfile",
      "front": "Why commit package-lock.json?",
      "back": "The lockfile records exact dependency versions so installs are more reproducible across machines and CI.",
      "example": "git add package-lock.json"
    },
    {
      "id": "node-tooling-runtime-extra-card-05-dependencies",
      "front": "dependencies vs devDependencies?",
      "back": "dependencies are needed by the app at runtime. devDependencies are needed for development, testing or building.",
      "example": "vite is often a devDependency."
    },
    {
      "id": "node-tooling-runtime-extra-card-06-esm-cjs",
      "front": "ESM vs CommonJS?",
      "back": "ESM uses import/export. CommonJS uses require/module.exports. Modern frontend and TS projects often prefer ESM.",
      "example": "import fs from \"node:fs\";"
    },
    {
      "id": "node-tooling-runtime-extra-card-07-env-vars",
      "front": "What are environment variables?",
      "back": "Environment variables configure apps outside code. They are used for URLs, feature flags and secrets on servers.",
      "example": "process.env.API_URL"
    },
    {
      "id": "node-tooling-runtime-extra-card-08-vite",
      "front": "What is Vite?",
      "back": "Vite is a modern dev server and build tool. It gives fast local development and production bundling.",
      "example": "npm create vite@latest"
    },
    {
      "id": "node-tooling-runtime-extra-card-09-bundler",
      "front": "What does a bundler do?",
      "back": "A bundler combines and transforms modules into assets browsers can load efficiently.",
      "example": "Vite/Rollup bundles TS, CSS and assets."
    },
    {
      "id": "node-tooling-runtime-extra-card-10-transpile",
      "front": "What is transpiling?",
      "back": "Transpiling converts code from one language level or syntax to another, such as TypeScript to JavaScript.",
      "example": "tsc or esbuild transforms .ts files."
    },
    {
      "id": "node-tooling-runtime-extra-card-11-lint",
      "front": "What is ESLint?",
      "back": "ESLint analyses JavaScript/TypeScript for possible bugs and style issues based on rules.",
      "example": "npm run lint"
    },
    {
      "id": "node-tooling-runtime-extra-card-12-prettier",
      "front": "What is Prettier?",
      "back": "Prettier formats code consistently so teams avoid arguing over spacing and layout.",
      "example": "npx prettier . --write"
    },
    {
      "id": "node-tooling-runtime-extra-card-13-tsconfig",
      "front": "What is tsconfig.json?",
      "back": "tsconfig.json controls TypeScript compiler options, included files and module settings.",
      "example": "\"strict\": true"
    },
    {
      "id": "node-tooling-runtime-extra-card-14-strict",
      "front": "Why enable TypeScript strict mode?",
      "back": "Strict mode catches more possible bugs by making TypeScript less permissive about nulls, any and unsafe assumptions.",
      "example": "\"strictNullChecks\": true"
    },
    {
      "id": "node-tooling-runtime-extra-card-15-path-alias",
      "front": "What are path aliases?",
      "back": "Path aliases let you import from readable project paths instead of long relative paths, when configured in TS and bundler.",
      "example": "import { Button } from \"@/components/Button\";"
    },
    {
      "id": "node-tooling-runtime-extra-card-16-scripts",
      "front": "Why use npm scripts?",
      "back": "npm scripts standardise project commands so everyone can run dev, build, test and lint the same way.",
      "example": "npm run build"
    },
    {
      "id": "node-tooling-runtime-extra-card-17-ci-node",
      "front": "Why pin Node versions?",
      "back": "Pinning Node versions avoids “works on my machine” issues caused by different runtime versions.",
      "example": ".nvmrc or engines in package.json"
    },
    {
      "id": "node-tooling-runtime-extra-card-18-optional-deps",
      "front": "What are optional dependencies?",
      "back": "Optional dependencies can be installed only on supported platforms. Sometimes deleting node_modules and reinstalling fixes platform-specific optional dependency issues.",
      "example": "Rollup native optional dependency issues."
    },
    {
      "id": "node-tooling-runtime-extra-card-19-monorepo",
      "front": "What is a monorepo?",
      "back": "A monorepo stores multiple packages or apps in one repository. It can simplify shared code but needs good tooling.",
      "example": "apps/web and packages/ui in one repo."
    },
    {
      "id": "node-tooling-runtime-extra-card-20-workspace",
      "front": "What are workspaces?",
      "back": "Workspaces let package managers manage multiple packages together, often in a monorepo.",
      "example": "npm workspaces, pnpm workspaces"
    },
    {
      "id": "node-tooling-runtime-extra-card-21-semantic-imports",
      "front": "Why keep imports organised?",
      "back": "Organised imports reduce noise in PRs and make file dependencies easier to scan.",
      "example": "external imports, then internal imports."
    },
    {
      "id": "node-tooling-runtime-extra-card-22-build-output",
      "front": "Why not commit dist and node_modules?",
      "back": "dist is generated output and node_modules is reinstallable. Committing them bloats repos and can cause machine-specific issues.",
      "example": ".gitignore should exclude node_modules and dist."
    },
    {
      "id": "node-tooling-runtime-extra-card-23-source-env",
      "front": "Vite env variable naming?",
      "back": "In Vite, frontend-exposed environment variables usually need the VITE_ prefix. Secrets still must not be exposed to the browser.",
      "example": "import.meta.env.VITE_API_URL"
    },
    {
      "id": "node-tooling-runtime-extra-card-24-npm-audit",
      "front": "What is npm audit?",
      "back": "npm audit reports known vulnerabilities in dependency versions. It is a signal to review updates, not always an automatic fix.",
      "example": "npm audit"
    },
    {
      "id": "node-tooling-runtime-extra-card-25-dev-prod",
      "front": "Development vs production builds?",
      "back": "Development builds prioritise speed and debugging. Production builds optimise size, performance and compatibility.",
      "example": "npm run dev vs npm run build"
    }
  ],
  "questions": [
    {
      "id": "node-tooling-runtime-practice-01",
      "type": "multiple-choice",
      "prompt": "Why might JavaScript using document.querySelector work in a browser but fail in a normal Node.js process?",
      "correctAnswer": "Node does not provide the browser DOM by default",
      "options": [
        "Node does not provide the browser DOM by default",
        "Node cannot execute JavaScript functions",
        "Node only understands TypeScript",
        "document must always be imported from npm"
      ],
      "explanation": "JavaScript runtimes provide different host APIs. Browser DOM access is not generally available in Node."
    },
    {
      "id": "node-tooling-runtime-practice-02",
      "type": "scenario",
      "prompt": "A script needs to read a local configuration file in Node. Which built-in module is appropriate?",
      "correctAnswer": "node:fs/promises",
      "options": [
        "node:fs/promises",
        "node:path",
        "node:stream without a source file",
        "node:os"
      ],
      "explanation": "The fs promises APIs read and write files asynchronously."
    },
    {
      "id": "node-tooling-runtime-practice-03",
      "type": "multiple-choice",
      "prompt": "What does the package.json scripts field provide?",
      "correctAnswer": "Named project commands that can be run by npm",
      "options": [
        "Named project commands that can be run by npm",
        "A record of the exact resolved transitive dependency tree",
        "The compiled JavaScript modules in the production output",
        "A list of every function exported by each module"
      ],
      "explanation": "Scripts standardise tasks such as build, lint, test and development."
    },
    {
      "id": "node-tooling-runtime-practice-04",
      "type": "type-answer",
      "prompt": "What npm command runs a script named build?",
      "correctAnswer": "npm run build",
      "explanation": "npm run invokes named scripts from package.json."
    },
    {
      "id": "node-tooling-runtime-practice-05",
      "type": "multiple-choice",
      "prompt": "What is the main difference between dependencies and devDependencies?",
      "correctAnswer": "Development tools may be needed only for build/test rather than the running application",
      "options": [
        "Development tools may be needed only for build/test rather than the running application",
        "Production dependencies are always imported by every entry point",
        "devDependencies are never needed to build an app for deployment",
        "Dev and production categories decide automatically which source code is bundled"
      ],
      "explanation": "Choose the category based on runtime requirements; production installation and bundling are separate concerns."
    },
    {
      "id": "node-tooling-runtime-practice-06",
      "type": "scenario",
      "prompt": "A CI environment should install the exact dependency tree from a committed package-lock.json. Which command fits?",
      "correctAnswer": "npm ci",
      "options": [
        "npm ci",
        "npm update",
        "npm init",
        "npm pack"
      ],
      "explanation": "npm ci uses the lockfile, performs a clean install, and fails when the manifest and lock are inconsistent."
    },
    {
      "id": "node-tooling-runtime-practice-07",
      "type": "true-false",
      "prompt": "True or false: npm ci can reinstall a dependency tree without upgrading it to the newest allowed package versions.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A consistent lockfile and npm ci restore the resolved dependency tree; updates intentionally change resolution."
    },
    {
      "id": "node-tooling-runtime-practice-08",
      "type": "multiple-choice",
      "prompt": "A package has type: \"module\" in package.json. What module system is normally used by its .js files?",
      "correctAnswer": "ES modules",
      "options": [
        "ES modules",
        "CommonJS by default",
        "HTML imports",
        "CSS modules"
      ],
      "explanation": "The package type controls how Node interprets .js files; .cjs explicitly denotes CommonJS."
    },
    {
      "id": "node-tooling-runtime-practice-09",
      "type": "multiple-choice",
      "prompt": "Which statement is a CommonJS import pattern?",
      "correctAnswer": "const fs = require('node:fs')",
      "options": [
        "const fs = require('node:fs')",
        "import fs from 'node:fs'",
        "export default fs",
        "import.meta.url"
      ],
      "explanation": "require is CommonJS syntax; import and export are ESM syntax."
    },
    {
      "id": "node-tooling-runtime-practice-10",
      "type": "type-answer",
      "prompt": "Which filename ordinarily configures TypeScript compiler options?",
      "correctAnswer": "tsconfig.json",
      "explanation": "tsconfig.json defines compiler options, included files and more."
    },
    {
      "id": "node-tooling-runtime-practice-11",
      "type": "scenario",
      "prompt": "A Vite application uses TypeScript. Why run tsc --noEmit independently of transpilation?",
      "correctAnswer": "Transpiling can remove types without performing full type checking",
      "options": [
        "Transpiling can remove types without performing full type checking",
        "It converts all CSS to JavaScript",
        "It makes every dependency safe",
        "It deploys the app automatically"
      ],
      "explanation": "Type syntax can be transformed without evaluating type correctness. A separate compiler check catches type errors."
    },
    {
      "id": "node-tooling-runtime-practice-12",
      "type": "multiple-choice",
      "prompt": "What does a bundler do for a browser application?",
      "correctAnswer": "Processes imports and assets into deployable output chunks",
      "options": [
        "Processes imports and assets into deployable output chunks",
        "Runs a database migration automatically",
        "Stores all source files in cookies",
        "Replaces every test with minification"
      ],
      "explanation": "Bundling prepares dependency graphs for deployment and can transform, optimize and split code."
    },
    {
      "id": "node-tooling-runtime-practice-13",
      "type": "multiple-choice",
      "prompt": "What is the purpose of source maps?",
      "correctAnswer": "Relate generated code locations to original source files",
      "options": [
        "Relate generated code locations to original source files",
        "Store a separate cached version of every HTTP response",
        "Map browser asset URLs to CDN locations",
        "Map TypeScript type names to runtime validators"
      ],
      "explanation": "Source maps help debug code after transformation and minification. Consider where they are published."
    },
    {
      "id": "node-tooling-runtime-practice-14",
      "type": "true-false",
      "prompt": "True or false: Minifying JavaScript changes its intended behaviour just to make the code shorter.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Minifiers aim to preserve behaviour while reducing size. Test optimised output because tooling bugs or assumptions are possible."
    },
    {
      "id": "node-tooling-runtime-practice-15",
      "type": "scenario",
      "prompt": "A browser app uses Vite and a value prefixed with VITE_. Can that value be treated as a secret?",
      "correctAnswer": "No; exposed client environment values can be inspected",
      "options": [
        "No; exposed client environment values can be inspected",
        "Yes; .env guarantees secrecy after building",
        "Yes; minification encrypts it",
        "Only if it is written in uppercase"
      ],
      "explanation": "Build-time client variables may be compiled into public bundles. Keep real credentials on a trusted server."
    },
    {
      "id": "node-tooling-runtime-practice-16",
      "type": "multiple-choice",
      "prompt": "Which command reports known dependency vulnerabilities from npm's advisory data?",
      "correctAnswer": "npm audit",
      "options": [
        "npm audit",
        "npm start",
        "npm list --depth=0",
        "npm run build"
      ],
      "explanation": "npm audit reports known advisories; assess findings and test upgrades instead of blindly applying breaking changes."
    },
    {
      "id": "node-tooling-runtime-practice-17",
      "type": "scenario",
      "prompt": "An app's production bundle contains a huge editor that is rarely opened. What change can reduce initial transfer?",
      "correctAnswer": "Use a dynamic import at the appropriate boundary",
      "options": [
        "Use a dynamic import at the appropriate boundary",
        "Import the editor twice",
        "Move its import earlier in every module",
        "Rename the output file"
      ],
      "explanation": "Dynamic imports allow supported bundlers to split code and load it when needed."
    },
    {
      "id": "node-tooling-runtime-practice-18",
      "type": "multiple-choice",
      "prompt": "Why can a CPU-heavy synchronous task in Node delay other requests?",
      "correctAnswer": "It blocks the JavaScript event loop while running",
      "options": [
        "It blocks the JavaScript event loop while running",
        "Every synchronous operation starts a new process",
        "Node has no event loop",
        "It causes all promises to resolve immediately"
      ],
      "explanation": "Blocking the main JavaScript thread delays callbacks and other work; consider appropriate workers or background processing."
    },
    {
      "id": "node-tooling-runtime-practice-19",
      "type": "multiple-choice",
      "prompt": "Given a project has a build script and output directory dist, which workflow verifies the deployed static files?",
      "correctAnswer": "Build, then serve and test dist using a preview server",
      "options": [
        "Build, then serve and test dist using a preview server",
        "Run the development server and assume its module loading is identical",
        "Inspect only the output directory’s file count",
        "Run the compiler but not the built website"
      ],
      "explanation": "Production preview catches issues that may not occur with dev transforms and local development paths."
    },
    {
      "id": "node-tooling-runtime-practice-20",
      "type": "scenario",
      "prompt": "A deployed app works at / locally but assets fail under /my-project/. What setting should be checked?",
      "correctAnswer": "The build's public base path and asset URLs",
      "options": [
        "The build's public base path and asset URLs",
        "The server port used during local development",
        "The source directory path without considering generated asset URLs",
        "The filenames of local TypeScript interfaces"
      ],
      "explanation": "Static hosts under a subpath require generated asset references to use the correct base."
    },
    {
      "id": "node-tooling-runtime-practice-21",
      "type": "multiple-choice",
      "prompt": "Why align Node versions between local development and CI?",
      "correctAnswer": "Reduce runtime and tooling differences that make builds inconsistent",
      "options": [
        "Reduce runtime and tooling differences that make builds inconsistent",
        "Use the same package-lock but ignore incompatible Node engines",
        "Only align browser versions while changing Node across environments",
        "Update the CI version on every run without pinning it"
      ],
      "explanation": "Different runtime versions can affect available APIs and tool requirements."
    },
    {
      "id": "node-tooling-runtime-practice-22",
      "type": "multiple-choice",
      "prompt": "Which statement about a path alias such as @/components is accurate?",
      "correctAnswer": "TypeScript and runtime/bundler resolution must agree",
      "options": [
        "TypeScript and runtime/bundler resolution must agree",
        "TypeScript paths automatically rewrite import strings in every emitted runtime",
        "A bundler alias alone always makes the TypeScript compiler understand it",
        "Path aliases require mapping only in production"
      ],
      "explanation": "Compiler paths aid type resolution; runtime tooling may require matching configuration."
    },
    {
      "id": "node-tooling-runtime-practice-23",
      "type": "scenario",
      "prompt": "A repository contains several related packages that share tooling and dependencies. Which package-management feature supports managing them together?",
      "correctAnswer": "Workspaces",
      "options": [
        "Workspaces",
        "A separate node_modules uploaded to source control for each package",
        "Untracked copy-paste directories",
        "One package.json script that downloads all source code"
      ],
      "explanation": "Workspaces link and coordinate related packages in a monorepo."
    },
    {
      "id": "node-tooling-runtime-practice-24",
      "type": "multiple-choice",
      "prompt": "An optional native dependency is unsupported on a particular OS. How should a truly optional dependency behave?",
      "correctAnswer": "Installation can tolerate its absence if the package handles that situation",
      "options": [
        "Installation can tolerate its absence if the package handles that situation",
        "The entire application must fail installation in every case",
        "All runtime imports become optional automatically",
        "The package is always excluded on every OS"
      ],
      "explanation": "Optional dependencies may fail to install, but consuming code must tolerate absence or use an appropriate alternative."
    },
    {
      "id": "node-tooling-runtime-practice-25",
      "type": "true-false",
      "prompt": "True or false: Generated dist files and node_modules should normally be committed when deployment already installs and builds from source.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Keep source and lockfiles under version control; generate artifacts in the pipeline unless a specific deployment model requires tracking output."
    }
  ]
} satisfies TopicContent;
