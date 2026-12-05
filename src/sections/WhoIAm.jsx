import { useEffect, useRef } from "react";
import ScrollFillText from "../components/ScrollFillText";
import SectionHeader from "../components/SectionHeader";
import useInView from "../hooks/useInView";
import prefersReducedMotion from "../hooks/prefersReducedMotion";

const PARALLAX_SPEED = 0.12; // a foto anda a 0.12× da velocidade do scroll
const PARALLAX_LIMIT = 48; // px máximos de deslocamento para cima ou para baixo

const CHARCOAL = [70, 74, 77, 1];
const BONE = [240, 240, 240, 1];

const me =
  "Meu nome é João Vitor e sou Desenvolvedor Full Stack, atualmente em transição da área de suporte técnico para o desenvolvimento de software. Sou apaixonado por tecnologia e por transformar ideias em soluções através da programação. Meu objetivo é construir experiências relevantes e me tornar uma referência na área de desenvolvimento.";
const hobbys =
  "Fora do código, gosto de jogar, ouvir música, e explorar novas tecnologias. Também curto descobrir coisas novas e passar horas aprendendo ou simplesmente fazendo algo que desperte minha curiosidade.";

const infoBlocks = [
  { label: "me", text: me },
  { label: "hobby", text: hobbys },
];

const InfoBlock = ({ label, text }) => (
  <div className="border-t border-graphite pt-6">
    <p className="mb-4 font-mono text-xs text-ash">
      <span className="text-iris">//</span> {label}
    </p>

    <ScrollFillText
      text={text}
      from={CHARCOAL}
      to={BONE}
      className="text-base sm:text-lg sm:leading-normal"
    />
  </div>
);

function WhoIAm() {
  const photoRef = useRef(null);
  const [photoFrameRef, photoInView] = useInView({ threshold: 0.1 });

  // Parallax: a foto se desloca devagar em relação ao centro da tela.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let frame = null;

    const update = () => {
      frame = null;
      const photo = photoRef.current;
      if (!photo) return;

      const rect = photo.parentElement.getBoundingClientRect();
      const fromCenter = rect.top + rect.height / 2 - window.innerHeight / 2;
      const offset = Math.min(
        Math.max(fromCenter * PARALLAX_SPEED, -PARALLAX_LIMIT),
        PARALLAX_LIMIT,
      );
      photo.style.transform = `translate3d(0, ${offset}px, 0) scale(1.16)`;
    };

    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="sobre" className="scroll-mt-16 px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader index="01" eyebrow="who i am" title="Who I am" />

        <div className="mt-16 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          {/* FOTO */}
          <figure ref={photoFrameRef} className="lg:sticky lg:top-28 lg:self-start">
            <div
              className={`photo-in aspect-4/5 overflow-hidden rounded-3xl border border-graphite ${
                photoInView ? "play" : ""
              }`}
            >
              <img
                ref={photoRef}
                src="/images/joao.jpg"
                alt="João Vitor"
                className="size-full object-cover will-change-transform"
                style={{ transform: "scale(1.16)" }}
              />
            </div>

            <figcaption className="mt-4 flex items-center justify-between font-mono text-xs text-ash">
              <span className="text-bone">João Vitor</span>
              <span>Developer Full Stack</span>
            </figcaption>
          </figure>

          {/* CONTEÚDO */}
          <div className="flex flex-col gap-14">
            {infoBlocks.map((block) => (
              <InfoBlock key={block.label} {...block} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoIAm;
