import siteData from "@content/site.json";
import homeData from "@content/home.json";
import capabilitiesData from "@content/capabilities.json";
import methodologyData from "@content/methodology.json";
import productsData from "@content/products.json";
import inquiryData from "@content/inquiry.json";
import type {
  CapabilitiesContent,
  HomeContent,
  InquiryContent,
  MethodologyContent,
  ProductItem,
  ProductsContent,
  SiteContent,
} from "@/types/content";

export function getSiteContent(): SiteContent {
  return siteData as SiteContent;
}

export function getHomeContent(): HomeContent {
  return homeData as HomeContent;
}

export function getCapabilitiesContent(): CapabilitiesContent {
  return capabilitiesData as CapabilitiesContent;
}

export function getMethodologyContent(): MethodologyContent {
  return methodologyData as MethodologyContent;
}

export function getProductsContent(): ProductsContent {
  return productsData as ProductsContent;
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return getProductsContent().items.find((item) => item.slug === slug);
}

export function getInquiryContent(): InquiryContent {
  return inquiryData as InquiryContent;
}
