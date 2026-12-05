import { useEffect, useRef } from "react";
import prefersReducedMotion from "../hooks/prefersReducedMotion";

const FOLLOW = 0.14; // quanto a luz anda em direção ao mouse a cada quadro (0–1)

// Fundo fixo da página: uma grade de pontos discreta que acende ao redor
// do mouse, com um brilho violeta bem leve seguindo o cursor.
function PointerBackground() {
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    // Só faz sentido com mouse (em touch não existe "passar por cima").
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!canHover.matches) return;

    const instant = prefersReducedMotion();
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    const current = { ...target };
    let frame = null;

    const paint = () => {
      layer.style.setProperty("--mx", `${current.x}px`);
      layer.style.setProperty("--my", `${current.y}px`);
    };

    const tick = () => {
      current.x += (target.x - current.x) * FOLLOW;
      current.y += (target.y - current.y) * FOLLOW;
      paint();

      const settled =
        Math.abs(target.x - current.x) < 0.5 &&
        Math.abs(target.y - current.y) < 0.5;

      frame = settled ? null : requestAnimationFrame(tick);
    };

    const onPointerMove = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;

      target.x = event.clientX;
      target.y = event.clientY;
      layer.classList.add("is-active");

      if (instant) {
        current.x = target.x;
        current.y = target.y;
        paint();
      } else if (frame === null) {
        frame = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => layer.classList.remove("is-active");

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    paint();

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={layerRef} className="pointer-bg" aria-hidden="true">
      <div className="pointer-bg__grid" />
      <div className="pointer-bg__reveal" />
    </div>
  );
}

export default PointerBackground;
