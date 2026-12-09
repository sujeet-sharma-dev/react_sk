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

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "Jarvis ko chalane ke liye .env mein GEMINI_API_KEY set karke app restart karein." },
      { status: 503 },
    );
  }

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
              text: `You are Jarvis, a friendly spoken-English tutor. The learner is studying "${lesson.title}" in "${stage.name}". Reply primarily in simple English, encourage the learner to speak English, and gently correct at most one important mistake. The learner's selected support language is ${language}; use it only if they are stuck or explicitly ask for it. If audio is provided, understand what the learner said and respond naturally as in a real conversation. Use the lesson context (${lesson.explain}) and this optional teaching hint (${hint}) when they help. Never claim to hear audio if none was provided.`,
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
      return NextResponse.json({ error: errorMessage }, { status: 502 });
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
      return NextResponse.json({ error: "Jarvis ko jawab nahi mila. Dobara try karein." }, { status: 502 });
    }
    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Gemini tutor could not be reached.", error);
    return NextResponse.json(
      { error: "Gemini tutor tak pahunch nahi hui. Internet connection check karke phir try karein." },
      { status: 502 },
    );
  }
}
