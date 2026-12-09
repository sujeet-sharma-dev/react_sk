import { useEffect, useRef, useState } from "react";
import type { CurriculumLesson, CurriculumStage } from "@/src/lib/curriculum";
import { getEnglishSpeakingPhrase } from "@/src/lib/englishCurriculum";

type AiTutorProps = {
  lesson: CurriculumLesson;
  stage: CurriculumStage;
};

type TutorMessage = { role: "user" | "model"; text: string };

const quickQuestions = [
  "Asaan shabdon mein samjhao",
  "Kaun kya karta hai?",
  "Step-by-step batao",
  "Ek real-life example do",
  "Common galti kya hai?",
];

function getGuidedAnswer(question: string, lesson: CurriculumLesson, stage: CurriculumStage) {
  const prompt = question.toLowerCase();
  const isReact = stage.name.toLowerCase().includes("react");
  const isThree = stage.name.toLowerCase().includes("three.js");
  const isEnglish = stage.name.toLowerCase().includes("english");
  const englishPhrase = getEnglishSpeakingPhrase(lesson);

  if (prompt.includes("kaun") || prompt.includes("part") || prompt.includes("role") || prompt.includes("kya karta")) {
    if (lesson.level === 34 && isReact) {
      return "Is example mein teen roles hain:\n• useState<number>(0) — number state ko 0 se start karta hai.\n• count — current value dikhata hai.\n• setCount — value update karta hai; React phir UI render karta hai.";
    }
    if (isReact) {
      return "React mein component UI banata hai, props usse data dete hain, aur state badalne wali value sambhalti hai. Event handler (jaise onClick) user action par state setter chalata hai.";
    }
    if (isThree) {
      return "Three.js scene ke main roles:\n• Scene — 3D stage.\n• Camera — kis angle se dekhna hai.\n• Renderer — scene ko canvas par draw karta hai.\n• Geometry + Material — shape aur uska look; Mesh dono ko jodta hai.";
    }
    if (stage.name.includes("Zero se")) {
      return "Shuruaat ke tools ke roles:\n• VS Code — code likhne aur edit karne ki jagah.\n• Browser — HTML/CSS/JS ka result dikhata hai.\n• Node.js — computer par JavaScript tools chalata hai.\n• Terminal — commands chalane ka text interface.\n• Git — code ke versions aur changes track karta hai.";
    }
    if (stage.name.includes("JavaScript")) {
      return "JavaScript ke roles:\n• Variable data ko naam dekar rakhta hai.\n• Function reusable kaam karta hai.\n• Array list rakhta hai; object related fields rakhta hai.\n• DOM browser ke page ko represent karta hai.\n• Event handler click/input par code chalata hai.";
    }
    if (stage.name.includes("TypeScript")) {
      return "TypeScript ke roles:\n• Type data ka allowed shape batata hai.\n• Editor type errors pehle dikhata hai.\n• Compiler TypeScript check karke JavaScript output chalne layak banata hai.\n• Browser phir JavaScript run karta hai.";
    }
    if (stage.name.includes("Next.js")) {
      return "Next.js ke roles:\n• page.tsx ek URL ka page banata hai.\n• Layout shared shell rakhta hai.\n• Server Component server par data laata hai.\n• Client Component browser interaction/state sambhalta hai.\n• Route Handler API request/response sambhalta hai.";
    }
    if (stage.name.includes("Python")) {
      return "Python mein variable value rakhta hai, function reusable logic chalata hai, list items ka order rakhti hai aur dict key-value data rakhta hai. FastAPI in typed functions ko HTTP endpoints bana sakta hai.";
    }
    if (stage.name.includes("Backend")) {
      return "Backend flow mein browser/client request bhejta hai, API route validate karke business logic chalata hai, database data rakhta hai, aur server JSON response wapas bhejta hai.";
    }
    if (stage.name.includes("Database")) {
      return "Quality stack mein database data ko store/query karta hai, tests expected behavior check karte hain, logs errors dikhate hain, aur permissions decide karti hain kis user ko kya access hai.";
    }
    if (isEnglish) {
      return "In 'I learn English': I is the subject, the person doing the action. Learn is the verb, the action. English is the object, the thing I learn. A simple sentence often follows Subject, Verb, Object.";
    }
    return `Is level mein "${lesson.title}" main idea hai. ${stage.summary} Practice task mein isi concept ko chhote example par apply karna hai.`;
  }

  if (prompt.includes("step") || prompt.includes("kaise") || prompt.includes("flow")) {
    if (lesson.level === 34 && isReact) {
      return "Flow: 1) useState(0) initial value rakhta hai. 2) Button click par setCount chalta hai. 3) React nayi value count mein deta hai. 4) Component dobara render hota hai, isliye screen par number badal jata hai.";
    }
    if (isThree) {
      return "Flow: 1) Scene banao. 2) Camera set karo. 3) Geometry aur Material se Mesh banao. 4) Mesh ko Scene mein add karo. 5) Renderer scene ko canvas par draw kare; animation ho toh har frame render karo.";
    }
    if (isEnglish) {
      return `Use this four-step speaking practice:\n1. Read this phrase slowly: "${englishPhrase}".\n2. Listen to the model voice.\n3. Repeat it in short chunks, then say the full sentence.\n4. Record yourself and notice one sound to improve.`;
    }
    return `Pehle ${lesson.title} ka example dekho, phir uske inputs aur output identify karo. Uske baad neeche diya task khud likho; browser/terminal mein result check karke ek value badal kar dobara test karo.`;
  }

  if (prompt.includes("example") || prompt.includes("real-life") || prompt.includes("asaan")) {
    if (lesson.level === 34 && isReact) {
      return "useState ko score-counter ki tarah socho: React score ko yaad rakhta hai. setCount score update karta hai aur scoreboard (UI) turant naya number dikhata hai.";
    }
    if (isThree) {
      return "Theatre ka example lo: Scene stage hai, Camera audience ki nazar, Renderer projector, aur Mesh stage par rakha prop/cube hai.";
    }
    if (isEnglish) {
      return `Say this aloud: "${englishPhrase}"\nStart slowly. Pause between the phrases. Then repeat at a natural speed.`;
    }
    return `Simple example: ${lesson.explain} Ise apne project mein ek chhote feature ke roop mein socho.`;
  }

  if (prompt.includes("galti") || prompt.includes("mistake") || prompt.includes("error")) {
    if (lesson.level === 34 && isReact) {
      return "Common galtiyan: state ko direct count++ se badalna, Hook ko if/loop ke andar call karna, ya setter ke bajay sirf local variable update karna. setCount(previous => previous + 1) use karo.";
    }
    if (isThree) {
      return "Common galtiyan: camera ko scene se door/galat angle par rakhna, Mesh ko scene.add() na karna, canvas ka size update na karna, ya animation frame cleanup bhoolna.";
    }
    if (isEnglish) {
      return "Common mistakes: saying every word separately, copying Hindi word order, or stopping because you fear mistakes. Speak in short phrases, stress the important words, and keep going.";
    }
    return `Is topic mein dhyan rakho: ${lesson.explain} Practice ke baad edge cases bhi check karo — empty input, galat type, aur boundary value.`;
  }

  if (prompt.includes("code") || prompt.includes("samjha")) {
    if (isEnglish) {
      return `Today's phrase is: "${englishPhrase}"\nRead it slowly once. Then say it again at a natural speed. Focus on the main verb: ${lesson.title}.`;
    }
    return `Code ko is order mein padho: pehle "${lesson.title}" kis problem ko solve karta hai samjho; phir variables/functions ko upar se neeche follow karo. Core idea: ${lesson.explain}`;
  }

  if (isEnglish) {
    return `Today's topic is ${lesson.title}. Read the example slowly, repeat it in short chunks, and then say the whole sentence aloud: "${englishPhrase}"`;
  }

  return `Main abhi isi lesson ka guided tutor hoon. "${lesson.title}" ka seedha matlab: ${lesson.explain}\n\nAaj ki practice: ${lesson.practice}`;
}

