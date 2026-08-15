"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-6 sm:h-[72px]">
        <Link
          href="/"
          className="relative block h-10 w-[148px] shrink-0 sm:h-11 sm:w-[168px]"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            alt={`${site.name} logo`}
            fill
            sizes="168px"
            className="bg-transparent object-contain object-left"
            priority
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <nav className="flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.replace(/\/$/, ""));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap text-sm font-semibold tracking-wide transition ${
                    active ? "text-brand" : "text-charcoal/70 hover:text-brand"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact/"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Get In Touch
            <span aria-hidden>↗</span>
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-4 flex-col gap-1">
            <span className="h-0.5 w-full bg-charcoal" />
            <span className="h-0.5 w-full bg-charcoal" />
            <span className="h-0.5 w-full bg-charcoal" />
          </div>
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-charcoal hover:bg-surface-soft"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact/"
              className="mt-2 inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-5 text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Get In Touch
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
