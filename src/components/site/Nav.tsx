import Link from "next/link";
import { Gamma } from "@/components/brand/Gamma";

const links = [
  { href: "/produto", label: "Produto" },
  { href: "/tecnologia", label: "Tecnologia" },
  { href: "/reservar", label: "Reservar" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-blackout/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-[clamp(22px,5vw,50px)] py-6">
        <Link
          href="/"
          className="font-display text-h2 uppercase tracking-tight"
        >
          SUR<Gamma state="repouso" />O
        </Link>
        <nav className="flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-label uppercase tracking-[1px] text-grey hover:text-gamma transition-colors duration-(--dur-fast)"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
