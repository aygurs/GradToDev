import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "react-ui-patterns-extra-card-01-components",
      "front": "What is a React component?",
      "back": "A component is a reusable piece of UI described by a function. It receives inputs through props and returns what should be shown.",
      "example": "function Badge({ label }) { return <span>{label}</span>; }"
    },
    {
      "id": "react-ui-patterns-extra-card-02-props",
      "front": "What are props?",
      "back": "Props are read-only inputs passed from a parent component to a child component. They let components be reusable with different data.",
      "example": "<UserCard name=\"Jay\" />"
    },
    {
      "id": "react-ui-patterns-extra-card-03-state",
      "front": "What is state?",
      "back": "State is data a component owns that can change over time and cause the UI to rerender.",
      "example": "const [count, setCount] = useState(0);"
    },
    {
      "id": "react-ui-patterns-extra-card-04-effect",
      "front": "What is useEffect for?",
      "back": "useEffect synchronises a component with an external system, such as a subscription or network connection. It is not needed for every derived value.",
      "example": "useEffect(() => { document.title = title; }, [title]);"
    },
    {
      "id": "react-ui-patterns-extra-card-05-effect-cleanup",
      "front": "Why clean up effects?",
      "back": "Cleanup prevents leaks and duplicate subscriptions when a component unmounts or effect dependencies change.",
      "example": "return () => window.removeEventListener(\"resize\", onResize);"
    },
    {
      "id": "react-ui-patterns-extra-card-06-keys",
      "front": "Why do lists need keys?",
      "back": "Keys help React match list items between renders. Stable keys prevent wrong items being reused when lists reorder.",
      "example": "items.map(item => <Row key={item.id} item={item} />)"
    },
    {
      "id": "react-ui-patterns-extra-card-07-lifting-state",
      "front": "What is lifting state up?",
      "back": "Lifting state up means moving shared state to the nearest common parent so multiple children can use or update it.",
      "example": "Parent owns selectedId; list and details receive it."
    },
    {
      "id": "react-ui-patterns-extra-card-08-composition",
      "front": "What is composition?",
      "back": "Composition builds complex UI by combining small components instead of making one huge component.",
      "example": "<Card><Profile /></Card>"
    },
    {
      "id": "react-ui-patterns-extra-card-09-conditional-render",
      "front": "What is conditional rendering?",
      "back": "Conditional rendering shows different UI based on state, props or permissions.",
      "example": "{isLoading ? <Spinner /> : <Content />}"
    },
    {
      "id": "react-ui-patterns-extra-card-10-custom-hook",
      "front": "What is a custom hook?",
      "back": "A custom hook is a function starting with use that reuses stateful logic between components.",
      "example": "function useWindowSize() { ... }"
    },
    {
      "id": "react-ui-patterns-extra-card-11-context",
      "front": "When use Context?",
      "back": "Context passes values through a component tree without manually passing props at every level. Use it for shared values like theme or auth, not every local state value.",
      "example": "const ThemeContext = createContext(\"light\");"
    },
    {
      "id": "react-ui-patterns-extra-card-12-rerender",
      "front": "What causes a rerender?",
      "back": "A state update, parent render or subscribed context change can cause a component to render. Rendering computes the next UI; React may skip unchanged DOM work.",
      "example": "setCount(count + 1)"
    },
    {
      "id": "react-ui-patterns-extra-card-13-derived-props",
      "front": "Avoid copying props to state?",
      "back": "Copying props into state often creates stale duplicates. Prefer deriving values during render unless the user is editing a local draft.",
      "example": "const fullName = `${first} ${last}`;"
    },
    {
      "id": "react-ui-patterns-extra-card-14-error-boundary",
      "front": "What is an error boundary?",
      "back": "An error boundary catches errors in descendant rendering and related lifecycle work and can display fallback UI. It does not automatically catch all event-handler or asynchronous errors.",
      "example": "<ErrorBoundary fallback={<ErrorPage />}>"
    },
    {
      "id": "react-ui-patterns-extra-card-15-forms",
      "front": "Controlled vs uncontrolled forms?",
      "back": "Controlled forms store values in React state. Uncontrolled forms let the DOM keep the value and read it through refs when needed.",
      "example": "const value = inputRef.current?.value;"
    },
    {
      "id": "react-ui-patterns-extra-card-16-optimistic-ui",
      "front": "What is optimistic UI?",
      "back": "Optimistic UI updates immediately before the server confirms success. If the request fails, the UI must roll back or show an error.",
      "example": "Show new todo immediately, then remove it if save fails."
    },
    {
      "id": "react-ui-patterns-extra-card-17-suspense",
      "front": "What is Suspense conceptually?",
      "back": "Suspense lets parts of the UI show fallback content while waiting for async data or lazy-loaded code, depending on framework support.",
      "example": "<Suspense fallback={<Spinner />}>"
    },
    {
      "id": "react-ui-patterns-extra-card-18-lazy",
      "front": "Why lazy-load components?",
      "back": "Lazy loading splits code so users download heavy screens only when needed, improving initial load time.",
      "example": "const Settings = lazy(() => import(\"./Settings\"));"
    },
    {
      "id": "react-ui-patterns-extra-card-19-prop-drilling",
      "front": "What is prop drilling?",
      "back": "Prop drilling is passing props through many layers that do not use them, just to reach a deep child. Sometimes composition or context can help.",
      "example": "App -> Layout -> Panel -> Button"
    },
    {
      "id": "react-ui-patterns-extra-card-20-component-api",
      "front": "What makes a good component API?",
      "back": "A good component API has clear prop names, sensible defaults, predictable behaviour and avoids exposing unnecessary internal details.",
      "example": "<Button variant=\"primary\" size=\"sm\" disabled />"
    },
    {
      "id": "react-ui-patterns-extra-card-21-accessibility-props",
      "front": "Why pass accessible labels?",
      "back": "Icon-only buttons and custom controls need accessible names so screen reader users know what they do.",
      "example": "<button aria-label=\"Close dialog\">×</button>"
    },
    {
      "id": "react-ui-patterns-extra-card-22-rendering-cost",
      "front": "What is rendering cost?",
      "back": "Rendering cost is the time spent recalculating and updating UI. Large lists, expensive calculations and unnecessary rerenders can make apps feel slow.",
      "example": "Virtualise a list with thousands of rows."
    },
    {
      "id": "react-ui-patterns-extra-card-23-use-ref",
      "front": "What is useRef for?",
      "back": "useRef stores a mutable value that persists between renders without causing a rerender. It is commonly used for DOM nodes and timers.",
      "example": "const inputRef = useRef<HTMLInputElement>(null);"
    },
    {
      "id": "react-ui-patterns-extra-card-24-separation",
      "front": "Why separate container and presentational concerns?",
      "back": "Separating data/loading logic from display components can make UI easier to test and reuse. It is a pattern, not a strict rule.",
      "example": "UserPage fetches; UserCard displays."
    },
    {
      "id": "react-ui-patterns-extra-card-25-component-tests",
      "front": "What should component tests check?",
      "back": "Component tests should check user-visible behaviour: what appears, what can be clicked, and how the UI responds.",
      "example": "expect(screen.getByRole(\"button\", { name: /save/i })).toBeEnabled();"
    }
  ],
  "questions": [
    {
      "id": "react-ui-patterns-practice-01",
      "type": "multiple-choice",
      "prompt": "A component initially renders count = 0. In a click handler it calls setCount(count + 1) twice. What count is normally shown after the batched update?",
      "correctAnswer": "1",
      "options": [
        "1",
        "2",
        "0",
        "An error"
      ],
      "explanation": "Both expressions read the same render's state snapshot. Use functional updates to accumulate changes."
    },
    {
      "id": "react-ui-patterns-practice-02",
      "type": "multiple-choice",
      "prompt": "Which pattern increments twice using queued state updates?",
      "correctAnswer": "setCount(n => n + 1); setCount(n => n + 1)",
      "options": [
        "setCount(n => n + 1); setCount(n => n + 1)",
        "setCount(count + 1); setCount(count + 1)",
        "count += 2",
        "setCount(count); setCount(count)"
      ],
      "explanation": "Each updater receives the pending state from the previous updater."
    },
    {
      "id": "react-ui-patterns-practice-03",
      "type": "scenario",
      "prompt": "A component edits a user object in state. Which update correctly changes only the name without mutating the previous object?",
      "correctAnswer": "setUser(prev => ({ ...prev, name: 'Sam' }))",
      "options": [
        "setUser(prev => ({ ...prev, name: 'Sam' }))",
        "user.name = 'Sam'; setUser(user)",
        "setUser({ name: 'Sam' })",
        "Object.assign(user, { name: 'Sam' })"
      ],
      "explanation": "Create a new object so React can observe a changed reference and preserve unrelated fields."
    },
    {
      "id": "react-ui-patterns-practice-04",
      "type": "type-answer",
      "prompt": "Which React hook stores a mutable value across renders without scheduling a rerender when .current changes?",
      "correctAnswer": "useRef",
      "explanation": "A ref is useful for DOM nodes or non-rendered mutable values.",
      "acceptedAnswers": [
        "useRef()"
      ]
    },
    {
      "id": "react-ui-patterns-practice-05",
      "type": "multiple-choice",
      "prompt": "A component calculates fullName from firstName and lastName. What should it usually do?",
      "correctAnswer": "Calculate fullName during rendering",
      "options": [
        "Calculate fullName during rendering",
        "Keep fullName in separate state and update with an effect",
        "Store fullName in a global variable",
        "Use useRef to display every new value"
      ],
      "explanation": "Derived state avoids stale copies and unnecessary effects."
    },
    {
      "id": "react-ui-patterns-practice-06",
      "type": "scenario",
      "prompt": "Two sibling filters need to share a single search query. Where should query state normally be owned?",
      "correctAnswer": "Their nearest common parent",
      "options": [
        "Their nearest common parent",
        "Both siblings separately",
        "A CSS selector",
        "A global variable outside React"
      ],
      "explanation": "Lifting state up gives both components a common source of truth."
    },
    {
      "id": "react-ui-patterns-practice-07",
      "type": "multiple-choice",
      "prompt": "Which snippet describes a controlled input?",
      "correctAnswer": "<input value={name} onChange={e => setName(e.target.value)} />",
      "options": [
        "<input value={name} onChange={e => setName(e.target.value)} />",
        "<input defaultValue=\"Sam\" />",
        "<input ref={inputRef} />",
        "<input placeholder={name} />"
      ],
      "explanation": "A controlled input gets its current value from React state and updates that state on change."
    },
    {
      "id": "react-ui-patterns-practice-08",
      "type": "multiple-choice",
      "prompt": "What risk arises when using array indexes as keys in a list that reorders?",
      "correctAnswer": "State may become associated with the wrong item",
      "options": [
        "State may become associated with the wrong item",
        "React will always refuse to compile it",
        "The browser sorts the list automatically",
        "Every item receives the same ID value"
      ],
      "explanation": "Keys identify component instances among siblings. Use stable data IDs for reorderable lists."
    },
    {
      "id": "react-ui-patterns-practice-09",
      "type": "true-false",
      "prompt": "True or false: A conditional early return before a hook can cause inconsistent hook execution order.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Hooks must run in a consistent order on every render. Place them before conditional returns."
    },
    {
      "id": "react-ui-patterns-practice-10",
      "type": "scenario",
      "prompt": "A component should keep a WebSocket connection in sync with roomId. Which useEffect structure is appropriate?",
      "correctAnswer": "Connect for roomId, include roomId as a dependency, and disconnect in cleanup",
      "options": [
        "Connect for roomId, include roomId as a dependency, and disconnect in cleanup",
        "Connect in the component body on every render",
        "Use an empty dependency list while reading changing roomId",
        "Connect in useMemo and omit cleanup"
      ],
      "explanation": "Effects synchronize with external systems; dependencies and cleanup track changes and unmounts."
    },
    {
      "id": "react-ui-patterns-practice-11",
      "type": "multiple-choice",
      "prompt": "An effect reads userId but uses an empty dependency array. What is the likely hazard if userId changes?",
      "correctAnswer": "It keeps using an outdated userId",
      "options": [
        "It keeps using an outdated userId",
        "React automatically adds the dependency",
        "The component must stop rendering",
        "The network request is automatically cancelled"
      ],
      "explanation": "The effect captures values from its render and will not rerun for later user IDs unless dependencies change."
    },
    {
      "id": "react-ui-patterns-practice-12",
      "type": "scenario",
      "prompt": "A component renders a list of results filtered from props. The filter is cheap. Should you add useMemo by default?",
      "correctAnswer": "No; calculate during render and optimise only when justified",
      "options": [
        "No; calculate during render and optimise only when justified",
        "Yes; all values must be memoised",
        "Yes; useMemo prevents all future rendering",
        "No; useMemo is only valid outside React"
      ],
      "explanation": "Memoisation has costs and is a performance optimisation, not a correctness requirement."
    },
    {
      "id": "react-ui-patterns-practice-13",
      "type": "multiple-choice",
      "prompt": "A theme value is read across deeply nested components. Which mechanism may avoid passing theme through every layer?",
      "correctAnswer": "Context",
      "options": [
        "Context",
        "setInterval",
        "Direct DOM queries",
        "A separate state copy at each leaf"
      ],
      "explanation": "Context shares values with descendants; local state and composition are still suitable for many other cases."
    },
    {
      "id": "react-ui-patterns-practice-14",
      "type": "true-false",
      "prompt": "True or false: Calling a state setter synchronously updates the state variable in the currently running event handler.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Each render has a state snapshot; a setter schedules future rendering rather than rewriting that snapshot."
    },
    {
      "id": "react-ui-patterns-practice-15",
      "type": "scenario",
      "prompt": "The UI shows a newly submitted comment immediately. The request then fails. What is needed?",
      "correctAnswer": "Roll back or mark the item failed and give a recovery action",
      "options": [
        "Roll back or mark the item failed and give a recovery action",
        "Pretend it succeeded permanently",
        "Reload every unrelated part of the page",
        "Retry infinitely without notifying the user"
      ],
      "explanation": "Optimistic updates require a reliable failure strategy to prevent misleading UI."
    },
    {
      "id": "react-ui-patterns-practice-16",
      "type": "multiple-choice",
      "prompt": "What is a React error boundary primarily intended to catch?",
      "correctAnswer": "Rendering errors in descendant components",
      "options": [
        "Rendering errors in descendant components",
        "All network status codes automatically",
        "Every event-handler exception automatically",
        "All errors thrown by its own rendering"
      ],
      "explanation": "Error boundaries provide fallback UI for descendant render/lifecycle errors. Handle event and async failures separately."
    },
    {
      "id": "react-ui-patterns-practice-17",
      "type": "scenario",
      "prompt": "A rarely used route imports a very large editor. Which code splitting approach can help?",
      "correctAnswer": "React.lazy with Suspense around the editor",
      "options": [
        "React.lazy with Suspense around the editor",
        "Import the editor in every page first",
        "Store the editor component in localStorage",
        "Wrap the editor's import in useMemo"
      ],
      "explanation": "Deferred component loading can reduce initial code, while Suspense supplies a fallback for supported lazy content."
    },
    {
      "id": "react-ui-patterns-practice-18",
      "type": "multiple-choice",
      "prompt": "Which scenario is an appropriate custom hook?",
      "correctAnswer": "Several components share the same subscription and cleanup logic",
      "options": [
        "Several components share the same subscription and cleanup logic",
        "A module exports a constant colour",
        "A component renders a heading only",
        "A static string must be capitalised"
      ],
      "explanation": "Custom hooks reuse stateful React logic. Ordinary pure functions need not be hooks."
    },
    {
      "id": "react-ui-patterns-practice-19",
      "type": "multiple-choice",
      "prompt": "A list of 10,000 visible-and-offscreen rows causes scrolling to stutter. What is a targeted optimisation?",
      "correctAnswer": "Virtualise the list to render a window of rows",
      "options": [
        "Virtualise the list to render a window of rows",
        "Memoise the literal heading",
        "Add more DOM wrappers",
        "Convert every row into a global context provider"
      ],
      "explanation": "Virtualisation reduces rendered DOM size; maintain keyboard and screen-reader usability."
    },
    {
      "id": "react-ui-patterns-practice-20",
      "type": "scenario",
      "prompt": "Which test gives the clearest confidence in a reusable Save form?",
      "correctAnswer": "Interact with the accessible controls and assert visible success or error",
      "options": [
        "Interact with the accessible controls and assert visible success or error",
        "Assert that a particular private state variable exists",
        "Check the number of JSX lines",
        "Assert the exact order of internal helper calls"
      ],
      "explanation": "User-facing behaviour is less brittle than tests of implementation details."
    },
    {
      "id": "react-ui-patterns-practice-21",
      "type": "multiple-choice",
      "prompt": "What happens when a parent renders again and a normal child has unchanged props?",
      "correctAnswer": "The child may render again unless an optimisation skips it",
      "options": [
        "The child may render again unless an optimisation skips it",
        "The child can never render again",
        "React always replaces every child DOM node",
        "The child's state resets every time"
      ],
      "explanation": "Rendering calculates the next UI. React may skip actual DOM updates; memoisation can skip some child renders."
    },
    {
      "id": "react-ui-patterns-practice-22",
      "type": "true-false",
      "prompt": "True or false: useEffect is the right default place to calculate every value needed during rendering.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Calculate derived values directly during rendering. Effects are primarily for synchronization with external systems."
    },
    {
      "id": "react-ui-patterns-practice-23",
      "type": "scenario",
      "prompt": "A subscription effect's development setup and cleanup run an extra time in Strict Mode. Which change makes it robust?",
      "correctAnswer": "Ensure setup has matching idempotent cleanup rather than suppress the check",
      "options": [
        "Ensure setup has matching idempotent cleanup rather than suppress the check",
        "Remove cleanup so the subscriptions persist",
        "Move the subscription to every component render",
        "Use a global flag to prevent every future subscription"
      ],
      "explanation": "Development checks expose effects that do not clean up properly. Correct setup and cleanup should tolerate reinitialisation."
    },
    {
      "id": "react-ui-patterns-practice-24",
      "type": "multiple-choice",
      "prompt": "What do component keys also control when a single component changes between distinct records?",
      "correctAnswer": "A changed key can reset the component's local state",
      "options": [
        "A changed key can reset the component's local state",
        "Keys automatically save draft changes to the server",
        "Keys become ordinary props in every component",
        "A changed key preserves all local state regardless of identity"
      ],
      "explanation": "React uses keys as part of component identity. Changing a key intentionally remounts that subtree."
    },
    {
      "id": "react-ui-patterns-practice-25",
      "type": "multiple-choice",
      "prompt": "A generic Panel accepts children rather than hardcoding every possible child layout. Which pattern does this illustrate?",
      "correctAnswer": "Composition",
      "options": [
        "Composition",
        "State mutation",
        "Prop duplication",
        "Global event delegation"
      ],
      "explanation": "Composition combines component responsibilities while allowing callers to supply content."
    }
  ]
} satisfies TopicContent;
