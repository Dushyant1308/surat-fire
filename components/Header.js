import Link from "next/link";
import Logo from "@/components/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center py-1">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wider text-gray-700 transition-colors hover:text-agnix-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded bg-agnix-cta px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90 sm:inline-block"
        >
          Initiate Consultation
        </Link>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded border border-gray-200 px-3 py-2 text-sm font-medium uppercase tracking-wider">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-agnix-primary"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mx-3 mt-2 block rounded bg-agnix-cta px-4 py-2 text-center text-sm font-semibold text-white"
            >
              Initiate Consultation
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
