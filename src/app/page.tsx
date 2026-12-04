import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { Storefront } from "@/components/store/storefront";
import { Providers } from "@/components/store/providers";
import type { ProductSpec } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Healthy Living — Your Health Is Your Wealth",
  description:
    "Shop premium Kenyan wellness essentials: shea butter body creams, SPF 50 sunscreen, aloe vera shampoo, baby body oil, lip balms and sanitary pads. Immersive 3D product experience, delivery across Kenya.",
};

const FALLBACK_SETTINGS = {
  whatsappNumber: "",
  storeEmail: "healthy-living@me.pazi.ai",
  storeLocation: "Nairobi, Kenya",
  deliveryFee: 200,
  deliveryNote: "Standard courier delivery within Kenya.",
  allowCod: true,
  allowMpesa: true,
  mpesaConfigured: false,
  heroHeadline: "YOUR HEALTH. YOUR BEAUTY. YOUR LIVING.",
  heroSub: "Discover everyday essentials crafted to nourish, protect and enhance your lifestyle.",
};

export default async function Page() {
  // catalog comes from the admin console (the live source of truth) with a
  // local-database fallback so the storefront never renders empty
  let products: ProductSpec[] = [];
  let settings = FALLBACK_SETTINGS;
  try {
    const catalog = await getCatalog();
    products = catalog.products;
    settings = catalog.settings;
  } catch (e) {
    console.error("SSR catalog load failed", e);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Healthy Living",
    slogan: "Your Health Is Your Wealth",
    description:
      "Premium everyday wellness essentials from Kenya — body, hair, lip, sun and hygiene care.",
    email: settings.storeEmail,
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    priceRange: "KSh 200 - KSh 900",
  };

  return (
    <Providers>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Storefront initialProducts={products} initialSettings={settings} />
    </Providers>
  );
}
