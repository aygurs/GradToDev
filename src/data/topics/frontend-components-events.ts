import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "frontend-components-events-card-01",
      "front": "What makes a UI component reusable?",
      "back": "A component is a reusable piece of UI with its own structure, inputs and behaviour.",
      "example": "<Button />"
    },
    {
      "id": "frontend-components-events-card-02",
      "front": "How do props communicate inputs to a component?",
      "back": "Props are inputs passed into a component by its parent.",
      "example": "<Button label=\"Save\" />"
    },
    {
      "id": "frontend-components-events-card-03",
      "front": "How does state differ from props?",
      "back": "State is data a component owns that can change over time and affect rendering.",
      "example": "const [open, setOpen] = useState(false)"
    },
    {
      "id": "frontend-components-events-card-04",
      "front": "Why calculate derived state instead of storing it separately?",
      "back": "Derived state is calculated from existing data instead of stored separately.",
      "example": "const completed = tasks.filter(t=>t.done).length"
    },
    {
      "id": "frontend-components-events-card-05",
      "front": "What does rendering mean in a UI framework?",
      "back": "Rendering means turning component state and props into UI.",
      "example": "return <h1>{title}</h1>"
    },
    {
      "id": "frontend-components-events-card-06",
      "front": "When is conditional rendering useful?",
      "back": "Conditional rendering shows different UI depending on state or props.",
      "example": "isLoading ? <Spinner /> : <Content />"
    },
    {
      "id": "frontend-components-events-card-07",
      "front": "How do you render repeated data as a list?",
      "back": "List rendering turns arrays of data into repeated UI elements.",
      "example": "items.map(item => <Row key={item.id} />)"
    },
    {
      "id": "frontend-components-events-card-08",
      "front": "Why are stable list keys important in React?",
      "back": "A key helps React track list items between renders. Use stable ids rather than array indexes when possible.",
      "example": "key={user.id}"
    },
    {
      "id": "frontend-components-events-card-09",
      "front": "What does an event handler do?",
      "back": "An event handler is a function that runs when a user or browser event happens.",
      "example": "onClick={handleClick}"
    },
    {
      "id": "frontend-components-events-card-10",
      "front": "What can an event object tell you?",
      "back": "The event object contains information about the event, such as target or input value.",
      "example": "event.target.value"
    },
    {
      "id": "frontend-components-events-card-11",
      "front": "What does preventDefault do, and what does it not do?",
      "back": "preventDefault cancels an event’s default browser action when cancelable. It does not stop propagation; stopPropagation handles bubbling separately.",
      "example": "event.preventDefault()"
    },
    {
      "id": "frontend-components-events-card-12",
      "front": "How does a controlled input work?",
      "back": "A controlled input gets its value from state and updates state on change.",
      "example": "value={name} onChange={...}"
    },
    {
      "id": "frontend-components-events-card-13",
      "front": "Why validate form inputs?",
      "back": "Client validation improves feedback and form usability. The server must independently validate inputs and enforce authorisation.",
      "example": "if (!email) setError(...)"
    },
    {
      "id": "frontend-components-events-card-14",
      "front": "How can CustomEvent carry data to listeners?",
      "back": "CustomEvent lets web components send named events with custom detail data.",
      "example": "new CustomEvent(\"change\", { detail })"
    },
    {
      "id": "frontend-components-events-card-15",
      "front": "How does event bubbling enable delegation?",
      "back": "Event bubbling means events move from the target element up through ancestors.",
      "example": "click on child bubbles to parent"
    },
    {
      "id": "frontend-components-events-card-16",
      "front": "Why favour native controls for accessibility?",
      "back": "Accessibility means building UI that works for keyboard, screen reader and disabled users.",
      "example": "button not clickable div"
    },
    {
      "id": "frontend-components-events-card-17",
      "front": "How does semantic HTML improve components?",
      "back": "Semantic HTML uses elements according to meaning, which improves accessibility and maintainability.",
      "example": "<button>, <nav>, <main>"
    },
    {
      "id": "frontend-components-events-card-18",
      "front": "When does a control need aria-label?",
      "back": "aria-label provides an accessible name when visible text is absent or unsuitable, for example an icon-only button. Prefer a visible label when practical.",
      "example": "aria-label=\"Close dialog\""
    },
    {
      "id": "frontend-components-events-card-19",
      "front": "Why are visible focus indicators important?",
      "back": "Focus state shows which interactive element currently has keyboard focus.",
      "example": "button:focus-visible"
    },
    {
      "id": "frontend-components-events-card-20",
      "front": "What should loading UI communicate?",
      "back": "Loading UI communicates that work is happening and prevents confusion.",
      "example": "disabled save button"
    },
    {
      "id": "frontend-components-events-card-21",
      "front": "What distinguishes an empty UI from an error UI?",
      "back": "Empty UI explains that there is no data and often suggests the next action.",
      "example": "No devices yet"
    },
    {
      "id": "frontend-components-events-card-22",
      "front": "What should a useful error state offer?",
      "back": "Error UI explains failure and offers recovery when possible.",
      "example": "Retry button"
    },
    {
      "id": "frontend-components-events-card-23",
      "front": "How does composition support reuse?",
      "back": "Composition builds complex UI by combining smaller components.",
      "example": "<Card><Button /></Card>"
    },
    {
      "id": "frontend-components-events-card-24",
      "front": "What is prop drilling, and when might it become problematic?",
      "back": "Prop drilling means passing props through layers just to reach a deep child.",
      "example": "App -> Layout -> Panel -> Button"
    },
    {
      "id": "frontend-components-events-card-25",
      "front": "When does a component need side-effect cleanup?",
      "back": "Effects that register subscriptions, listeners or timers should clean them up when no longer needed. In React, use an effect cleanup function.",
      "example": "useEffect(() => {\n  window.addEventListener(\"resize\", handleResize);\n  return () => window.removeEventListener(\"resize\", handleResize);\n}, [handleResize]);"
    },
    {
      "id": "frontend-components-events-extra-card-focus-management",
      "front": "Why is focus management important?",
      "back": "Focus management helps keyboard and assistive technology users understand where they are, especially after opening modals, changing routes or showing errors.",
      "example": "Move focus to a modal heading when the modal opens."
    },
    {
      "id": "frontend-components-events-extra-card-aria-live",
      "front": "What is aria-live?",
      "back": "aria-live tells screen readers that dynamic content has changed. It is useful for form errors, toast messages and quiz feedback.",
      "example": "<div aria-live=\"polite\">Saved successfully</div>"
    },
    {
      "id": "frontend-components-events-extra-card-event-delegation",
      "front": "What is event delegation?",
      "back": "Event delegation attaches one handler to a parent and uses event.target to handle child interactions. It can reduce many repeated listeners.",
      "example": "list.addEventListener(\"click\", event => { ... });"
    },
    {
      "id": "frontend-components-events-extra-card-state-machine",
      "front": "Why use state-machine thinking?",
      "back": "State-machine thinking lists allowed states and transitions. It avoids impossible UI combinations like loading and success at the same time.",
      "example": "idle -> loading -> success | error"
    },
    {
      "id": "frontend-components-events-extra-card-memoization",
      "front": "What is memoization in UI code?",
      "back": "Memoization caches expensive calculations or stable references. Use it when it solves a real performance or rerender problem, not automatically everywhere.",
      "example": "useMemo(() => expensiveFilter(items), [items])"
    },
    {
      "id": "frontend-components-events-extra-card-shadow-dom",
      "front": "What is the Shadow DOM?",
      "back": "The Shadow DOM lets web components encapsulate markup and styles so they do not easily clash with the rest of the page.",
      "example": "class MyCard extends HTMLElement { attachShadow({ mode: \"open\" }); }"
    }
  ],
  "questions": [
    {
      "id": "frontend-components-events-practice-01",
      "type": "multiple-choice",
      "prompt": "A parent provides a product price to a reusable component. Should the component copy it into state by default?",
      "correctAnswer": "No; render the prop directly unless local draft state is needed",
      "options": [
        "No; render the prop directly unless local draft state is needed",
        "Yes; props must be copied to state before rendering",
        "Yes; set state on every render",
        "No; mutate the parent's object directly"
      ],
      "explanation": "Duplicating incoming data creates synchronization problems. Derive values from the current prop when possible."
    },
    {
      "id": "frontend-components-events-practice-02",
      "type": "scenario",
      "prompt": "A shopping cart subtotal is calculated from items. Where should the subtotal usually live?",
      "correctAnswer": "As a derived value calculated from items",
      "options": [
        "As a derived value calculated from items",
        "In a second independent state value updated manually",
        "In a global variable shared by all users",
        "In the DOM only"
      ],
      "explanation": "Deriving the subtotal avoids two sources of truth."
    },
    {
      "id": "frontend-components-events-practice-03",
      "type": "multiple-choice",
      "prompt": "Which key is best for rendering a reorderable list of products?",
      "correctAnswer": "The stable product ID",
      "options": [
        "The stable product ID",
        "The current array index",
        "A random number on every render",
        "The current timestamp"
      ],
      "explanation": "Stable keys preserve item identity when order changes."
    },
    {
      "id": "frontend-components-events-practice-04",
      "type": "scenario",
      "prompt": "A list contains hundreds of buttons added dynamically. Which pattern lets one parent handle clicks for descendants?",
      "correctAnswer": "Event delegation using bubbling",
      "options": [
        "Event delegation using bubbling",
        "A separate global listener per element",
        "Polling each button's pressed state",
        "Stopping propagation on every button"
      ],
      "explanation": "Events bubble to a common ancestor, which can identify the relevant target."
    },
    {
      "id": "frontend-components-events-practice-05",
      "type": "multiple-choice",
      "prompt": "In a delegated click handler, what does currentTarget refer to?",
      "correctAnswer": "The element the handler is attached to",
      "options": [
        "The element the handler is attached to",
        "Always the deepest clicked element",
        "The current document title",
        "The element receiving focus"
      ],
      "explanation": "target identifies the originating node; currentTarget is the listener's own element."
    },
    {
      "id": "frontend-components-events-practice-06",
      "type": "true-false",
      "prompt": "True or false: preventDefault and stopPropagation deal with different parts of event behaviour.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "preventDefault cancels the default action; stopPropagation controls propagation."
    },
    {
      "id": "frontend-components-events-practice-07",
      "type": "multiple-choice",
      "prompt": "Which native event is typically used for reacting to edits as a user types in an HTML text input?",
      "correctAnswer": "input",
      "options": [
        "input",
        "load",
        "blur only",
        "submit only"
      ],
      "explanation": "input fires as the value changes. Form submission and focus events have different meanings."
    },
    {
      "id": "frontend-components-events-practice-08",
      "type": "scenario",
      "prompt": "A Save button should trigger native form submission so Enter in an input also works. Where should the main submission logic live?",
      "correctAnswer": "In the form submit handler",
      "options": [
        "In the form submit handler",
        "Only in the button's mouseover handler",
        "Only in document keydown",
        "In a timer checking the input"
      ],
      "explanation": "Handling submit supports multiple native ways of submitting the form."
    },
    {
      "id": "frontend-components-events-practice-09",
      "type": "multiple-choice",
      "prompt": "A reusable component uses an event listener on window. Why remove it on unmount?",
      "correctAnswer": "Prevent stale handlers, memory retention and duplicate behaviour",
      "options": [
        "Prevent stale handlers, memory retention and duplicate behaviour",
        "Prevent every future window event",
        "Ensure the component is always visible",
        "Make window immutable"
      ],
      "explanation": "Unsubscribe resources when the component no longer needs them."
    },
    {
      "id": "frontend-components-events-practice-10",
      "type": "type-answer",
      "prompt": "Which ARIA attribute supports polite or assertive live announcements?",
      "correctAnswer": "aria-live",
      "explanation": "aria-live can announce content changes; use the appropriate priority and avoid over-announcing."
    },
    {
      "id": "frontend-components-events-practice-11",
      "type": "multiple-choice",
      "prompt": "A disabled button visually looks disabled but still handles clicks. What is the better native solution?",
      "correctAnswer": "Use the disabled attribute when the action is unavailable",
      "options": [
        "Use the disabled attribute when the action is unavailable",
        "Set opacity: 0.5 only",
        "Use aria-hidden only",
        "Add a CSS class named disabled only"
      ],
      "explanation": "Native disabled prevents activation and communicates unavailability. Styling alone does not."
    },
    {
      "id": "frontend-components-events-practice-12",
      "type": "scenario",
      "prompt": "A dropdown opens when clicked, but keyboard users cannot operate it. What should guide the fix?",
      "correctAnswer": "Prefer native controls or implement the appropriate keyboard and focus behaviour",
      "options": [
        "Prefer native controls or implement the appropriate keyboard and focus behaviour",
        "Hide it from assistive technology",
        "Only add a hover state",
        "Assign a random positive tabindex"
      ],
      "explanation": "Keyboard operability, semantic role, accessible name and focus management all matter."
    },
    {
      "id": "frontend-components-events-practice-13",
      "type": "multiple-choice",
      "prompt": "A child needs to signal that an item was removed. Which component interface is clearest?",
      "correctAnswer": "An onRemove callback with the item's ID",
      "options": [
        "An onRemove callback with the item's ID",
        "Direct mutation of arbitrary parent state",
        "Reading the DOM of the parent",
        "A hardcoded global variable"
      ],
      "explanation": "Callbacks express component events while the state owner controls updates."
    },
    {
      "id": "frontend-components-events-practice-14",
      "type": "true-false",
      "prompt": "True or false: Every component should own its own copy of shared application state.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "State shared by several components should typically have a single owner, with data and callbacks passed as needed."
    },
    {
      "id": "frontend-components-events-practice-15",
      "type": "scenario",
      "prompt": "A UI fetch succeeds and returns no results. Which message is most helpful?",
      "correctAnswer": "No matching items; try clearing your filters.",
      "options": [
        "No matching items; try clearing your filters.",
        "Something crashed.",
        "Loading...",
        "HTTP 200"
      ],
      "explanation": "An empty state explains successful absence and offers a next step."
    },
    {
      "id": "frontend-components-events-practice-16",
      "type": "multiple-choice",
      "prompt": "Which property is a better default for a reusable button API?",
      "correctAnswer": "variant=\"primary\"",
      "options": [
        "variant=\"primary\"",
        "internalBluePixelPosition={42}",
        "hasColourAndMarginAndPadding=\"yes\"",
        "someFlag1"
      ],
      "explanation": "A named variant communicates intent and keeps styling details encapsulated."
    },
    {
      "id": "frontend-components-events-practice-17",
      "type": "scenario",
      "prompt": "A page has several independently testable presentation elements. How should they be split?",
      "correctAnswer": "Extract repeated or cohesive components with clear responsibilities",
      "options": [
        "Extract repeated or cohesive components with clear responsibilities",
        "Create one component for every HTML tag",
        "Put all markup and data fetching in a single giant component",
        "Move all display logic into a global singleton"
      ],
      "explanation": "Choose boundaries around cohesive behaviour and reuse, not arbitrary line counts."
    },
    {
      "id": "frontend-components-events-practice-18",
      "type": "multiple-choice",
      "prompt": "What is an appropriate use of a data-* attribute?",
      "correctAnswer": "Store non-sensitive custom metadata associated with an element",
      "options": [
        "Store non-sensitive custom metadata associated with an element",
        "Store a privileged API secret",
        "Replace all accessible control names",
        "Automatically enforce permissions"
      ],
      "explanation": "Data attributes are convenient metadata visible to client code; they are not security boundaries."
    },
    {
      "id": "frontend-components-events-practice-19",
      "type": "true-false",
      "prompt": "True or false: Visually hidden text can remain available to assistive technology.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Visually hidden text can intentionally remain available to assistive technology. display:none and aria-hidden usually remove it from that tree."
    },
    {
      "id": "frontend-components-events-practice-20",
      "type": "multiple-choice",
      "prompt": "A button click bubbles to a parent which also has an action. Which approach avoids accidental double actions most cleanly?",
      "correctAnswer": "Separate responsibilities and use propagation control only when needed",
      "options": [
        "Separate responsibilities and use propagation control only when needed",
        "Call preventDefault on every click everywhere",
        "Make both actions run twice",
        "Disable all events globally"
      ],
      "explanation": "Design interactions so nested actions have clear ownership; stopPropagation can be useful but should not replace sound structure."
    },
    {
      "id": "frontend-components-events-practice-21",
      "type": "multiple-choice",
      "prompt": "What is a distinguishing property of a Web Component's Shadow DOM?",
      "correctAnswer": "It encapsulates much of its internal DOM and styling",
      "options": [
        "It encapsulates much of its internal DOM and styling",
        "It prevents any parent JavaScript interaction",
        "It guarantees complete security isolation",
        "It makes all DOM events global"
      ],
      "explanation": "Shadow DOM scopes internal structure and styles while exposing intentional interfaces; it is not a security boundary."
    },
    {
      "id": "frontend-components-events-practice-22",
      "type": "scenario",
      "prompt": "A search input's keydown handler reads the value before the edit is applied. Which event is better for reading updated text?",
      "correctAnswer": "input",
      "options": [
        "input",
        "keydown",
        "focus",
        "mouseenter"
      ],
      "explanation": "input runs after the value changes, including typing and some other edits."
    },
    {
      "id": "frontend-components-events-practice-23",
      "type": "multiple-choice",
      "prompt": "A page has a modal dialog. Which focus behaviour is generally expected?",
      "correctAnswer": "Move focus into the dialog and restore it appropriately on close",
      "options": [
        "Move focus into the dialog and restore it appropriately on close",
        "Leave focus in unrelated content behind it",
        "Always focus the body on open",
        "Remove focusability from all dialog controls"
      ],
      "explanation": "A modal should manage focus and prevent interaction with inert background content."
    },
    {
      "id": "frontend-components-events-practice-24",
      "type": "scenario",
      "prompt": "A form has loading, success, and failure flags which can all become true accidentally. What modelling approach helps?",
      "correctAnswer": "Represent mutually exclusive states with a single status model",
      "options": [
        "Represent mutually exclusive states with a single status model",
        "Add an extra true/false flag for every conflict",
        "Store copies of the flags in each component",
        "Treat every possible flag combination as success"
      ],
      "explanation": "A coherent state model avoids impossible combinations and clarifies transitions."
    },
    {
      "id": "frontend-components-events-practice-25",
      "type": "true-false",
      "prompt": "True or false: A page component must combine network fetching and all presentational markup to be reusable.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Separating concerns where useful can make components easier to test or reuse, but split around meaningful responsibilities."
    }
  ]
} satisfies TopicContent;
