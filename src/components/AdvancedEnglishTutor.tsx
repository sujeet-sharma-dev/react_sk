"use client";

import { useEffect, useRef, useState } from "react";
import type { CurriculumLesson, CurriculumStage } from "@/src/lib/curriculum";
import { getEnglishSpeakingPhrase } from "@/src/lib/englishCurriculum";

type TutorMessage = { role: "user" | "model"; text: string };

type AdvancedEnglishTutorProps = {
  lesson: CurriculumLesson;
  stage: CurriculumStage;
};

const englishQuickPrompts = [
  "Ek sentence mein bolo",
  "Real-life example do",
  "Pronunciation sahi karo",
  "Conversation shuru karo",
];

const englishSpeakingTips = [
  "Slowly bolo, har word ko clear high karo.",
  "Main verb par thoda zyada stress do.",
  "Sentence ke end mein thoda pause lo.",
  "Apni recording suno aur compare karo model voice se.",
];

function getEnglishGuidedAnswer(
  question: string,
  lesson: CurriculumLesson,
): string {
  const prompt = question.toLowerCase();
  const englishPhrase = getEnglishSpeakingPhrase(lesson);

  if (prompt.includes("sentence") || prompt.includes("ek sentence")) {
    return `Say this sentence aloud:\n\n"${englishPhrase}"\n\nBreak it down word by word, then say it at natural speed. Focus on the main verb: ${lesson.title}.`;
  }

  if (prompt.includes("example") || prompt.includes("real-life")) {
    return `Real-life situation where you can use this:\n\n"${englishPhrase}"\n\nImagine you are talking to a friend or colleague. Say it confidently, don't worry about small mistakes—just keep speaking.`;
  }

  if (prompt.includes("pronunciation") || prompt.includes("sahi")) {
    return `Pronunciation tips for this phrase:\n\n${englishPhrase}\n\n1. Say it very slowly first.\n2. Break into small chunks.\n3. Say it again at normal speed.\n4. Record yourself and compare with a native speaker.\n\nCommon focus word: ${lesson.title.split(" ")[0]}.`;
  }

  if (prompt.includes("conversation") || prompt.includes("shuru")) {
    return `Let's start a simple English conversation.\n\nYou: "${englishPhrase}"\nGemini: Great! Can you tell me more about that?\n\nYour turn: Reply to Gemini in one or two English sentences.`;
  }

  return `Today's English speaking focus: "${lesson.title}"\n\nPhrase to practice:\n"${englishPhrase}"\n\n${lesson.explain}\n\nPractice task: ${lesson.practice}`;
}

