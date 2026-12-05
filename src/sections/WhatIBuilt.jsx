import SectionHeader from "../components/SectionHeader";
import useInView from "../hooks/useInView";

const projects = [
  {
    title: "Netflix Clone",
    description:
      "Catálogo de filmes com login, planos de assinatura e pagamento.",
    status: "Em desenvolvimento",
    image: null,
  },
  {
    title: "Cloudflare API",
    description: "API REST otimizada para rodar na borda da Cloudflare.",
    status: "Em desenvolvimento",
    image: null,
  },
  {
    title: "Flappy Bird",
    description:
      "Clone do jogo em JavaScript puro, sem canvas nem bibliotecas.",
    status: "Em desenvolvimento",
    image: null,
  },
];

const slugify = (text) => text.toLowerCase().replace(/\s+/g, "-");

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="size-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

// Janela de terminal usada como prévia enquanto o projeto não tem imagem.
const TerminalPreview = ({ title }) => (
  <div className="overflow-hidden rounded-2xl border border-graphite bg-black">
    <div className="flex items-center gap-1.5 border-b border-graphite px-4 py-3">
      {[0, 1, 2].map((dot) => (
        <span key={dot} className="size-2 rounded-full bg-charcoal" />
      ))}
      <span className="ml-3 font-mono text-xs text-iron">
        ~/{slugify(title)}
      </span>
    </div>

    <div className="space-y-1.5 px-4 py-5 font-mono text-xs">
      <p className="text-ash">
        <span className="text-charcoal">$</span> cd{" "}
        <span className="text-iris">{slugify(title)}</span>
      </p>
      <p className="text-ash">
        <span className="text-charcoal">$</span> npm run dev
      </p>
      <p className="flex items-center gap-2 text-ash">
        <span className="size-1.5 animate-pulse rounded-full bg-iris" />
        building…
      </p>
    </div>
  </div>
);

const ProjectCard = ({ title, description, status, image, play, delay }) => (
  <div className={`rise ${play ? "play" : ""}`} style={{ "--d": `${delay}ms` }}>
    <article className="group flex h-full flex-col rounded-2xl border border-graphite bg-black p-6 sm:p-8 transition-[border-color,transform] duration-150 ease-out hover:-translate-y-1.5 hover:border-white/30">
      <div className="overflow-hidden rounded-2xl">
        <div className="transition-transform duration-150 ease-out group-hover:scale-[1.03]">
          {image ? (
            <img
              src={image}
              alt={title}
              className="aspect-16/10 size-full object-cover"
            />
          ) : (
            <TerminalPreview title={title} />
          )}
        </div>
      </div>

      <div className="mt-8 flex items-start justify-between gap-4">
        <h3 className="text-xl font-medium text-bone">{title}</h3>

        <span className="grid size-8 shrink-0 place-items-center rounded-md border border-graphite text-bone transition-transform duration-150 ease-out group-hover:rotate-45">
          <ArrowIcon />
        </span>
      </div>

      <p className="mt-3 flex-1 text-sm text-ash">
        {description}
      </p>

      <div className="mt-8 flex items-center gap-2 font-mono text-xs text-ash">
        <span className="size-1.5 rounded-full bg-iris" />
        {status}
      </div>

      {/* Linha de progresso que se desenha quando o card aparece */}
      <div className="mt-4 h-px overflow-hidden bg-graphite">
        <div
          className={`draw h-full w-1/2 bg-bone ${play ? "play" : ""}`}
          style={{ "--d": `${delay + 300}ms` }}
        />
      </div>
    </article>
  </div>
);

function WhatIBuild() {
  const [gridRef, inView] = useInView({ threshold: 0.15 });

  return (
    <section id="projetos" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader index="02" eyebrow="what i build" title="What I build" />

        <div ref={gridRef} className="mt-16 grid gap-4 md:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              play={inView}
              delay={index * 110}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatIBuild;
