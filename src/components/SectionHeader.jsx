import useInView from "../hooks/useInView";

// Cabeçalho padrão das seções: rótulo em mono + título grande com tracking fechado.
function SectionHeader({ index, eyebrow, title, description, className = "" }) {
  const [ref, inView] = useInView();
  const playClass = inView ? "play" : "";

  return (
    <div ref={ref} className={className}>
      <p
        className={`rise font-mono text-xs uppercase tracking-[0.025em] text-ash ${playClass}`}
      >
        <span className="text-white">{index}</span> / {eyebrow}
      </p>

      <h2 className="section-heading mt-4 text-3xl sm:text-4xl">
        <span
          className={`line-mask ${playClass}`}
          style={{ "--d": "80ms" }}
        >
          <span>{title}</span>
        </span>
      </h2>

      {description && (
        <p
          className={`rise mt-4 max-w-xl text-lg text-ash ${playClass}`}
          style={{ "--d": "180ms" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
