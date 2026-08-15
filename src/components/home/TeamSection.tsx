import { team } from "@/lib/site";

export function TeamSection() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">Team Members</p>
          <h2 className="heading-display mt-3 text-3xl sm:text-4xl">Meet Our Expert Members</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <article key={member.name} className="overflow-hidden rounded-[1.5rem] border border-line bg-white">
              <div className="flex h-48 items-end justify-center bg-[linear-gradient(180deg,#f3f4f5,#e8e9ea)]">
                <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-charcoal text-2xl font-bold text-white">
                  {member.name
                    .split(" ")
                    .filter((part) => part.includes("."))
                    .slice(-1)[0]
                    ?.replace(".", "")
                    .slice(0, 1) || member.name.slice(0, 1)}
                  {member.name.split(" ").slice(-1)[0]?.slice(0, 1)}
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="text-base font-bold text-charcoal">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  {member.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
