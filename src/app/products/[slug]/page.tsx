import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getProductsContent } from "@/lib/content";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProductsContent().items.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-[#0a0d12]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#94a3b8] hover:text-blue-400 transition-colors"
        >
          ← Back to Products
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#252f3f] bg-[#11161f]">
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-blue-400">{product.category}</span>
              <span className="text-[#475569]">•</span>
              <span className="rounded border border-[#252f3f] bg-[#11161f] px-2.5 py-0.5 text-[#cbd5e1]">
                {product.status}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl">
              {product.name}
            </h1>

            <p className="text-sm text-[#94a3b8] sm:text-base leading-relaxed">
              {product.summary}
            </p>

            <div className="overflow-hidden rounded-xl border border-[#252f3f] bg-[#11161f]">
              <div className="border-b border-[#252f3f] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#94a3b8]">
                Technical Specifications
              </div>
              <dl className="divide-y divide-[#252f3f]/70 text-sm">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <dt className="text-[#94a3b8]">{spec.label}</dt>
                    <dd className="text-right font-mono text-xs text-[#f1f5f9]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/#inquiry"
                className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors"
              >
                Request Quote for This Assembly
              </Link>
              <Link
                href="/products"
                className="rounded-md border border-[#252f3f] bg-[#11161f] px-5 py-2.5 text-sm font-medium text-[#f1f5f9] hover:border-blue-500/60 transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
