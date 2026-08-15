"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projects } from "@/lib/site";

export function ProjectsSection({ showAll = false }: { showAll?: boolean }) {
  const [filter, setFilter] = useState<"All" | "Commercial" | "Residential">("All");

  const filtered = useMemo(() => {
    const list =
      filter === "All" ? projects : projects.filter((project) => project.type === filter);
    return showAll ? list : list.slice(0, 8);
  }, [filter, showAll]);

  return (
    <section className="section-pad bg-white">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Projects</p>
            <h2 className="heading-display mt-3 text-3xl text-charcoal sm:text-4xl">
              Recent projects that reflect our commitment to safety and quality.
            </h2>
          </div>
          <div className="flex gap-2">
            {(["All", "Commercial", "Residential"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  filter === item
                    ? "bg-brand text-white"
                    : "border border-line bg-surface-soft text-charcoal"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((project) => (
            <article
              key={project.name}
              className="on-dark group overflow-hidden rounded-[1.5rem] bg-[linear-gradient(160deg,#33383c,#2a2e32)] p-6"
            >
              <p className="text-xs font-bold uppercase tracking-[0.16em]">{project.type}</p>
              <h3 className="mt-8 text-2xl font-bold">{project.name}</h3>
              <p className="mt-2 text-sm">{project.detail}</p>
              <div className="accent-line mt-8 h-1 w-12 transition group-hover:w-20" />
            </article>
          ))}
        </div>

        {!showAll ? (
          <div className="mt-10">
            <Link href="/projects/" className="btn-primary">
              View All Projects
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
