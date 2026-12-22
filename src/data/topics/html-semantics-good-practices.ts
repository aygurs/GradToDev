import type { TopicContent } from '../../types';

export default {
  "flashcards": [
    {
      "id": "html-semantics-card-01",
      "front": "What does semantic HTML mean?",
      "back": "Semantic HTML means using elements based on their meaning, not just their appearance. This helps accessibility tools, search engines and other developers understand the page structure.",
      "example": "<button>Save</button>\n<!-- Better than <div onclick=\"save()\">Save</div> -->"
    },
    {
      "id": "html-semantics-card-02",
      "front": "Why use headings in order?",
      "back": "Headings create a document outline. Use one clear h1 for the page title, then h2, h3 and so on without skipping levels just for styling.",
      "example": "<h1>Dashboard</h1>\n<h2>Devices</h2>\n<h3>Offline devices</h3>"
    },
    {
      "id": "html-semantics-card-03",
      "front": "What is the purpose of <main>?",
      "back": "<main> wraps the main unique content of the page. It helps screen reader users jump past repeated navigation and headers.",
      "example": "<main>\n  <h1>Settings</h1>\n</main>"
    },
    {
      "id": "html-semantics-card-04",
      "front": "When should you use <nav>?",
      "back": "Use <nav> for a major block of navigation links, such as the site menu, sidebar navigation or pagination navigation.",
      "example": "<nav aria-label=\"Main navigation\">...</nav>"
    },
    {
      "id": "html-semantics-card-05",
      "front": "What is the purpose of <section>?",
      "back": "<section> groups related content that usually has its own heading. Do not use it just as a generic wrapper when a div would be clearer.",
      "example": "<section>\n  <h2>Billing details</h2>\n</section>"
    },
    {
      "id": "html-semantics-card-06",
      "front": "When should you use <article>?",
      "back": "Use <article> for self-contained content that could stand on its own, such as a blog post, card, review or news item.",
      "example": "<article>\n  <h2>Release notes</h2>\n</article>"
    },
    {
      "id": "html-semantics-card-07",
      "front": "What is the difference between <button> and <a>?",
      "back": "Use <button> for actions that happen on the current page. Use <a> for navigation to another page, route, file or location.",
      "example": "<button>Open modal</button>\n<a href=\"/docs\">Read docs</a>"
    },
    {
      "id": "html-semantics-card-08",
      "front": "Why should images have alt text?",
      "back": "alt text describes meaningful images for people using screen readers or when images fail to load. Decorative images should usually use empty alt text.",
      "example": "<img src=\"chart.png\" alt=\"Sales increased in Q4\" />"
    },
    {
      "id": "html-semantics-card-09",
      "front": "What does empty alt text mean?",
      "back": "alt=\"\" tells assistive tech to ignore a decorative image. This avoids noisy descriptions that do not help the user.",
      "example": "<img src=\"divider.svg\" alt=\"\" />"
    },
    {
      "id": "html-semantics-card-10",
      "front": "Why connect labels to form controls?",
      "back": "Labels make inputs easier to click and announce the input purpose to screen readers. Use htmlFor in React and id on the input.",
      "example": "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" />"
    },
    {
      "id": "html-semantics-card-11",
      "front": "What does required do?",
      "back": "required tells the browser a form field must be filled before submission. It gives built-in validation but you should still validate on the server.",
      "example": "<input name=\"email\" required />"
    },
    {
      "id": "html-semantics-card-12",
      "front": "Why use the correct input type?",
      "back": "Input types like email, number, date and password improve validation, mobile keyboards and accessibility.",
      "example": "<input type=\"email\" />\n<input type=\"password\" />"
    },
    {
      "id": "html-semantics-card-13",
      "front": "What is autocomplete used for?",
      "back": "autocomplete helps browsers fill known fields like name, email and address. It improves form speed and accessibility.",
      "example": "<input autocomplete=\"email\" />"
    },
    {
      "id": "html-semantics-card-14",
      "front": "What does aria-label do?",
      "back": "aria-label gives an accessible name to an element when visible text is missing or not enough. Use native labels and visible text first when possible.",
      "example": "<button aria-label=\"Close dialog\">×</button>"
    },
    {
      "id": "html-semantics-card-15",
      "front": "When should you avoid ARIA?",
      "back": "Avoid ARIA when native HTML already gives the correct meaning and behaviour. Native elements are usually more reliable than recreating controls with divs.",
      "example": "<button>Submit</button>\n<!-- Better than <div role=\"button\">Submit</div> -->"
    },
    {
      "id": "html-semantics-card-16",
      "front": "What is tabindex used for?",
      "back": "tabindex controls keyboard focus order. Use tabindex=\"0\" sparingly to make custom interactive elements focusable, and avoid positive tabindex values.",
      "example": "<div tabindex=\"0\">Focusable</div>"
    },
    {
      "id": "html-semantics-card-17",
      "front": "What is a landmark?",
      "back": "Landmarks are page regions like header, nav, main, aside and footer. They help assistive technology users understand and jump around the page.",
      "example": "<header>...</header>\n<main>...</main>\n<footer>...</footer>"
    },
    {
      "id": "html-semantics-card-18",
      "front": "What is a fieldset used for?",
      "back": "fieldset groups related form controls, and legend describes the group. It is especially useful for radio buttons and checkboxes.",
      "example": "<fieldset>\n  <legend>Choose a plan</legend>\n</fieldset>"
    },
    {
      "id": "html-semantics-card-19",
      "front": "Why use lists for list content?",
      "back": "ul, ol and li communicate that items belong to a list. This is better than many unrelated divs when the content is a list.",
      "example": "<ul>\n  <li>JavaScript</li>\n  <li>TypeScript</li>\n</ul>"
    },
    {
      "id": "html-semantics-card-20",
      "front": "When should you use a table?",
      "back": "Use a table for tabular data with rows and columns, not for page layout. Include headers so users understand what each cell means.",
      "example": "<table>\n  <thead>...</thead>\n  <tbody>...</tbody>\n</table>"
    },
    {
      "id": "html-semantics-card-21",
      "front": "What is progressive enhancement?",
      "back": "Progressive enhancement means building a basic experience that works first, then adding richer JavaScript or styling on top where supported.",
      "example": "<form action=\"/search\" method=\"GET\">...</form>"
    },
    {
      "id": "html-semantics-card-22",
      "front": "Why include lang on the html element?",
      "back": "The lang attribute tells browsers and screen readers the language of the page, which improves pronunciation, translation and accessibility.",
      "example": "<html lang=\"en\">"
    },
    {
      "id": "html-semantics-card-23",
      "front": "What viewport meta tag is used for responsive pages?",
      "back": "The viewport meta tag tells mobile browsers how to scale the page. Without it, responsive CSS may not behave as expected on phones.",
      "example": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />"
    },
    {
      "id": "html-semantics-card-24",
      "front": "What is lazy loading for images?",
      "back": "loading=\"lazy\" lets the browser delay loading off-screen images until they are needed, which can improve initial page performance.",
      "example": "<img src=\"large-photo.jpg\" alt=\"Team photo\" loading=\"lazy\" />"
    },
    {
      "id": "html-semantics-card-25",
      "front": "Why specify width and height on images?",
      "back": "Image width and height let the browser reserve space before the image loads, reducing layout shift and improving perceived quality.",
      "example": "<img src=\"hero.jpg\" alt=\"Dashboard preview\" width=\"1200\" height=\"600\" />"
    },
    {
      "id": "html-semantics-card-26",
      "front": "What are data attributes?",
      "back": "data-* attributes store small custom values in HTML. They are useful for testing hooks or metadata, but avoid using them as a replacement for app state.",
      "example": "<button data-testid=\"save-button\">Save</button>"
    },
    {
      "id": "html-semantics-card-27",
      "front": "Why is valid nesting important?",
      "back": "Valid HTML nesting prevents browser correction from creating unexpected DOM structure. It also helps accessibility and makes debugging easier.",
      "example": "<button><span>Save</span></button>\n<!-- Avoid putting interactive controls inside buttons -->"
    },
    {
      "id": "html-semantics-card-28",
      "front": "What should go in the <head>?",
      "back": "The head contains metadata like title, meta tags, icons, styles and scripts. It is not for visible page content.",
      "example": "<head>\n  <title>GradToDev</title>\n</head>"
    },
    {
      "id": "html-semantics-card-29",
      "front": "Why use descriptive link text?",
      "back": "Link text should explain where the link goes. Avoid vague text like ‘click here’ because it is unhelpful when read out of context.",
      "example": "<a href=\"/settings\">Account settings</a>"
    },
    {
      "id": "html-semantics-card-30",
      "front": "What is a skip link?",
      "back": "A skip link lets keyboard users jump directly to the main content, avoiding repeated navigation on every page.",
      "example": "<a href=\"#main\" class=\"skip-link\">Skip to main content</a>"
    }
  ],
  "questions": [
    {
      "id": "html-semantics-good-practices-practice-01",
      "type": "multiple-choice",
      "prompt": "A control opens a modal without navigating. Which element is the best default?",
      "correctAnswer": "<button type=\"button\">Open settings</button>",
      "options": [
        "<button type=\"button\">Open settings</button>",
        "<a href=\"#\">Open settings</a>",
        "<div>Open settings</div>",
        "<span tabindex=\"0\">Open settings</span>"
      ],
      "explanation": "A native button provides keyboard operation and action semantics without reimplementing them."
    },
    {
      "id": "html-semantics-good-practices-practice-02",
      "type": "scenario",
      "prompt": "An icon-only search button has no accessible name. Which markup supplies one?",
      "correctAnswer": "<button aria-label=\"Search\">...</button>",
      "options": [
        "<button aria-label=\"Search\">...</button>",
        "<button class=\"search\">...</button>",
        "<button title=\"\">...</button>",
        "<button aria-hidden=\"true\">...</button>"
      ],
      "explanation": "An accessible name communicates the action to assistive technology; hide only the decorative icon."
    },
    {
      "id": "html-semantics-good-practices-practice-03",
      "type": "type-answer",
      "prompt": "Which attribute on a native label associates it with an input's id?",
      "correctAnswer": "for",
      "explanation": "The label's for attribute must match the input id. In React JSX this is htmlFor."
    },
    {
      "id": "html-semantics-good-practices-practice-04",
      "type": "multiple-choice",
      "prompt": "A required input has placeholder=\"Email\" but no label. What's the strongest improvement?",
      "correctAnswer": "Add a persistent label associated with the input",
      "options": [
        "Add a persistent label associated with the input",
        "Make the placeholder uppercase",
        "Use a decorative icon instead of a label",
        "Add required to the input only"
      ],
      "explanation": "A visible label remains available after typing and helps users identify the field."
    },
    {
      "id": "html-semantics-good-practices-practice-05",
      "type": "multiple-choice",
      "prompt": "What does empty alt text on a decorative illustration tell assistive technology?",
      "correctAnswer": "The image need not be announced",
      "options": [
        "The image need not be announced",
        "Read the filename instead",
        "The image will be hidden visually",
        "The image should receive keyboard focus"
      ],
      "explanation": "Use alt=\"\" for decoration that adds no information."
    },
    {
      "id": "html-semantics-good-practices-practice-06",
      "type": "scenario",
      "prompt": "A graph communicates results not described elsewhere. Which alternative is most useful?",
      "correctAnswer": "Concise alt text plus an accessible explanation of the data",
      "options": [
        "Concise alt text plus an accessible explanation of the data",
        "An empty alt attribute",
        "The graph's filename",
        "The word \"image\" alone"
      ],
      "explanation": "Meaningful visuals need a text alternative appropriate to the information they convey."
    },
    {
      "id": "html-semantics-good-practices-practice-07",
      "type": "type-answer",
      "prompt": "Which landmark element identifies the page's primary content? Type its tag name.",
      "correctAnswer": "main",
      "explanation": "main provides a landmark for the primary, unique content of a document.",
      "acceptedAnswers": [
        "<main>"
      ]
    },
    {
      "id": "html-semantics-good-practices-practice-08",
      "type": "multiple-choice",
      "prompt": "Why should headings be selected by hierarchy rather than visual size?",
      "correctAnswer": "Assistive technology uses heading structure to navigate content",
      "options": [
        "Assistive technology uses heading structure to navigate content",
        "Heading levels determine every site's font size permanently",
        "Headings must always be links",
        "Only h1 can contain text"
      ],
      "explanation": "CSS controls visual sizing; meaningful heading levels communicate structure."
    },
    {
      "id": "html-semantics-good-practices-practice-09",
      "type": "multiple-choice",
      "prompt": "Which element groups radio choices under a question in native HTML?",
      "correctAnswer": "fieldset with legend",
      "options": [
        "fieldset with legend",
        "section with a paragraph",
        "div with title",
        "nav with heading"
      ],
      "explanation": "fieldset groups related controls; legend supplies their group name."
    },
    {
      "id": "html-semantics-good-practices-practice-10",
      "type": "scenario",
      "prompt": "A page contains a list of five steps that must occur in order. Which element represents that sequence?",
      "correctAnswer": "ol",
      "options": [
        "ol",
        "ul",
        "dl",
        "nav"
      ],
      "explanation": "An ordered list conveys meaningful sequence, regardless of visual styling."
    },
    {
      "id": "html-semantics-good-practices-practice-11",
      "type": "true-false",
      "prompt": "True or false: Setting tabindex=\"0\" on a div automatically gives it button semantics and native keyboard activation.",
      "correctAnswer": "False",
      "options": [
        "True",
        "False"
      ],
      "explanation": "tabindex only makes an element focusable; it does not provide button role or keyboard behaviour."
    },
    {
      "id": "html-semantics-good-practices-practice-12",
      "type": "multiple-choice",
      "prompt": "A page has repeated navigation links before its main content. What helps keyboard users bypass them?",
      "correctAnswer": "A skip link that moves focus to main content",
      "options": [
        "A skip link that moves focus to main content",
        "A hidden main heading",
        "Positive tabindex on all links",
        "A hover-only shortcut"
      ],
      "explanation": "A skip link avoids repeatedly tabbing through navigation and should be visible on focus."
    },
    {
      "id": "html-semantics-good-practices-practice-13",
      "type": "scenario",
      "prompt": "A decorative SVG icon appears beside text inside a button. Should its graphics be announced separately?",
      "correctAnswer": "No, hide the decorative icon from assistive technology",
      "options": [
        "No, hide the decorative icon from assistive technology",
        "Yes, give it the same name as the button",
        "Yes, make it separately focusable",
        "No, hide the entire button from assistive technology"
      ],
      "explanation": "The button's name is sufficient. aria-hidden on decorative SVGs can avoid duplicate announcements."
    },
    {
      "id": "html-semantics-good-practices-practice-14",
      "type": "multiple-choice",
      "prompt": "A document is written in English. Where should the default language be specified?",
      "correctAnswer": "<html lang=\"en\">",
      "options": [
        "<html lang=\"en\">",
        "<meta name=\"language\" content=\"en\">",
        "<body title=\"English\">",
        "<head lang=\"English\">"
      ],
      "explanation": "The lang attribute on the root helps screen readers select pronunciation rules."
    },
    {
      "id": "html-semantics-good-practices-practice-15",
      "type": "multiple-choice",
      "prompt": "Which structure is appropriate for a time rather than a styled generic span?",
      "correctAnswer": "<time datetime=\"2026-05-01\">1 May</time>",
      "options": [
        "<time datetime=\"2026-05-01\">1 May</time>",
        "<b>1 May</b>",
        "<data title=\"May\">1 May</data>",
        "<date>1 May</date>"
      ],
      "explanation": "time provides a machine-readable date or time alongside readable text."
    },
    {
      "id": "html-semantics-good-practices-practice-16",
      "type": "scenario",
      "prompt": "A server-rendered form contains Save and Cancel buttons. Cancel should not submit. What should it declare?",
      "correctAnswer": "type=\"button\"",
      "options": [
        "type=\"button\"",
        "type=\"submit\"",
        "role=\"cancel\"",
        "method=\"cancel\""
      ],
      "explanation": "Buttons associated with forms default to submit when type is omitted. Explicitly choose button for non-submit actions."
    },
    {
      "id": "html-semantics-good-practices-practice-17",
      "type": "multiple-choice",
      "prompt": "Why set width and height attributes on an image when its aspect ratio is known?",
      "correctAnswer": "Reserve space before the image loads, reducing layout shift",
      "options": [
        "Reserve space before the image loads, reducing layout shift",
        "Force every image to use the same CSS size",
        "Make alt text unnecessary",
        "Guarantee a smaller image download"
      ],
      "explanation": "The browser can reserve aspect-ratio space before the resource loads; responsive CSS can still scale it."
    },
    {
      "id": "html-semantics-good-practices-practice-18",
      "type": "true-false",
      "prompt": "True or false: aria-hidden can affect what assistive technology exposes without changing visual layout.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "It affects the accessibility tree, not visual layout. Do not apply it to focusable interactive content."
    },
    {
      "id": "html-semantics-good-practices-practice-19",
      "type": "scenario",
      "prompt": "A search announces its result count after typing, without moving focus. What is a suitable native ARIA pattern?",
      "correctAnswer": "A role=\"status\" live region",
      "options": [
        "A role=\"status\" live region",
        "A new autofocus input",
        "A hidden heading with no live region",
        "A button that automatically clicks itself"
      ],
      "explanation": "A status region can announce non-urgent updates politely; avoid excessive announcements."
    },
    {
      "id": "html-semantics-good-practices-practice-20",
      "type": "multiple-choice",
      "prompt": "A custom layout includes a primary and a secondary navigation region. How can screen reader users distinguish them?",
      "correctAnswer": "Give each nav a distinct accessible name",
      "options": [
        "Give each nav a distinct accessible name",
        "Give both nav elements identical IDs",
        "Replace both with generic divs",
        "Place aria-hidden on both"
      ],
      "explanation": "Distinct landmark labels clarify multiple navigation regions."
    },
    {
      "id": "html-semantics-good-practices-practice-21",
      "type": "multiple-choice",
      "prompt": "A new browser tab has an unhelpful name 'App' for every route. Which element sets the document title?",
      "correctAnswer": "<title> inside head",
      "options": [
        "<title> inside head",
        "<h1> only",
        "<meta name=\"heading\">",
        "<label> inside body"
      ],
      "explanation": "The document title identifies the page in tabs, history and assistive technology; keep it descriptive."
    },
    {
      "id": "html-semantics-good-practices-practice-22",
      "type": "scenario",
      "prompt": "A settings page has a standalone, independently shareable tutorial embedded in it. Which element may be suitable for that tutorial?",
      "correctAnswer": "article",
      "options": [
        "article",
        "nav",
        "aside only",
        "footer"
      ],
      "explanation": "article suits self-contained content that can stand on its own. Use section for thematic grouping and div for generic layout."
    },
    {
      "id": "html-semantics-good-practices-practice-23",
      "type": "multiple-choice",
      "prompt": "Where should a linked logo pointing to the homepage use its accessible name?",
      "correctAnswer": "On the link through meaningful text or the image's alt text",
      "options": [
        "On the link through meaningful text or the image's alt text",
        "Only in the logo file name",
        "On a separate hidden unrelated heading",
        "On a CSS class name"
      ],
      "explanation": "A link needs a meaningful name describing its purpose."
    },
    {
      "id": "html-semantics-good-practices-practice-24",
      "type": "multiple-choice",
      "prompt": "Which input type provides suitable semantic information for an email address and native validation of basic format?",
      "correctAnswer": "email",
      "options": [
        "email",
        "text with font-style italic",
        "number",
        "url"
      ],
      "explanation": "type=email provides email semantics and basic browser validation. Server validation is still needed."
    },
    {
      "id": "html-semantics-good-practices-practice-25",
      "type": "true-false",
      "prompt": "True or false: Duplicate id values can cause labels or ARIA references to point to the wrong element.",
      "correctAnswer": "True",
      "options": [
        "True",
        "False"
      ],
      "explanation": "IDs must be unique in a document so references resolve reliably."
    }
  ]
} satisfies TopicContent;
