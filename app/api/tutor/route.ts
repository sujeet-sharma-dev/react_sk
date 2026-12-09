import { NextResponse } from "next/server";

export const runtime = "nodejs";

type TutorMessage = {
  role: "user" | "model";
  text: string;
};

function isTutorMessage(value: unknown): value is TutorMessage {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const message = value as Record<string, unknown>;
  return (message.role === "user" || message.role === "model")
    && typeof message.text === "string"
    && message.text.length <= 2000;
}

function getLocalFallbackAnswer(
  message: string,
  lesson: Record<string, unknown>,
  _stage: Record<string, unknown>,
  language: "Hindi" | "English"
): string {
  const lessonTitle = typeof lesson.title === "string" ? lesson.title : "this lesson";
  const lessonExplain = typeof lesson.explain === "string" ? lesson.explain : "";
  const lessonPractice = typeof lesson.practice === "string" ? lesson.practice : "";
  const lowerMsg = message.toLowerCase();
  const isHindi = language === "Hindi";
  const t = (hi: string, en: string) => isHindi ? hi : en;

  // Special handling for English speaking practice
  if (language === "English" && (lowerMsg.includes("speak") || lowerMsg.includes("pronounce") || lowerMsg.includes("say") || lowerMsg.includes("repeat") || lowerMsg.includes("practice"))) {
    return `Let's practice speaking English! The phrase for this lesson is: "${lessonTitle}". ${lessonExplain}. Try saying it aloud: ${lessonPractice}`;
  }

  if (lowerMsg.includes("kaun") || lowerMsg.includes("role") || lowerMsg.includes("kya karta") || lowerMsg.includes("what is") || lowerMsg.includes("who")) {
    return t(`Is lesson mein "${lessonTitle}" ka main concept hai. ${lessonExplain}`, `In this lesson, the main concept is "${lessonTitle}". ${lessonExplain}`);
  }
  if (lowerMsg.includes("step") || lowerMsg.includes("kaise") || lowerMsg.includes("how") || lowerMsg.includes("flow")) {
    return t(`Step-by-step: 1) "${lessonTitle}" samjhein. 2) Example dekhein. 3) Practice: ${lessonPractice}. 4) Result check karein.`, `Step by step: 1) Understand "${lessonTitle}". 2) See the example. 3) Practice: ${lessonPractice}. 4) Check your result.`);
  }
  if (lowerMsg.includes("example") || lowerMsg.includes("real-life") || lowerMsg.includes("asaan")) {
    return t(`Example: "${lessonTitle}" samjhein: ${lessonExplain}. Ab ise project mein try karein.`, `Example: Understand "${lessonTitle}" like this: ${lessonExplain}. Now try it in your project.`);
  }
  if (lowerMsg.includes("galti") || lowerMsg.includes("mistake") || lowerMsg.includes("error")) {
    return t(`Common galti: concept dobara na padhna ya practice nahi karna. ${lessonExplain} se shuru karein.`, `Common mistake: not re-reading or skipping practice. Start with ${lessonExplain}, then complete practice.`);
  }
  if (lowerMsg.includes("code") || lowerMsg.includes("samjha") || lowerMsg.includes("explain")) {
    return t(`Code samajhne ka tareeka: pehle "${lessonTitle}" ka problem dekhein, phir variables aur functions follow karein. Core: ${lessonExplain}`, `How to understand code: first see what "${lessonTitle}" solves, then follow variables/functions. Core: ${lessonExplain}`);
  }
  return t(`Main Gemini hoon, aapka AI mentor. Lesson "${lessonTitle}" mein help kar sakta hoon. Concept: ${lessonExplain}. Practice: ${lessonPractice}. Koi specific sawal poochein!`, `I'm Gemini, your AI mentor. I can help with "${lessonTitle}". Concept: ${lessonExplain}. Practice: ${lessonPractice}. Ask a specific question!`);
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Tutor request JSON valid nahi hai." }, { status: 400 });
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ error: "Tutor request details missing hain." }, { status: 400 });
  }

  const body = payload as Record<string, unknown>;
  const lesson = typeof body.lesson === "object" && body.lesson !== null
    ? body.lesson as Record<string, unknown>
    : null;
  const stage = typeof body.stage === "object" && body.stage !== null
    ? body.stage as Record<string, unknown>
    : null;
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const hint = typeof body.hint === "string" ? body.hint.slice(0, 2000) : "";
  const language = body.language === "hi-IN" ? "Hindi" : "English";
  const audio = typeof body.audio === "object" && body.audio !== null
    ? body.audio as Record<string, unknown>
    : null;
  const history = Array.isArray(body.history) ? body.history.slice(-12) : [];

  if (!lesson || typeof lesson.title !== "string" || typeof lesson.explain !== "string"
    || !stage || typeof stage.name !== "string" || history.some((item) => !isTutorMessage(item))) {
    return NextResponse.json({ error: "Lesson ya conversation details valid nahi hain." }, { status: 400 });
  }
  if (message.length > 2000 || (!message && !audio)) {
    return NextResponse.json({ error: "Sawaal likhein ya microphone se bolkar poochhein." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  // No API key? Use local fallback — works on any browser without any setup
  if (!apiKey) {
    const answer = getLocalFallbackAnswer(message, lesson, stage, language);
    return NextResponse.json({ answer, source: "local" });
  }

  const userParts: Array<Record<string, unknown>> = [];
  if (message) userParts.push({ text: message });
  if (audio) {
    const data = audio.data;
    const mimeType = typeof audio.mimeType === "string" ? audio.mimeType.split(";")[0].trim() : "";
    if (typeof data !== "string" || data.length > 6_000_000
      || !/^audio\/[a-z0-9.+-]+$/i.test(mimeType)) {
      return NextResponse.json({ error: "Microphone recording format ya size supported nahi hai." }, { status: 400 });
    }
    userParts.push({ inline_data: { mime_type: mimeType, data } });
  }

  const contents: Array<{ role: "user" | "model"; parts: Array<Record<string, unknown>> }> = history.map((item) => {
    const entry = item as TutorMessage;
    return { role: entry.role, parts: [{ text: entry.text }] };
  });
  contents.push({ role: "user", parts: userParts });

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
         body: JSON.stringify({
           system_instruction: {
              parts: [{
                text: `You are Gemini, a friendly spoken-English tutor. The learner is studying "${lesson.title}" in "${stage.name}". 
IMPORTANT: The learner's selected support language is ${language}. 
- If the learner speaks/sends audio in English, respond in simple English and help them practice speaking.
- If the learner uses Hindi/Hinglish, you can use Hindi to explain but encourage English speaking.
- Reply primarily in simple English, encourage the learner to speak English, and gently correct at most one important mistake.
- If audio is provided, understand what the learner said and respond naturally as in a real conversation.
- Use the lesson context (${lesson.explain}) and this optional teaching hint (${hint}) when they help.
- Never claim to hear audio if none was provided.
- Keep responses conversational and encouraging.`,
              }],
           },
           contents,
           generationConfig: { maxOutputTokens: 300, temperature: 0.7 },
         }),
        signal: AbortSignal.timeout(30_000),
      },
    );
    const result: unknown = await response.json();
    if (!response.ok) {
      const errorMessage = typeof result === "object" && result !== null
        && "error" in result && typeof result.error === "object" && result.error !== null
        && "message" in result.error && typeof result.error.message === "string"
        ? result.error.message
        : "Gemini tutor request failed.";
      console.error("Gemini tutor request failed.", response.status, errorMessage);
      const fallbackAnswer = getLocalFallbackAnswer(message, lesson, stage, language);
      return NextResponse.json({ answer: fallbackAnswer, source: "local-fallback" });
    }

    const candidate = typeof result === "object" && result !== null && "candidates" in result
      && Array.isArray(result.candidates) ? result.candidates[0] : null;
    const parts = typeof candidate === "object" && candidate !== null && "content" in candidate
      && typeof candidate.content === "object" && candidate.content !== null && "parts" in candidate.content
      && Array.isArray(candidate.content.parts) ? candidate.content.parts : [];
    const answer = parts
      .filter((part: unknown): part is { text: string } => typeof part === "object" && part !== null
        && "text" in part && typeof part.text === "string")
      .map((part: { text: string }) => part.text)
      .join("\n")
      .trim();

    if (!answer) {
      const fallbackAnswer = getLocalFallbackAnswer(message, lesson, stage, language);
      return NextResponse.json({ answer: fallbackAnswer, source: "local-fallback" });
    }
    return NextResponse.json({ answer, source: "gemini" });
  } catch (error) {
    console.error("Gemini tutor could not be reached.", error);
    const fallbackAnswer = getLocalFallbackAnswer(message, lesson, stage, language);
    return NextResponse.json({ answer: fallbackAnswer, source: "local-fallback" });
  }
}
