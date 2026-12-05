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
          {/* Pílula de anúncio */}
          <a
            href="#sobre"
            className="rise play inline-flex items-center gap-2 rounded-md border border-graphite px-3 py-1.5 text-sm text-bone transition-colors duration-150 hover:border-white/60"
            style={{ "--d": "100ms" }}
          >
            <span className="size-1.5 rounded-full bg-iris" />
            Developer Full Stack — São Paulo, BR
            <span className="text-ash">›</span>
          </a>

          <h1 className="display-heading mt-8 text-4xl sm:text-5xl lg:text-6xl">
            <span className="line-mask play" style={{ "--d": "150ms" }}>
              <span>Hello, I build</span>
            </span>
            <span className="line-mask play" style={{ "--d": "260ms" }}>
              <span>the web.</span>
            </span>
          </h1>

          <p
            className="rise play mt-8 max-w-md text-lg text-ash"
            style={stagger(0)}
          >
            Web Developer and Experience Creator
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
        className="rise play mx-auto mt-16 flex w-full max-w-[1200px] items-center justify-between border-t border-graphite pt-6 font-mono text-xs text-iron"
        style={stagger(3)}
      >
        <span>A lot of coffee involved in this.</span>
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
