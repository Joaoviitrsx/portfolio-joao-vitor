import { FaAws, FaJava } from "react-icons/fa";
import { LuBot, LuDatabase, LuWaypoints } from "react-icons/lu";
import {
  SiApache,
  SiClaude,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJson,
  SiMariadb,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiUbuntu,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";
import SectionHeader from "../components/SectionHeader";
import useInView from "../hooks/useInView";

// Carrossel 1: desenvolvimento (interfaces, APIs e bancos de dados).
const development = [
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Java", Icon: FaJava },
  { name: "HTML5", Icon: SiHtml5 },
  { name: "React", Icon: SiReact },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express.js", Icon: SiExpress },
  { name: "REST APIs", Icon: LuWaypoints },
  { name: "CRUD", Icon: LuDatabase },
  { name: "JSON", Icon: SiJson },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MariaDB", Icon: SiMariadb },
];

// Carrossel 2: ferramentas, nuvem e IA.
const toolsCloudAi = [
  { name: "Git", Icon: SiGit },
  { name: "GitHub", Icon: SiGithub },
  { name: "Postman", Icon: SiPostman },
  { name: "AWS EC2", Icon: FaAws },
  { name: "Linux / Ubuntu", Icon: SiUbuntu },
  { name: "Apache", Icon: SiApache },
  { name: "Redis", Icon: SiRedis },
  { name: "Claude", Icon: SiClaude },
  { name: "ChatGPT", Icon: TbBrandOpenai },
  { name: "AI Agents", Icon: LuBot },
];

const TechCard = ({ name, Icon }) => (
  <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-graphite bg-black px-5 py-4 transition-colors duration-150 ease-out hover:border-white/30">
    <Icon className="size-5 shrink-0 text-bone" aria-hidden="true" />
    <span className="whitespace-nowrap text-sm text-bone">{name}</span>
  </div>
);

// A lista aparece duas vezes seguidas e a faixa anda metade da largura,
// então o loop fica contínuo. A segunda cópia é escondida dos leitores de tela.
const Marquee = ({ label, items, reverse = false, duration }) => (
  <div
    className={`marquee ${reverse ? "marquee--reverse" : ""}`}
    style={{ "--duration": duration }}
    role="list"
    aria-label={label}
  >
    <div className="marquee__track">
      {[false, true].map((isCopy) => (
        <div key={String(isCopy)} className="marquee__group" aria-hidden={isCopy || undefined}>
          {items.map((item) => (
            <div key={item.name} role={isCopy ? undefined : "listitem"}>
              <TechCard {...item} />
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

function Skills() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const playClass = inView ? "play" : "";

  return (
    <section id="skills" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader index="03" title="How I work" />

        <div ref={ref} className="mt-16 flex flex-col gap-3">
          <div className={`rise ${playClass}`} style={{ "--d": "100ms" }}>
            <Marquee label="Development" items={development} duration="45s" />
          </div>
          <div className={`rise ${playClass}`} style={{ "--d": "200ms" }}>
            <Marquee
              label="Tools, cloud and AI"
              items={toolsCloudAi}
              duration="40s"
              reverse
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
