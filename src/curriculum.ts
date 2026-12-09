export type LessonDraft = {
  title: string;
  explain: string;
  practice: string;
};

export type CurriculumLesson = LessonDraft & {
  level: number;
};

export type CurriculumStage = {
  name: string;
  summary: string;
  code: string;
  startLevel: number;
  lessons: CurriculumLesson[];
};

type StageDraft = Omit<CurriculumStage, "lessons"> & {
  lessons: LessonDraft[];
};

const stages: StageDraft[] = [
  {
    name: "Zero se shuruaat",
    summary: "Computer, internet, editor aur web page ka basic setup.",
    code: "<h1>Mera pehla page</h1>\n<button>Click karo</button>",
    startLevel: 0,
    lessons: [
      { title: "Code kya hota hai?", explain: "Code computer ko diye gaye seedhe instructions hote hain. Hum chhoti instructions jodkar websites aur apps banate hain.", practice: "Apni roz ki ek activity ko 3 chhote instructions mein likho." },
      { title: "Developer setup", explain: "VS Code editor hai, browser tumhara output dikhata hai, aur Node.js JavaScript tools chalata hai.", practice: "VS Code, Node.js aur Chrome install karke versions check karo." },
      { title: "Files aur folders", explain: "Project ko saaf folders mein rakhne se files dhoondhna aur app ko badhana aasan hota hai.", practice: "Ek folder banao aur usmein index.html, style.css aur app.js rakho." },
      { title: "Terminal ke basics", explain: "Terminal se tum folders mein ja sakte ho aur commands chala sakte ho.", practice: "Terminal mein cd, dir aur node --version chalao." },
      { title: "Internet aur web request", explain: "Browser URL maangta hai, server response bhejta hai, aur browser page render karta hai.", practice: "Browser DevTools ke Network tab mein kisi page ka request dekho." },
      { title: "HTML se structure", explain: "HTML page ke content ko headings, paragraphs, links aur buttons jaise elements mein rakhta hai.", practice: "Apne naam ki heading, intro paragraph aur link wala page banao." },
      { title: "CSS se style", explain: "CSS HTML ko rang, spacing, layout aur readable typography deti hai.", practice: "Apne page ko background color, font aur spacing do." },
      { title: "Responsive web", explain: "Responsive layout phone aur desktop dono screen sizes ke mutabik adjust hota hai.", practice: "Browser ko mobile width par resize karke apna page theek karo." },
      { title: "Git ka pehla commit", explain: "Git code ke changes ka history rakhta hai, taaki tum compare kar sako aur purane versions par laut sako.", practice: "git init, git add . aur git commit chalao." },
      { title: "Pehla mini project", explain: "Ab HTML, CSS aur Git ko jodkar ek chhota profile page publish karne layak banao.", practice: "About, skills aur contact section wala personal profile page banao." },
    ],
  },
  {
    name: "JavaScript foundations",
    summary: "Variables, logic, functions, browser events aur async JavaScript.",
    code: 'const name = "Aarav";\nfunction greet(person) {\n  return `Namaste, ${person}!`;\n}',
    startLevel: 10,
    lessons: [
      { title: "Values aur data types", explain: "JavaScript mein string, number, boolean, null aur undefined aam values hain.", practice: "Har type ka ek variable banao aur typeof se check karo." },
      { title: "let, const aur scope", explain: "const ko default rakho; let tab jab value badalni ho. Scope batata hai variable kahan available hai.", practice: "Ek const aur ek let banao; let ko update karke output dekho." },
      { title: "Operators aur comparisons", explain: "Operators values par hisaab ya comparison karte hain; === type aur value dono compare karta hai.", practice: "Do numbers compare karo aur true/false result print karo." },
      { title: "if, else aur decisions", explain: "Conditions ke basis par app alag code paths chala sakti hai.", practice: "Age ke hisaab se 'adult' ya 'under 18' message dikhao." },
      { title: "Loops aur repetition", explain: "for aur while loops ek kaam ko kai values par repeat karte hain.", practice: "1 se 10 tak numbers print karo aur total sum nikalo." },
      { title: "Functions aur parameters", explain: "Function reusable instructions hai; parameters input aur return output deta hai.", practice: "Do numbers lene wala add(a, b) function likho." },
      { title: "Arrays aur iteration", explain: "Array ordered list hai; map, filter aur find us list par kaam karte hain.", practice: "Numbers ki list se sirf even numbers filter karo." },
      { title: "Objects aur JSON", explain: "Object related data ko key-value pairs mein rakhta hai; JSON APIs mein data bhejne ka common format hai.", practice: "Ek user object banao aur usse JSON string mein badlo." },
      { title: "DOM, events aur modules", explain: "DOM browser ke page ka tree hai. Events par code chalao; modules se code ko files mein baanto.", practice: "Button click par page ka heading badlo." },
      { title: "Promises, async aur fetch", explain: "Network kaam waqt leta hai. async/await Promise ke result ka intezar saaf tareeke se karta hai.", practice: "Kisi public JSON endpoint se data lao aur loading/error state dikhao." },
    ],
  },
  {
    name: "TypeScript confidence",
    summary: "Types se errors pehle pakdo aur JavaScript ko safely scale karo.",
    code: 'type Learner = { name: string; level: number };\nconst learner: Learner = {\n  name: "Aarav", level: 0\n};',
    startLevel: 20,
    lessons: [
      { title: "TypeScript kyun?", explain: "TypeScript JavaScript par types add karta hai, jisse galat values editor ya build ke waqt pakdi jaati hain.", practice: "JavaScript ke ek chhote function ko .ts file mein le jaakar type errors dekho." },
      { title: "Type inference aur annotations", explain: "TypeScript aksar value se type khud samajhta hai; annotations tab likho jab intent saaf karna ho.", practice: "String aur number parameters wale typed function banao." },
      { title: "Union aur literal types", explain: "Union type ek value ko allowed options mein se ek banata hai, jaise 'loading' | 'success' | 'error'.", practice: "API status ke liye union banao aur har case handle karo." },
      { title: "Objects aur type aliases", explain: "Type alias object ka shape define karta hai, taaki galat/missing fields compile time par pakde jaayen.", practice: "Product type banao jisme name, price aur inStock ho." },
      { title: "Interfaces aur optional fields", explain: "Interface object contracts batata hai; ? se optional property mark hoti hai.", practice: "Profile interface banao jisme optional avatarUrl ho." },
      { title: "Arrays, tuples aur records", explain: "In types se fixed pairs, typed lists aur keyed dictionaries ko describe kar sakte ho.", practice: "Typed todo list aur id-se-todo Record define karo." },
      { title: "Narrowing aur type guards", explain: "if check ke baad TypeScript union ko chhote, safe type mein narrow kar sakta hai.", practice: "string | number value ko typeof se safely format karo." },
      { title: "Generics ka pehla use", explain: "Generic function input ka type yaad rakhta hai aur usi type ka result deta hai.", practice: "T type use karke identity<T>(value: T) function banao." },
      { title: "DOM aur API types", explain: "DOM elements ko narrow karo aur API response ko unknown maan kar validate karo.", practice: "Input element ko safely read karo aur response type define karo." },
      { title: "tsconfig aur strict mode", explain: "tsconfig project ke compiler rules rakhta hai; strict options chhupe type errors kam karte hain.", practice: "strict true karo aur apne project ke type errors fix karo." },
    ],
  },
  {
    name: "React essentials",
    summary: "Components, JSX, props, state aur interactive UI banana.",
    code: 'import { useState } from "react";\n\ntype CounterProps = { start: number };\nfunction Counter({ start }: CounterProps) {\n  const [count, setCount] = useState<number>(start);\n  return <button onClick={() => setCount(value => value + 1)}>{count}</button>;\n}',
    startLevel: 30,
    lessons: [
      { title: "React aur components", explain: "Component UI ka reusable hissa hai. React components ko jodkar poora page banata hai.", practice: "Profile card ko Header, Avatar aur Bio components mein baanto." },
      { title: "JSX ko samjho", explain: "JSX JavaScript ke andar UI markup likhne ka syntax hai; attributes camelCase hote hain.", practice: "Ek JSX card banao jisme heading aur image ho." },
      { title: "Props se data bhejo", explain: "Props parent se child component ko milne wala read-only data hai.", practice: "Ek reusable Greeting component banao jo name prop leta ho." },
      { title: "TypeScript props", explain: "Props ke liye type likhne se component ko sahi data dena aasaan hota hai.", practice: "Typed Card component banao jisme title aur optional description ho." },
      { title: "useState: component ki memory", explain: "useState changing value yaad rakhta hai; setter call par React component ko phir render karta hai.", practice: "TypeScript counter mein useState<number>(0) lagao; +1, -1 aur reset buttons banao." },
      { title: "Events aur controlled input", explain: "React event handlers UI actions sambhalte hain; controlled input ki value state se aati hai.", practice: "Text input ko useState se jodo aur live greeting dikhao." },
      { title: "Lists aur keys", explain: "Array se UI render karte waqt har item ko stable key do, taaki React changes pehchane.", practice: "Todo array ko map se render karo; har item ko id key do." },
      { title: "Conditional rendering", explain: "State ya props ke mutabik loading, empty aur success UI alag dikhayi ja sakti hai.", practice: "Login state ke basis par Sign in ya Profile button dikhao." },
      { title: "Forms aur validation", explain: "Form state, submit handling aur validation user input ko reliable banate hain.", practice: "Email form banao aur invalid email par inline error dikhao." },
      { title: "Component composition", explain: "Chhote focused components ko compose karne se UI test aur reuse karna aasan hota hai.", practice: "Modal aur Card ko children prop ke through compose karo." },
    ],
  },
  {
    name: "React intermediate → advanced",
    summary: "Hooks, effects, shared state, accessibility, testing aur performance.",
    code: 'useEffect(() => {\n  document.title = `Count: ${count}`;\n  return () => { document.title = "App"; };\n}, [count]);',
    startLevel: 40,
    lessons: [
      { title: "Hooks ke rules", explain: "Hooks component ke top level par call hote hain — loops, conditions ya normal functions ke andar nahi.", practice: "Hook Rules lint check chalao aur conditional Hook ko theek karo." },
      { title: "State updates aur previous value", explain: "Pichhli state par depend karte waqt setter ko updater function do, taaki rapid updates safe hon.", practice: "Ek click handler mein functional updater se count teen badhao." },
      { title: "State ko sahi jagah rakho", explain: "State us sabse kareebi common parent mein rakho jiske multiple children ko uski zaroorat hai.", practice: "Sibling search box aur result list ka state common parent mein le jao." },
      { title: "useEffect aur cleanup", explain: "useEffect network, subscription ya document title jaise external systems se sync karta hai.", practice: "Title ko count se sync karo aur effect cleanup likho." },
      { title: "Fetch states aur cancellation", explain: "Async UI mein loading, success, error aur stale request cancellation handle karna zaroori hai.", practice: "Search API banao jo nayi query par purani request abort kare." },
      { title: "useRef aur DOM", explain: "useRef mutable value ya DOM node rakhta hai bina har update par render karaye.", practice: "Button se search input ko focus karne ke liye ref use karo." },
      { title: "Context aur shared state", explain: "Context deep component tree mein theme ya current user jaise shared data bhejta hai.", practice: "Theme toggle banao aur Context se nested button tak theme pahunchao." },
      { title: "Custom Hooks", explain: "Custom Hook reusable stateful logic ko use-prefixed function mein baantta hai.", practice: "Window width track karne ke liye useWindowSize Hook likho." },
      { title: "Accessibility aur testing", explain: "Semantic HTML, labels aur keyboard support UI ko sabke liye usable banate hain.", practice: "Form ko keyboard se chalakar component ka ek user-flow test likho." },
      { title: "Performance basics", explain: "Pehle profile karo; phir expensive calculation, rerenders aur large lists ko optimize karo.", practice: "React DevTools Profiler se slow component identify karo." },
    ],
  },
  {
    name: "Next.js full-stack React",
    summary: "App Router, server/client components, data, forms aur deployment.",
    code: 'export default async function Page() {\n  const lessons = await getLessons();\n  return <LessonList lessons={lessons} />;\n}',
    startLevel: 50,
    lessons: [
      { title: "Next.js project setup", explain: "Next.js React framework hai jo routing, rendering aur server features ek project mein deta hai.", practice: "TypeScript ke saath App Router project chalao aur folders explore karo." },
      { title: "File-based routing", explain: "app folder ke page.tsx files URL routes banate hain; dynamic segments variable routes banate hain.", practice: "Home, about aur /courses/[slug] pages banao." },
      { title: "Layouts, loading aur errors", explain: "Layouts shared UI rakhte hain; loading aur error files route states sambhalte hain.", practice: "Dashboard layout, loading skeleton aur route error page banao." },
      { title: "Server aur Client Components", explain: "Server Components default hain; browser interactivity ke liye hi 'use client' lagao.", practice: "Server-rendered list mein interactive favourite button add karo." },
      { title: "Server se data lana", explain: "Server par data fetch karne se secret keys browser tak nahi jaati aur initial page ready hota hai.", practice: "Server Component se typed course list fetch karo." },
      { title: "Caching aur revalidation", explain: "Cache repeated requests ko tez karta hai; revalidation batata hai stale data kab update hoga.", practice: "Course page ke liye refresh strategy choose karke document karo." },
      { title: "Route Handlers aur API", explain: "route.ts se GET, POST jaise HTTP handlers likhkar JSON APIs bana sakte ho.", practice: "GET /api/lessons route banao jo typed JSON list return kare." },
      { title: "Forms aur Server Actions", explain: "Server Actions form submit ko server par handle karti hain; input phir bhi validate karo.", practice: "Lesson complete form banao jo input validate karke result de." },
      { title: "Auth aur protected routes", explain: "Authentication user ki identity verify karta hai; authorization check karta hai ki woh kya kar sakta hai.", practice: "Protected dashboard route ka login flow diagram banao." },
      { title: "Next.js deploy", explain: "Production deploy mein environment variables, build output aur logs ko check karna hota hai.", practice: "App deploy karo, environment variable set karo aur live URL test karo." },
    ],
  },
  {
    name: "Python foundations",
    summary: "Python syntax, collections, functions, OOP, environments aur tests.",
    code: 'def greet(name: str) -> str:\n    return f"Namaste, {name}!"\n\nprint(greet("Aarav"))',
    startLevel: 60,
    lessons: [
      { title: "Python setup aur print", explain: "Python readable general-purpose language hai; interpreter .py code chalata hai.", practice: "python --version check karke hello.py run karo." },
      { title: "Variables aur basic types", explain: "Python variables ko value assign karke naam dete hain; common types int, float, str aur bool hain.", practice: "Price, title aur is_available variables banao." },
      { title: "Strings aur formatting", explain: "f-string variables ko readable text mein insert karne ka seedha tareeka hai.", practice: "Naam aur lesson count se personalized sentence banao." },
      { title: "Conditions aur loops", explain: "if/elif/else decisions lete hain; for loop iterable items par chalta hai.", practice: "Scores ki list se pass/fail report print karo." },
      { title: "Lists, dicts aur sets", explain: "List ordered items, dict key-value data aur set unique values rakhta hai.", practice: "Students ke naam aur scores dict mein store karo." },
      { title: "Functions aur type hints", explain: "Function reusable logic hai; Python type hints intent batate hain par runtime validation alag se hoti hai.", practice: "price aur tax lekar total return karne wala typed function likho." },
      { title: "Modules aur virtual env", explain: "Modules code reuse karte hain; virtual environment project dependencies ko alag rakhta hai.", practice: "venv banao, activate karo aur ek module import karo." },
      { title: "Exceptions aur files", explain: "Exceptions failure ko handle karne deti hain; with open file ko safely close karta hai.", practice: "Text file read karo aur missing file ko gracefully handle karo." },
      { title: "Classes aur objects", explain: "Class apne data aur methods ke saath objects banane ka blueprint hai.", practice: "Course class banao jisme title aur complete() method ho." },
      { title: "Python testing", explain: "Automated tests expected behavior ko confirm karte hain aur future regressions pakadte hain.", practice: "pytest se apne total-price function ke teen cases test karo." },
    ],
  },
  {
    name: "Backend aur APIs",
    summary: "HTTP, FastAPI, validation, database access aur production habits.",
    code: '@app.get("/api/lessons/{lesson_id}")\ndef read_lesson(lesson_id: int):\n    return {"id": lesson_id, "title": "API basics"}',
    startLevel: 70,
    lessons: [
      { title: "Client-server aur HTTP", explain: "Client request bhejta hai; server status code, headers aur body ke saath response deta hai.", practice: "Browser Network tab mein GET request aur response status identify karo." },
      { title: "REST API design", explain: "REST resources ko URLs se represent karta hai; HTTP methods action batate hain.", practice: "Lessons ke liye GET, POST, PATCH aur DELETE endpoints design karo." },
      { title: "FastAPI ka pehla route", explain: "FastAPI Python type hints se request parsing aur API documentation banata hai.", practice: "GET /health route banao aur /docs mein check karo." },
      { title: "Request validation", explain: "User input ko database ya logic tak pahunchne se pehle shape aur rules se validate karo.", practice: "Pydantic model banao jo title required aur length limited rakhe." },
      { title: "Status codes aur errors", explain: "Sahi status codes client ko batate hain request successful thi, invalid thi, ya resource missing tha.", practice: "Invalid id par 404 aur invalid input par 422 return karo." },
      { title: "SQL aur relational database", explain: "Tables rows mein data rakhte hain; primary aur foreign keys relations ko jodte hain.", practice: "users aur lessons tables ka simple schema likho." },
      { title: "CRUD aur migrations", explain: "CRUD create/read/update/delete hai; migrations schema changes ko versioned rakhti hain.", practice: "Lesson create aur list operation database ke saath implement karo." },
      { title: "Auth, password aur sessions", explain: "Password hash karo, secrets server par rakho, aur user identity ko securely verify karo.", practice: "Login flow ke safe steps likho; plaintext password kabhi store mat karo." },
      { title: "API tests aur logging", explain: "Tests endpoints ka contract check karte hain; structured logs debugging ko asaan karte hain.", practice: "Success, invalid input aur not-found ke API tests likho." },
      { title: "Deploy aur environment config", explain: "Backend ko production mein chalane ke liye configuration, logs, database aur HTTPS sahi hone chahiye.", practice: "Local .env ko gitignore karo aur staging health endpoint test karo." },
    ],
  },
  {
    name: "Database, security aur quality",
    summary: "Data modeling, security basics, testing aur maintainable architecture.",
    code: 'SELECT lessons.title, users.name\nFROM lessons\nJOIN users ON lessons.author_id = users.id;',
    startLevel: 80,
    lessons: [
      { title: "Data modeling", explain: "Entities aur relationships ko pehle model karne se duplicate aur inconsistent data kam hota hai.", practice: "Course, lesson aur user ke relations ka ER diagram banao." },
      { title: "SQL queries aur joins", explain: "SELECT, WHERE aur JOIN related tables se wahi data nikalte hain jiska app ko kaam hai.", practice: "Har course ke saath uske lessons ki list query karo." },
      { title: "Indexes aur pagination", explain: "Index reads tez kar sakta hai; pagination large lists ko manageable pages mein laati hai.", practice: "20 items per page wali stable cursor pagination design karo." },
      { title: "Transactions aur constraints", explain: "Transaction related changes ko ek unit banati hai; constraints invalid data ko rokta hai.", practice: "Enrollment aur seat count ko ek transaction mein update karo." },
      { title: "Web security: input aur output", explain: "Untrusted input validate karo, output escape karo, aur SQL ko parameterized queries se chalao.", practice: "Search endpoint mein raw SQL string concatenation hatao." },
      { title: "Secrets, HTTPS aur permissions", explain: "Secrets source control se bahar rakho; least privilege aur HTTPS unauthorized access ka risk kam karte hain.", practice: "Project ke secrets, roles aur transport security checklist banao." },
      { title: "Unit, integration aur E2E tests", explain: "Unit logic, integration boundaries aur E2E poore user journey ko test karte hain.", practice: "Ek function test aur ek API integration test likho." },
      { title: "Git branches aur code review", explain: "Chhoti branches aur review se changes traceable rehte hain aur bugs jaldi milte hain.", practice: "Feature branch banao, focused commit karo aur self-review checklist use karo." },
      { title: "Logging, errors aur monitoring", explain: "Actionable logs aur error monitoring production problems ko reproduce karne mein madad karte hain.", practice: "Request id ke saath structured error log add karo." },
      { title: "Architecture aur refactoring", explain: "Responsibilities alag rakhne se features badhne par code samajhna aur test karna aasan hota hai.", practice: "Ek bada route handler service aur validation functions mein baanto." },
    ],
  },
  {
    name: "Three.js + TypeScript",
    summary: "Scene, camera, mesh, lights, animation aur interactive 3D.",
    code: 'const scene = new THREE.Scene();\nconst camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);\ncamera.position.z = 4;\nconst renderer = new THREE.WebGLRenderer({ antialias: true });\nrenderer.setSize(640, 360);\nconst cube: THREE.Mesh = new THREE.Mesh(\n  new THREE.BoxGeometry(),\n  new THREE.MeshBasicMaterial({ color: "#5c9b70" })\n);\nscene.add(cube);\nrenderer.render(scene, camera);',
    startLevel: 90,
    lessons: [
      { title: "3D ka coordinate system", explain: "3D scene mein x, y aur z axes position aur direction batate hain; camera decide karta hai kya dikhega.", practice: "Cube ko x, y aur z par alag-alag move karke farq dekho." },
      { title: "Scene, camera, renderer", explain: "Scene stage hai, camera nazariya hai, renderer scene ko canvas par draw karta hai.", practice: "PerspectiveCamera setup karo aur ek frame render karo." },
      { title: "Geometry aur material", explain: "Geometry object ki shape hai; material uska rang aur surface behavior define karta hai.", practice: "BoxGeometry aur SphereGeometry ko alag materials ke saath add karo." },
      { title: "Lights aur shadows", explain: "Lights realistic depth deti hain; shadows ke liye renderer, light aur object settings chahiye.", practice: "DirectionalLight add karo aur shadow toggle compare karo." },
      { title: "Animation aur controls", explain: "requestAnimationFrame smooth render loop chalata hai; controls user ko scene ghumane dete hain.", practice: "Cube animate karo, OrbitControls se drag aur zoom test karo." },
    ],
  },
  {
    name: "Portfolio projects: Level 100",
    summary: "Sab skills ko jodkar build, ship, test aur explain karo.",
    code: "React + TypeScript UI\n        ↓ HTTP API\nPython / Next.js backend\n        ↓ SQL database",
    startLevel: 95,
    lessons: [
      { title: "Project brief aur scope", explain: "Achha project ek real user problem, clear MVP aur testable requirements se shuru hota hai.", practice: "Learning tracker app ke 3 user stories aur MVP scope likho." },
      { title: "Full-stack architecture", explain: "Frontend, API, database aur auth ka data flow pehle map karne se integration surprises kam hote hain.", practice: "Browser se database tak ek request ka sequence diagram banao." },
      { title: "React + TypeScript frontend", explain: "Typed reusable components, forms aur loading/error states se usable frontend banta hai.", practice: "Course dashboard, search aur lesson progress screen banao." },
      { title: "Python/Next backend API", explain: "Backend validation, auth aur business rules apply karke predictable JSON response deta hai.", practice: "Courses aur progress ke liye protected API endpoints banao." },
      { title: "Database, auth aur integration", explain: "Persisted users aur progress ko secure API ke through UI ke saath jodo.", practice: "Login ke baad lesson complete karo aur progress reload par verify karo." },
      { title: "Testing, deploy, portfolio", explain: "Tests, production deploy aur clear README project ko doosron ke liye usable aur reviewable banate hain.", practice: "App deploy karo, smoke test chalao aur portfolio case study likho." },
    ],
  },
  {
    name: "JavaScript UI frameworks",
    summary: "Vue, Angular, Svelte aur Astro ko samjho, compare karo aur chhote UI projects banao.",
    code: 'import { createApp } from "vue";\nimport App from "./App.vue";\n\ncreateApp(App).mount("#app");',
    startLevel: 101,
    lessons: [
      { title: "Framework kaise chunein?", explain: "Framework routing, UI ya app structure ke liye conventions deta hai. React/Next ke saath Vue, Angular, Svelte aur Astro bhi popular options hain.", practice: "Teen frameworks compare karo: team ki skills, app ka size aur rendering needs." },
      { title: "Vue 3: app aur reactivity", explain: "Vue reactive state ko track karke UI update karta hai; Single-File Components mein template, logic aur style paas rehte hain.", practice: "Vue + TypeScript app banao aur ref se counter update karo." },
      { title: "Vue components aur events", explain: "Vue props se child ko data bhejta hai, emits se events parent tak laata hai, aur slots se reusable content leta hai.", practice: "Typed product card banao jisme price prop aur add-to-cart event ho." },
      { title: "Vue Router aur Pinia", explain: "Vue Router pages ke beech navigation deta hai; Pinia app ke shared state ko organized rakhta hai.", practice: "Home aur courses routes banao aur selected course Pinia store mein rakho." },
      { title: "Angular: components aur templates", explain: "Angular TypeScript-first framework hai; standalone components, templates aur dependency injection app ko structure dete hain.", practice: "Standalone course-list component banao aur typed input data render karo." },
      { title: "Angular services, forms aur routes", explain: "Services reusable logic/data sambhalte hain, Router pages badalta hai, aur typed forms user input manage karte hain.", practice: "Course service se list lao aur ek required title wala reactive form banao." },
      { title: "Svelte: components aur state", explain: "Svelte compiler component code ko efficient JavaScript mein badalta hai; Svelte 5 mein $state reactive state banata hai.", practice: "Svelte component mein typed counter aur increment button banao." },
      { title: "SvelteKit: routes aur data", explain: "SvelteKit file-based routes, server load functions aur form actions se full-stack app banana sikhata hai.", practice: "Courses route banao jo server load function se typed list dikhaye." },
      { title: "Astro: content aur islands", explain: "Astro content-heavy sites ko kam JavaScript bhejkar render karta hai; interactive island sirf zaroorat par hydrate hota hai.", practice: "Astro page mein static course cards aur ek interactive React/Vue island jodo." },
      { title: "UI framework mini-project", explain: "Ek hi chhote project par component, routing, typed data aur forms try karke framework ka fit samajh aata hai.", practice: "Vue, Angular, Svelte ya Astro mein course catalogue banao aur apni framework choice explain karo." },
    ],
  },
  {
    name: "JavaScript backend frameworks",
    summary: "Express, NestJS aur Hono ke routes, middleware, validation aur testing seekho.",
    code: 'import express from "express";\nconst app = express();\napp.get("/api/health", (_req, res) => {\n  res.json({ ok: true });\n});',
    startLevel: 111,
    lessons: [
      { title: "Express 5: server aur routes", explain: "Express Node.js ke liye minimal HTTP framework hai; routes URL aur HTTP method ko handler se jodte hain.", practice: "TypeScript Express server banao aur GET /api/health route test karo." },
      { title: "Express middleware", explain: "Middleware request ke dauran logging, JSON parsing, authentication ya error handling jaise kaam karta hai.", practice: "Request logger aur JSON parser add karo; middleware order ko test karo." },
      { title: "Validation aur error handling", explain: "Route par aane wale data ko validate karo aur errors ko ek consistent response format mein bhejo.", practice: "Zod schema se POST body validate karo aur invalid input par 400 bhejo." },
      { title: "Express aur database", explain: "Route handler ko database queries se alag service/repository mein rakhne se code testable rehta hai.", practice: "Typed service ke through courses ki list aur create endpoints banao." },
      { title: "Express auth aur API tests", explain: "Authentication user ki identity check karti hai; integration tests endpoint ke bahar se behavior verify karte hain.", practice: "Protected route ka test likho: bina login 401, valid test user par success." },
      { title: "NestJS: modules aur controllers", explain: "NestJS modules features ko group karte hain; controllers HTTP routes aur providers business logic sambhalte hain.", practice: "CoursesModule, CoursesController aur CoursesService ka typed skeleton banao." },
      { title: "NestJS dependency injection", explain: "Dependency injection class ko uski zaroori services provide karta hai, jisse code replace aur test karna aasan hota hai.", practice: "CoursesService ko controller mein inject karo aur mock service se unit test likho." },
      { title: "NestJS pipes, guards aur validation", explain: "Pipes input transform/validate karte hain; guards route access check karte hain; decorators metadata jodte hain.", practice: "DTO validation aur ek authenticated-only route configure karo." },
      { title: "Hono aur edge runtimes", explain: "Hono lightweight web framework hai jo Node.js ke saath edge runtimes par bhi chal sakta hai; typed routes request/response ko saaf rakhte hain.", practice: "Hono mein typed GET /api/courses route banao aur local test chalao." },
      { title: "Backend framework mini-project", explain: "Express simple APIs ke liye, NestJS bade modular apps ke liye, aur Hono lightweight/edge APIs ke liye useful ho sakta hai.", practice: "Ek framework chuno; validated CRUD API, tests aur README ke saath deploy-ready project banao." },
    ],
  },
  {
    name: "Python web frameworks",
    summary: "Django, Flask, FastAPI aur unke ecosystem se web apps aur APIs banao.",
    code: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/api/health")\ndef health():\n    return {"ok": True}',
    startLevel: 121,
    lessons: [
      { title: "Python web framework kaise chunein?", explain: "Django batteries-included web apps ke liye, Flask minimal apps ke liye, aur FastAPI typed APIs ke liye jaana jaata hai.", practice: "Apne project ke features likho aur Django, Flask, FastAPI mein se ek fit chuno." },
      { title: "Django project aur apps", explain: "Django project settings aur configuration rakhta hai; apps features ko alag modules mein baantte hain.", practice: "Virtual environment banao, Django project chalao aur courses app add karo." },
      { title: "Django ORM, migrations aur admin", explain: "Django models Python classes se tables banate hain; migrations schema update karti hain aur admin data manage karta hai.", practice: "Course model banao, migration chalao aur Django admin mein register karo." },
      { title: "Django URLs, views aur templates", explain: "URL patterns request ko view tak bhejte hain; view data taiyar karke template mein render kar sakta hai.", practice: "Course list view aur detail page banao, missing id par 404 dikhayo." },
      { title: "Django forms, auth aur permissions", explain: "Django forms input validate karte hain; built-in auth login aur permissions se protected pages sambhalta hai.", practice: "Login-required course editor banao aur staff-only action restrict karo." },
      { title: "Django REST Framework", explain: "DRF serializers model data validate/serialize karte hain; viewsets aur routers REST endpoints banane mein madad karte hain.", practice: "Course serializer aur read-only list API banao; invalid data test karo." },
      { title: "Flask: app factory aur routes", explain: "Flask minimal framework hai; app factory configuration ko alag rakhti hai aur routes HTTP requests sambhalte hain.", practice: "create_app() factory se Flask app aur GET /health route banao." },
      { title: "Flask blueprints aur extensions", explain: "Blueprints related routes ko group karte hain; extensions database, migrations aur login jaise features add karte hain.", practice: "Courses blueprint register karo aur database-backed list route test karo." },
      { title: "FastAPI: async, dependencies aur tests", explain: "FastAPI typed request models, dependency injection aur async handlers deta hai; TestClient se endpoints verify kar sakte ho.", practice: "Pydantic request model, database dependency aur valid/invalid API tests banao." },
      { title: "Python framework mini-project", explain: "Django, Flask, FastAPI ke alawa Litestar aur Sanic bhi Python web ecosystem mein milte hain; popularity aur needs waqt ke saath badalti hain.", practice: "Django, Flask ya FastAPI mein course API banao, tests likho, aur dusre frameworks se trade-offs compare karo." },
    ],
  },
  {
    name: "SQL: zero se advanced queries",
    summary: "Tables aur SELECT se shuru karke joins, CTEs, transactions aur window functions tak jao.",
    code: "SELECT courses.title, COUNT(lessons.id) AS lesson_count\nFROM courses\nLEFT JOIN lessons ON lessons.course_id = courses.id\nGROUP BY courses.id, courses.title\nORDER BY lesson_count DESC;",
    startLevel: 131,
    lessons: [
      { title: "Database aur SQL kya hain?", explain: "Database data ko store aur organize karta hai. SQL ek language hai jisse relational database se data poochte aur badalte hain.", practice: "Apne learning app ke users, courses aur lessons ko tables ke roop mein list karo." },
      { title: "Tables, rows, columns aur data types", explain: "Table ek spreadsheet jaisi hoti hai: row ek record aur column uski property. Data type batata hai column mein kis tarah ki value hogi.", practice: "PostgreSQL mein courses table ka design banao: id, title, created_at aur price ke types chuno." },
      { title: "CREATE TABLE aur schema", explain: "CREATE TABLE database mein table banata hai; schema tables aur unke relationships ka blueprint hota hai.", practice: "courses aur lessons tables banao aur har column ke liye suitable type likho." },
      { title: "SELECT aur aliases", explain: "SELECT batata hai kaunse columns chahiye aur FROM batata hai kis table se; AS se output column ko readable naam de sakte ho.", practice: "Courses ke title aur created_at select karo; created_at ko published_on alias do." },
      { title: "WHERE se rows filter karo", explain: "WHERE har row par condition lagata hai. =, <, >, AND, OR, IN aur BETWEEN common filters hain.", practice: "Published courses filter karo jinka price 0 se 500 ke beech ho." },
      { title: "ORDER BY, LIMIT aur pagination", explain: "ORDER BY result sort karta hai aur LIMIT rows ki sankhya rokta hai. Stable pagination ke liye unique tie-breaker bhi sort karo.", practice: "Newest 10 courses dikhao; next page ke liye offset aur id-based cursor compare karo." },
      { title: "NULL aur DISTINCT", explain: "NULL ka matlab value missing/unknown hai; usse = NULL nahi, IS NULL se check karte hain. DISTINCT duplicate results hata deta hai.", practice: "Jin courses ka description missing hai unhe dhoondo aur alag categories ki list nikalo." },
      { title: "COUNT, SUM, AVG aur aggregates", explain: "Aggregate functions kai rows ko ek summary value mein badalte hain: COUNT ginti, SUM total, AVG average nikalta hai.", practice: "Total courses, average price aur completed lessons ki ginti ek query mein nikalo." },
      { title: "GROUP BY aur HAVING", explain: "GROUP BY rows ko category ke hisaab se groups mein baantta hai; HAVING aggregate ke baad groups filter karta hai.", practice: "Har category ke course count nikalo aur sirf woh categories dikhao jinke 3 se zyada courses hain." },
      { title: "INNER JOIN: related tables jodo", explain: "JOIN matching key values ke zariye tables jodta hai. INNER JOIN sirf dono taraf match hone wale records deta hai.", practice: "Har lesson ke saath us course ka title dikhane ke liye courses aur lessons join karo." },
      { title: "LEFT JOIN aur missing matches", explain: "LEFT JOIN left table ki saari rows rakhta hai, chahe right table mein match na ho; unmatched columns NULL hote hain.", practice: "Aise courses dhoondo jisme abhi koi lesson nahi hai." },
      { title: "Many-to-many relationships", explain: "Jab dono taraf multiple matches hon, junction table dono foreign keys ke zariye relationship store karti hai.", practice: "students, courses aur enrollments tables se har student ke enrolled courses lao." },
      { title: "Subqueries aur EXISTS", explain: "Subquery ek query ke andar chalti hai; EXISTS check karta hai ki related rows maujood hain ya nahi.", practice: "Kam-se-kam ek completed lesson wale users ko EXISTS se find karo." },
      { title: "CTEs: WITH clause", explain: "Common Table Expression query ke ek hissa ko naam deti hai, jisse multi-step query padhna aur debug karna aasan hota hai.", practice: "Pehle course totals CTE mein nikalo, phir top 5 courses select karo." },
      { title: "CASE, COALESCE aur conditional logic", explain: "CASE query ke andar if/else jaisa result banata hai; COALESCE pehli non-NULL value return karta hai.", practice: "Price ke mutabik free/paid label banao aur missing description ko fallback text se dikhao." },
      { title: "INSERT, UPDATE aur DELETE safely", explain: "INSERT rows add karta hai, UPDATE values badalta hai aur DELETE rows hataata hai. UPDATE/DELETE se pehle WHERE aur transaction se scope verify karo.", practice: "Ek test database row insert karo, specific id se update karo, phir usi row ko delete karke result check karo." },
      { title: "Primary key, foreign key aur constraints", explain: "Primary key row ko uniquely pehchanti hai; foreign key relation jodti hai; UNIQUE, NOT NULL aur CHECK galat data rokne mein madad karte hain.", practice: "Lessons.course_id ko courses.id se reference karao aur title par NOT NULL lagao." },
      { title: "Normalization aur schema design", explain: "Normalization repeated data aur update anomalies kam karti hai; sahi schema mein har fact ek appropriate jagah store hota hai.", practice: "Course title ko har lesson row mein repeat karne ke bajaye foreign-key relation design karo." },
      { title: "Indexes aur EXPLAIN", explain: "Index kuch reads tez kar sakta hai, lekin writes aur storage ka kharcha hota hai. EXPLAIN query plan dikhata hai; EXPLAIN ANALYZE query chala kar actual timings deta hai.", practice: "Filter column par query plan dekho, index add karne se pehle aur baad ka result compare karo." },
      { title: "Transactions, window functions aur final project", explain: "Transactions related changes ko ek unit ki tarah commit/rollback karti hain. Window functions rows ko collapse kiye bina ranking aur running totals nikalti hain.", practice: "Course enrollment ko transaction mein safe rakho; ROW_NUMBER se har course ke top 3 students report karo." },
    ],
  },
];

export const curriculumStages: CurriculumStage[] = stages.map((stage) => ({
  ...stage,
  lessons: stage.lessons.map((lesson, index) => ({
    ...lesson,
    level: stage.startLevel + index,
  })),
}));

export const curriculumLessons = curriculumStages.flatMap((stage) => stage.lessons);

export type FrameworkUpdate = {
  id: string;
  title: string;
  summary: string;
  firstLevel: number;
  lastLevel: number;
};

export const frameworkUpdates: FrameworkUpdate[] = [
  {
    id: "javascript-ui-frameworks-2026-12",
    title: "JavaScript UI frameworks",
    summary: "Vue, Angular, SvelteKit aur Astro ke lessons add hue.",
    firstLevel: 101,
    lastLevel: 110,
  },
  {
    id: "javascript-backend-frameworks-2026-12",
    title: "JavaScript backend frameworks",
    summary: "Express, NestJS aur Hono ke lessons add hue.",
    firstLevel: 111,
    lastLevel: 120,
  },
  {
    id: "python-web-frameworks-2026-12",
    title: "Python web frameworks",
    summary: "Django, Flask, Django REST Framework aur FastAPI ke lessons add hue.",
    firstLevel: 121,
    lastLevel: 130,
  },
];