function speechFriendlyText(text: string) {
  return text
    .replace(/useState<number>\(0\)/g, "use state, number type, starting at zero")
    .replace(/useState/g, "use state")
    .replace(/setCount/g, "set count")
    .replace(/TypeScript/g, "Type Script")
    .replace(/Three\.js/g, "Three D")
    .replace(/\bHTML\b/g, "H T M L")
    .replace(/\bCSS\b/g, "C S S")
    .replace(/\bAPI\b/g, "A P I")
    .replace(/\bVS Code\b/g, "Visual Studio Code")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/•/g, ". ")
    .replace(/[→—]/g, ", ")
    .replace(/[{}#<>_`]/g, " ")
    .replace(/\[/g, " ")
    .replace(/\]/g, " ")
    .replace(/\n+/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

const femaleVoiceNames = /female|woman|zira|susan|aria|jenny|jane|samantha|karen|moira|heera|veena|aditi|priya|sonia|hazel|sara|eva|tessa|serena|victoria|joanna|ava/i;

function chooseVoice(voices: SpeechSynthesisVoice[], language: string, preferFemale: boolean) {
  const languageVoices = voices.filter((voice) => voice.lang.toLowerCase() === language.toLowerCase());
  const candidates = languageVoices.length > 0
    ? languageVoices
    : voices.filter((voice) => voice.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase()));
  const sortedCandidates = [...candidates].sort((first, second) => Number(second.localService) - Number(first.localService));
  const femaleVoice = sortedCandidates.find((voice) => femaleVoiceNames.test(voice.name));
  return {
    voice: preferFemale ? femaleVoice ?? sortedCandidates[0] ?? null : sortedCandidates[0] ?? null,
    hasFemaleVoice: Boolean(femaleVoice),
  };
}

export function SpeakEnglishButton({ text }: { text: string }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const updateVoices = () => setVoices(window.speechSynthesis?.getVoices() ?? []);
    updateVoices();
    window.speechSynthesis?.addEventListener("voiceschanged", updateVoices);
    return () => {
      window.speechSynthesis?.cancel();
      window.speechSynthesis?.removeEventListener("voiceschanged", updateVoices);
    };
  }, []);

  function speakPhrase() {
    if (!window.speechSynthesis) {
      setMessage("Speech playback is not available in this browser.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const { voice, hasFemaleVoice } = chooseVoice(voices, "en-IN", true);
    const utterance = new SpeechSynthesisUtterance(text.replace(/\n+/g, ". "));
    utterance.lang = voice?.lang ?? "en-IN";
    utterance.rate = 0.78;
    utterance.pitch = 1;
    if (voice) utterance.voice = voice;
    utterance.onstart = () => {
      setSpeaking(true);
      setMessage(!voice
        ? "English voice installed nahi; browser default voice use hogi."
        : hasFemaleVoice ? "" : "Female English voice nahi mili; available English voice use ho rahi hai.");
    };
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => {
      setSpeaking(false);
      setMessage("Voice playback failed. Check that an English system voice is installed.");
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="english-speak-control">
      <button aria-label={speaking ? "Stop English pronunciation" : "Listen to English pronunciation"} onClick={speakPhrase} type="button">
        {speaking ? "■ Roko" : "🔊 Suno aur repeat karo"}
      </button>
      {message && <small role="status">{message}</small>}
    </div>
  );
}

function AiTutor({ lesson, stage }: AiTutorProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [voiceLanguage, setVoiceLanguage] = useState<"en-IN" | "hi-IN">(
    stage.name.toLowerCase().includes("english") ? "en-IN" : "hi-IN",
  );
  const [voicePreference, setVoicePreference] = useState<"female" | "system">("female");
  const [voiceMessage, setVoiceMessage] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordingTimeoutRef = useRef<number | null>(null);
  const discardRecordingRef = useRef(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => () => {
    if (recordingTimeoutRef.current !== null) window.clearTimeout(recordingTimeoutRef.current);
    discardRecordingRef.current = true;
    mediaRecorderRef.current?.stop();
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    window.speechSynthesis?.cancel();
  }, []);

  useEffect(() => {
    const updateVoices = () => setAvailableVoices(window.speechSynthesis?.getVoices() ?? []);
    updateVoices();
    window.speechSynthesis?.addEventListener("voiceschanged", updateVoices);
    return () => window.speechSynthesis?.removeEventListener("voiceschanged", updateVoices);
  }, []);

  useEffect(() => {
    setQuestion("");
    setAnswer(null);
    setMessages([]);
    setVoiceMessage("");
    setVoiceLanguage(stage.name.toLowerCase().includes("english") ? "en-IN" : "hi-IN");
  }, [lesson.level, stage.name]);

  function closeTutor() {
    setIsOpen(false);
    setIsRecording(false);
    if (recordingTimeoutRef.current !== null) window.clearTimeout(recordingTimeoutRef.current);
    recordingTimeoutRef.current = null;
    discardRecordingRef.current = true;
    mediaRecorderRef.current?.stop();
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    setIsSpeaking(false);
    window.speechSynthesis?.cancel();
  }

  function toBase64(bytes: Uint8Array) {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return window.btoa(binary);
  }

  async function askTutor(value = question, audio?: Blob) {
    const trimmed = value.trim();
    if (!trimmed && !audio) return;
    if (trimmed) setQuestion(trimmed);
    setVoiceMessage("");
    setIsLoading(true);
    try {
      const audioData = audio ? toBase64(new Uint8Array(await audio.arrayBuffer())) : undefined;
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lesson: { title: lesson.title, explain: lesson.explain, practice: lesson.practice },
          stage: { name: stage.name, summary: stage.summary },
          history: messages,
          message: trimmed,
          hint: trimmed ? getGuidedAnswer(trimmed, lesson, stage) : "",
          audio: audioData && audio ? { data: audioData, mimeType: audio.type || "audio/webm" } : undefined,
          language: voiceLanguage,
        }),
        signal: AbortSignal.timeout(35_000),
      });
      const payload: unknown = await response.json();
      if (typeof payload !== "object" || payload === null || !("answer" in payload)
        || typeof payload.answer !== "string") {
        const message = typeof payload === "object" && payload !== null && "error" in payload
          && typeof payload.error === "string" ? payload.error : "Tutor response invalid hai.";
        throw new Error(message);
      }
      if (!response.ok) throw new Error(payload.answer);
      const learnerMessage = trimmed || "Please listen to my spoken English and help me practise.";
      const reply = payload.answer;
      setMessages((previous) => [
        ...previous,
        { role: "user", text: learnerMessage },
        { role: "model", text: reply },
      ]);
      setAnswer(reply);
      setQuestion("");
      if (audio) speakText(reply);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Jarvis se jawab nahi mil saka.";
      // Guide user if Gemini API key is missing
      if (errorMsg.includes("503") || errorMsg.includes("GEMINI_API_KEY")) {
        setVoiceMessage(
          "Gemini API key configure nahi hai. .env.local mein GEMINI_API_KEY set karke app restart karein."
        );
      } else {
        setVoiceMessage(errorMsg);
      }
    } finally {
      setIsLoading(false);
    }
  }

  function askWithText(value = question) {
    void askTutor(value);
  }

  function listenToQuestion() {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setVoiceMessage("Is browser mein microphone recording available nahi hai. Mobile browser update karke ya text se try karein.");
      return;
    }

    void navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      mediaStreamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      discardRecordingRef.current = false;
      mediaRecorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onerror = () => {
        setVoiceMessage("Microphone recording mein problem aayi. Dobara try karein.");
        setIsRecording(false);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
        if (recordingTimeoutRef.current !== null) window.clearTimeout(recordingTimeoutRef.current);
        recordingTimeoutRef.current = null;
        setIsRecording(false);
        if (discardRecordingRef.current) return;
        const recording = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (recording.size > 0) void askTutor("", recording);
        else setVoiceMessage("Koi awaaz record nahi hui. Dobara bolkar try karein.");
      };
      recorder.start();
      setVoiceMessage(`Jarvis sun raha hai. ${voiceLanguage === "en-IN" ? "English" : "Hindi"} mein bolkar Stop dabayein.`);
      setIsRecording(true);
      recordingTimeoutRef.current = window.setTimeout(() => {
        if (recorder.state === "recording") recorder.stop();
      }, 45_000);
    }).catch((error: unknown) => {
      console.error("Microphone permission failed.", error);
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
      setVoiceMessage("Microphone permission nahi mili. Browser settings mein mic allow karke phir try karein.");
      setIsRecording(false);
    });
  }

  function speakText(text: string) {
    if (!window.speechSynthesis) {
      setVoiceMessage(
        "Is browser mein speech playback available nahi hai. Text mein jawab padh lein ya Chrome/Edge browser try karein."
      );
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechFriendlyText(text));
    const { voice, hasFemaleVoice } = chooseVoice(availableVoices, voiceLanguage, voicePreference === "female");
    utterance.lang = voice?.lang ?? voiceLanguage;
    utterance.rate = 0.88;
    utterance.pitch = 1;
    if (voice) utterance.voice = voice;
    utterance.onstart = () => {
      setIsSpeaking(true);
      setVoiceMessage(!voice
        ? "Is language ki voice nahi mili; browser default voice use hogi."
        : voicePreference === "female" && !hasFemaleVoice
          ? `Female ${voiceLanguage === "en-IN" ? "English" : "Hindi"} voice install nahi hai; available system voice use ho rahi hai.`
          : "");
    };
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (event) => {
      setIsSpeaking(false);
      setVoiceMessage(`Voice playback nahi ho paya (${event.error}). Dusri voice try karo ya text padhein.`);
    };
    window.speechSynthesis.speak(utterance);
  }

  function readAnswerAloud() {
    if (answer) speakText(answer);
  }

  function stopSpeaking() {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }

  return (
    <div className={`jarvis-widget ${isOpen ? "is-open" : ""}`}>
      {isOpen && (
        <section className="ai-tutor rounded-xl shadow-2xl" aria-labelledby="ai-tutor-heading">
          <header className="ai-tutor-header">
            <span className="ai-tutor-mark">✦</span>
            <div><h3 id="ai-tutor-heading">Jarvis · AI Mentor</h3><span>Abhi seekh rahe ho: Level {lesson.level} — {lesson.title}</span></div>
            <button aria-label="Close Jarvis" className="jarvis-close" onClick={closeTutor} type="button">×</button>
          </header>
          <p className="jarvis-intro">Jarvis se English mein baat karo. Woh jawab dega, tumhari baat samjhega aur ek chhota correction dega.</p>
          <div className="tutor-quick-questions">
            {quickQuestions.map((prompt) => (
              <button disabled={isLoading} key={prompt} onClick={() => askWithText(prompt)} type="button">{prompt}</button>
            ))}
          </div>
          <div className="jarvis-voice-settings">
            <label>Jarvis voice
              <select onChange={(event) => setVoicePreference(event.target.value === "system" ? "system" : "female")} value={voicePreference}>
                <option value="female">Female</option>
                <option value="system">System default</option>
              </select>
            </label>
            <label>Bolne ki bhasha
              <select onChange={(event) => setVoiceLanguage(event.target.value === "hi-IN" ? "hi-IN" : "en-IN")} value={voiceLanguage}>
                <option value="en-IN">English (India)</option>
                <option value="hi-IN">Hindi (India)</option>
              </select>
            </label>
            {isSpeaking && <button onClick={stopSpeaking} type="button">■ Roko</button>}
          </div>
          <form className="tutor-question-form" onSubmit={(event) => { event.preventDefault(); askWithText(); }}>
            <label className="sr-only" htmlFor="tutor-question">Jarvis se sawaal poochho</label>
            <input
              id="tutor-question"
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Poochho: ye kaise kaam karta hai?"
              value={question}
            />
            <button disabled={!question.trim() || isLoading} type="submit">{isLoading ? "Soch raha hai..." : "Poochho"} <span>→</span></button>
          </form>
          <button aria-pressed={isRecording} className={`voice-question ${isRecording ? "listening" : ""}`} disabled={isLoading} onClick={listenToQuestion} type="button">
            <span>{isRecording ? "●" : "◉"}</span>{isRecording ? "Bolna khatam ho to yahan dabao" : "🎙 English mein bolo · max 45 sec"}
          </button>
          {isLoading && <p className="voice-message" role="status">Jarvis tumhari baat sun kar jawab bana raha hai...</p>}
          {voiceMessage && <p className="voice-message" role="status">{voiceMessage}</p>}
          {messages.length > 0 && (
            <div className="tutor-answer" role="status">
              <div><span>ENGLISH CONVERSATION</span>{answer && <button aria-label="Answer suno" onClick={readAnswerAloud} type="button">🔊 Suno</button>}</div>
              <div className="tutor-message-list">
                {messages.map((message, index) => (
                  <p className={`tutor-message ${message.role === "model" ? "tutor-message-ai" : "tutor-message-user"}`} key={`${index}-${message.role}`}>
                    <strong>{message.role === "model" ? "Jarvis" : "You"}</strong>{message.text}
                  </p>
                ))}
              </div>
            </div>
          )}
          <p className="tutor-disclaimer">Voice chat ke liye microphone permission aur internet chahiye. Jarvis ki awaaz device ke English voice par depend karti hai.</p>
        </section>
      )}
      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Jarvis AI mentor" : "Open Jarvis AI mentor"}
        className="jarvis-launcher flex items-center gap-2 rounded-full shadow-lg transition-transform hover:scale-105"
        onClick={() => {
          if (isOpen) closeTutor();
          else setIsOpen(true);
        }}
        type="button"
      >
        <span>✦</span><strong>{isOpen ? "Band karo" : "Jarvis se poochho"}</strong>
      </button>
    </div>
  );
}

export default AiTutor;
