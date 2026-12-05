import { useState } from "react";
import { LuCheck, LuCopy, LuGamepad2, LuShoppingBag, LuSquareTerminal } from "react-icons/lu";
import CodeBlock from "../components/CodeBlock";
import SectionHeader from "../components/SectionHeader";
import { GITHUB_URL, GitHubIcon } from "../components/SocialLinks";
import useInView from "../hooks/useInView";

// Os trechos de código são cópias fiéis dos repositórios.
const projects = [
  {
    slug: "econverse",
    name: "Econverse",
    title: "Ecommerce Econverse",
    Icon: LuShoppingBag,
    repo: `${GITHUB_URL}/teste-front-end`,
    description:
      "Fictional storefront built for Econverse's front-end technical test, fed by the official products API.",
    stack: ["React", "TypeScript", "SCSS", "Vite"],
    file: "src/services/products.ts",
    image: "/images/projects/econverse.jpg",
    code: `function parseProductsResponse(data: unknown): Product[] {
  if (!isRecord(data)) {
    throw new Error('A resposta da API de produtos é inválida.')
  }

  if (data.success !== true) {
    throw new Error('A API de produtos retornou success diferente de true.')
  }

  if (!Array.isArray(data.products)) {
    throw new Error('A lista de produtos está ausente ou inválida.')
  }

  if (!data.products.every(isProduct)) {
    throw new Error('Um ou mais produtos possuem formato inválido.')
  }

  return data.products
}`,
  },
  {
    slug: "flappy-bird",
    name: "Flappy Bird",
    title: "Flappy Bird",
    Icon: LuGamepad2,
    repo: `${GITHUB_URL}/Flappy-Bird`,
    description:
      "Clone of the classic game in vanilla JavaScript: DOM rendering, game loop and collision detection, no libraries.",
    stack: ["JavaScript", "HTML", "CSS"],
    file: "js/flappy.js",
    image: "/images/projects/flappy-bird.jpg",
    code: `function estaoSobrepostos(elementoA, elementoB) {
    const a = elementoA.getBoundingClientRect()
    const b = elementoB.getBoundingClientRect()

    const horizontal = a.left + a.width >= b.left
        && b.left + b.width >= a.left
    const vertical = a.top + a.height >= b.top
        && b.top + b.height >= a.top
    return horizontal && vertical
}

function colidiu(passaro, barreiras) {
    let colidiu = false
    barreiras.pares.forEach(parDeBarreiras => {
        if (!colidiu) {
            const superior = parDeBarreiras.superior.elemento
            const inferior = parDeBarreiras.inferior.elemento
            colidiu = estaoSobrepostos(passaro.elemento, superior)
                || estaoSobrepostos(passaro.elemento, inferior)
        }
    })
    return colidiu
}`,
  },
  {
    slug: "task-tracker",
    name: "Task Tracker",
    title: "Task Tracker CLI",
    Icon: LuSquareTerminal,
    repo: `${GITHUB_URL}/taks-tracker`,
    description:
      "Command-line app to add, update and track tasks, stored in a local JSON file with no external packages.",
    stack: ["Node.js", "JavaScript", "JSON"],
    file: "storage.js",
    // Saída real do CLI, rodado com estes comandos.
    terminal: [
      { command: 'node index.js add "Review pull request"', output: "Tarefa adicionada: (ID:1)" },
      { command: "node index.js markInProgress 1", output: "Tarefa (ID:1) marcada como em andamento." },
      { command: 'node index.js add "Write README"', output: "Tarefa adicionada: (ID:2)" },
      { command: "node index.js markDone 2", output: "Tarefa (ID:2) marcada como concluída." },
    ],
    code: `const fs = require('fs');
const FILE = 'tasks.json';

function loadTasks(){
    if(!fs.existsSync(FILE)) {
        return [];
    }

    try {
        const data = fs.readFileSync(FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Erro ao ler o arquivo de tarefas:', error);
        return [];
    }
}

function saveTasks(tasks) {
    tasks = JSON.stringify(tasks, null, 2);
    fs.writeFileSync(FILE, tasks, 'utf8');
}`,
  },
];

// Botão quadrado com ícone, como a fileira de linguagens da referência.
const ProjectTab = ({ project, selected, onSelect, play, delay }) => (
  <div className={`pop ${play ? "play" : ""}`} style={{ "--d": `${delay}ms` }}>
    <button
      type="button"
      role="tab"
      id={`tab-${project.slug}`}
      aria-selected={selected}
      aria-controls="project-panel"
      onClick={onSelect}
      className="group flex w-20 flex-col items-center gap-3 sm:w-24"
    >
      <span
        className={`grid size-14 place-items-center rounded-2xl border bg-black transition-colors duration-150 ease-out ${
          selected
            ? "border-white/60 text-white"
            : "border-graphite text-ash group-hover:border-white/30 group-hover:text-bone"
        }`}
      >
        <project.Icon className="size-5" aria-hidden="true" />
      </span>
      <span
        className={`text-sm transition-colors duration-150 ${
          selected ? "text-white" : "text-smoke group-hover:text-bone"
        }`}
      >
        {project.name}
      </span>
    </button>
  </div>
);

