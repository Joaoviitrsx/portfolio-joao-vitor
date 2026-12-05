import { INSTAGRAM_URL } from "./SocialLinks";

// Cartão com foto, nome, cargo, cidade e @ do Instagram.
function Profile() {
  return (
    <div className="flex items-center gap-4">
      <div className="photo-in play size-14 shrink-0 overflow-hidden rounded-full border border-graphite" style={{ "--d": "300ms" }}>
        <img
          src="/images/profile.jpg"
          alt="João Vitor"
          className="size-full object-cover object-center"
        />
      </div>

      <div className="text-sm leading-snug">
        <p className="font-medium text-bone">João Vitor</p>
        <p className="text-ash">Developer Full Stack · São Paulo, BR</p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs text-iris transition-colors duration-150 hover:text-iris-glow"
        >
          @joavitrsx
        </a>
      </div>
    </div>
  );
}

export default Profile;
