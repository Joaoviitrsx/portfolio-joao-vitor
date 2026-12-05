import { useEffect, useRef, useState } from "react";
import prefersReducedMotion from "../hooks/prefersReducedMotion";

const AUTO_SPIN = 360 / 28; // graus por segundo do giro automático (uma volta a cada 28 s)
const DRAG_SENSITIVITY = 0.45; // graus por pixel arrastado
const REST_TILT = -24; // inclinação para onde o cubo volta depois de solto
const MAX_SPEED = 900; // limite de velocidade ao soltar (graus por segundo)

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Cubo 3D que gira sozinho e pode ser arrastado: ao soltar, continua
// girando com a velocidade do arraste e desacelera até o giro automático.
function Cube() {
  const sceneRef = useRef(null);
  const cubeRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    const cube = cubeRef.current;
    if (!scene || !cube) return;

    const autoSpin = prefersReducedMotion() ? 0 : AUTO_SPIN;

    const state = {
      rotateX: REST_TILT,
      rotateY: -35,
      velocityX: 0,
      velocityY: autoSpin,
      dragging: false,
      pointerId: null,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
    };

    let frame = null;
    let previous = performance.now();

    const render = () => {
      cube.style.transform = `rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg)`;
    };

    const tick = (now) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      if (!state.dragging) {
        state.rotateX += state.velocityX * dt;
        state.rotateY += state.velocityY * dt;

        // A velocidade vai se acomodando: horizontal volta ao giro automático,
        // vertical some e o cubo volta devagar para a inclinação de descanso.
        const settle = 1 - Math.exp(-dt * 1.6);
        state.velocityY += (autoSpin - state.velocityY) * settle;
        state.velocityX *= Math.exp(-dt * 2.4);
        state.rotateX += (REST_TILT - state.rotateX) * (1 - Math.exp(-dt * 0.9));
      }

      render();
      frame = requestAnimationFrame(tick);
    };

    const onPointerDown = (event) => {
      if (event.button !== undefined && event.button !== 0) return;

      state.dragging = true;
      state.pointerId = event.pointerId;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.lastTime = performance.now();
      state.velocityX = 0;
      state.velocityY = 0;

      scene.setPointerCapture(event.pointerId);
      setIsDragging(true);
    };

    const onPointerMove = (event) => {
      if (!state.dragging || event.pointerId !== state.pointerId) return;

      const now = performance.now();
      const dt = Math.max((now - state.lastTime) / 1000, 0.001);
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;

      state.rotateY += dx * DRAG_SENSITIVITY;
      state.rotateX -= dy * DRAG_SENSITIVITY;

      // Velocidade suavizada, usada para o "arremesso" ao soltar.
      const blend = 0.35;
      state.velocityY =
        state.velocityY * (1 - blend) + ((dx * DRAG_SENSITIVITY) / dt) * blend;
      state.velocityX =
        state.velocityX * (1 - blend) + ((-dy * DRAG_SENSITIVITY) / dt) * blend;

      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.lastTime = now;
    };

    const onPointerUp = (event) => {
      if (!state.dragging || event.pointerId !== state.pointerId) return;

      state.dragging = false;
      state.pointerId = null;

      // Se o mouse parou antes de soltar, não há arremesso.
      if (performance.now() - state.lastTime > 90) {
        state.velocityX = 0;
        state.velocityY = 0;
      }

      state.velocityX = clamp(state.velocityX, -MAX_SPEED, MAX_SPEED);
      state.velocityY = clamp(state.velocityY, -MAX_SPEED, MAX_SPEED);

      if (scene.hasPointerCapture(event.pointerId)) {
        scene.releasePointerCapture(event.pointerId);
      }
      setIsDragging(false);
    };

    scene.addEventListener("pointerdown", onPointerDown);
    scene.addEventListener("pointermove", onPointerMove);
    scene.addEventListener("pointerup", onPointerUp);
    scene.addEventListener("pointercancel", onPointerUp);

    render();
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      scene.removeEventListener("pointerdown", onPointerDown);
      scene.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerup", onPointerUp);
      scene.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div className="photo-in play flex flex-col items-center" style={{ "--d": "250ms" }}>
      <div
        ref={sceneRef}
        className={`cube-scene grid place-items-center p-10 ${isDragging ? "is-dragging" : ""}`}
        role="img"
        aria-label="Cubo 3D que pode ser girado arrastando com o mouse"
      >
        <div ref={cubeRef} className="cube">
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index} className="cube-face" />
          ))}
        </div>
      </div>

      <p className="mt-2 font-mono text-xs text-iron" aria-hidden="true">
        drag to rotate ↻
      </p>
    </div>
  );
}

export default Cube;
