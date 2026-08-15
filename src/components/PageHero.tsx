import Link from "next/link";

type PageHeroProps = {
  title: string;
  eyebrow?: string;
};

export function PageHero({ title, eyebrow = "Surat Fire Safety" }: PageHeroProps) {
  return (
    <section className="on-dark relative overflow-hidden bg-[linear-gradient(135deg,#33383c_0%,#1f2326_55%,#e23e44_140%)]">
      <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_20%,#e23e44_0%,transparent_35%),radial-gradient(circle_at_80%_0%,#ffffff33_0%,transparent_25%)]" />
      <div className="container-site relative py-16 sm:py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em]">{eyebrow}</p>
        <h1 className="heading-display text-4xl sm:text-5xl">{title}</h1>
        <div className="mt-5 flex items-center gap-2 text-sm">
          <Link href="/" className="opacity-90 hover:opacity-100">
            Home
          </Link>
          <span>/</span>
          <span>{title}</span>
        </div>
      </div>
    </section>
  );
}
