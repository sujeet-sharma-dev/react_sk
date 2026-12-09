export type LessonDraft = {
  title: string;
  explain: string;
  practice: string;
  example?: string;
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
      { title: "Code kya hota hai?", explain: "Code computer ko diye gaye seedhe instructions hote hain. Hum chhoti instructions jodkar websites aur apps banate hain.", practice: "Apni roz ki ek activity ko 3 chhote instructions mein likho.", example: '1. Browser kholo\n2. Website ka address likho\n3. Enter dabao' },
      { title: "Developer setup", explain: "VS Code editor hai, browser tumhara output dikhata hai, aur Node.js JavaScript tools chalata hai.", practice: "VS Code, Node.js aur Chrome install karke versions check karo.", example: 'node --version\nnpm --version\ncode --version' },
      { title: "Files aur folders", explain: "Project ko saaf folders mein rakhne se files dhoondhna aur app ko badhana aasan hota hai.", practice: "Ek folder banao aur usmein index.html, style.css aur app.js rakho.", example: 'my-profile/\n  index.html\n  style.css\n  app.js' },
      { title: "Terminal ke basics", explain: "Terminal se tum folders mein ja sakte ho aur commands chala sakte ho.", practice: "Terminal mein cd, dir aur node --version chalao.", example: 'cd my-profile\ndir\nnode --version' },
      { title: "Internet aur web request", explain: "Browser URL maangta hai, server response bhejta hai, aur browser page render karta hai.", practice: "Browser DevTools ke Network tab mein kisi page ka request dekho.", example: 'Browser  →  GET /about\nServer   →  200 OK + HTML\nBrowser  →  Page render' },
      { title: "HTML se structure", explain: "HTML page ke content ko headings, paragraphs, links aur buttons jaise elements mein rakhta hai.", practice: "Apne naam ki heading, intro paragraph aur link wala page banao.", example: '<h1>Mera naam Aarav hai</h1>\n<p>Main web development seekh raha hoon.</p>\n<a href="/about">Mere baare mein</a>' },
      { title: "CSS se style", explain: "CSS HTML ko rang, spacing, layout aur readable typography deti hai.", practice: "Apne page ko background color, font aur spacing do.", example: 'body {\n  font-family: Arial, sans-serif;\n  color: #25352f;\n  background: #f4f7f2;\n}\n\nh1 {\n  margin-bottom: 8px;\n  color: #2f765d;\n}' },
      { title: "Responsive web", explain: "Responsive layout phone aur desktop dono screen sizes ke mutabik adjust hota hai.", practice: "Browser ko mobile width par resize karke apna page theek karo.", example: '.profile-card {\n  width: min(100% - 32px, 600px);\n  margin: 0 auto;\n}\n\n@media (max-width: 480px) {\n  .profile-card { padding: 16px; }\n}' },
      { title: "Git ka pehla commit", explain: "Git code ke changes ka history rakhta hai, taaki tum compare kar sako aur purane versions par laut sako.", practice: "git init, git add . aur git commit chalao.", example: 'git init\ngit add index.html style.css app.js\ngit commit -m "Create profile page"' },
      { title: "Pehla mini project", explain: "Ab HTML, CSS aur Git ko jodkar ek chhota profile page publish karne layak banao.", practice: "About, skills aur contact section wala personal profile page banao.", example: '<main class="profile">\n  <h1>Aarav Sharma</h1>\n  <section><h2>About</h2><p>Web developer in progress.</p></section>\n  <section><h2>Skills</h2><p>HTML, CSS, JavaScript</p></section>\n  <a href="mailto:hello@example.com">Contact me</a>\n</main>' },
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
      { title: "TypeScript kyun?", explain: "TypeScript JavaScript par types add karta hai, jisse galat values editor ya build ke waqt pakdi jaati hain.", practice: "JavaScript ke ek chhote function ko .ts file mein le jaakar type errors dekho.", example: 'function add(a: number, b: number): number {\n  return a + b;\n}\n\nadd(10, 5); // 15' },
      { title: "Type inference aur annotations", explain: "TypeScript aksar value se type khud samajhta hai; annotations tab likho jab intent saaf karna ho.", practice: "String aur number parameters wale typed function banao.", example: 'const authorName: string = "Aarav";\nconst level = 27; // inferred as number\n\nfunction double(value: number): number {\n  return value * 2;\n}' },
      { title: "Union aur literal types", explain: "Union type ek value ko allowed options mein se ek banata hai, jaise 'loading' | 'success' | 'error'.", practice: "API status ke liye union banao aur har case handle karo.", example: 'type Status = "loading" | "success" | "error";\n\nlet status: Status = "loading";\nstatus = "success";' },
      { title: "Objects aur type aliases", explain: "Type alias object ka shape define karta hai, taaki galat/missing fields compile time par pakde jaayen.", practice: "Product type banao jisme name, price aur inStock ho.", example: 'type Product = {\n  name: string;\n  price: number;\n  inStock: boolean;\n};' },
      { title: "Interfaces aur optional fields", explain: "Interface object contracts batata hai; ? se optional property mark hoti hai.", practice: "Profile interface banao jisme optional avatarUrl ho.", example: 'interface Profile {\n  name: string;\n  avatarUrl?: string;\n}\n\nconst learner: Profile = { name: "Aarav" };' },
      { title: "Arrays, tuples aur records", explain: "In types se fixed pairs, typed lists aur keyed dictionaries ko describe kar sakte ho.", practice: "Typed todo list aur id-se-todo Record define karo.", example: 'const todos: string[] = ["Learn", "Practice"];\nconst pair: [string, number] = ["Level", 27];\n\nconst todoById: Record<number, string> = {\n  1: "Learn arrays",\n};' },
      { title: "Narrowing aur type guards", explain: "if check ke baad TypeScript union ko chhote, safe type mein narrow kar sakta hai.", practice: "string | number value ko typeof se safely format karo.", example: 'function format(value: string | number) {\n  if (typeof value === "string") {\n    return value.toUpperCase();\n  }\n  return value.toFixed(2);\n}' },
      { title: "Generics ka pehla use", explain: "Generic function input ka type yaad rakhta hai aur usi type ka result deta hai.", practice: "T type use karke identity<T>(value: T) function banao.", example: 'function identity<T>(value: T): T {\n  return value;\n}\n\nconst name = identity("Aarav");\nconst level = identity(27);' },
      { title: "DOM aur API types", explain: "DOM elements ko narrow karo aur API response ko unknown maan kar validate karo.", practice: "Input element ko safely read karo aur response type define karo.", example: 'const input = document.querySelector<HTMLInputElement>("#name");\n\nif (input) {\n  console.log(input.value);\n}\n\nconst response: unknown = await fetch("/api/learner");' },
      { title: "tsconfig aur strict mode", explain: "tsconfig project ke compiler rules rakhta hai; strict options chhupe type errors kam karte hain.", practice: "strict true karo aur apne project ke type errors fix karo.", example: '{\n  "compilerOptions": {\n    "strict": true,\n    "target": "ES2022"\n  }\n}' },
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
      { title: "Client-server aur HTTP", explain: "Client request bhejta hai; server status code, headers aur body ke saath response deta hai.", practice: "Browser Network tab mein GET request aur response status identify karo.", example: 'Client → GET /api/lessons\nServer → 200 OK\n        Content-Type: application/json\n        [{"id": 1, "title": "HTML"}]' },
      { title: "REST API design", explain: "REST resources ko URLs se represent karta hai; HTTP methods action batate hain.", practice: "Lessons ke liye GET, POST, PATCH aur DELETE endpoints design karo.", example: 'GET    /api/lessons       # list\nPOST   /api/lessons       # create\nPATCH  /api/lessons/12    # update\nDELETE /api/lessons/12    # remove' },
      { title: "FastAPI ka pehla route", explain: "FastAPI Python type hints se request parsing aur API documentation banata hai.", practice: "GET /health route banao aur /docs mein check karo.", example: 'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/health")\ndef health():\n    return {"status": "ok"}' },
      { title: "Request validation", explain: "User input ko database ya logic tak pahunchne se pehle shape aur rules se validate karo.", practice: "Pydantic model banao jo title required aur length limited rakhe.", example: 'from pydantic import BaseModel, Field\n\nclass LessonInput(BaseModel):\n    title: str = Field(min_length=1, max_length=100)\n\n@app.post("/lessons")\ndef create_lesson(data: LessonInput):\n    return {"title": data.title}' },
      { title: "Status codes aur errors", explain: "Sahi status codes client ko batate hain request successful thi, invalid thi, ya resource missing tha.", practice: "Invalid id par 404 aur invalid input par 422 return karo.", example: 'from fastapi import HTTPException\n\nlesson = lessons.get(lesson_id)\nif lesson is None:\n    raise HTTPException(status_code=404, detail="Lesson not found")\n\nreturn lesson' },
      { title: "SQL aur relational database", explain: "Tables rows mein data rakhte hain; primary aur foreign keys relations ko jodte hain.", practice: "users aur lessons tables ka simple schema likho.", example: 'CREATE TABLE users (\n  id INTEGER PRIMARY KEY,\n  email TEXT UNIQUE NOT NULL\n);\n\nCREATE TABLE lessons (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  author_id INTEGER REFERENCES users(id)\n);' },
      { title: "CRUD aur migrations", explain: "CRUD create/read/update/delete hai; migrations schema changes ko versioned rakhti hain.", practice: "Lesson create aur list operation database ke saath implement karo.", example: 'INSERT INTO lessons (title) VALUES (\'CSS basics\');\nSELECT id, title FROM lessons ORDER BY id;\nUPDATE lessons SET title = \'CSS styling\' WHERE id = 1;\nDELETE FROM lessons WHERE id = 1;' },
      { title: "Auth, password aur sessions", explain: "Password hash karo, secrets server par rakho, aur user identity ko securely verify karo.", practice: "Login flow ke safe steps likho; plaintext password kabhi store mat karo.", example: 'password_hash = hash_password(password)\nuser = verify_password_and_find_user(email, password)\nsession_id = create_session(user.id)\nresponse.set_cookie(\n    "session", session_id,\n    httponly=True, secure=True, samesite="lax"\n)' },
      { title: "API tests aur logging", explain: "Tests endpoints ka contract check karte hain; structured logs debugging ko asaan karte hain.", practice: "Success, invalid input aur not-found ke API tests likho.", example: 'def test_missing_lesson_returns_404(client):\n    response = client.get("/lessons/999")\n    assert response.status_code == 404\n\nlogger.info("lesson_read", extra={"lesson_id": lesson_id})' },
      { title: "Deploy aur environment config", explain: "Backend ko production mein chalane ke liye configuration, logs, database aur HTTPS sahi hone chahiye.", practice: "Local .env ko gitignore karo aur staging health endpoint test karo.", example: 'import os\n\nDATABASE_URL = os.environ["DATABASE_URL"]\nSECRET_KEY = os.environ["SECRET_KEY"]\n\n# .gitignore\n.env\n' },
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
      { title: "3D ka coordinate system", explain: "3D space mein origin (0, 0, 0) se X left-right, Y up-down aur Z depth mein naapte hain. Object ki position badalne se woh inhi axes par move hota hai.", practice: "Cube ko x, y aur z par alag-alag move karke farq dekho.", example: 'const cube = new THREE.Mesh(\n  new THREE.BoxGeometry(),\n  new THREE.MeshBasicMaterial({ color: "seagreen" })\n);\n\ncube.position.set(1, 0, -2); // right, same height, deeper\nscene.add(cube);' },
      { title: "Scene, camera, renderer", explain: "Scene 3D objects ka container hai, camera batata hai unhe kahan se dekhna hai, aur renderer scene ko canvas par pixels mein draw karta hai.", practice: "PerspectiveCamera setup karo aur ek frame render karo.", example: 'const scene = new THREE.Scene();\nconst camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);\ncamera.position.z = 4;\n\nconst renderer = new THREE.WebGLRenderer({ canvas });\nrenderer.render(scene, camera);' },
      { title: "Geometry aur material", explain: "Geometry mesh ka shape/data banati hai; material uska rang aur surface look set karta hai. Mesh dono ko jodkar scene mein dikhne wala object banta hai.", practice: "BoxGeometry aur SphereGeometry ko alag materials ke saath add karo.", example: 'const geometry = new THREE.BoxGeometry(1, 1, 1);\nconst material = new THREE.MeshStandardMaterial({ color: "#5c9b70" });\nconst cube: THREE.Mesh = new THREE.Mesh(geometry, material);\n\nscene.add(cube);' },
      { title: "Lights aur shadows", explain: "Light object par padkar shape aur depth dikhati hai. Shadow dikhane ke liye renderer, light aur object—teeno par shadow settings enable karni hoti hain.", practice: "DirectionalLight add karo aur shadow toggle compare karo.", example: 'renderer.shadowMap.enabled = true;\nlight.castShadow = true;\ncube.castShadow = true;\nfloor.receiveShadow = true;' },
      { title: "Animation aur controls", explain: "requestAnimationFrame browser ke agle frame se pehle function chalata hai. Har frame object update karke render karo; OrbitControls user ko drag aur zoom karne deta hai.", practice: "Cube animate karo, OrbitControls se drag aur zoom test karo.", example: 'function animate() {\n  requestAnimationFrame(animate);\n  cube.rotation.y += 0.01;\n  controls.update();\n  renderer.render(scene, camera);\n}\n\nanimate();' },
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

const additionalLessonExamples: Record<number, string> = {
  10: `const name = "Aarav";
const score = 8;
const isActive = true;
console.log(typeof name, typeof score, typeof isActive);`,
  11: `const course = "JavaScript";
let lesson = 1;
lesson += 1;
console.log(course, lesson);`,
  12: `const price = 120;
const hasDiscount = price > 100;
const finalPrice = hasDiscount ? price - 20 : price;
console.log(finalPrice);`,
  13: `const age = 18;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Under 18");
}`,
  14: `let total = 0;
for (let number = 1; number <= 10; number += 1) {
  total += number;
}
console.log(total);`,
  15: `function add(first: number, second: number): number {
  return first + second;
}
console.log(add(4, 6));`,
  16: `const scores = [42, 75, 88, 31];
const passing = scores.filter((score) => score >= 40);
console.log(passing);`,
  17: `const learner = { name: "Aarav", level: 10 };
const json = JSON.stringify(learner);
console.log(json);`,
  18: `const button = document.querySelector<HTMLButtonElement>("#save");
button?.addEventListener("click", () => {
  document.querySelector("h1")!.textContent = "Saved";
});`,
  19: `async function loadLessons() {
  const response = await fetch("/api/lessons");
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}`,

  30: `function Welcome() {
  return <h1>Namaste, learner!</h1>;
}`,
  31: `const title = "React lesson";
return <h1 className="lesson-title">{title}</h1>;`,
  32: `type GreetingProps = { name: string };
function Greeting({ name }: GreetingProps) {
  return <p>Namaste, {name}!</p>;
}`,
  33: `type CourseCardProps = {
  title: string;
  durationMinutes: number;
};
function CourseCard({ title, durationMinutes }: CourseCardProps) {
  return <article>{title} · {durationMinutes} min</article>;
}`,
  34: `const [count, setCount] = useState(0);
return <button onClick={() => setCount(count + 1)}>{count}</button>;`,
  35: `const [name, setName] = useState("");
return <input value={name} onChange={(event) => setName(event.target.value)} />;`,
  36: `const lessons = [{ id: 1, title: "HTML" }, { id: 2, title: "CSS" }];
return lessons.map((lesson) => <li key={lesson.id}>{lesson.title}</li>);`,
  37: `return isLoading
  ? <p>Loading...</p>
  : <p>Lessons ready</p>;`,
  38: `function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if (!email.includes("@")) setError("Email sahi likho");
}`,
  39: `function LessonPage() {
  return <main><LessonHeader /><LessonContent /><LessonFooter /></main>;
}`,

  40: `function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`,
  41: `setCount((previousCount) => previousCount + 1);
setItems((previousItems) => [...previousItems, newItem]);`,
  42: `function Parent() {
  const [query, setQuery] = useState("");
  return <SearchBox value={query} onChange={setQuery} />;
}`,
  43: `useEffect(() => {
  const timer = window.setInterval(refresh, 5000);
  return () => window.clearInterval(timer);
}, []);`,
  44: `useEffect(() => {
  const controller = new AbortController();
  fetch("/api/lessons", { signal: controller.signal });
  return () => controller.abort();
}, []);`,
  45: `const inputRef = useRef<HTMLInputElement>(null);
return <><input ref={inputRef} /><button onClick={() => inputRef.current?.focus()}>Focus</button></>;`,
  46: `const CourseContext = createContext<string>("Web basics");
function CourseName() {
  const course = useContext(CourseContext);
  return <p>{course}</p>;
}`,
  47: `function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => setValue((current) => !current);
  return [value, toggle] as const;
}`,
  48: `const button = screen.getByRole("button", { name: "Save lesson" });
await user.click(button);
expect(screen.getByText("Saved")).toBeVisible();`,
  49: `const visibleLessons = useMemo(
  () => lessons.filter((lesson) => lesson.title.includes(query)),
  [lessons, query],
);`,

  50: `npx create-next-app@latest my-course --typescript
cd my-course
npm run dev`,
  51: `app/
  page.tsx                 -> /
  courses/page.tsx         -> /courses
  courses/[id]/page.tsx    -> /courses/123`,
  52: `app/courses/loading.tsx
app/courses/error.tsx

// loading.tsx shows while the route loads;
// error.tsx handles route errors.`,
  53: `// Server Component: data and secrets stay on server.
export default async function Page() {
  return <LessonList />;
}

// Add "use client" only for browser state/events.`,
  54: `export default async function Page() {
  const response = await fetch("https://example.com/api/courses");
  const courses = await response.json();
  return <CourseList courses={courses} />;
}`,
  55: `const response = await fetch("https://example.com/api/courses", {
  next: { revalidate: 60 },
});`,
  56: `export async function GET() {
  return Response.json([{ id: 1, title: "HTML" }]);
}

export async function POST(request: Request) {
  const input = await request.json();
  return Response.json(input, { status: 201 });
}`,
  57: `"use server";
export async function saveCourse(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  if (!title.trim()) throw new Error("Title required");
}`,
  58: `import { redirect } from "next/navigation";
export default async function Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return <Dashboard user={user} />;
}`,
  59: `npm run build
npm run start

# Configure DATABASE_URL and AUTH_SECRET
# in the hosting provider's environment settings.`,

  60: `print("Hello, learner!")
print(2 + 3)`,
  61: `name: str = "Aarav"
level: int = 65
is_learning: bool = True
print(name, level, is_learning)`,
  62: `name = "Aarav"
course = "Python"
message = f"{name} is learning {course}."
print(message)`,
  63: `score = 72
if score >= 40:
    print("Pass")
else:
    print("Try again")`,
  64: `topics = ["HTML", "CSS"]
course = {"name": "Web basics", "level": 1}
unique_topics = set(topics)
print(course["name"], unique_topics)`,
  65: `def total_with_tax(price: float, tax_rate: float) -> float:
    return price * (1 + tax_rate)

print(total_with_tax(100.0, 0.18))`,
  66: `# math_tools.py
def double(value: int) -> int:
    return value * 2

# app.py
from math_tools import double
print(double(4))`,
  67: `try:
    with open("notes.txt", encoding="utf-8") as file:
        text = file.read()
except FileNotFoundError:
    text = "Notes file nahi mili"
print(text)`,
  68: `class Course:
    def __init__(self, title: str):
        self.title = title
        self.completed = False

    def complete(self) -> None:
        self.completed = True`,
  69: `def total_price(prices):
    return sum(prices)

def test_total_price():
    assert total_price([10, 20]) == 30`,

  80: `User 1 --- * Enrollment * --- 1 Course
Course 1 --- * Lesson

-- Enrollment joins users to courses.`,
  81: `SELECT courses.title, lessons.title
FROM courses
JOIN lessons ON lessons.course_id = courses.id
WHERE courses.is_published = TRUE;`,
  82: `CREATE INDEX idx_lessons_course_id ON lessons(course_id);
SELECT id, title FROM lessons
WHERE course_id = 7 AND id > 20
ORDER BY id LIMIT 20;`,
  83: `BEGIN;
UPDATE courses SET seats = seats - 1 WHERE id = 7;
INSERT INTO enrollments (user_id, course_id) VALUES (4, 7);
COMMIT;`,
  84: `# Use a bound parameter, not string concatenation.
cursor.execute(
    "SELECT id FROM users WHERE email = %s",
    (email,)
)
safe_html = escape(user_input)`,
  85: `DATABASE_URL = os.environ["DATABASE_URL"]
SECRET_KEY = os.environ["SECRET_KEY"]

# Grant the app only the database permissions it needs.`,
  86: `def test_course_title_is_required(client):
    response = client.post("/courses", json={"title": ""})
    assert response.status_code == 422

# Also test the API and full user flow separately.`,
  87: `git switch -c feature/course-search
git add src/CourseSearch.tsx
git commit -m "Add course search"
git push -u origin feature/course-search`,
  88: `logger.info("course_loaded", extra={"course_id": course_id})
try:
    load_course(course_id)
except CourseNotFound:
    logger.warning("course_missing", extra={"course_id": course_id})`,
  89: `def list_courses(repository):
    return repository.find_published()

# Route handles HTTP; service handles rules;
# repository handles database queries.`,

  95: `User story:
As a learner, I want to track lessons,
so I can continue where I stopped.

MVP: sign in, list lessons, save progress.`,
  96: `Browser
  -> React UI
  -> authenticated API
  -> SQL database
  <- JSON response
  <- updated progress`,
  97: `type Course = { id: number; title: string };
function CourseCard({ course }: { course: Course }) {
  return <article><h2>{course.title}</h2></article>;
}`,
  98: `@app.get("/api/courses/{course_id}")
def read_course(course_id: int):
    course = repository.get(course_id)
    if course is None:
        raise HTTPException(status_code=404)
    return course`,
  99: `BEGIN;
INSERT INTO enrollments (user_id, course_id) VALUES (4, 7);
UPDATE users SET last_course_id = 7 WHERE id = 4;
COMMIT;`,
  100: `npm run test
npm run build

# Deploy, then check /api/health
# and complete one real learner journey.`,

  101: `// Choose based on team skills, rendering needs
// and ecosystem; benchmark your real use case.
const options = ["Vue", "Angular", "Svelte", "Astro"];`,
  102: `<script setup lang="ts">
import { ref } from "vue";
const count = ref(0);
</script>
<button @click="count++">{{ count }}</button>`,
  103: `<script setup lang="ts">
defineProps<{ title: string; price: number }>();
const emit = defineEmits<{ add: [id: number] }>();
</script>
<button @click="emit('add', 1)">Add</button>`,
  104: `const routes = [
  { path: "/", component: HomeView },
  { path: "/courses", component: CourseList },
];
const selectedCourse = ref<number | null>(null);`,
  105: `@Component({
  selector: "app-course-list",
  standalone: true,
  template: "<h2>{{ title }}</h2>",
})
export class CourseListComponent {
  title = "Courses";
}`,
  106: `@Injectable({ providedIn: "root" })
export class CourseService {
  constructor(private http: HttpClient) {}
  list() { return this.http.get<Course[]>("/api/courses"); }
}`,
  107: `<script lang="ts">
let count = $state(0);
</script>
<button onclick={() => count++}>{count}</button>`,
  108: `// src/routes/courses/+page.server.ts
export async function load({ fetch }) {
  const response = await fetch("/api/courses");
  return { courses: await response.json() };
}`,
  109: `---
const courses = await getCollection("courses");
---
<h1>Courses</h1>
{courses.map((course) => <CourseCard course={course} />)}`,
  110: `const courses = await fetchCourses();
const filtered = courses.filter((course) =>
  course.title.toLowerCase().includes(search.toLowerCase())
);
return <CourseCatalog courses={filtered} />;`,

  111: `import express from "express";
const app = express();
app.get("/api/health", (_req, res) => res.json({ ok: true }));`,
  112: `app.use(express.json());
app.use((request, _response, next) => {
  console.info(request.method, request.path);
  next();
});`,
  113: `const schema = z.object({ title: z.string().min(1) });
const result = schema.safeParse(request.body);
if (!result.success) return response.status(400).json(result.error);`,
  114: `async function listCourses(repository: CourseRepository) {
  return repository.findAll();
}
app.get("/courses", async (_req, res) => res.json(await listCourses(repo)));`,
  115: `it("returns 401 without a session", async () => {
  const response = await request(app).get("/api/private");
  expect(response.status).toBe(401);
});`,
  116: `@Module({
  controllers: [CoursesController],
  providers: [CoursesService],
})
export class CoursesModule {}`,
  117: `@Injectable()
export class CoursesService {
  constructor(private readonly repository: CoursesRepository) {}
  list() { return this.repository.findAll(); }
}`,
  118: `@UseGuards(AuthGuard)
@Post("courses")
create(@Body() input: CreateCourseDto) {
  return this.coursesService.create(input);
}`,
  119: `const app = new Hono();
app.get("/api/courses", (context) =>
  context.json([{ id: 1, title: "CSS" }])
);`,
  120: `const response = await app.request("/api/courses");
if (!response.ok) throw new Error("API failed");
const courses = await response.json();`,

  121: `# Django: batteries included
# Flask: small and flexible
# FastAPI: typed APIs and async
framework = choose_for_project(needs, team_skills)`,
  122: `django-admin startproject config .
python manage.py startapp courses

# config/ holds settings; courses/ owns that feature.`,
  123: `class Course(models.Model):
    title = models.CharField(max_length=100)

python manage.py makemigrations
python manage.py migrate`,
  124: `path("courses/", views.course_list, name="course-list")

def course_list(request):
    courses = Course.objects.all()
    return render(request, "courses/list.html", {"courses": courses})`,
  125: `@login_required
def edit_course(request, course_id):
    if not request.user.is_staff:
        raise PermissionDenied
    return render(request, "courses/edit.html")`,
  126: `class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = ["id", "title"]

class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer`,
  127: `def create_app():
    app = Flask(__name__)

    @app.get("/health")
    def health():
        return {"status": "ok"}

    return app`,
  128: `courses = Blueprint("courses", __name__)

@courses.get("/")
def list_courses():
    return jsonify(repository.find_all())

app.register_blueprint(courses, url_prefix="/courses")`,
  129: `async def get_courses(repository: CourseRepository = Depends(get_repository)):
    return await repository.list()

client = TestClient(app)
assert client.get("/courses").status_code == 200`,
  130: `@app.get("/api/courses")
def list_courses():
    return repository.find_all()

# Add request validation, tests and a README
# before choosing a framework for the project.`,

  131: `CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL
);
SELECT id, title FROM courses;`,
  132: `CREATE TABLE courses (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  price NUMERIC(8, 2),
  created_at TIMESTAMPTZ NOT NULL
);`,
  133: `CREATE TABLE lessons (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES courses(id),
  title TEXT NOT NULL
);`,
  134: `SELECT title AS course_title, created_at AS published_on
FROM courses;`,
  135: `SELECT title, price
FROM courses
WHERE is_published = TRUE
  AND price BETWEEN 0 AND 500;`,
  136: `SELECT id, title
FROM courses
WHERE id > 100
ORDER BY id
LIMIT 10;`,
  137: `SELECT DISTINCT category FROM courses;
SELECT id, title FROM courses WHERE description IS NULL;`,
  138: `SELECT COUNT(*) AS course_count,
       AVG(price) AS average_price,
       SUM(price) AS total_price
FROM courses;`,
  139: `SELECT category, COUNT(*) AS course_count
FROM courses
GROUP BY category
HAVING COUNT(*) > 3;`,
  140: `SELECT lessons.title, courses.title AS course_title
FROM lessons
INNER JOIN courses ON courses.id = lessons.course_id;`,
  141: `SELECT courses.title, lessons.id
FROM courses
LEFT JOIN lessons ON lessons.course_id = courses.id
WHERE lessons.id IS NULL;`,
  142: `SELECT students.name, courses.title
FROM enrollments
JOIN students ON students.id = enrollments.student_id
JOIN courses ON courses.id = enrollments.course_id;`,
  143: `SELECT users.id, users.name
FROM users
WHERE EXISTS (
  SELECT 1 FROM lessons
  WHERE lessons.author_id = users.id
);`,
  144: `WITH lesson_counts AS (
  SELECT course_id, COUNT(*) AS total
  FROM lessons GROUP BY course_id
)
SELECT courses.title, lesson_counts.total
FROM courses JOIN lesson_counts ON courses.id = lesson_counts.course_id;`,
  145: `SELECT title,
  CASE WHEN price = 0 THEN 'Free' ELSE 'Paid' END AS price_type,
  COALESCE(description, 'No description') AS summary
FROM courses;`,
  146: `BEGIN;
INSERT INTO lessons (course_id, title) VALUES (3, 'CSS');
UPDATE courses SET updated_at = NOW() WHERE id = 3;
COMMIT;`,
  147: `CREATE TABLE lessons (
  id BIGINT PRIMARY KEY,
  course_id BIGINT NOT NULL REFERENCES courses(id),
  title TEXT NOT NULL,
  duration_minutes INTEGER CHECK (duration_minutes > 0)
);`,
  148: `CREATE TABLE courses (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL
);
CREATE TABLE lessons (
  id BIGINT PRIMARY KEY,
  course_id BIGINT REFERENCES courses(id),
  title TEXT NOT NULL
);`,
  149: `CREATE INDEX idx_lessons_course_id ON lessons(course_id);
EXPLAIN SELECT id, title
FROM lessons
WHERE course_id = 3;`,
  150: `BEGIN;
INSERT INTO enrollments (user_id, course_id) VALUES (7, 3);
COMMIT;

SELECT course_id, user_id,
  ROW_NUMBER() OVER (PARTITION BY course_id ORDER BY user_id) AS rank
FROM enrollments;`,
};

export const curriculumStages: CurriculumStage[] = stages.map((stage) => ({
  ...stage,
  lessons: stage.lessons.map((lesson, index) => {
    const level = stage.startLevel + index;
    return {
      ...lesson,
      example: lesson.example ?? additionalLessonExamples[level],
      level,
    };
  }),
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
