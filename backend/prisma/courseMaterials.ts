/**
 * Course catalogue with week-by-week roadmaps and topic-specific lesson materials.
 * YouTube links appear only as course-level supplementary references (not per-topic videos).
 */

export type LessonMaterial = {
  overview: string;
  objectives: string[];
  reading: string;
  keyTerms?: string[];
  exercises: string[];
};

export type CourseReference = {
  label: string;
  url: string;
};

export type CourseCatalogEntry = {
  title: string;
  description: string;
  price: number;
  references: CourseReference[];
  weeks: {
    topic: string;
    lessons: { title: string; material: LessonMaterial }[];
  }[];
};

const REFS_MARKER = "\n__REFS__";

export function serializeLesson(material: LessonMaterial): string {
  return JSON.stringify(material);
}

export function buildCourseDescription(
  description: string,
  references: CourseReference[],
): string {
  if (references.length === 0) return description;
  return description + REFS_MARKER + JSON.stringify(references);
}

function L(
  overview: string,
  objectives: string[],
  reading: string,
  exercises: string[],
  keyTerms?: string[],
): LessonMaterial {
  return { overview, objectives, reading, exercises, keyTerms };
}

export const COURSE_CATALOG: CourseCatalogEntry[] = [
  // ── 1. Intro to Web Development ──────────────────────────────────────────
  {
    title: "Intro to Web Development",
    description:
      "Learn HTML, CSS, and JavaScript from scratch and build your first responsive website.",
    price: 0,
    references: [
      { label: "MDN Web Docs — Learn web development", url: "https://www.youtube.com/watch?v=G3e-cpLgm6o" },
      { label: "freeCodeCamp — Responsive web design overview", url: "https://www.youtube.com/watch?v=srvUrASNj0s" },
    ],
    weeks: [
      {
        topic: "Foundations & Tooling",
        lessons: [
          {
            title: "How the web works",
            material: L(
              "Understand what happens when you type a URL and how browsers, servers, and HTTP fit together.",
              [
                "Explain the request/response cycle between browser and server",
                "Identify the roles of DNS, HTTP, HTML, CSS, and JavaScript",
                "Describe the difference between frontend and backend",
              ],
              `When you visit a website, your browser sends an HTTP request to a server. DNS translates the domain name (e.g. example.com) into an IP address so the request reaches the right machine.

The server responds with HTML (structure), and the browser may request additional CSS (presentation) and JavaScript (behavior). HTTP status codes (200 OK, 404 Not Found) tell the client whether the request succeeded.

Modern sites often load a shell of HTML first, then fetch data via APIs (JSON) and render it with JavaScript — but the fundamentals remain: client asks, server answers.`,
              [
                "Draw a diagram of DNS → browser → server → response for https://developer.mozilla.org",
                "Open DevTools → Network tab, reload a page, and list three resource types loaded",
              ],
              ["DNS: maps domain names to IP addresses", "HTTP: protocol for web requests/responses", "Client/server: browser requests, server responds"],
            ),
          },
          {
            title: "Editor & dev environment setup",
            material: L(
              "Set up a professional local development workflow with an editor, browser tools, and a simple project folder.",
              [
                "Install and configure VS Code (or similar) with useful extensions",
                "Use browser DevTools for debugging and inspection",
                "Organize a basic project folder structure",
              ],
              `A good dev environment starts with a code editor (VS Code is widely used), a modern browser (Chrome, Firefox, or Edge), and Git for version control.

Create a project folder with index.html, styles/, and scripts/ subfolders. Install the Live Server extension (or use \`npx serve\`) to preview changes instantly.

Browser DevTools let you inspect HTML/CSS, view console errors, and simulate mobile screen sizes — essential for every web developer.`,
              [
                "Create a folder \`my-first-site\` with index.html and open it via Live Server",
                "Install the Prettier extension and format a sample HTML file",
              ],
              ["DevTools: in-browser inspector for HTML, CSS, JS", "Live reload: auto-refresh when files change"],
            ),
          },
        ],
      },
      {
        topic: "HTML Essentials",
        lessons: [
          {
            title: "Tags, elements & structure",
            material: L(
              "Build semantic HTML documents using headings, paragraphs, lists, and links.",
              [
                "Write valid HTML5 document structure (doctype, html, head, body)",
                "Use semantic tags: header, nav, main, article, footer",
                "Create links, images, and nested lists",
              ],
              `HTML elements consist of an opening tag, content, and closing tag: \`<p>Hello</p>\`. Attributes add metadata: \`<a href="/about">About</a>\`.

Use one \`<h1>\` per page for the main title; subsections use \`<h2>\`–\`<h6>\`. Semantic elements improve accessibility and SEO because screen readers and search engines understand page structure.

Always include \`alt\` text on images and meaningful link text (avoid "click here").`,
              [
                "Build a personal bio page with header, main, at least two sections, and a footer",
                "Validate your HTML at validator.w3.org and fix any errors",
              ],
              ["Semantic HTML: tags that describe meaning, not just appearance", "Accessibility: making content usable for everyone"],
            ),
          },
          {
            title: "Forms, tables & semantic HTML",
            material: L(
              "Collect user input with forms and present tabular data with accessible markup.",
              [
                "Create forms with labels, inputs, selects, and textareas",
                "Associate labels with inputs using for/id",
                "Build accessible data tables with thead, tbody, and scope",
              ],
              `Forms use \`<form>\` with \`<label for="email">\` tied to \`<input id="email" type="email">\`. Always label inputs — placeholder alone is not enough for accessibility.

Tables should use \`<thead>\` for headers and \`<th scope="col">\` or \`scope="row"\` so screen readers announce relationships correctly.

Use \`<fieldset>\` and \`<legend>\` to group related fields (e.g. shipping address).`,
              [
                "Create a contact form with name, email, message, and a submit button",
                "Add a simple grade table with 3 students and 3 subjects",
              ],
              ["Label: accessible name for a form control", "scope: defines header cell direction in tables"],
            ),
          },
        ],
      },
      {
        topic: "Styling with CSS",
        lessons: [
          {
            title: "Selectors & the box model",
            material: L(
              "Target elements with CSS selectors and control spacing with the box model.",
              [
                "Apply styles via element, class, and id selectors",
                "Explain margin, border, padding, and content areas",
                "Use the cascade and specificity to predict which rule wins",
              ],
              `Selectors: \`p\` (element), \`.card\` (class), \`#hero\` (id). Combine them: \`nav a:hover\`.

The box model: content → padding → border → margin. \`box-sizing: border-box\` includes padding and border in the element's width — a common reset pattern.

Specificity order: inline styles > IDs > classes > elements. When tied, the last rule in the stylesheet wins.`,
              [
                "Style your bio page: set fonts, colors, and a card with padding and border-radius",
                "Use DevTools box-model diagram to adjust margin vs padding on one element",
              ],
              ["Cascade: how conflicting CSS rules are resolved", "box-sizing: controls width calculation"],
            ),
          },
          {
            title: "Flexbox & Grid layouts",
            material: L(
              "Create modern layouts using Flexbox for one-dimensional flow and Grid for two-dimensional grids.",
              [
                "Build a horizontal navbar with Flexbox",
                "Create a responsive card grid with CSS Grid",
                "Choose Flexbox vs Grid for a given layout problem",
              ],
              `Flexbox (\`display: flex\`): control alignment on one axis. Key props: \`justify-content\`, \`align-items\`, \`gap\`, \`flex-wrap\`.

CSS Grid (\`display: grid\`): define rows and columns with \`grid-template-columns: repeat(3, 1fr)\`. Use \`gap\` for spacing.

Rule of thumb: Flexbox for nav bars and toolbars; Grid for page layouts and card galleries.`,
              [
                "Build a 3-column card grid that collapses to 1 column below 600px width",
                "Center a login form vertically and horizontally using Flexbox",
              ],
              ["fr unit: fractional free space in Grid", "gap: spacing between flex/grid items"],
            ),
          },
        ],
      },
      {
        topic: "Responsive Design",
        lessons: [
          {
            title: "Media queries & breakpoints",
            material: L(
              "Adapt layouts and typography for phones, tablets, and desktops using media queries.",
              [
                "Write min-width and max-width media queries",
                "Define sensible breakpoints for your project",
                "Make images and typography scale appropriately",
              ],
              `Media queries apply CSS conditionally: \`@media (max-width: 768px) { ... }\`.

Mobile-first approach: base styles target small screens; add \`min-width\` queries to enhance for larger viewports.

Use relative units (\`rem\`, \`%\`, \`vw\`) for typography and fluid layouts. Set \`max-width: 100%\` on images so they don't overflow.`,
              [
                "Add two breakpoints to your bio page: stack nav on mobile, side-by-side on desktop",
                "Test at 375px, 768px, and 1280px in DevTools device mode",
              ],
              ["Breakpoint: viewport width where layout changes", "Mobile-first: default styles for small screens"],
            ),
          },
          {
            title: "Mobile-first patterns",
            material: L(
              "Apply proven responsive patterns: hamburger menus, fluid grids, and touch-friendly targets.",
              [
                "Implement a collapsible mobile navigation pattern",
                "Ensure tap targets are at least 44×44px",
                "Avoid horizontal scroll on small screens",
              ],
              `Mobile-first means designing for constraints first: limited width, touch input, slower networks.

Patterns: hamburger menu (nav hidden behind icon on small screens), off-canvas drawer, stacked cards instead of columns.

Touch targets should be large enough for fingers. Avoid hover-only interactions on mobile — provide tap alternatives.`,
              [
                "Add a hamburger menu that toggles nav visibility below 768px (CSS or minimal JS)",
                "Audit your site for elements smaller than 44px and fix one issue",
              ],
              ["Touch target: clickable area sized for fingers", "Viewport meta: \`<meta name=\"viewport\" content=\"width=device-width\">\`"],
            ),
          },
        ],
      },
      {
        topic: "JavaScript Basics",
        lessons: [
          {
            title: "Variables, types & functions",
            material: L(
              "Write JavaScript to store data, perform logic, and reuse behavior with functions.",
              [
                "Declare variables with let and const",
                "Use strings, numbers, booleans, arrays, and objects",
                "Define and call functions with parameters and return values",
              ],
              `Use \`const\` by default; \`let\` when reassignment is needed. Avoid \`var\` in modern code.

Types: \`typeof\` helps debug. Arrays: \`[1,2,3]\`; objects: \`{ name: "Sam", grade: 10 }\`.

Functions: \`function greet(name) { return "Hello " + name; }\` or arrow syntax \`const greet = (name) => ...\`.`,
              [
                "Write a function \`celsiusToFahrenheit(c)\` and test with 0, 100, 37",
                "Create an array of 5 courses and log the third item",
              ],
              ["const/let: block-scoped variable declarations", "Arrow function: concise function syntax"],
            ),
          },
          {
            title: "DOM manipulation & events",
            material: L(
              "Interact with the page: select elements, update content, and respond to user events.",
              [
                "Select elements with querySelector and getElementById",
                "Update text, classes, and attributes dynamically",
                "Attach click and input event listeners",
              ],
              `The DOM is the browser's tree representation of HTML. \`document.querySelector('#btn')\` returns the first match.

Change content: \`el.textContent = 'Hi'\`. Toggle classes: \`el.classList.add('active')\`.

Events: \`button.addEventListener('click', () => { ... })\`. Use event delegation for lists of dynamic items.`,
              [
                "Build a button that toggles dark mode on the body element",
                "Create a counter: + and − buttons update a displayed number",
              ],
              ["DOM: Document Object Model — page as a JS tree", "Event listener: function run when user acts"],
            ),
          },
        ],
      },
      {
        topic: "Capstone Project",
        lessons: [
          {
            title: "Planning your portfolio site",
            material: L(
              "Plan structure, content, and milestones before writing code for your portfolio capstone.",
              [
                "Define site goals, audience, and pages",
                "Sketch wireframes for mobile and desktop",
                "Break work into weekly deliverables",
              ],
              `A portfolio should showcase projects, skills, and contact info. Start with a sitemap: Home, Projects, About, Contact.

Wireframe on paper or Figma — focus on hierarchy, not pixels. List assets needed: project screenshots, bio text, social links.

Create a checklist: semantic HTML ✓, responsive CSS ✓, one interactive JS feature ✓, accessibility pass ✓.`,
              [
                "Write a one-page project brief: goals, 4 pages, color palette, 3 milestones",
                "Sketch wireframes for home and projects pages",
              ],
              ["Wireframe: low-fidelity layout sketch", "Sitemap: list of pages and navigation structure"],
            ),
          },
          {
            title: "Deploying to the web",
            material: L(
              "Publish your static site using Git, a hosting platform, and a custom domain (optional).",
              [
                "Initialize a Git repo and push to GitHub",
                "Deploy to Netlify, Vercel, or GitHub Pages",
                "Verify the live site and fix broken asset paths",
              ],
              `Flow: code → Git commit → push to GitHub → connect repo to host → automatic deploy on push.

Use relative paths for assets (\`./images/logo.png\`) so they work in subfolders. Check the live URL on mobile.

Optional: add a custom domain via DNS CNAME record. Enable HTTPS (most hosts do this automatically).`,
              [
                "Deploy your portfolio to Vercel or Netlify and share the URL",
                "Run Lighthouse in DevTools and improve one performance or accessibility score",
              ],
              ["CI/CD: automatic deploy when you push code", "HTTPS: encrypted connection for visitors"],
            ),
          },
        ],
      },
    ],
  },

  // ── 2. Advanced React ──────────────────────────────────────────────────────
  {
    title: "Advanced React",
    description:
      "Master hooks, performance optimization, server components, and production-ready patterns.",
    price: 4900,
    references: [
      { label: "React — Official docs walkthrough", url: "https://www.youtube.com/watch?v=SqcY0GlETPk" },
      { label: "Fireship — React in 100 seconds (primer)", url: "https://www.youtube.com/watch?v=Tn6-PIqc4UM" },
    ],
    weeks: [
      {
        topic: "React Mental Model",
        lessons: [
          {
            title: "Rendering & reconciliation",
            material: L(
              "Learn how React turns component trees into DOM updates through rendering and reconciliation.",
              [
                "Describe React's render phase vs commit phase",
                "Explain why React uses a virtual DOM diff",
                "Predict when a component re-renders",
              ],
              `When state or props change, React re-runs your component function to produce a new element tree. It diffs this tree against the previous one (reconciliation) and applies minimal DOM updates.

Keys in lists help React match items across renders. Without stable keys, list reordering causes bugs and wasted work.

Rendering is not the same as painting — React may render often; the browser paints when the commit phase updates the DOM.`,
              [
                "Add console.log to a component body and list what triggers re-renders",
                "Fix a list rendering bug by adding stable keys to mapped items",
              ],
              ["Reconciliation: diffing old vs new element trees", "Commit phase: applying DOM updates"],
            ),
          },
          {
            title: "Thinking in components",
            material: L(
              "Decompose UIs into reusable, single-responsibility components with clear data flow.",
              [
                "Split a page into container vs presentational components",
                "Define props interfaces for type safety",
                "Avoid prop drilling with composition",
              ],
              `Start from a mockup: boxes become components. Each component should do one job well.

Data flows down via props; events flow up via callbacks. Composition (\`children\`, slots) beats deep prop chains.

In TypeScript, define \`type ButtonProps = { label: string; onClick: () => void }\` for clarity and IDE support.`,
              [
                "Refactor a monolithic page into Header, Sidebar, and MainContent components",
                "Pass an \`onSubmit\` callback from parent to a form child",
              ],
              ["Composition: building complex UIs from smaller pieces", "Prop drilling: passing props through many layers"],
            ),
          },
        ],
      },
      {
        topic: "Hooks in Depth",
        lessons: [
          {
            title: "useState & useEffect deep dive",
            material: L(
              "Master the two most common hooks for local state and side effects.",
              [
                "Batch state updates and use functional updaters",
                "Write useEffect with correct dependency arrays",
                "Clean up subscriptions and timers in useEffect",
              ],
              `useState: \`const [count, setCount] = useState(0)\`. Functional updates: \`setCount(c => c + 1)\` when next state depends on previous.

useEffect runs after paint. Dependencies \`[userId]\` re-run when userId changes. Empty \`[]\` runs once on mount.

Return a cleanup function from useEffect to cancel fetch, clear intervals, or unsubscribe.`,
              [
                "Fetch user data in useEffect with abort on unmount",
                "Fix a stale closure bug in a counter with functional setState",
              ],
              ["Dependency array: values that trigger effect re-run", "Stale closure: effect capturing old state"],
            ),
          },
          {
            title: "Custom hooks & useReducer",
            material: L(
              "Extract reusable logic into custom hooks and manage complex state with useReducer.",
              [
                "Create a custom hook (e.g. useFetch, useLocalStorage)",
                "Model state transitions with useReducer",
                "Share hooks across components without duplication",
              ],
              `Custom hooks are functions starting with \`use\` that call other hooks. Example: \`useLocalStorage(key, initial)\` wraps useState + localStorage sync.

useReducer: \`const [state, dispatch] = useReducer(reducer, initialState)\` — ideal when multiple sub-values or complex transitions exist (forms, wizards).

Keep reducers pure: \`(state, action) => newState\` without side effects.`,
              [
                "Build \`useDebounce(value, delay)\` and use it in a search input",
                "Convert a multi-field form from many useStates to useReducer",
              ],
              ["Custom hook: reusable stateful logic", "Reducer: pure function handling state actions"],
            ),
          },
        ],
      },
      {
        topic: "Performance",
        lessons: [
          {
            title: "Memoization: memo, useMemo, useCallback",
            material: L(
              "Apply memoization deliberately to cut unnecessary renders and expensive recalculations.",
              [
                "Wrap expensive child components with React.memo",
                "Stabilize callbacks with useCallback",
                "Cache computed values with useMemo",
              ],
              `React.memo(Component) skips re-render if props are shallow-equal. Don't memo everything — measure first.

useCallback(\`() => doThing(id)\`, [id]) keeps function identity stable for memoized children.

useMemo(\`() => heavySort(list)\`, [list]) caches results between renders when deps unchanged.`,
              [
                "Profile a list with React DevTools Profiler before and after memo",
                "Identify one unnecessary useMemo and remove it — when is it harmful?",
              ],
              ["Shallow compare: comparing object references one level deep", "Profiler: React DevTools performance tab"],
            ),
          },
          {
            title: "Profiling & avoiding re-renders",
            material: L(
              "Use React DevTools Profiler to find slow components and fix common re-render causes.",
              [
                "Record and interpret a Profiler flamegraph",
                "Split context to avoid global re-renders",
                "Virtualize long lists when needed",
              ],
              `Common causes: new object/array literals in props every render, context value changing too often, parent re-rendering entire subtrees.

Fixes: split Context (ThemeContext vs UserContext), colocate state, lazy load heavy routes with \`React.lazy\`.

For 1000+ row lists, use virtualization (react-window) so only visible rows render.`,
              [
                "Record a Profiler session during a typical user flow; note top 3 slow components",
                "Split one large Context into two smaller providers",
              ],
              ["Context: pass data without prop drilling", "Virtualization: render only visible list items"],
            ),
          },
        ],
      },
      {
        topic: "State Management",
        lessons: [
          {
            title: "Context patterns",
            material: L(
              "Use Context API effectively for theme, auth, and shared UI state.",
              [
                "Create a provider with useMemo for stable value",
                "Consume context with useContext and custom hooks",
                "Avoid over-using context for frequently changing data",
              ],
              `Pattern: \`AuthProvider\` wraps app; \`useAuth()\` hook throws if used outside provider.

Memoize context value: \`const value = useMemo(() => ({ user, login }), [user, login])\` to prevent needless consumer re-renders.

Context is not a replacement for all global state — server cache libraries (TanStack Query) often fit server data better.`,
              [
                "Implement ThemeProvider with light/dark toggle via context",
                "Measure re-renders when context value is not memoized vs memoized",
              ],
              ["Provider: component that supplies context value", "Consumer: component reading context"],
            ),
          },
          {
            title: "When to reach for a store",
            material: L(
              "Decide between local state, context, URL state, and libraries like Zustand or Redux.",
              [
                "List criteria for adopting a global store",
                "Compare Zustand vs Redux Toolkit at a high level",
                "Keep server state separate from client UI state",
              ],
              `Reach for a store when many distant components read/write the same client state (cart, multi-step wizard) and context becomes unwieldy.

Zustand: minimal API, good for medium apps. Redux Toolkit: strong conventions, DevTools, large teams.

Server data (API responses): prefer TanStack Query/SWR — caching, refetch, stale-while-revalidate built in.`,
              [
                "List which state in a sample app belongs in URL vs store vs server cache",
                "Sketch a Zustand store for a shopping cart with add/remove/total",
              ],
              ["Server state: data owned by the backend", "Client state: UI-only state (modals, form drafts)"],
            ),
          },
        ],
      },
      {
        topic: "Server Components",
        lessons: [
          {
            title: "RSC fundamentals",
            material: L(
              "Understand React Server Components in frameworks like Next.js App Router.",
              [
                "Differentiate Server Components from Client Components",
                "Know what can and cannot run on the server",
                "Fetch data directly in Server Components",
              ],
              `Server Components (default in App Router) run on the server only — they can async/await DB calls and never ship component JS to the client.

Add \`'use client'\` at the top of files that need hooks, event handlers, or browser APIs.

Split: Server Component fetches data → passes serializable props to Client Component for interactivity.`,
              [
                "Convert a client-only data fetch to a Server Component async fetch",
                "Mark one interactive widget with 'use client' and keep parent as server",
              ],
              ["RSC: components that render on server, zero client JS", "'use client': boundary for interactive components"],
            ),
          },
          {
            title: "Streaming & suspense",
            material: L(
              "Stream HTML to the browser incrementally using Suspense boundaries.",
              [
                "Wrap slow sections in <Suspense fallback={...}>",
                "Explain streaming SSR benefits for perceived performance",
                "Nest Suspense boundaries for granular loading states",
              ],
              `Suspense lets React show fallback UI while async Server Components resolve. Users see shell + progressive content instead of a blank page.

In Next.js, \`loading.tsx\` automatically wraps a route segment in Suspense.

Place boundaries around expensive widgets (charts, recommendations), not around the entire page unless appropriate.`,
              [
                "Add a Suspense boundary around a slow mock data component",
                "Compare Time to First Byte with and without streaming (conceptually)",
              ],
              ["Suspense: declarative loading boundary", "Streaming SSR: send HTML in chunks"],
            ),
          },
        ],
      },
      {
        topic: "Production Patterns",
        lessons: [
          {
            title: "Error boundaries & testing",
            material: L(
              "Catch runtime errors gracefully and test components with React Testing Library.",
              [
                "Implement an error boundary for a subtree",
                "Write tests that query by role and label",
                "Test user flows, not implementation details",
              ],
              `Error boundaries (class components or libraries) catch render errors in children and show fallback UI. They don't catch event handler errors — use try/catch there.

React Testing Library: \`render(<Login />); await user.click(screen.getByRole('button', { name: /log in/i }))\`.

Prefer \`getByRole\`, \`getByLabelText\` over test IDs for accessibility-aligned tests.`,
              [
                "Add ErrorBoundary around a route that might throw",
                "Write a test: submit login form calls onSubmit with email/password",
              ],
              ["Error boundary: catches child render errors", "RTL: testing library focused on user behavior"],
            ),
          },
          {
            title: "Code splitting & deployment",
            material: L(
              "Ship smaller bundles with lazy loading and deploy React apps confidently.",
              [
                "Lazy load routes with React.lazy and Suspense",
                "Analyze bundle size with build tools",
                "Configure environment variables for production",
              ],
              `\`const Admin = lazy(() => import('./Admin'))\` — Admin chunk loads only when needed.

Run \`npm run build\` and inspect output chunk sizes. Remove unused dependencies; prefer tree-shakeable imports.

Set \`NODE_ENV=production\`, use HTTPS, enable compression on CDN, and monitor errors (Sentry, etc.).`,
              [
                "Lazy load one admin-only page and verify separate chunk in build output",
                "Document your production deploy checklist for a React app",
              ],
              ["Code splitting: separate JS bundles per route/feature", "Tree shaking: removing unused exports from bundle"],
            ),
          },
        ],
      },
    ],
  },

  // ── Remaining courses 3–10: continue in part 2 due to size ───────────────
];

// Import extended catalog (courses 3–10)
import { COURSE_CATALOG_PART2 } from "./courseMaterials.part2";

COURSE_CATALOG.push(...COURSE_CATALOG_PART2);
