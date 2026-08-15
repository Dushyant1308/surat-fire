import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark border-t border-line bg-charcoal">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="relative block h-14 w-[190px]">
            <Image
              src="/logo-light.png"
              alt={`${site.name} logo`}
              fill
              sizes="190px"
              className="bg-transparent object-contain object-left"
            />
          </Link>
          <p className="text-soft max-w-sm text-sm leading-relaxed">
            At {site.name}, we combine technical expertise with on-site experience to deliver
            dependable fire safety solutions that drive progress.
          </p>
          <p className="keep-brand text-xs font-semibold uppercase tracking-[0.18em]">
            {site.tagline}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Useful Link</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="opacity-90 hover:opacity-100">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy-policy/" className="opacity-90 hover:opacity-100">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-condition/" className="opacity-90 hover:opacity-100">
                Terms & Condition
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Get In Touch</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`tel:${site.tollFree.replace(/-/g, "")}`} className="opacity-90 hover:opacity-100">
                {site.tollFree}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="opacity-90 hover:opacity-100">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="opacity-90 hover:opacity-100">
                {site.email}
              </a>
            </li>
            <li className="leading-relaxed">
              <span className="block font-semibold">Reg. Office</span>
              {site.registeredOffice}
            </li>
            <li className="leading-relaxed">
              <span className="block font-semibold">Godown</span>
              {site.godown}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Work With Us</h3>
          <p className="text-soft mb-4 text-sm">
            Together, we make safety a standard — not an option.
          </p>
          <Link href="/contact/" className="btn-primary">
            Start A Project
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-soft">
            Copyright © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-soft">A brand of {site.parentBrand}</p>
        </div>
      </div>
    </footer>
  );
}
