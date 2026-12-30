import Link from "next/link";
import type { SiteContent } from "@/types/content";

interface SiteHeaderProps {
  site: SiteContent;
}

export function SiteHeader({ site }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#252f3f]/90 bg-[#0a0d12]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src={site.logoMarkPath}
            alt={site.shortName}
            className="h-8 w-8 rounded object-contain"
          />
          <span className="text-sm font-semibold tracking-tight text-[#f1f5f9] group-hover:text-blue-400 transition-colors">
            {site.brandName}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {site.nav.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="text-sm text-[#94a3b8] hover:text-[#f1f5f9] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#inquiry"
          className="rounded-md bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
        >
          Request Quote
        </Link>
      </div>
    </header>
  );
}
