import SocialLinks, { INSTAGRAM_URL } from "../components/SocialLinks";
import useInView from "../hooks/useInView";

const EMAIL = "joaovitor079mm@gmail.com";

const headlineLines = ["Let's build something.", "Say hello and let's talk."];

function Contact() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const playClass = inView ? "play" : "";

  return (
    <section id="contatos" className="scroll-mt-16 px-6 pt-24">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <p className={`rise font-mono text-xs uppercase text-ash ${playClass}`}>
          <span className="text-white">04</span> / contact
        </p>

        <h2 className="display-heading mt-8 text-3xl sm:text-4xl lg:text-5xl">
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

        {/* E-mail como no código: mono e violeta */}
        <div
          className={`rise mt-14 inline-block rounded-2xl border border-graphite bg-black p-6 sm:p-8 ${playClass}`}
          style={{ "--d": "330ms" }}
        >
          <p className="font-mono text-xs text-iron">
            <span className="text-ash">from:</span> you{" "}
            <span className="text-ash">→ to:</span>
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="group relative mt-2 inline-block max-w-[calc(100vw-6rem)] break-all font-mono text-base text-iris transition-colors duration-150 hover:text-iris-glow"
          >
            {EMAIL}
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-150 ease-out group-hover:scale-x-100" />
          </a>
        </div>

        <div
          className={`rise mt-8 ${playClass}`}
          style={{ "--d": "400ms" }}
        >
          <SocialLinks />
        </div>
      </div>

      {/* RODAPÉ */}
      <footer className="mx-auto mt-24 flex max-w-[1200px] flex-col gap-3 border-t border-graphite py-8 text-sm text-ash sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} João Vitor</span>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="text-smoke transition-colors duration-150 hover:text-white"
        >
          @joavitrsx
        </a>

        <span>A lot of coffee involved in this.</span>
      </footer>
    </section>
  );
}

export default Contact;
