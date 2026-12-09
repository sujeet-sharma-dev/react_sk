import { useState } from "react";
import { SpeakEnglishButton } from "./AiTutor";
import AdvancedEnglishTutor from "./AdvancedEnglishTutor";
import { englishLessons, englishStages, getEnglishSpeakingPhrase } from "@/src/lib/englishCurriculum";
import LessonGuide from "./LessonGuide";

function EnglishCourse() {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [tutorLevel, setTutorLevel] = useState<number>(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  const selectedLesson = selectedLevel === null ? null : englishLessons[selectedLevel];
  const selectedStage = selectedLesson
    ? englishStages.find((stage) => stage.lessons.some((lesson) => lesson.level === selectedLesson.level))
    : undefined;
  const tutorLesson = englishLessons[tutorLevel];
  const tutorStage = englishStages.find((stage) => stage.lessons.some((lesson) => lesson.level === tutorLevel)) ?? englishStages[0];

  function openLevel(level: number) {
    setSelectedLevel(level);
    setTutorLevel(level);
  }

  function moveLevel(direction: -1 | 1) {
    if (selectedLevel === null) return;
    const level = Math.min(100, Math.max(0, selectedLevel + direction));
    setSelectedLevel(level);
    setTutorLevel(level);
  }

  return (
    <section className="english-course" aria-labelledby="english-heading">
      <header className="english-course-header">
        <div>
          <div className="roadmap-eyebrow"><span /> ENGLISH · 101 LEVELS · BEGINNER TO ADVANCED</div>
          <h2 id="english-heading">English, zero se confidence tak.</h2>
          <p>Grammar ko ratto mat—simple Hinglish explanation, real phrases, listening aur roz bolne ki practice se seekho.</p>
        </div>
        <div className="roadmap-completion">
          <strong>{completedLevels.length}<span> / 101</span></strong>
          <small>levels complete</small>
          <div className="roadmap-progress"><span style={{ width: `${(completedLevels.length / 101) * 100}%` }} /></div>
        </div>
      </header>

      <div className="roadmap-stage-grid">
        {englishStages.map((stage) => (
          <article className="roadmap-stage" key={stage.startLevel}>
            <header><span className="stage-range">LEVEL {stage.startLevel}—{stage.lessons[stage.lessons.length - 1].level}</span><span className="stage-count">{stage.lessons.length} lessons</span></header>
            <h3>{stage.name}</h3>
            <p>{stage.summary}</p>
            <div className="roadmap-level-list">
              {stage.lessons.map((lesson) => (
                <button
                  aria-label={`English level ${lesson.level}: ${lesson.title}`}
                  className={`roadmap-level ${completedLevels.includes(lesson.level) ? "done" : ""}`}
                  key={lesson.level}
                  onClick={() => openLevel(lesson.level)}
                  type="button"
                >
                  <span>{completedLevels.includes(lesson.level) ? "✓" : lesson.level}</span><strong>{lesson.title}</strong><i>→</i>
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>

      {selectedLesson && selectedStage && (
        <div className="lesson-modal-backdrop" onClick={() => setSelectedLevel(null)}>
          <section aria-labelledby="english-lesson-title" aria-modal="true" className="lesson-modal" onClick={(event) => event.stopPropagation()} role="dialog">
            <header className="lesson-modal-header">
              <div><span>ENGLISH · LEVEL {selectedLesson.level} · {selectedStage.name.toUpperCase()}</span><small>{selectedLesson.level + 1} of 101</small></div>
              <button aria-label="Close English lesson" onClick={() => setSelectedLevel(null)} type="button">×</button>
            </header>
            <h2 id="english-lesson-title">{selectedLesson.title}</h2>
            <p className="modal-explanation">{selectedLesson.explain}</p>
            <LessonGuide lesson={{ ...selectedLesson, example: getEnglishSpeakingPhrase(selectedLesson) }} stage={selectedStage} />
            <div className="english-say-card"><div className="english-say-header"><span>SAY THIS LESSON'S PHRASE</span><SpeakEnglishButton text={getEnglishSpeakingPhrase(selectedLesson)} /></div><p>{getEnglishSpeakingPhrase(selectedLesson)}</p></div>
            <div className="modal-task"><span>AAJ KI PRACTICE</span><p>{selectedLesson.practice}</p></div>
            <p className="english-voice-hint">Pronunciation ya sentence ko aur simple samajhne ke liye Gemini se poochho.</p>
            <footer className="lesson-modal-footer">
              <button className="modal-nav-button" disabled={selectedLesson.level === 0} onClick={() => moveLevel(-1)} type="button">← Pichhla</button>
              <button
                className={`modal-complete-button ${completedLevels.includes(selectedLesson.level) ? "done" : ""}`}
                onClick={() => setCompletedLevels((levels) => levels.includes(selectedLesson.level) ? levels.filter((level) => level !== selectedLesson.level) : [...levels, selectedLesson.level])}
                type="button"
              >
                {completedLevels.includes(selectedLesson.level) ? "Complete ✓" : "Level complete"}
              </button>
              <button className="modal-nav-button" disabled={selectedLesson.level === 100} onClick={() => moveLevel(1)} type="button">Agla →</button>
            </footer>
          </section>
        </div>
      )}
      <AdvancedEnglishTutor lesson={tutorLesson} stage={tutorStage} />
    </section>
  );
}

export default EnglishCourse;
