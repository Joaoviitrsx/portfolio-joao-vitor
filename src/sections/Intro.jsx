import SocialLinks from "../components/SocialLinks";
import Profile from "../components/Profile";
import Cube from "../components/Cube";

// Atraso de cada elemento da Intro (entrada escalonada de 55 ms).
const stagger = (index) => ({ "--d": `${450 + index * 55}ms` });

function Intro() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col px-6 pt-32 pb-10 md:pt-40"
    >
      <div className="mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="display-heading text-4xl sm:text-5xl lg:text-6xl">
            <span className="line-mask play" style={{ "--d": "150ms" }}>
              <span>Hello, I build</span>
            </span>
            <span className="line-mask play" style={{ "--d": "260ms" }}>
              <span>systems.</span>
            </span>
          </h1>

          <p
            className="rise play mt-8 max-w-md text-lg text-ash"
            style={stagger(0)}
          >
            Web apps, APIs and infrastructure.
          </p>

          <div className="rise play mt-10" style={stagger(1)}>
            <SocialLinks />
          </div>

          <div className="rise play mt-14" style={stagger(2)}>
            <Profile />
          </div>
        </div>

        <div className="flex items-center justify-center py-10 lg:py-0">
          <Cube />
        </div>
      </div>

      {/* Rodapé do hero */}
      <div
        className="rise play mx-auto mt-16 flex w-full max-w-[1200px] items-center justify-end border-t border-graphite pt-6 font-mono text-xs text-iron"
        style={stagger(3)}
      >
        <a
          href="#sobre"
          className="transition-colors duration-150 hover:text-bone"
        >
          scroll ↓
        </a>
      </div>
    </section>
  );
}

export default Intro;
