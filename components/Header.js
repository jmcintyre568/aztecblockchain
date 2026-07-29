const navigation = [
  { label: "About Us", href: "#about" },
  { label: "Upcoming Events", href: "https://linktr.ee/aztecblockchain", external: true },
  { label: "Contact Us", href: "#contact" },
  { label: "Projects", href: "#projects" },
];

export default function Header() {
  return (
    <header className="px-6 py-5 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <a aria-label="ABG home" className="text-lg font-bold tracking-[-0.08em]" href="#top">ABG</a>
        <nav aria-label="Main navigation" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:px-0 sm:pb-0">
          {navigation.map(({ label, href, external }) => (
            <a
              className="shrink-0 rounded-full border border-white/10 px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-violet-300/60 hover:bg-violet-300 hover:text-zinc-950"
              href={href}
              key={label}
              rel={external ? "noreferrer" : undefined}
              target={external ? "_blank" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
