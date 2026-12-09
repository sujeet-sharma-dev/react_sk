"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import EnglishCourse from "./EnglishCourse";
import CodeBlock from "./CodeBlock";
import Roadmap from "./Roadmap";
import ThreeLesson, { ThreeScene } from "./ThreeLesson";
import { frameworkUpdates } from "@/src/lib/curriculum";
import { codeLanguage, isOverviewTrack, trackLessons, tracks, type TrackId } from "@/src/lib/tracks";

type LessonTab = "concept" | "practice";
type AuthUser = { name: string; phone: string };

function isAuthUserPayload(payload: unknown): payload is { user: AuthUser } {
  if (typeof payload !== "object" || payload === null || !("user" in payload)) return false;
  const user = payload.user;
  if (typeof user !== "object" || user === null || !("name" in user) || !("phone" in user)) return false;
  return typeof user.name === "string" && typeof user.phone === "string";
}

function getAuthMessage(payload: unknown, fallback: string): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof payload.message === "string"
  ) {
    return payload.message;
  }
  return fallback;
}

async function readAuthResponse(response: Response): Promise<unknown> {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Auth server response invalid hai. Server chalu hai aur .env set hai, ye check karein.");
  }
  if (!response.ok) throw new Error(getAuthMessage(payload, "Login request failed."));
  return payload;
}

const frameworkUpdateStorageKey = "codesathi:seen-framework-updates";
const learnerProfileName = "Mr Sujit Sharma";
const authEnabled = process.env.NEXT_PUBLIC_AUTH_ENABLED !== "false";

