import type { CurriculumLesson, CurriculumStage } from "@/src/lib/curriculum";
import { ThreeScene } from "./ThreeLesson";

type LessonGuideProps = {
  lesson: CurriculumLesson;
  stage: CurriculumStage;
};

function LessonGuide({ lesson, stage }: LessonGuideProps) {
  const projectName = `${lesson.title} mini project`;
  const points = [
    { title: "The core idea", text: lesson.explain, motion: "Understand" },
    { title: "Where it fits", text: stage.summary, motion: "Connect" },
    { title: "See an example", text: lesson.example ?? stage.code, motion: "Explore" },
    { title: "Try it yourself", text: lesson.practice, motion: "Practice" },
    {
      title: "Mini project",
      text: `Build a small ${lesson.title.toLowerCase()} demo. Start with the example, change one input, and show the result.`,
      motion: "Build",
    },
    {
      title: "Check yourself",
      text: `Explain "${lesson.title}" in one sentence, then confirm your demo behaves as expected.`,
      motion: "Review",
    },
  ];

  return (
    <section className="lesson-guide" aria-label={`${lesson.title}: six animated mini lessons`}>
      <h3>6 mini lessons · each with an animation</h3>
      <div className="lesson-guide-grid">
        {points.map((point, index) => (
          <article className="lesson-guide-point" key={point.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div className="lesson-guide-content">
              <strong>{point.title}</strong>
              <p>{point.text}</p>
              <div
                aria-label={`${point.title} animation`}
                className={`lesson-mini-animation lesson-mini-animation-${index + 1}`}
                role="img"
              >
                <span>LESSON {index + 1}</span>
                <i aria-hidden="true">→</i>
                <strong>{lesson.title}</strong>
                <b>{point.motion}</b>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="three-example-section">
        <h3>Three.js 3D Example</h3>
        <p>Har lesson ke saath ek interactive 3D scene try karein — cube ko pakdo, ghumao, aur samjho.</p>
        <ThreeScene />
      </div>
      <div className="lesson-project-preview">
        <div className="lesson-project-copy">
          <span>ANIMATED PROJECT</span>
          <strong>{projectName}</strong>
          <small>Concept in motion · try the practice above</small>
        </div>
        <div className="lesson-project-animation" aria-label={`${projectName} animation`}>
          <i />
          <span>INPUT</span>
          <b>{lesson.title}</b>
          <span>RESULT</span>
        </div>
      </div>
    </section>
  );
}

export default LessonGuide;
