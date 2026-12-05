import { useEffect, useRef } from "react";
import prefersReducedMotion from "../hooks/prefersReducedMotion";

const SOFT_EDGE = 3; // quantas palavras ficam no meio da transição ao mesmo tempo

// Texto em que cada palavra vai do apagado ao aceso, na ordem de leitura,
// conforme o parágrafo atravessa a tela.
function ScrollFillText({
  text,
  className = "",
  from = [255, 255, 255, 0.25],
  to = [250, 250, 250, 0.9],
}) {
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const words = text.split(" ");

  useEffect(() => {
    const paint = (progress) => {
      const filled = progress * (words.length + SOFT_EDGE);

      wordRefs.current.forEach((word, index) => {
        if (!word) return;
        const t = Math.min(Math.max((filled - index) / SOFT_EDGE, 0), 1);
        const channel = from.map((value, i) => value + (to[i] - value) * t);
        word.style.color = `rgba(${channel.join(", ")})`;
      });
    };

    if (prefersReducedMotion()) {
      paint(1);
      return;
    }

    let frame = null;

    const update = () => {
      frame = null;
      const element = containerRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.85; // começa quando o topo passa de 85% da tela
      const end = viewport * 0.45; // termina quando o fim chega a 45% da tela

      const progress = (start - rect.top) / (start - end + rect.height);
      paint(Math.min(Math.max(progress, 0), 1));
    };

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
    // As cores e o texto não mudam durante a vida do componente.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          ref={(el) => (wordRefs.current[index] = el)}
          style={{ color: `rgba(${from.join(", ")})` }}
        >
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

export default ScrollFillText;
