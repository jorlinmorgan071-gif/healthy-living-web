import type { Metadata } from "next";
import { db } from "@/lib/db";
import { toProductSpec } from "@/lib/products";
import { getPublicSettings } from "@/lib/settings";
import { Storefront } from "@/components/store/storefront";
import { Providers } from "@/components/store/providers";
import type { ProductSpec } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Healthy Living — Your Health Is Your Wealth",
  description:
    "Shop premium Kenyan wellness essentials: shea butter body creams, SPF 50 sunscreen, aloe vera shampoo, baby body oil, lip balms and sanitary pads. Immersive 3D product experience, delivery across Kenya.",
};

export default async function Page() {
  let products: ProductSpec[] = [];
  let settings;
  try {
    const rows = await db.product.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
    products = rows.map(toProductSpec);
    settings = await getPublicSettings();
  } catch (e) {
    console.error("SSR data load failed", e);
    settings = {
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
