import { useEffect, useState } from "react";
import { CV_URL } from "./SocialLinks";

const links = [
  { href: "#inicio", label: "Intro" },
  { href: "#sobre", label: "Who I am" },
  { href: "#projetos", label: "What I build" },
  { href: "#skills", label: "How I work" },
  { href: "#contatos", label: "Contact" },
];

// Descobre qual seção está passando por baixo da navbar.
const getActiveIndex = () => {
  const probe = 100;

  for (let i = links.length - 1; i >= 0; i--) {
    const section = document.querySelector(links[i].href);
    if (section && section.getBoundingClientRect().top <= probe) return i;
  }

  return 0;
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => setActiveIndex(getActiveIndex());

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="nav-drop play fixed inset-x-0 top-0 z-50 border-b border-graphite bg-black/80 backdrop-blur-[25px]">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        <a
          href="#inicio"
          className="font-mono text-sm text-white transition-colors duration-150 hover:text-ash"
        >
          João Vitor<span className="text-ash">_</span>
        </a>

        {/* DESKTOP */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ href, label }, index) => (
            <a
              key={href}
              href={href}
              className={`text-sm transition-colors duration-150 ease-out hover:text-white ${
                index === activeIndex ? "text-white" : "text-smoke"
              }`}
            >
              {label}
            </a>
          ))}

          <a
            href={CV_URL}
            download
            className="rounded-md border border-graphite px-4 py-2 text-sm text-white transition-colors duration-150 ease-out hover:border-white/60"
          >
            Download CV
          </a>
        </div>

        {/* MOBILE */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-md border border-graphite text-white md:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
        >
          <span
            className={`h-px w-4 bg-current transition-transform duration-150 ${
              isOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-4 bg-current transition-transform duration-150 ${
              isOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* MENU MOBILE */}
      {isOpen && (
        <div className="flex flex-col gap-1 border-t border-graphite px-6 pt-3 pb-6 md:hidden">
          {links.map(({ href, label }, index) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              className={`py-2 text-base ${
                index === activeIndex ? "text-white" : "text-smoke"
              }`}
            >
              {label}
            </a>
          ))}

          <a
            href={CV_URL}
            download
            onClick={closeMenu}
            className="mt-3 rounded-md border border-graphite px-4 py-3 text-center text-sm text-white"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
