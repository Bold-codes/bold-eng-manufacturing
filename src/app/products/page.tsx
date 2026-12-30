import Link from "next/link";
import type { Metadata } from "next";
import { getProductsContent } from "@/lib/content";

export function generateMetadata(): Metadata {
  const products = getProductsContent();
  return {
    title: products.pageTitle,
    description: products.pageSubtitle,
  };
}

export default function ProductsPage() {
  const products = getProductsContent();

  return (
    <div className="bg-[#0a0d12]">
      <section className="border-b border-[#252f3f]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
            Catalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-4xl">
            {products.pageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#94a3b8] sm:text-base leading-relaxed">
            {products.pageSubtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {products.categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-[#252f3f] bg-[#11161f] px-3 py-1 text-xs text-[#cbd5e1]"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.items.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col overflow-hidden rounded-xl border border-[#252f3f] bg-[#11161f]"
              >
                <div className="h-48 w-full overflow-hidden border-b border-[#252f3f] bg-[#171e2a]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-blue-400">{item.category}</span>
                    <span className="rounded border border-[#252f3f] bg-[#0a0d12] px-2 py-0.5 text-[#94a3b8]">
                      {item.status}
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-semibold text-[#f1f5f9]">
                    {item.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-[#94a3b8] leading-relaxed">
                    {item.summary}
                  </p>

                  <dl className="mt-5 space-y-1.5 border-t border-[#252f3f] pt-4 text-xs">
                    {item.specs.slice(0, 2).map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <dt className="text-[#64748b]">{spec.label}</dt>
                        <dd className="text-right font-mono text-[#cbd5e1]">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <Link
                      href={`/products/${item.slug}`}
                      className="text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      View Specifications →
                    </Link>
                    <Link
                      href="/#inquiry"
                      className="rounded border border-[#252f3f] bg-[#171e2a] px-3 py-1.5 text-xs font-medium text-[#f1f5f9] hover:border-blue-500/60 transition-colors"
                    >
                      RFQ
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
