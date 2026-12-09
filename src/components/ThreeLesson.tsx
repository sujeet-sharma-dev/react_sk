import { useEffect, useRef, useState } from "react";
import CodeBlock from "./CodeBlock";

export function ThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const speedRef = useRef(1);
  const [speed, setSpeed] = useState(1);
  const [sceneError, setSceneError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const targetCanvas = canvas;

    let disposed = false;
    let disposeScene: (() => void) | undefined;

    async function initializeScene() {
      try {
        const [THREE, { OrbitControls }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/controls/OrbitControls.js"),
        ]);
        if (disposed) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#f1f6ef");
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
        camera.position.set(3.4, 2.4, 4.5);

        const renderer = new THREE.WebGLRenderer({ canvas: targetCanvas, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        scene.add(new THREE.HemisphereLight(0xffffff, 0x809482, 2.2));

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
        keyLight.position.set(3, 5, 4);
        scene.add(keyLight);

        const geometry = new THREE.BoxGeometry(1.55, 1.55, 1.55);
        const materials = ["#5c9b70", "#78aa80", "#477c5a", "#8cbb83", "#3f704f", "#a0c78a"].map(
          (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.32 }),
        );
        const cube = new THREE.Mesh(geometry, materials);
        scene.add(cube);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.06;

        const resizeObserver = new ResizeObserver(() => {
          const { clientWidth, clientHeight } = targetCanvas;
          if (!clientWidth || !clientHeight) return;
          camera.aspect = clientWidth / clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(clientWidth, clientHeight, false);
        });
        resizeObserver.observe(targetCanvas);

        let frameId = 0;
        const animate = () => {
          frameId = requestAnimationFrame(animate);
          cube.rotation.y += 0.008 * speedRef.current;
          controls.update();
          renderer.render(scene, camera);
        };
        animate();

        disposeScene = () => {
          cancelAnimationFrame(frameId);
          resizeObserver.disconnect();
          controls.dispose();
          geometry.dispose();
          materials.forEach((material) => material.dispose());
          renderer.dispose();
        };
      } catch (error) {
        if (!disposed) {
          console.error("Three.js scene could not be initialized.", error);
          setSceneError(true);
        }
      }
    }

    void initializeScene();

    return () => {
      disposed = true;
      disposeScene?.();
    };
  }, []);

  function changeSpeed(value: number) {
    speedRef.current = value;
    setSpeed(value);
  }

  return (
    <div className="three-demo-card">
      <div className="three-canvas-wrap">
        <canvas ref={canvasRef} aria-label="Interactive rotating 3D cube. Drag to rotate the view." />
        {sceneError && <p className="scene-error" role="alert">3D scene load nahi ho paya. Browser refresh karke phir try karo.</p>}
        <span className="drag-hint">DRAG KARKE GHUMAO ↗</span>
      </div>
      <div className="three-demo-controls">
        <span>Cube ki speed</span>
        <input aria-label="Cube ki rotation speed" type="range" min="0" max="3" step="0.5" value={speed} onChange={(event) => changeSpeed(Number(event.target.value))} />
        <strong>{speed}×</strong>
      </div>
    </div>
  );
}

