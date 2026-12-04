"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Image that handles every source the catalog can contain:
 *  - local /products/... paths (optimised through next/image)
 *  - remote http(s) URLs and data: URIs (products added live from the admin
 *    site) — rendered with a plain <img> because next/image cannot parse
 *    data URIs and remote hosts are unknown at build time.
 */
export function PImg({
  src,
  alt,
  className,
  sizes,
  priority,
  fill = true,
  draggable = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  draggable?: boolean;
}) {
  const external = /^(https?:|data:)/i.test(src);
  if (external) {
    return (
      <img
        src={src}
        alt={alt}
        draggable={draggable}
        className={cn(fill ? "absolute inset-0 h-full w-full" : "", className)}
      />
    );
  }
  if (!fill) {
    return (
      <Image src={src} alt={alt} width={0} height={0} sizes={sizes} priority={priority} className={className} />
    );
  }
  return (
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} draggable={draggable} className={className} />
  );
}

export default PImg;
