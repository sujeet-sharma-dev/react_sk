import { useState } from "react";
import AiTutor from "./AiTutor";
import CodeBlock from "./CodeBlock";
import LessonGuide from "./LessonGuide";
import { curriculumLessons, curriculumStages, type CurriculumLesson } from "@/src/lib/curriculum";

const totalLevels = curriculumLessons.length;
const maxLevel = totalLevels - 1;

function Roadmap() {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [tutorLevel, setTutorLevel] = useState<number>(0);
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);
  const [counter, setCounter] = useState<number>(0);

  const selectedLesson = selectedLevel === null ? null : curriculumLessons[selectedLevel];
  const selectedStage = selectedLesson
    ? curriculumStages.find((stage) => stage.lessons.some((lesson) => lesson.level === selectedLesson.level))
    : undefined;
  const tutorLesson = curriculumLessons[tutorLevel];
  const tutorStage = curriculumStages.find((stage) => stage.lessons.some((lesson) => lesson.level === tutorLevel)) ?? curriculumStages[0];

  function toggleComplete(lesson: CurriculumLesson) {
    setCompletedLevels((levels) =>
      levels.includes(lesson.level)
        ? levels.filter((level) => level !== lesson.level)
        : [...levels, lesson.level],
    );
  }

  function openLevel(level: number) {
    setSelectedLevel(level);
    setTutorLevel(level);
    setCounter(0);
  }

  function changeLevel(direction: -1 | 1) {
    if (selectedLevel === null) return;
    const nextLevel = Math.min(maxLevel, Math.max(0, selectedLevel + direction));
    setSelectedLevel(nextLevel);
    setTutorLevel(nextLevel);
    setCounter(0);
  }

  function getAnimationFrame(lesson: CurriculumLesson, stageName: string) {
    const title = lesson.title.toLowerCase();
    if (title.includes("array") || title.includes("tuple") || title.includes("record")) {
      return (
        <div className="modal-animation modal-animation-types" aria-label="Arrays, tuples and records visual">
          <div><span>Array</span><strong>[Learn, Practice]</strong></div>
          <div><span>Tuple</span><strong>[Level, 27]</strong></div>
          <div><span>Record</span><strong>{"{ 1: \"Learn\" }"}</strong></div>
        </div>
      );
    }
    if (title.includes("generic")) {
      return (
        <div className="modal-animation modal-animation-generic" aria-label="Generic type animation">
          <span className="generic-input">identity&lt;T&gt;</span>
          <i>→</i>
          <strong>T</strong>
          <i>→</i>
          <span className="generic-output">same type</span>
        </div>
      );
    }
    if (stageName.includes("Three.js")) {
      if (title.includes("coordinate")) {
        return (
          <div className="modal-animation modal-three-visual modal-three-axes" aria-label="Three.js 3D coordinate axes">
            <span className="axis-y">Y ↑</span>
            <span className="axis-origin">Origin (0, 0, 0)</span>
            <span className="axis-x">X →</span>
            <span className="axis-z">Z ⊙ depth</span>
          </div>
        );
      }
      if (title.includes("scene")) {
        return (
          <div className="modal-animation modal-three-visual" aria-label="Scene, camera and renderer flow">
            <span>Scene</span><i>→</i><strong>Camera</strong><i>→</i><span>Renderer</span><i>→</i><span>Canvas</span>
          </div>
        );
      }
      if (title.includes("geometry")) {
        return (
          <div className="modal-animation modal-three-visual" aria-label="Geometry and material make a mesh">
            <span>Geometry<br /><small>shape</small></span><i>+</i><span>Material<br /><small>look</small></span><i>→</i><strong className="mesh-result">Mesh</strong>
          </div>
        );
      }
      if (title.includes("light")) {
        return (
          <div className="modal-animation modal-three-visual" aria-label="Light creates depth and shadows">
            <span className="light-source">Light</span><i>→</i><strong>3D object</strong><i>→</i><span className="shadow-result">Shadow</span>
          </div>
        );
      }
      return (
        <div className="modal-animation modal-three-visual" aria-label="Animation updates and renders every frame">
          <span>Update</span><i>→</i><strong className="animation-loop">Render frame</strong><i>↻</i><span>Next frame</span>
        </div>
      );
    }
    if (title.includes("typescript") || stageName.includes("TypeScript")) {
      return (
        <div className="modal-animation modal-animation-flow" aria-label="TypeScript checking animation">
          <span>Code</span><i>→</i><strong>Type Check</strong><i>→</i><span>JavaScript</span>
        </div>
      );
    }
    return (
      <div className="modal-animation modal-animation-flow" aria-label={`${lesson.title} lesson animation`}>
        <span>Concept</span><i>→</i><strong>{lesson.title}</strong><i>→</i><span>Practice</span>
      </div>
    );
  }

  return (
    <section className="roadmap-panel" aria-labelledby="roadmap-heading">
      <header className="roadmap-header">
        <div>
          <div className="roadmap-eyebrow"><span /> {totalLevels} CHHOTE LESSONS · EK POORA SAFAR</div>
          <h2 id="roadmap-heading">Level 0 se Level {maxLevel} tak.</h2>
          <p>Har level mein ek naya concept, uska simple matlab aur ek chhoti practice. Framework list curated hai; naye useful frameworks future course updates mein jode jayenge.</p>
        </div>
        <div className="roadmap-completion">
          <strong>{completedLevels.length}<span> / {totalLevels}</span></strong>
          <small>levels complete</small>
          <div className="roadmap-progress"><span style={{ width: `${(completedLevels.length / totalLevels) * 100}%` }} /></div>
        </div>
      </header>

      <div className="roadmap-stage-grid">
        {curriculumStages.map((stage) => (
          <article className="roadmap-stage" key={stage.startLevel}>
            <header>
              <span className="stage-range">LEVEL {stage.startLevel}—{stage.lessons[stage.lessons.length - 1].level}</span>
              <span className="stage-count">{stage.lessons.length} lessons</span>
            </header>
            <h3>{stage.name}</h3>
            <p>{stage.summary}</p>
            <div className="roadmap-level-list">
              {stage.lessons.map((lesson) => (
                <button
                  aria-label={`Level ${lesson.level}: ${lesson.title}`}
                  className={`roadmap-level ${completedLevels.includes(lesson.level) ? "done" : ""}`}
                  key={lesson.level}
                  onClick={() => openLevel(lesson.level)}
                  type="button"
                >
                  <span>{completedLevels.includes(lesson.level) ? "✓" : lesson.level}</span>
                  <strong>{lesson.title}</strong>
                  <i>→</i>
                </button>
              ))}
            </div>
          </article>
        ))}
      </div>

      {selectedLesson && selectedStage && (
        <div className="lesson-modal-backdrop" onClick={() => setSelectedLevel(null)}>
          <section
            aria-labelledby="selected-lesson-title"
            aria-modal="true"
            className="lesson-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <header className="lesson-modal-header">
              <div><span>LEVEL {selectedLesson.level} · {selectedStage.name.toUpperCase()}</span><small>{selectedLesson.level + 1} of {totalLevels}</small></div>
              <button aria-label="Close lesson" onClick={() => setSelectedLevel(null)} type="button">×</button>
            </header>
            <h2 id="selected-lesson-title">{selectedLesson.title}</h2>
            <p className="modal-explanation">{selectedLesson.explain}</p>
            <LessonGuide lesson={selectedLesson} stage={selectedStage} />
            <div className="modal-task"><span>AAJ KI PRACTICE</span><p>{selectedLesson.practice}</p></div>
            {selectedLesson.level === 34 && (
              <div className="modal-counter">
                <div><span>LIVE useState COUNTER</span><strong>{counter}</strong></div>
                <button aria-label="Decrease count" onClick={() => setCounter((value) => value - 1)} type="button">−</button>
                <button aria-label="Increase count" onClick={() => setCounter((value) => value + 1)} type="button">+</button>
              </div>
            )}
            {selectedLesson.level === 91 && (
              <div className="modal-three-note">Three.js lesson bhi live hai — sidebar se <strong>Three.js + TypeScript</strong> kholo aur cube ko drag karke dekho.</div>
            )}
            {selectedLesson.example && (
              <>
                <div className="modal-code-heading"><strong>Is lesson ka example</strong><span>{selectedStage.name.includes("Python") || selectedStage.name === "Backend aur APIs" ? "PY" : selectedStage.name.startsWith("SQL") ? "SQL" : selectedStage.name.includes("Three") ? "TS" : selectedStage.name.includes("JavaScript") ? "JS" : "CODE"}</span></div>
                {getAnimationFrame(selectedLesson, selectedStage.name)}
                <CodeBlock className="modal-code">{selectedLesson.example}</CodeBlock>
              </>
            )}
            <footer className="lesson-modal-footer">
              <button className="modal-nav-button" disabled={selectedLesson.level === 0} onClick={() => changeLevel(-1)} type="button">← Pichhla</button>
              <button className={`modal-complete-button ${completedLevels.includes(selectedLesson.level) ? "done" : ""}`} onClick={() => toggleComplete(selectedLesson)} type="button">
                {completedLevels.includes(selectedLesson.level) ? "Complete ✓" : "Level complete"}
              </button>
              <button className="modal-nav-button" disabled={selectedLesson.level === maxLevel} onClick={() => changeLevel(1)} type="button">Agla →</button>
            </footer>
          </section>
        </div>
      )}
      <AiTutor lesson={tutorLesson} stage={tutorStage} />
    </section>
  );
}

export default Roadmap;