export default function ThreeLesson({ onReactClick }: { onReactClick: () => void }) {
  return (
    <section className="three-lesson">
      <article className="three-lesson-main">
        <div className="lesson-meta"><span className="lesson-number">LESSON 01 · THREE.JS</span><span className="meta-separator">·</span><span>10 min</span><span className="level-pill">BEGINNER</span></div>
        <h2>Three.js + TypeScript: pehla 3D scene</h2>
        <p className="three-intro">3D scene ko ek chhote theatre ki tarah socho: <strong>Scene</strong> stage hai, <strong>Camera</strong> tumhari nazar, aur <strong>Renderer</strong> screen par dikhane wala projector.</p>
        <div className="three-analogy">
          <div><span className="analogy-icon">▦</span><span><strong>Scene</strong><small>Stage jahan objects rakhe jaate hain</small></span></div>
          <div><span className="analogy-icon camera-icon">◉</span><span><strong>Camera</strong><small>3D duniya ko dekhne ka nazariya</small></span></div>
          <div><span className="analogy-icon screen-icon">▣</span><span><strong>Renderer</strong><small>Scene ko pixels mein badalta hai</small></span></div>
        </div>
        <div className="three-example-heading"><div><span className="section-kicker">LIVE 3D EXAMPLE</span><h3>Cube ko pakdo, ghumao, samjho</h3></div><span className="live-badge"><i /> INTERACTIVE</span></div>
        <ThreeScene />
        <div className="three-steps">
          <h3>Code mein kya ho raha hai?</h3>
          <ol>
            <li><span>1</span><p><strong>Scene banao</strong> — khaali 3D stage.</p></li>
            <li><span>2</span><p><strong>Geometry + Material</strong> — shape aur uska rang/look.</p></li>
            <li><span>3</span><p><strong>Mesh</strong> — shape aur material ko jodkar object banao.</p></li>
            <li><span>4</span><p><strong>Render loop</strong> — har frame mein scene ko dobara draw karo.</p></li>
          </ol>
        </div>
        <div className="code-heading"><h3>TypeScript mein cube ka setup</h3><span>TS</span></div>
        <CodeBlock className="code-block"><span className="code-purple">import</span> * <span className="code-purple">as</span> THREE <span className="code-purple">from</span> <span className="code-green">"three"</span>;{"\n\n"}<span className="code-purple">const</span> scene = <span className="code-purple">new</span> THREE.Scene();{"\n"}<span className="code-purple">const</span> camera = <span className="code-purple">new</span> THREE.PerspectiveCamera(<span className="code-orange">45</span>, <span className="code-orange">1</span>, <span className="code-orange">0.1</span>, <span className="code-orange">100</span>);{"\n"}camera.position.z = <span className="code-orange">4</span>;{"\n\n"}<span className="code-purple">const</span> renderer = <span className="code-purple">new</span> THREE.WebGLRenderer({"{"} antialias: <span className="code-orange">true</span> {"}"});{"\n"}renderer.setSize(<span className="code-orange">640</span>, <span className="code-orange">360</span>);{"\n"}document.body.appendChild(renderer.domElement);{"\n\n"}<span className="code-purple">const</span> geometry = <span className="code-purple">new</span> THREE.BoxGeometry();{"\n"}<span className="code-purple">const</span> material = <span className="code-purple">new</span> THREE.MeshBasicMaterial({"{"} color: <span className="code-green">"#5c9b70"</span> {"}"});{"\n"}<span className="code-purple">const</span> cube: THREE.Mesh = <span className="code-purple">new</span> THREE.Mesh(geometry, material);{"\n"}scene.add(cube);{"\n"}renderer.render(scene, camera);</CodeBlock>
        <div className="tip-callout"><span className="tip-icon">✳</span><p><strong>Ek line mein yaad rakho</strong><br />Geometry bataye “shape kya hai”; Material bataye “dikhe kaisa”; Mesh dono ko jodkar 3D object banaye.</p></div>
        <div className="lesson-footer"><span className="footer-note"><span className="footer-check">✓</span> Pehla 3D scene samajh aa gaya?</span><button className="complete-button" onClick={onReactClick} type="button">React Hooks par jao <span>→</span></button></div>
      </article>
      <aside className="right-rail">
        <div className="rail-card today-card"><div className="rail-card-head"><span className="rail-heading">3D SCENE KA FORMULA</span><span className="sparkle">✦</span></div><h3>Stage → Camera → Draw</h3><p>Har Three.js scene mein yeh teen cheezein hoti hain. Phir usmein lights aur objects add karo.</p><div className="three-formula"><span>Scene</span><b>+</b><span>Camera</span><b>+</b><span>Renderer</span><b>=</b><strong>3D!</strong></div></div>
        <div className="rail-card key-idea"><div className="key-idea-title"><span className="bulb">✳</span><span className="rail-heading">TYPESCRIPT KYUN?</span></div><p>Type likho, galti jaldi pakdo.</p><span className="idea-caption">Jaise <code>cube: THREE.Mesh</code></span></div>
        <div className="rail-card help-card"><span className="help-mark">?</span><div><strong>Try karke dekho</strong><p>Cube ko drag karo, phir speed slider badal ke dekho.</p></div></div>
      </aside>
    </section>
  );
}