function englishSpeechFriendlyText(text: string) {
  return text
    .replace(/\n+/g, ". ")
    .replace(/[{}#<>_`]/g, " ")
    .replace(/•/g, ". ")
    .replace(/[→—]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

function ensureVoicesLoaded(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      resolve([]);
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    const onVoicesChanged = () => {
      window.speechSynthesis?.removeEventListener("voiceschanged", onVoicesChanged);
      resolve(window.speechSynthesis?.getVoices() ?? []);
    };
    window.speechSynthesis?.addEventListener("voiceschanged", onVoicesChanged);
    setTimeout(() => {
      window.speechSynthesis?.removeEventListener("voiceschanged", onVoicesChanged);
      resolve(window.speechSynthesis?.getVoices() ?? []);
    }, 1000);
  });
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

async function speakWithBestVoice(text: string, language: string, preferFemale: boolean): Promise<void> {
  if (!window.speechSynthesis) {
    throw new Error("Speech synthesis not supported");
  }
  
  const voices = await ensureVoicesLoaded();
  const { voice } = chooseVoice(voices, language, preferFemale);
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice?.lang ?? language;
  utterance.rate = language.startsWith("en") ? 0.85 : 0.9;
  utterance.pitch = 1;
  utterance.volume = 1;
  
  if (voice) utterance.voice = voice;
  
  return new Promise((resolve, reject) => {
    utterance.onend = () => resolve();
    utterance.onerror = (event) => reject(new Error(event.error));
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  });
}

export function AdvancedEnglishTutor({ lesson, stage }: AdvancedEnglishTutorProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [voiceMessage, setVoiceMessage] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordingTimeoutRef = useRef<number | null>(null);
  const discardRecordingRef = useRef(false);

  useEffect(() => () => {
    if (recordingTimeoutRef.current !== null) window.clearTimeout(recordingTimeoutRef.current);
    discardRecordingRef.current = true;
    mediaRecorderRef.current?.stop();
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    window.speechSynthesis?.cancel();
  }, []);

  useEffect(() => {
    setQuestion("");
    setAnswer(null);
    setMessages([]);
    setVoiceMessage("");
  }, [lesson.level]);

  function closeTutor() {
    setIsOpen(false);
    setIsRecording(false);
    if (recordingTimeoutRef.current !== null) window.clearTimeout(recordingTimeoutRef.current);
    recordingTimeoutRef.current = null;
    discardRecordingRef.current = true;
    mediaRecorderRef.current?.stop();
    mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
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
          hint: trimmed ? getEnglishGuidedAnswer(trimmed, lesson) : "",
          audio: audioData && audio ? { data: audioData, mimeType: audio.type || "audio/webm" } : undefined,
          language: "en-IN",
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
      const errorMsg = error instanceof Error ? error.message : "Gemini se jawab nahi mil saka.";
      setVoiceMessage(errorMsg);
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
      setVoiceMessage("Is browser mein microphone recording available nahi hai. Text se try karein.");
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
      setVoiceMessage("Gemini sun raha hai. English mein bolkar Stop dabayein.");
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
      setVoiceMessage("Is browser mein speech playback available nahi hai. Text padh lein ya Chrome/Edge try karein.");
      return;
    }
    
    speakWithBestVoice(englishSpeechFriendlyText(text), "en-IN", true)
      .catch((error) => {
        setVoiceMessage(`Voice playback nahi ho paya (${error.message}). Dusri voice try karo ya text padhein.`);
      });
  }

  function readAnswerAloud() {
    if (answer) speakText(answer);
  }

  return (
    <div className="advanced-english-tutor">
      {isOpen && (
        <section className="advanced-english-panel" aria-labelledby="advanced-english-heading">
          <header className="advanced-english-header">
            <span className="advanced-english-mark">🇬🇧</span>
            <div>
              <h3 id="advanced-english-heading">Gemini · English Speaking Tutor</h3>
              <span>Level {lesson.level} — {lesson.title}</span>
            </div>
            <button aria-label="Close English tutor" className="advanced-english-close" onClick={closeTutor} type="button">×</button>
          </header>

          <div className="advanced-english-phrase-card">
            <div className="phrase-label">Phrase of the Level</div>
            <div className="phrase-text">"{getEnglishSpeakingPhrase(lesson)}"</div>
            <div className="phrase-translation">{lesson.explain}</div>
            <button className="phrase-speak-button" onClick={() => speakText(getEnglishSpeakingPhrase(lesson))} type="button">🔊 Suno aur repeat karo</button>
          </div>

          <div className="advanced-english-quick-prompts">
            {englishQuickPrompts.map((prompt) => (
              <button disabled={isLoading} key={prompt} onClick={() => askWithText(prompt)} type="button">{prompt}</button>
            ))}
          </div>

          <div className="advanced-english-speaking-tips">
            <span>💡 Speaking Tip</span>
            <p>{englishSpeakingTips[lesson.level % englishSpeakingTips.length]}</p>
          </div>

          <form className="advanced-english-question-form" onSubmit={(event) => { event.preventDefault(); askWithText(); }}>
            <label className="sr-only" htmlFor="advanced-english-question">Gemini se sawaal poochho</label>
            <input
              id="advanced-english-question"
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Poochho: ye kaise bolte hain?"
              value={question}
            />
            <button disabled={!question.trim() || isLoading} type="submit">{isLoading ? "Soch raha hai..." : "Poochho"} <span>→</span></button>
          </form>

          <button aria-pressed={isRecording} className={`advanced-english-voice ${isRecording ? "listening" : ""}`} disabled={isLoading} onClick={listenToQuestion} type="button">
            <span>{isRecording ? "●" : "◉"}</span>{isRecording ? "Bolna khatam ho to yahan dabao" : "🎙 English bolo · max 45 sec"}
          </button>

          {isLoading && <p className="advanced-english-voice-message" role="status">Gemini tumhari English sun raha hai...</p>}
          {voiceMessage && <p className="advanced-english-voice-message" role="status">{voiceMessage}</p>}

          {messages.length > 0 && (
            <div className="advanced-english-conversation" role="status">
              <div><span>ENGLISH CONVERSATION</span>{answer && <button aria-label="Answer suno" onClick={readAnswerAloud} type="button">🔊 Suno</button>}</div>
              <div className="advanced-english-message-list">
                {messages.map((message, index) => (
                  <p className={`advanced-english-message ${message.role === "model" ? "advanced-english-message-ai" : "advanced-english-message-user"}`} key={`${index}-${message.role}`}>
                    <strong>{message.role === "model" ? "Gemini" : "You"}</strong>{message.text}
                  </p>
                ))}
              </div>
            </div>
          )}

          <p className="advanced-english-disclaimer">English speaking practice ke liye microphone aur internet chahiye. Gemini ki awaaz device ke English voice par depend karti hai.</p>
        </section>
      )}

      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close English tutor" : "Open English speaking tutor"}
        className="advanced-english-launcher flex items-center gap-2 rounded-full shadow-lg transition-transform hover:scale-105"
        onClick={() => {
          if (isOpen) closeTutor();
          else setIsOpen(true);
        }}
        type="button"
      >
        <span>🇬🇧</span><strong>{isOpen ? "Band karo" : "English speaking practice"}</strong>
      </button>
    </div>
  );
}

export default AdvancedEnglishTutor;