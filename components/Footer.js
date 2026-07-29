import SocialLinks from "./SocialLinks";
export default function Footer() {
  return <footer className="border-t border-white/10 px-6 py-8 sm:px-10 lg:px-16"><div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Aztec Blockchain Group.</p><SocialLinks compact /></div></footer>;
}
