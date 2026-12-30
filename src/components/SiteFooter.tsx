import Link from "next/link";
import type { SiteContent } from "@/types/content";

interface SiteFooterProps {
  site: SiteContent;
}

export function SiteFooter({ site }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#252f3f] bg-[#0a0d12]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-2">
            <p className="text-sm font-semibold text-[#f1f5f9]">
              {site.brandName}
            </p>
            <p className="text-sm text-[#94a3b8] leading-relaxed">
              {site.tagline}
            </p>
            {site.contact.email && (
              <p className="text-sm text-[#94a3b8]">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {site.contact.email}
                </a>
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-6">
            {site.footerLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-sm text-[#94a3b8] hover:text-[#f1f5f9] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-[#252f3f]/70 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#64748b]">
          <p>© {year} {site.brandName}. All rights reserved.</p>
          <p className="font-mono">Engineering · Manufacturing · Trade</p>
        </div>
      </div>
    </footer>
  );
}
