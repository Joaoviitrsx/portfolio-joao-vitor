import ShatteredCube from "../components/ShatteredCube";
import { INSTAGRAM_URL } from "../components/SocialLinks";
import useInView from "../hooks/useInView";

const EMAIL = "joaovitor079mm@gmail.com";

// Mesmo tamanho do título da Intro.
const headlineLines = ["Let's build", "something together."];

function Contact() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const playClass = inView ? "play" : "";

  return (
    <section id="contatos" className="scroll-mt-16 overflow-x-clip pt-24">
      <div ref={ref} className="relative">
        {/* Cacos do cubo espalhados pela seção, atrás do texto */}
        <div className={`photo-in absolute inset-0 ${playClass}`} style={{ "--d": "200ms" }}>
          <ShatteredCube />
        </div>

        {/* Texto centralizado. Ele deixa o mouse passar para os cacos,
            menos no e-mail, que continua clicável. */}
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-[640px] max-w-[1200px] flex-col items-center justify-center px-6 text-center sm:min-h-[760px]">
          <p className={`rise font-mono text-xs tracking-[0.025em] text-ash ${playClass}`}>
            04
          </p>

          <h2 className="display-heading mt-8 text-4xl sm:text-5xl lg:text-6xl">
            {headlineLines.map((line, index) => (
              <span
                key={line}
                className={`line-mask ${playClass}`}
                style={{ "--d": `${80 + index * 110}ms` }}
              >
                <span>{line}</span>
              </span>
            ))}
          </h2>

          {/* E-mail como no código: mono e violeta, sem caixa em volta */}
          <div className={`rise mt-12 ${playClass}`} style={{ "--d": "330ms" }}>
            <p className="font-mono text-xs text-iron">
              <span className="text-ash">from:</span> you{" "}
              <span className="text-ash">→ to:</span>
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="group pointer-events-auto relative mt-2 inline-block max-w-full break-all font-mono text-base text-iris transition-colors duration-150 hover:text-iris-glow"
            >
              {EMAIL}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-150 ease-out group-hover:scale-x-100" />
            </a>
          </div>

          <p
            className={`rise mt-16 font-mono text-xs text-iron ${playClass}`}
            style={{ "--d": "420ms" }}
            aria-hidden="true"
          >
            hover to push · click to scatter
          </p>
        </div>
      </div>

      {/* RODAPÉ */}
      <div className="px-6">
        <footer className="mx-auto mt-8 flex max-w-[1200px] flex-col gap-3 border-t border-graphite py-8 text-sm text-ash sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} João Vitor</span>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="text-smoke transition-colors duration-150 hover:text-white"
          >
            @joavitrsx
          </a>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
