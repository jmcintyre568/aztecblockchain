const socialLinks = [{ name: "Instagram", icon: "◎" }, { name: "LinkedIn", icon: "in" }, { name: "X", icon: "𝕏" }, { name: "Telegram", icon: "➤" }];
const linktreeUrl = "https://linktr.ee/aztecblockchain";

export default function SocialLinks({ compact = false }) {
  return <nav aria-label="Social media" className={`flex ${compact ? "gap-3" : "flex-wrap gap-3"}`}>
    {socialLinks.map(({ name, icon }) => <a className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-violet-400/60 hover:bg-violet-400/10 hover:text-white" href={linktreeUrl} key={name} rel="noreferrer" target="_blank"><span aria-hidden="true" className="grid h-5 w-5 place-items-center text-xs font-semibold text-violet-300">{icon}</span><span>{compact ? <span className="sr-only">{name}</span> : name}</span></a>)}
  </nav>;
}
