import Link from "next/link";
import Logo from "@/components/Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-agnix-dark text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="inline-block rounded bg-white px-4 py-3">
              <Logo />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              India&apos;s apex authority for end-to-end fire safety
              infrastructure. Engineering uncompromised protection for premier
              developments.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-executive text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-executive text-white">
              Get In Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="mailto:projects@agnix.in"
                  className="transition-colors hover:text-white"
                >
                  projects@agnix.in
                </a>
              </li>
              <li>Surat, Gujarat, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Surat Fire Safety. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