function App({ initialTrack = "journey" }: { initialTrack?: TrackId }) {
  const router = useRouter();
  const [activeTrack, setActiveTrack] = useState<TrackId>(initialTrack);
  const [lessonTab, setLessonTab] = useState<LessonTab>("concept");
  const [counter, setCounter] = useState<number>(0);
  const [learnerName, setLearnerName] = useState<string>("Aarav");
  const [search, setSearch] = useState("");
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [seenFrameworkUpdateIds, setSeenFrameworkUpdateIds] = useState<string[]>([]);
  const [notificationStorageError, setNotificationStorageError] = useState(false);
  const notificationActionsRef = useRef<HTMLDivElement | null>(null);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authPhone, setAuthPhone] = useState("");
  const [authOtp, setAuthOtp] = useState("");
  const [authOtpSent, setAuthOtpSent] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");

  useEffect(() => {
    setActiveTrack(initialTrack);
  }, [initialTrack]);

  useEffect(() => {
    setCurrentTime(new Date());
    const intervalId = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!authEnabled) {
      setAuthChecking(false);
      return;
    }

    let active = true;
    async function restoreSession() {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "include",
          signal: AbortSignal.timeout(5000),
        });
        if (response.status === 401) return;
        const payload = await readAuthResponse(response);
        if (!isAuthUserPayload(payload)) throw new Error("Login server returned invalid account data.");
        if (active) setAuthUser(payload.user);
      } catch (error) {
        console.error("Could not restore the login session.", error);
        if (active) {
          setAuthError(
            error instanceof Error
              ? `Login service abhi available nahi hai: ${error.message}`
              : "Login service abhi available nahi hai.",
          );
        }
      } finally {
        if (active) setAuthChecking(false);
      }
    }
    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const savedUpdates = window.localStorage.getItem(frameworkUpdateStorageKey);
      if (savedUpdates === null) return;
      const parsedUpdates: unknown = JSON.parse(savedUpdates);
      if (!Array.isArray(parsedUpdates) || !parsedUpdates.every((id: unknown): id is string => typeof id === "string")) {
        throw new TypeError("Saved framework notifications must be an array of IDs.");
      }
      setSeenFrameworkUpdateIds(parsedUpdates);
    } catch (error) {
      console.error("Could not load saved framework notifications.", error);
      setNotificationStorageError(true);
    }
  }, []);

  useEffect(() => {
    if (!notificationsOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && notificationActionsRef.current?.contains(event.target)) return;
      dismissNotifications();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissNotifications();
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [notificationsOpen]);

  useEffect(() => {
    if (!authDialogOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAuthDialog();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [authDialogOpen]);

  const clockText = currentTime ? new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(currentTime) : "--:--";
  const unreadFrameworkUpdates = frameworkUpdates.filter(
    (update) => !seenFrameworkUpdateIds.includes(update.id),
  );
  const displayName = authUser?.name ?? learnerProfileName;

  const visibleTracks = tracks.filter((track) =>
    `${track.name} ${track.detail}`.toLowerCase().includes(search.toLowerCase()),
  );
  const isReactLesson = activeTrack === "react";
  const selectedTrack = tracks.find((track) => track.id === activeTrack) ?? tracks[0];

  function selectTrack(trackId: TrackId) {
    setActiveTrack(trackId);
    setLessonTab("concept");
    setQuizAnswer(null);
    router.push(`/courses/${trackId}`);
  }

  async function requestOtp() {
    setAuthBusy(true);
    setAuthError("");
    setAuthMessage("");
    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ phone: authPhone }),
        signal: AbortSignal.timeout(15_000),
      });
      const payload = await readAuthResponse(response);
      setAuthOtpSent(true);
      setAuthMessage(getAuthMessage(payload, "OTP bhej diya gaya hai."));
    } catch (error) {
      console.error("Could not request a login OTP.", error);
      setAuthError(error instanceof Error ? error.message : "OTP request nahi ho saki.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function verifyOtp() {
    setAuthBusy(true);
    setAuthError("");
    setAuthMessage("");
    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ phone: authPhone, otp: authOtp }),
        signal: AbortSignal.timeout(15_000),
      });
      const payload = await readAuthResponse(response);
      if (!isAuthUserPayload(payload)) throw new Error("Login server returned invalid account data.");
      setAuthUser(payload.user);
      closeAuthDialog();
    } catch (error) {
      console.error("Could not verify the login OTP.", error);
      setAuthError(error instanceof Error ? error.message : "OTP verify nahi ho saka.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function logout() {
    setAuthBusy(true);
    setAuthError("");
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        signal: AbortSignal.timeout(10_000),
      });
      await readAuthResponse(response);
      setAuthUser(null);
      setAuthPhone("");
      setAuthOtp("");
      setAuthOtpSent(false);
    } catch (error) {
      console.error("Could not log out.", error);
      setAuthError(error instanceof Error ? error.message : "Logout nahi ho saka.");
      setAuthDialogOpen(true);
    } finally {
      setAuthBusy(false);
    }
  }

  function closeAuthDialog() {
    setAuthDialogOpen(false);
    setAuthPhone("");
    setAuthOtp("");
    setAuthOtpSent(false);
    setAuthError("");
    setAuthMessage("");
  }

  function markFrameworkUpdatesRead() {
    const updatedSeenIds = [...new Set([
      ...seenFrameworkUpdateIds,
      ...frameworkUpdates.map((update) => update.id),
    ])];
    setSeenFrameworkUpdateIds(updatedSeenIds);
    try {
      window.localStorage.setItem(frameworkUpdateStorageKey, JSON.stringify(updatedSeenIds));
      setNotificationStorageError(false);
    } catch (error) {
      console.error("Could not save framework notification read state.", error);
      setNotificationStorageError(true);
    }
  }

  function dismissNotifications() {
    markFrameworkUpdatesRead();
    setNotificationsOpen(false);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/courses/journey" aria-label="CodeSathi home" onClick={(event) => { event.preventDefault(); selectTrack("journey"); }}>
          <span className="brand-mark"><span /><span /><span /><span /></span>
          <span>code<span className="brand-light">sathi</span></span>
        </a>

        <div className="sidebar-label">SEEKHNA JAARI RAKHO</div>
        <label className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Course khojo..." aria-label="Course khojo" />
          <kbd>⌘ K</kbd>
        </label>

        <div className="sidebar-label track-label">TUMHARE LEARNING PATHS</div>
        <nav className="track-list" aria-label="Learning paths">
          {visibleTracks.map((track) => (
            <button
              className={`track-link ${activeTrack === track.id ? "active" : ""}`}
              key={track.id}
              onClick={() => selectTrack(track.id)}
              type="button"
            >
              <span className={`track-mark mark-${track.id}`}>{track.mark}</span>
              <span className="track-copy">
                <span className="track-name">{track.name}</span>
                <span className="track-detail">{track.detail}</span>
              </span>
              {activeTrack === track.id && <span className="active-dot" aria-label="Selected" />}
            </button>
          ))}
          {visibleTracks.length === 0 && <p className="no-results">Koi course nahi mila.</p>}
        </nav>

        <div className="sidebar-bottom">
          <div className="streak-card">
            <span className="streak-icon">✦</span>
            <div><strong>3 din ki streak!</strong><span>Roz thoda, roz aage.</span></div>
            <span className="streak-count">03</span>
          </div>
          <button type="button" className="profile-button">
            <span className="avatar">{displayName.charAt(0)}</span>
            <span className="profile-copy"><strong>{displayName}</strong><small>Creator</small></span>
            <span className="profile-more">···</span>
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs"><span>Learning paths</span><span className="crumb-slash">/</span><strong>{selectedTrack.name}</strong></div>
          <div className="topbar-actions" ref={notificationActionsRef}>
            <time aria-label="Live date and time" className="topbar-date" dateTime={currentTime?.toISOString()}>{clockText}</time>
            <div aria-label={`Profile: ${displayName}`} className="header-user">
              <span aria-hidden="true" className="header-user-avatar">{displayName.charAt(0)}</span>
              <span className="header-user-name">{displayName}</span>
            </div>
            {authEnabled && (
              <button
                className="header-auth-button"
                disabled={authChecking || authBusy}
                onClick={() => {
                  if (authUser) {
                    void logout();
                  } else {
                    setAuthError("");
                    setAuthMessage("");
                    setAuthDialogOpen(true);
                  }
                }}
                type="button"
              >
                {authChecking ? "..." : authUser ? "Logout" : "Login"}
              </button>
            )}
            <button
              aria-controls="notifications-panel"
              aria-expanded={notificationsOpen}
              aria-haspopup="dialog"
              aria-label={notificationsOpen
                ? "Close notifications"
                : unreadFrameworkUpdates.length > 0
                  ? `Notifications, ${unreadFrameworkUpdates.length} unread framework updates`
                  : "Notifications"}
              className="icon-button"
              onClick={() => notificationsOpen ? dismissNotifications() : setNotificationsOpen(true)}
              type="button"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg>
              {unreadFrameworkUpdates.length > 0 && <i aria-hidden="true" className="notification-dot" />}
            </button>
            <div
              aria-labelledby="notifications-heading"
              className="notification-popover"
              hidden={!notificationsOpen}
              id="notifications-panel"
              role="dialog"
            >
              <div className="notification-popover-header">
                <strong id="notifications-heading">Notifications</strong>
                <button aria-label="Dismiss notifications panel" onClick={dismissNotifications} type="button">×</button>
              </div>
              {unreadFrameworkUpdates.length > 0 ? (
                <div aria-live="polite" className="notification-update-list">
                  {unreadFrameworkUpdates.map((update) => (
                    <article className="notification-update" key={update.id}>
                      <div className="notification-update-meta"><span>NAYA</span><small>LEVEL {update.firstLevel}–{update.lastLevel}</small></div>
                      <strong>{update.title}</strong>
                      <p>{update.summary}</p>
                    </article>
                  ))}
                  <button className="notification-read-button" onClick={markFrameworkUpdatesRead} type="button">Sab padh liya</button>
                </div>
              ) : (
                <p aria-live="polite">Sab framework updates padh liye hain.</p>
              )}
              {notificationStorageError && (
                <p className="notification-storage-error" role="alert">Read status device par save nahi ho saka; refresh ke baad ye updates phir dikh sakte hain.</p>
              )}
            </div>
          </div>
        </header>

        {authDialogOpen && (
          <div
            className="auth-modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeAuthDialog();
            }}
          >
            <section aria-labelledby="auth-dialog-title" aria-modal="true" className="auth-modal" role="dialog">
              <div className="auth-modal-heading">
                <div><span className="section-kicker">CODESATHI ACCOUNT</span><h2 id="auth-dialog-title">Mobile se login</h2></div>
                <button aria-label="Login band karo" className="auth-modal-close" onClick={closeAuthDialog} type="button">×</button>
              </div>
              <p className="auth-modal-copy">MSG91 OTP se apne configured mobile number par sign in karein. Login session SQLite mein save hota hai.</p>
              {authOtpSent ? (
                <form
                  className="auth-form"
                  onSubmit={(event: FormEvent<HTMLFormElement>) => {
                    event.preventDefault();
                    void verifyOtp();
                  }}
                >
                  <label htmlFor="auth-otp">SMS mein aaya OTP</label>
                  <input
                    autoComplete="one-time-code"
                    autoFocus
                    id="auth-otp"
                    inputMode="numeric"
                    maxLength={9}
                    onChange={(event) => setAuthOtp(event.target.value.replace(/\D/g, ""))}
                    pattern="[0-9]{4,9}"
                    required
                    value={authOtp}
                  />
                  <div className="auth-form-actions">
                    <button className="auth-secondary-button" onClick={() => { setAuthOtpSent(false); setAuthOtp(""); setAuthMessage(""); }} type="button">Number badlo</button>
                    <button className="auth-submit-button" disabled={authBusy || authOtp.length < 4} type="submit">{authBusy ? "Verify ho raha hai..." : "OTP verify karo"}</button>
                  </div>
                </form>
              ) : (
                <form
                  className="auth-form"
                  onSubmit={(event: FormEvent<HTMLFormElement>) => {
                    event.preventDefault();
                    void requestOtp();
                  }}
                >
                  <label htmlFor="auth-phone">Mobile number</label>
                  <input
                    autoComplete="tel"
                    autoFocus
                    id="auth-phone"
                    inputMode="tel"
                    onChange={(event) => setAuthPhone(event.target.value)}
                    placeholder="98765 43210"
                    required
                    type="tel"
                    value={authPhone}
                  />
                  <button className="auth-submit-button" disabled={authBusy} type="submit">{authBusy ? "OTP bheja ja raha hai..." : "OTP bhejo"}</button>
                </form>
              )}
              {authMessage && <p aria-live="polite" className="auth-message">{authMessage}</p>}
              {authError && <p aria-live="assertive" className="auth-error" role="alert">{authError}</p>}
              <p className="auth-modal-footnote">OTP aur MSG91 credentials server par hi rehte hain. Session HttpOnly cookie se manage hota hai.</p>
            </section>
          </div>
        )}

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> TUMHARA LEARNING SPACE</div>
              <h1>{isReactLesson ? "Aaj kuch naya seekhte hain." : selectedTrack.name + " ka safar"}</h1>
              <p>{isReactLesson ? "Chhote steps lo. Strong developer bano." : selectedTrack.detail + " — ek concept ek waqt par."}</p>
            </div>
            <div className="weekly-progress">
              <div className="weekly-progress-top"><span>WEEKLY GOAL</span><strong>3 <small>/ 5 din</small></strong></div>
              <div className="week-dots" aria-label="3 of 5 day weekly goal"><i className="done" /><i className="done" /><i className="done" /><i /><i /></div>
            </div>
          </section>

          <section className="course-progress">
            <div className="course-icon">{selectedTrack.mark}</div>
            <div className="course-progress-copy"><div><strong>{selectedTrack.name}</strong><span>{selectedTrack.lessons} lessons · Beginner friendly</span></div><div className="progress-track"><span style={{ width: `${selectedTrack.progress + (completed && isReactLesson ? 6 : 0)}%` }} /></div></div>
            <div className="progress-percent"><strong>{selectedTrack.progress + (completed && isReactLesson ? 6 : 0)}%</strong><span>complete</span></div>
            <div className="course-progress-divider" />
            <div className="course-next"><span className="next-icon">↗</span><div><span>NEXT UP</span><strong>{isReactLesson ? "React Hooks" : selectedTrack.name}</strong></div></div>
          </section>

          {activeTrack === "journey" && <Roadmap />}
          {activeTrack === "english" && <EnglishCourse />}

          {isReactLesson ? (
            <div className="lesson-layout">
              <article className="lesson-column">
                <div className="lesson-heading">
                  <div className="lesson-meta"><span className="lesson-number">LESSON 04</span><span className="meta-separator">·</span><span>8 min read</span><span className="level-pill">BEGINNER</span></div>
                  <h2>React Hook: <span>useState</span> kya hota hai?</h2>
                  <p>Apne component ko “yaad rakhna” sikhao — bina page reload kiye.</p>
                </div>

                <div className="lesson-tabs" role="tablist" aria-label="Lesson sections">
                  <button className={lessonTab === "concept" ? "selected" : ""} onClick={() => setLessonTab("concept")} role="tab" aria-selected={lessonTab === "concept"} type="button"><span>01</span> Samjho</button>
                  <button className={lessonTab === "practice" ? "selected" : ""} onClick={() => setLessonTab("practice")} role="tab" aria-selected={lessonTab === "practice"} type="button"><span>02</span> Khud try karo</button>
                </div>

                {lessonTab === "concept" ? (
                  <div className="lesson-body">
                    <div className="concept-card">
                      <div className="concept-icon">?</div>
                      <div><h3>Hook ka simple matlab</h3><p>Hook React ka special function hai jo function component ko React ki capabilities se “hook” karta hai — jaise state ya side effects. <strong>useState</strong> state yaani badalne wali value ko component mein yaad rakhta hai.</p></div>
                    </div>

                    <div className="example-heading"><div><span className="section-kicker">LIVE EXAMPLE</span><h3>Counter ko chala ke dekho</h3></div><span className="live-badge"><i /> LIVE</span></div>
                    <div className="demo-card">
                      <div className="demo-topline"><span>COUNTER DEMO</span><span className="demo-file">Counter.tsx</span></div>
                      <div className="counter-demo">
                        <button className="counter-control" onClick={() => setCounter((currentCount) => currentCount - 1)} aria-label="Count kam karo" type="button">−</button>
                        <div className="counter-value"><strong>{counter}</strong><span>button clicks</span></div>
                        <button className="counter-control plus" onClick={() => setCounter((currentCount) => currentCount + 1)} aria-label="Count badhao" type="button">+</button>
                      </div>
                      <div className="demo-footer"><span>Value badli? React ne screen khud update ki.</span><button onClick={() => setCounter(0)} type="button">Reset ↺</button></div>
                    </div>

                    <div className="code-heading"><h3>TypeScript mein code aisa dikhta hai</h3><span>TSX</span></div>
                    <CodeBlock className="code-block"><span className="code-purple">import</span> {"{ useState }"} <span className="code-purple">from</span> <span className="code-green">"react"</span>;{"\n\n"}<span className="code-purple">function</span> <span className="code-blue">Counter</span>() {"{"}{"\n"}  <span className="code-purple">const</span> [count, setCount] = <span className="code-yellow">useState</span>&lt;<span className="code-orange">number</span>&gt;(<span className="code-orange">0</span>);{"\n\n"}  <span className="code-purple">return</span> ({"\n"}    &lt;button onClick={"{"}() =&gt;{"\n"}      <span className="code-yellow">setCount</span>((previous) =&gt; previous + <span className="code-orange">1</span>){"\n"}    {"}"}&gt;{"{"}count{"}"}&lt;/button&gt;{"\n"}  );{"\n"}{"}"}</CodeBlock>

                    <div className="tip-callout"><span className="tip-icon">✳</span><p><strong>Yaad rakhne ka shortcut</strong><br />State ko direct change mat karo. Hamesha setter <code>setCount</code> use karo — tabhi React ko pata chalega ki UI update karni hai.</p></div>
                  </div>
                ) : (
                  <div className="practice-panel">
                    <div className="practice-intro"><span className="practice-icon">✎</span><div><span className="section-kicker">CHALO PRACTICE KAREIN</span><h3>Ek chhota sa sawaal</h3><p>React Hook ko component mein kahan call karna chahiye?</p></div></div>
                    <div className="quiz-options">
                      {["Component ke top level par", "if statement ke andar", "Loop ke andar"].map((answer, index) => {
                        const selected = quizAnswer === index;
                        const correct = index === 0;
                        return <button className={`quiz-option ${selected ? (correct ? "correct" : "incorrect") : ""}`} key={answer} onClick={() => setQuizAnswer(index)} type="button"><span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{answer}</span><span className="option-radio">{selected && (correct ? "✓" : "×")}</span></button>;
                      })}
                    </div>
                    {quizAnswer !== null && <div className={`quiz-feedback ${quizAnswer === 0 ? "right" : "wrong"}`}>{quizAnswer === 0 ? "Bilkul sahi! Hooks ko component ke top level par call karte hain." : "Thoda aur socho — Hook ko if ya loop ke andar call nahi karte."}</div>}
                    <div className="name-demo"><div className="name-demo-copy"><span className="section-kicker">BONUS · STRING STATE</span><h3>Apna naam badal ke dekho</h3><p>useState sirf numbers ke liye nahi — text ke liye bhi use hota hai.</p></div><label className="name-input"><span>Naam</span><input value={learnerName} onChange={(event) => setLearnerName(event.target.value)} aria-label="Apna naam likho" /></label><div className="greeting-preview">Namaste, <strong>{learnerName || "dost"}</strong>! 👋</div></div>
                  </div>
                )}

                <div className="lesson-footer"><span className="footer-note"><span className="footer-check">✓</span> {completed ? "Lesson complete — shabash!" : "Apni speed se seekho. Koi jaldi nahi."}</span><button className={`complete-button ${completed ? "completed" : ""}`} onClick={() => setCompleted((value) => !value)} type="button">{completed ? "Complete ho gaya ✓" : "Lesson complete karo"} <span>→</span></button></div>
                <div className="three-after-lesson">
                  <h3>Three.js 3D Example</h3>
                  <p>Lesson ke saath interactive 3D scene try karein — cube ko pakdo, ghumao, aur samjho.</p>
                  <ThreeScene />
                </div>
              </article>
              <aside className="right-rail">
                <div className="rail-card today-card"><div className="rail-card-head"><span className="rail-heading">AAJ KA PLAN</span><span className="sparkle">✦</span></div><h3>Bas 15 minute.</h3><p>Ek concept samjho, ek baar khud likho. Aaj ka target itna hi hai.</p><div className="plan-tasks"><div><span className="task-check done">✓</span><span><strong>Lesson 03</strong><small>Components & props</small></span><span className="task-time">6 min</span></div><div className="current-task"><span className="task-check">2</span><span><strong>Lesson 04</strong><small>React Hook: useState</small></span><span className="task-time">8 min</span></div><div className="future-task"><span className="task-check">3</span><span><strong>Lesson 05</strong><small>useEffect ka intro</small></span><span className="task-time">—</span></div></div><div className="plan-progress"><span style={{ width: "38%" }} /></div><div className="plan-progress-label"><span>Daily progress</span><strong>1 / 3 lessons</strong></div></div>

                <div className="rail-card key-idea"><div className="key-idea-title"><span className="bulb">✳</span><span className="rail-heading">EK BAAT YAAD RAKHO</span></div><p>“State badli, toh React ne UI dobara render ki.”</p><span className="idea-caption">Aaj ke lesson ka core idea</span></div>

                <div className="rail-card help-card"><span className="help-mark">?</span><div><strong>Atak gaye?</strong><p>Concept ko dobara padho, phir counter ke saath experiment karo.</p></div></div>
              </aside>
            </div>
          ) : activeTrack === "three" ? (
            <ThreeLesson onReactClick={() => selectTrack("react")} />
          ) : isOverviewTrack(activeTrack) ? (
            <section className="track-overview">
              <div className="overview-main">
                <div className="lesson-meta"><span className="lesson-number">{trackLessons[activeTrack].eyebrow}</span><span className="level-pill">BEGINNER</span></div>
                <h2>{trackLessons[activeTrack].title}</h2><p className="overview-intro">{trackLessons[activeTrack].intro}</p>
                <div className="overview-code-head"><span>PEHLA EXAMPLE</span><span>{codeLanguage(activeTrack)}</span></div>
                <CodeBlock className="code-block overview-code">{trackLessons[activeTrack].code}</CodeBlock>
                <div className="overview-bottom"><strong>Is module mein tum seekhoge</strong>{trackLessons[activeTrack].points.map((point) => <div className="overview-point" key={point}><span>✓</span>{point}</div>)}</div>
                <button className="complete-button" onClick={() => selectTrack("journey")} type="button">Poora roadmap kholo <span>→</span></button>
              </div>
              <aside className="overview-aside"><div className="rail-card"><span className="rail-heading">LEARNING PATH</span><h3>{selectedTrack.lessons} chhote lessons</h3><p>Har topic ko simple example aur practice ke saath seekho.</p><div className="overview-step"><span>01</span><div><strong>Basics samjho</strong><small>Concept + example</small></div></div><div className="overview-step"><span>02</span><div><strong>Khud practice karo</strong><small>Apne haath se code likho</small></div></div><div className="overview-step"><span>03</span><div><strong>Project banao</strong><small>Real app mein use karo</small></div></div></div></aside>
            </section>
          ) : null}

          <footer className="page-footer"><span>Made for curious minds <span className="footer-heart">♥</span></span><span>Ek line roz. Ek step aage.</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
