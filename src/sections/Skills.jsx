import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiMariadb,
} from "react-icons/si";
import SectionHeader from "../components/SectionHeader";
import useInView from "../hooks/useInView";

const skills = [
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "HTML5", Icon: SiHtml5 },
  { name: "React", Icon: SiReact },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MariaDB", Icon: SiMariadb },
];

const groups = [
  {
    title: "Development",
    description:
      "Desenvolvimento de interfaces, aplicações, APIs e bancos de dados.",
    showSkills: true,
    items: ["Express.js", "REST APIs", "CRUD", "JSON"],
  },
  {
    title: "Tools & Cloud",
    description:
      "Ferramentas, versionamento, sistemas e infraestrutura de ambiente.",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "AWS EC2",
      "Linux / Ubuntu",
      "Apache",
      "Redis",
    ],
  },
  {
    title: "Infrastructure",
    description:
      "Redes, monitoramento, infraestrutura e diagnóstico de incidentes.",
    items: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "VLANs",
      "Rotas Virtuais",
      "MikroTik",
      "Zabbix",
      "Grafana",
      "The Dude",
      "OLT UNM 2000",
      "Smart OLT",
      "Monitoramento de Redes",
      "Diagnóstico e Resolução de Incidentes",
    ],
  },
];

// Etiquetas em mono que aparecem uma após a outra (55 ms de intervalo).
const Badges = ({ items, play, baseDelay = 0 }) => (
  <div className="flex flex-wrap gap-2">
    {items.map((item, index) => (
      <span
        key={item}
        className={`rise rounded-md border border-graphite bg-black px-3 py-1.5 font-mono text-xs text-ash ${
          play ? "play" : ""
        }`}
        style={{ "--d": `${baseDelay + index * 55}ms` }}
      >
        {item}
      </span>
    ))}
  </div>
);

const SkillTiles = ({ play }) => (
  <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
    {skills.map(({ name, Icon }, index) => (
      <div
        key={name}
        className={`pop ${play ? "play" : ""}`}
        style={{ "--d": `${200 + index * 70}ms` }}
      >
        <div className="flex items-center gap-3 rounded-2xl border border-graphite bg-black p-4 transition-[border-color,transform] duration-150 ease-out hover:-translate-y-1 hover:border-white/30">
          <Icon className="size-5 shrink-0 text-bone" aria-hidden="true" />
          <span className="text-sm text-bone">{name}</span>
        </div>
      </div>
    ))}
  </div>
);

const Group = ({ index, title, description, showSkills, items }) => {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const playClass = inView ? "play" : "";

  return (
    <div
      ref={ref}
      className="grid gap-8 border-t border-graphite py-12 lg:grid-cols-[4fr_8fr] lg:gap-16"
    >
      <div>
        <p className={`rise font-mono text-xs text-ash ${playClass}`}>
          0{index + 1}.
        </p>
        <h3 className="mt-3 text-xl font-medium text-bone">
          <span
            className={`line-mask ${playClass}`}
            style={{ "--d": "60ms" }}
          >
            <span>{title}</span>
          </span>
        </h3>
        <p
          className={`rise mt-3 text-sm text-ash ${playClass}`}
          style={{ "--d": "150ms" }}
        >
          {description}
        </p>
      </div>

      <div>
        {showSkills && <SkillTiles play={inView} />}
        <Badges
          items={items}
          play={inView}
          baseDelay={showSkills ? 500 : 100}
        />
      </div>
    </div>
  );
};

function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader index="03" eyebrow="how i work" title="How I work" />

        <div className="mt-16 border-b border-graphite">
          {groups.map((group, index) => (
            <Group key={group.title} index={index} {...group} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
