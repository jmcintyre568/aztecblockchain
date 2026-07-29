export default function Section({ children, className = "", id }) {
  return <section id={id} className={`px-6 py-20 sm:px-10 lg:px-16 ${className}`}><div className="mx-auto max-w-6xl">{children}</div></section>;
}
