import Link from "next/link";
import type { Metadata } from "next";
import {
  getCapabilitiesContent,
  getHomeContent,
  getInquiryContent,
  getMethodologyContent,
} from "@/lib/content";
import { InquiryForm } from "@/components/InquiryForm";

export function generateMetadata(): Metadata {
  const home = getHomeContent();
  return {
    title: home.seo.title,
    description: home.seo.description,
  };
}

export default function HomePage() {
  const home = getHomeContent();
  const capabilities = getCapabilitiesContent();
  const methodology = getMethodologyContent();
  const inquiry = getInquiryContent();

  return (
    <div className="bg-[#0a0d12]">
      {/* Hero */}
      <section className="border-b border-[#252f3f]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-blue-300">
                {home.hero.eyebrow}
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl leading-tight">
                {home.hero.title}
              </h1>

              <p className="max-w-2xl text-base text-[#94a3b8] sm:text-lg leading-relaxed">
                {home.hero.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={home.hero.primaryCta.href}
                  className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
                >
                  {home.hero.primaryCta.label}
                </Link>
                <Link
                  href={home.hero.secondaryCta.href}
                  className="rounded-md border border-[#252f3f] bg-[#11161f] px-5 py-2.5 text-sm font-medium text-[#f1f5f9] hover:border-blue-500/60 transition-colors"
                >
                  {home.hero.secondaryCta.label}
                </Link>
              </div>

              <div className="flex flex-wrap gap-2 pt-3">
                {home.hero.statusPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded border border-[#252f3f] bg-[#11161f] px-2.5 py-1 font-mono text-[11px] text-[#94a3b8]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#252f3f] bg-[#11161f]">
                <img
                  src={home.hero.schematicImage}
                  alt="Engineering schematic overview"
                  className="h-64 w-full object-cover sm:h-72"
                />
                <div className="border-t border-[#252f3f] px-4 py-3 flex items-center justify-between text-xs text-[#94a3b8] font-mono">
                  <span>CAD → DFM → QA → SCALE</span>
                  <span className="text-blue-400">ISO-Aligned</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="border-b border-[#252f3f]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
              {home.sections.capabilitiesTitle}
            </h2>
            <p className="mt-2 text-sm text-[#94a3b8] sm:text-base">
              {home.sections.capabilitiesSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {capabilities.pillars.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-xl border border-[#252f3f] bg-[#11161f] overflow-hidden flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden border-b border-[#252f3f] bg-[#171e2a]">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-semibold text-[#f1f5f9]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#94a3b8] leading-relaxed">
                    {pillar.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#cbd5e1]">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="border-b border-[#252f3f] bg-[#0e131b]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              {methodology.tocLabel}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
              {home.sections.methodologyTitle}
            </h2>
            <p className="mt-2 text-sm text-[#94a3b8] sm:text-base">
              {home.sections.methodologySubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {methodology.methods.map((method) => (
              <div
                key={method.code}
                className="rounded-lg border border-[#252f3f] bg-[#11161f] p-5"
              >
                <span className="inline-block rounded bg-blue-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-blue-300">
                  {method.code}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#f1f5f9]">
                  {method.title}
                </h3>
                <p className="mt-2 text-sm text-[#94a3b8] leading-relaxed">
                  {method.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-semibold text-[#f1f5f9]">
              {home.sections.deliverablesTitle}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {methodology.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-[#252f3f]/80 bg-[#11161f]/70 p-4"
                >
                  <p className="text-sm font-medium text-[#f1f5f9]">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-xs text-[#94a3b8] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-2xl border border-[#252f3f] bg-[#11161f] p-6 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
              {inquiry.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#f1f5f9] sm:text-3xl">
              {inquiry.title}
            </h2>
            <p className="mt-2 text-sm text-[#94a3b8] leading-relaxed">
              {inquiry.subtitle}
            </p>

            <div className="mt-8">
              <InquiryForm content={inquiry} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
