import { curriculumLessons } from "./curriculum";

export const trackIds = [
  "journey",
  "javascript",
  "react",
  "next",
  "python",
  "english",
  "three",
  "backend",
  "sql",
] as const;

export type TrackId = (typeof trackIds)[number];

export function isTrackId(track: string): track is TrackId {
  return trackIds.some((id) => id === track);
}

export type Track = {
  id: TrackId;
  name: string;
  detail: string;
  progress: number;
  lessons: number;
  mark: string;
};

export const tracks: Track[] = [
  { id: "journey", name: "Full-stack roadmap", detail: `Level 0 se Level ${curriculumLessons.length - 1}`, progress: 0, lessons: curriculumLessons.length, mark: String(curriculumLessons.length - 1) },
  { id: "javascript", name: "JavaScript", detail: "Basics se async tak", progress: 18, lessons: 12, mark: "JS" },
  { id: "react", name: "React + TypeScript", detail: "Hooks aur components", progress: 38, lessons: 16, mark: "R" },
  { id: "next", name: "Next.js", detail: "Full-stack React", progress: 0, lessons: 10, mark: "N" },
  { id: "python", name: "Python", detail: "Backend ki shuruaat", progress: 0, lessons: 14, mark: "Py" },
  { id: "english", name: "English communication", detail: "Zero se advanced bolna", progress: 0, lessons: 101, mark: "EN" },
  { id: "three", name: "Three.js + TypeScript", detail: "Browser mein 3D banao", progress: 0, lessons: 5, mark: "3D" },
  { id: "backend", name: "Backend basics", detail: "API, database, auth", progress: 0, lessons: 9, mark: "API" },
  { id: "sql", name: "SQL + Databases", detail: "Zero se advanced queries", progress: 0, lessons: 20, mark: "SQL" },
];

export type TrackLesson = {
  eyebrow: string;
  title: string;
  intro: string;
  code: string;
  points: string[];
};

export const trackLessons: Record<Exclude<TrackId, "react" | "three" | "english" | "journey">, TrackLesson> = {
  javascript: {
    eyebrow: "MODULE 01 · JAVASCRIPT",
    title: "JavaScript se shuruaat",
    intro: "Web page ko interactive banane ke liye JavaScript use hoti hai. Pehle variables aur functions ko simple examples se samjho.",
    code: 'const learner = "Aap";\n\nfunction greet(name) {\n  return `Namaste, ${name}!`;\n}\n\nconsole.log(greet(learner));',
    points: ["Variables, functions aur async JavaScript", "UI frameworks: Vue, Angular, Svelte aur Astro", "Backend frameworks: Express, NestJS aur Hono"],
  },
  next: {
    eyebrow: "MODULE 03 · NEXT.JS",
    title: "Next.js mein pages aur routes",
    intro: "Next.js React ke upar bana framework hai. App Router mein folder aur file structure se URL routes bante hain.",
    code: "app/\n  page.tsx          → /\n  about/page.tsx    → /about\n  blog/[slug]/page.tsx → /blog/hello",
    points: ["App Router ka folder structure", "Server aur Client Components ka farq", "Route handlers se API banana"],
  },
  python: {
    eyebrow: "MODULE 04 · PYTHON",
    title: "Python se backend ki shuruaat",
    intro: "Python readable language hai aur backend APIs banane mein kaafi use hoti hai. Variables, conditions aur functions se shuru karein.",
    code: 'name = "Aap"\nlessons_done = 2\n\nif lessons_done > 0:\n    print(f"Shabash, {name}!")',
    points: ["Variables, functions, collections aur testing", "Web apps: Django aur Flask", "APIs: FastAPI aur Django REST Framework"],
  },
  backend: {
    eyebrow: "MODULE 05 · BACKEND",
    title: "Frontend se backend tak data",
    intro: "Backend request leta hai, business logic chalata hai aur zaroorat par database se baat karta hai. API dono taraf ka bridge hai.",
    code: "Browser → GET /api/lessons\n       → Backend route\n       → Database\n       ← JSON response",
    points: ["HTTP request aur response", "REST API endpoints", "Database mein data save aur read karna"],
  },
  sql: {
    eyebrow: "MODULE 06 · SQL & DATABASES",
    title: "SQL queries zero se advanced",
    intro: "SQL se database mein data ko dhoondo, filter karo, jodo aur safely update karo. Course PostgreSQL examples use karta hai; core SQL ideas dusre relational databases mein bhi kaam aate hain.",
    code: "SELECT courses.title, COUNT(lessons.id) AS lesson_count\nFROM courses\nLEFT JOIN lessons ON lessons.course_id = courses.id\nGROUP BY courses.id, courses.title\nORDER BY lesson_count DESC;",
    points: ["SELECT, WHERE, sorting aur aggregates", "JOIN, subqueries, CTEs aur window functions", "Keys, transactions, indexes aur query plans"],
  },
};

export function isOverviewTrack(track: TrackId): track is keyof typeof trackLessons {
  return track in trackLessons;
}

export function codeLanguage(trackId: keyof typeof trackLessons): string {
  if (trackId === "python") return "PY";
  if (trackId === "next") return "TSX";
  if (trackId === "sql") return "SQL";
  if (trackId === "backend") return "FLOW";
  return "JS";
}