// Saída de terminal para o projeto que não tem tela.
const TerminalOutput = ({ lines }) => (
  <div className="w-full max-w-sm rounded-2xl border border-graphite bg-black p-6 font-mono text-xs">
    {lines.map(({ command, output }) => (
      <div key={command} className="mb-3 last:mb-0">
        <p className="text-bone">
          <span className="text-charcoal">$</span> {command}
        </p>
        <p className="text-ash">{output}</p>
      </div>
    ))}
  </div>
);

const CopyButton = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Sem permissão para a área de transferência: não faz nada.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Código copiado" : "Copiar código"}
      className="grid size-8 place-items-center rounded-md border border-graphite text-ash transition-colors duration-150 ease-out hover:border-white/60 hover:text-white"
    >
      {copied ? <LuCheck className="size-4" /> : <LuCopy className="size-4" />}
    </button>
  );
};

// Janela de código com a tela do projeto misturada à direita.
const ProjectPanel = ({ project }) => (
  <div
    id="project-panel"
    role="tabpanel"
    aria-labelledby={`tab-${project.slug}`}
    className="group/panel overflow-hidden rounded-3xl border border-graphite bg-black"
  >
    {/* Barra da janela: arquivo aberto e ações */}
    <div className="flex items-center justify-between gap-4 border-b border-graphite px-4 py-3">
      <span className="inline-flex min-w-0 items-center gap-2 rounded-md border border-graphite px-2.5 py-1 font-mono text-xs text-bone">
        <project.Icon className="size-3.5 shrink-0 text-ash" aria-hidden="true" />
        <span className="truncate">{project.file}</span>
      </span>

      <div className="flex shrink-0 items-center gap-2">
        <CopyButton code={project.code} />
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} no GitHub`}
          className="grid size-8 place-items-center rounded-md border border-graphite text-ash transition-colors duration-150 ease-out hover:border-white/60 hover:text-white"
        >
          <GitHubIcon className="size-4" />
        </a>
      </div>
    </div>

    {/* key troca a cada projeto para a entrada animar de novo */}
    <div key={project.slug} className="relative xl:min-h-[480px]">
      <div
        className={`rise play relative xl:absolute xl:inset-y-0 xl:right-0 xl:w-[56%] ${
          project.image ? "project-media" : ""
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`Tela do projeto ${project.title}`}
            className="aspect-video size-full object-cover object-left-top md:aspect-[2/1] opacity-45 grayscale transition-[filter,opacity] duration-150 ease-out group-hover/panel:opacity-80 group-hover/panel:grayscale-0 xl:aspect-auto"
          />
        ) : (
          <div className="flex size-full items-center justify-center p-6 sm:p-10 xl:items-end xl:justify-end xl:p-6">
            <TerminalOutput lines={project.terminal} />
          </div>
        )}
      </div>

      <div
        className="rise play relative overflow-x-auto px-4 pt-2 pb-8 sm:px-6 xl:pt-8"
        style={{ "--d": "80ms" }}
      >
        <CodeBlock code={project.code} />
      </div>
    </div>
  </div>
);

function WhatIBuild() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  const playClass = inView ? "play" : "";

  return (
    <section id="projetos" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader index="02" title="What I build" />

        <div ref={ref} className="mt-16">
          {/* Seletor de projetos */}
          <div role="tablist" aria-label="Projetos" className="flex flex-wrap gap-2 sm:gap-4">
            {projects.map((item, index) => (
              <ProjectTab
                key={item.slug}
                project={item}
                selected={index === selected}
                onSelect={() => setSelected(index)}
                play={inView}
                delay={index * 70}
              />
            ))}
          </div>

          <div className={`rise mt-10 ${playClass}`} style={{ "--d": "250ms" }}>
            <ProjectPanel project={project} />
          </div>

          {/* Sobre o projeto selecionado */}
          <div
            key={project.slug}
            className="rise play mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-end"
            style={{ "--d": "120ms" }}
          >
            <div>
              <h3 className="text-xl font-medium text-bone">{project.title}</h3>
              <p className="mt-2 max-w-xl text-base text-ash">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-graphite bg-black px-2.5 py-1 font-mono text-xs text-ash"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-md border border-graphite bg-black px-4 py-3 text-sm text-white transition-[border-color,transform] duration-150 ease-out hover:-translate-y-px hover:border-white/60 md:self-end"
            >
              <GitHubIcon className="size-4" />
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatIBuild;
