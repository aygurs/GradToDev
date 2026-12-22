import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "css-fundamentals-card-01",
      "front": "What is the CSS cascade?",
      "back": "The cascade is how the browser decides which CSS rule wins when multiple rules target the same element. It considers importance, specificity, source order and origin.",
      "example": "button { color: blue; }\n.primary { color: green; }"
    },
    {
      "id": "css-fundamentals-card-02",
      "front": "What is specificity?",
      "back": "Specificity ranks selectors after important cascade factors such as origin, importance and layer have been considered. IDs have higher specificity than classes, which outrank element selectors. Source order can break ties.",
      "example": "/* Same origin, layer, importance */\n#save { color: blue; }\n.button { color: green; }"
    },
    {
      "id": "css-fundamentals-card-03",
      "front": "What does inheritance mean in CSS?",
      "back": "Some CSS properties, like color and font-family, are inherited by child elements. Others, like margin and border, are not inherited by default.",
      "example": "body { font-family: system-ui; color: #111; }"
    },
    {
      "id": "css-fundamentals-card-04",
      "front": "What is the box model?",
      "back": "The box model describes how content, padding, border and margin combine to create the space an element takes up.",
      "example": ".card { padding: 1rem; border: 1px solid #ddd; margin: 1rem; }"
    },
    {
      "id": "css-fundamentals-card-05",
      "front": "Why use box-sizing: border-box?",
      "back": "border-box makes width and height include content, padding and border. This makes layout sizing more predictable.",
      "example": "*, *::before, *::after { box-sizing: border-box; }"
    },
    {
      "id": "css-fundamentals-card-06",
      "front": "What is display: block?",
      "back": "Block elements start on a new line and take the full available width by default. Divs, sections and paragraphs are common block elements.",
      "example": ".panel { display: block; }"
    },
    {
      "id": "css-fundamentals-card-07",
      "front": "What is display: inline?",
      "back": "Inline elements flow with text and do not start on a new line. Width and height do not apply in the same way as block elements.",
      "example": "span { display: inline; }"
    },
    {
      "id": "css-fundamentals-card-08",
      "front": "What is display: flex?",
      "back": "Flexbox lays items out in one dimension, either a row or a column. It is great for alignment, spacing and component layouts.",
      "example": ".toolbar { display: flex; align-items: center; gap: 0.75rem; }"
    },
    {
      "id": "css-fundamentals-card-09",
      "front": "What does justify-content do in flexbox?",
      "back": "justify-content aligns items along the main axis. In a row, it controls horizontal distribution.",
      "example": ".row { display: flex; justify-content: space-between; }"
    },
    {
      "id": "css-fundamentals-card-10",
      "front": "What does align-items do in flexbox?",
      "back": "align-items aligns items along the cross axis. In a row, it commonly controls vertical alignment.",
      "example": ".row { display: flex; align-items: center; }"
    },
    {
      "id": "css-fundamentals-card-11",
      "front": "What is CSS Grid good for?",
      "back": "Grid is designed for two-dimensional layouts: rows and columns at the same time. It is good for page layouts and card grids.",
      "example": ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }"
    },
    {
      "id": "css-fundamentals-card-12",
      "front": "What does gap do?",
      "back": "gap creates space between flex or grid items without needing margins on individual children.",
      "example": ".cards { display: grid; gap: 1rem; }"
    },
    {
      "id": "css-fundamentals-card-13",
      "front": "What are CSS custom properties?",
      "back": "Custom properties, often called CSS variables, store reusable values. They are useful for themes, spacing scales and design tokens.",
      "example": ":root { --brand: #58cc02; }\nbutton { background: var(--brand); }"
    },
    {
      "id": "css-fundamentals-card-14",
      "front": "What is a pseudo-class?",
      "back": "A pseudo-class targets a state or condition, such as hover, focus, disabled or first-child.",
      "example": "button:hover { transform: translateY(-1px); }"
    },
    {
      "id": "css-fundamentals-card-15",
      "front": "What is a pseudo-element?",
      "back": "A pseudo-element styles a specific part of an element or creates generated content, such as ::before or ::after.",
      "example": ".badge::before { content: \"★\"; }"
    },
    {
      "id": "css-fundamentals-card-16",
      "front": "Why style :focus-visible?",
      "back": "The :focus-visible pseudo-class matches focused elements when the browser determines a visible indicator is appropriate, including keyboard navigation in typical cases. Preserve a clear focus indicator.",
      "example": "button:focus-visible { outline: 3px solid #58cc02; }"
    },
    {
      "id": "css-fundamentals-card-17",
      "front": "What are media queries?",
      "back": "Media queries apply CSS only when conditions are true, such as viewport width or user preferences.",
      "example": "@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }"
    },
    {
      "id": "css-fundamentals-card-18",
      "front": "What is responsive design?",
      "back": "Responsive design makes layouts adapt to different screen sizes and input types. It usually combines flexible units, grids and media queries.",
      "example": "width: min(100%, 64rem);"
    },
    {
      "id": "css-fundamentals-card-19",
      "front": "What are relative units?",
      "back": "Relative units like rem, em, %, vw and vh scale based on context. They are often better for responsive and accessible design than fixed pixels everywhere.",
      "example": ".card { padding: 1rem; max-width: 60rem; }"
    },
    {
      "id": "css-fundamentals-card-20",
      "front": "What is position: relative?",
      "back": "position: relative keeps the element in normal layout but allows offsetting it and creates a positioning context for absolute children.",
      "example": ".card { position: relative; }"
    },
    {
      "id": "css-fundamentals-card-21",
      "front": "What is position: absolute?",
      "back": "Absolute positioning removes an element from normal flow. It is positioned relative to its containing block, often the nearest positioned ancestor; some other CSS properties can also establish one.",
      "example": ".badge { position: absolute; top: 1rem; right: 1rem; }"
    },
    {
      "id": "css-fundamentals-card-22",
      "front": "What is position: sticky?",
      "back": "Sticky positioning behaves in normal flow before reaching a specified inset in its relevant scrolling ancestor. Its movement is constrained by its containing block.",
      "example": ".tabs { position: sticky; top: 0; }"
    },
    {
      "id": "css-fundamentals-card-23",
      "front": "What is z-index?",
      "back": "z-index controls stacking order for positioned elements and items in stacking contexts. It only works as expected when stacking contexts are understood.",
      "example": ".modal { position: fixed; z-index: 1000; }"
    },
    {
      "id": "css-fundamentals-card-24",
      "front": "What is a transition?",
      "back": "A transition animates a property between old and new values when a state changes, such as hover or focus.",
      "example": "button { transition: transform 160ms ease; }\nbutton:hover { transform: translateY(-2px); }"
    },
    {
      "id": "css-fundamentals-card-25",
      "front": "What is a keyframe animation?",
      "back": "Keyframes define multiple stages of an animation. Use them for motion that runs automatically or has more than two states.",
      "example": "@keyframes pulse { from { opacity: .6; } to { opacity: 1; } }"
    },
    {
      "id": "css-fundamentals-card-26",
      "front": "Why respect prefers-reduced-motion?",
      "back": "Some users feel discomfort from motion. prefers-reduced-motion lets you reduce or remove animations for those users.",
      "example": "@media (prefers-reduced-motion: reduce) { * { animation: none; transition: none; } }"
    },
    {
      "id": "css-fundamentals-card-27",
      "front": "Which CSS properties are best for animation performance?",
      "back": "Transform and opacity are usually safer to animate because they often avoid expensive layout recalculation compared with width, height or top.",
      "example": ".toast { transform: translateY(0); opacity: 1; }"
    },
    {
      "id": "css-fundamentals-card-28",
      "front": "What is object-fit?",
      "back": "object-fit controls how replaced content like images and videos fit inside their box. cover crops, contain fits without cropping.",
      "example": "img { width: 100%; height: 12rem; object-fit: cover; }"
    },
    {
      "id": "css-fundamentals-card-29",
      "front": "What is overflow?",
      "back": "overflow controls what happens when content is too large for its box. Common values include hidden, auto and scroll.",
      "example": ".panel { overflow: auto; }"
    },
    {
      "id": "css-fundamentals-card-30",
      "front": "What is a BEM-style class name?",
      "back": "BEM is a naming convention that makes component styles explicit: block, element and modifier. It can help avoid unclear class names in larger projects.",
      "example": ".card {}\n.card__title {}\n.card--featured {}"
    },
    {
      "id": "css-fundamentals-card-31",
      "front": "Why avoid !important?",
      "back": "!important overrides normal cascade rules and can make styles hard to maintain. Use it rarely, usually only for utility overrides or unavoidable third-party conflicts.",
      "example": ".hidden { display: none !important; }"
    },
    {
      "id": "css-fundamentals-card-32",
      "front": "What is a design token?",
      "back": "A design token is a named value for design decisions like colour, spacing or font size. In CSS, tokens are often implemented as custom properties.",
      "example": "--space-4: 1rem;\n--color-primary: #58cc02;"
    }
  ],
  "questions": [
    {
      "id": "css-layout-animations-practice-01",
      "type": "multiple-choice",
      "prompt": "Both declarations apply and have the same origin, layer and importance. Which colour wins? \n\n.card { color: red; }\n#featured { color: blue; }",
      "correctAnswer": "blue",
      "options": [
        "blue",
        "red",
        "The first declaration always wins",
        "Neither applies"
      ],
      "explanation": "The ID selector has greater specificity than the class selector when earlier cascade criteria are equal."
    },
    {
      "id": "css-layout-animations-practice-02",
      "type": "type-answer",
      "prompt": "A content-box element has width 100px, 10px horizontal padding on each side and no border. What is its outer width in pixels, excluding margin?",
      "correctAnswer": "120",
      "explanation": "Content-box treats width as content only, adding both horizontal paddings."
    },
    {
      "id": "css-layout-animations-practice-03",
      "type": "multiple-choice",
      "prompt": "A 100px-wide element uses 10px padding on each side and box-sizing: border-box. What does the declared width include?",
      "correctAnswer": "Padding and border are included in the declared width",
      "options": [
        "Padding and border are included in the declared width",
        "Margin is included in the declared width",
        "Padding no longer exists",
        "Width becomes the viewport width"
      ],
      "explanation": "border-box includes content, padding and border but not margin."
    },
    {
      "id": "css-layout-animations-practice-04",
      "type": "scenario",
      "prompt": "A row of buttons needs consistent gaps and alignment. Which layout is simplest?",
      "correctAnswer": "Flexbox with gap",
      "options": [
        "Flexbox with gap",
        "Absolute positioning each button",
        "A CSS table with empty cells",
        "A separate float for every button"
      ],
      "explanation": "Flexbox handles one-dimensional distribution; gap establishes spacing independent of item margins."
    },
    {
      "id": "css-layout-animations-practice-05",
      "type": "multiple-choice",
      "prompt": "A flex container uses flex-direction: column. Which property controls alignment along its vertical main axis?",
      "correctAnswer": "justify-content",
      "options": [
        "justify-content",
        "align-items",
        "align-content only",
        "grid-template-rows"
      ],
      "explanation": "justify-content follows the main axis, which changes with flex-direction."
    },
    {
      "id": "css-layout-animations-practice-06",
      "type": "scenario",
      "prompt": "Cards should align in columns and rows across a responsive grid. Which declaration creates flexible tracks at least 12rem wide when room permits?",
      "correctAnswer": "grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr))",
      "options": [
        "grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr))",
        "display: flex; flex-direction: column",
        "grid-template-columns: 12rem 12rem 12rem",
        "position: absolute"
      ],
      "explanation": "Grid can adapt the number of columns. At widths below 12rem, provide a smaller minimum or breakpoint."
    },
    {
      "id": "css-layout-animations-practice-07",
      "type": "multiple-choice",
      "prompt": "A grid item contains a long unbroken code line and makes the whole page wider. Which track definition permits shrinking below min-content size?",
      "correctAnswer": "minmax(0, 1fr)",
      "options": [
        "minmax(0, 1fr)",
        "minmax(auto, 1fr)",
        "max-content",
        "fit-content(100vw)"
      ],
      "explanation": "A zero minimum lets the track shrink while the nested code container can scroll."
    },
    {
      "id": "css-layout-animations-practice-08",
      "type": "type-answer",
      "prompt": "Which flex item property setting commonly lets a long text item shrink below its automatic minimum? Type the declaration without a semicolon.",
      "correctAnswer": "min-width: 0",
      "explanation": "The automatic minimum can resist shrinking; setting min-width to zero lets the item fit its allocated space.",
      "acceptedAnswers": [
        "min-width:0",
        "min-width:0;",
        "min-width: 0;",
        "min-width: 0px",
        "min-width:0px"
      ]
    },
    {
      "id": "css-layout-animations-practice-09",
      "type": "multiple-choice",
      "prompt": "A card's badge uses position: absolute. What commonly makes the card its positioning reference?",
      "correctAnswer": "position: relative on the card",
      "options": [
        "position: relative on the card",
        "display: inline on the badge",
        "z-index: 999 on the card",
        "overflow: scroll on the badge"
      ],
      "explanation": "A positioned ancestor typically establishes the containing block for absolute descendants."
    },
    {
      "id": "css-layout-animations-practice-10",
      "type": "true-false",
      "prompt": "True or false: A child with a large z-index may still appear beneath another stacking context.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "A child is constrained by its stacking context. Inspect ancestor stacking contexts instead of endlessly increasing z-index."
    },
    {
      "id": "css-layout-animations-practice-11",
      "type": "scenario",
      "prompt": "A header should behave normally until it reaches the top of its scroll container. Which declaration pair is appropriate?",
      "correctAnswer": "position: sticky; top: 0",
      "options": [
        "position: sticky; top: 0",
        "position: absolute; top: 0",
        "position: static; top: 0",
        "position: relative; bottom: 0"
      ],
      "explanation": "Sticky positioning requires an inset and depends on the relevant scroll container and available space."
    },
    {
      "id": "css-layout-animations-practice-12",
      "type": "multiple-choice",
      "prompt": "A centred flex layout jumps horizontally whenever a vertical scrollbar appears. Which modern CSS property can reserve scrollbar space?",
      "correctAnswer": "scrollbar-gutter: stable",
      "options": [
        "scrollbar-gutter: stable",
        "overflow-x: hidden",
        "position: fixed",
        "scroll-margin-top: 1rem"
      ],
      "explanation": "A stable gutter reserves room for classic scrollbars, reducing width changes."
    },
    {
      "id": "css-layout-animations-practice-13",
      "type": "scenario",
      "prompt": "A link has an outline disabled on focus because the designer dislikes its appearance. Which alternative preserves keyboard usability?",
      "correctAnswer": "Provide a visible :focus-visible style",
      "options": [
        "Provide a visible :focus-visible style",
        "Only style :hover",
        "Set tabindex=\"-1\" on every link",
        "Hide the outline without a replacement"
      ],
      "explanation": "A clear focus indicator helps keyboard users locate their position."
    },
    {
      "id": "css-layout-animations-practice-14",
      "type": "multiple-choice",
      "prompt": "An image must fill a card without distortion, with cropping allowed. Which object-fit value fits?",
      "correctAnswer": "cover",
      "options": [
        "cover",
        "contain",
        "fill",
        "none"
      ],
      "explanation": "cover preserves aspect ratio while covering the box. contain preserves the entire image but may leave empty space."
    },
    {
      "id": "css-layout-animations-practice-15",
      "type": "multiple-choice",
      "prompt": "Which approach is generally preferable for a small hover lift without changing surrounding layout?",
      "correctAnswer": "transform: translateY(-2px)",
      "options": [
        "transform: translateY(-2px)",
        "margin-top: -2px",
        "height: calc(100% + 2px)",
        "top: -2px with normal flow"
      ],
      "explanation": "Transforms alter visual presentation without changing layout flow."
    },
    {
      "id": "css-layout-animations-practice-16",
      "type": "type-answer",
      "prompt": "Which media feature lets CSS respect a user's preference for less motion?",
      "correctAnswer": "prefers-reduced-motion",
      "explanation": "Use a media query for reduce to remove or minimise nonessential motion."
    },
    {
      "id": "css-layout-animations-practice-17",
      "type": "true-false",
      "prompt": "True or false: Adding !important is the best default fix whenever a component style loses in the cascade.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "Investigate specificity, cascade layers, source order and selector scope first. Excessive overrides make maintenance harder."
    },
    {
      "id": "css-layout-animations-practice-18",
      "type": "multiple-choice",
      "prompt": "How can a team share spacing across components without repeating hardcoded values?",
      "correctAnswer": "Define named custom properties and use var()",
      "options": [
        "Define named custom properties and use var()",
        "Use unique pixel values in every rule",
        "Put all spacing on the body element",
        "Use only percentages"
      ],
      "explanation": "Design tokens give shared values meaningful, centrally maintained names."
    },
    {
      "id": "css-layout-animations-practice-19",
      "type": "multiple-choice",
      "prompt": "A button background should animate smoothly on hover, but no animation should repeat automatically. Which CSS feature fits?",
      "correctAnswer": "transition",
      "options": [
        "transition",
        "animation with infinite iterations",
        "position: sticky",
        "@font-face"
      ],
      "explanation": "Transitions interpolate changes in properties between states; keyframe animations can run independent sequences."
    },
    {
      "id": "css-layout-animations-practice-20",
      "type": "scenario",
      "prompt": "A code block has long lines which must remain intact. What lets users read them without widening the document?",
      "correctAnswer": "Constrain its width and use overflow-x: auto",
      "options": [
        "Constrain its width and use overflow-x: auto",
        "Set overflow: hidden on body",
        "Set every ancestor to width: max-content",
        "Use white-space: nowrap globally"
      ],
      "explanation": "Give the code block its own horizontal scrolling area and ensure its flex/grid parents can shrink."
    },
    {
      "id": "css-layout-animations-practice-21",
      "type": "multiple-choice",
      "prompt": "What happens if a child has no specified color but its parent has color: red?",
      "correctAnswer": "It normally inherits red",
      "options": [
        "It normally inherits red",
        "It always uses the browser's default black",
        "It inherits all parent margins too",
        "It becomes transparent"
      ],
      "explanation": "color is inherited by default. Properties such as margin and padding are not."
    },
    {
      "id": "css-layout-animations-practice-22",
      "type": "multiple-choice",
      "prompt": "A root font size is 16px. How many pixels is 1.5rem?",
      "correctAnswer": "24",
      "options": [
        "24",
        "16",
        "18",
        "32"
      ],
      "explanation": "rem is relative to the root element's computed font size."
    },
    {
      "id": "css-layout-animations-practice-23",
      "type": "multiple-choice",
      "prompt": "Which selector matches a button's disabled state?",
      "correctAnswer": "button:disabled",
      "options": [
        "button:disabled",
        "button::disabled",
        "button.disabled()",
        "button[hover]"
      ],
      "explanation": ":disabled is a pseudo-class for disabled form controls; pseudo-elements represent parts of elements."
    },
    {
      "id": "css-layout-animations-practice-24",
      "type": "scenario",
      "prompt": "A team's reusable card title and featured card variant should have descriptive BEM classes. Which names fit conventional BEM?",
      "correctAnswer": "card__title and card--featured",
      "options": [
        "card__title and card--featured",
        "title--card and __featured_card",
        "card.title.featured only",
        "card-title__featured__title"
      ],
      "explanation": "BEM uses block__element and block--modifier naming to communicate roles."
    },
    {
      "id": "css-layout-animations-practice-25",
      "type": "multiple-choice",
      "prompt": "When is a keyframe animation more suitable than a transition?",
      "correctAnswer": "When defining several staged values independent of a single state change",
      "options": [
        "When defining several staged values independent of a single state change",
        "When adding a plain border color with no motion",
        "Whenever a button is disabled regardless of effect",
        "When preventing all CSS from animating"
      ],
      "explanation": "Keyframes can specify multiple points through an animation timeline. Respect reduced-motion preferences."
    }
  ]
} satisfies TopicContent;
