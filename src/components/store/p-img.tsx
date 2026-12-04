"use client";

import { cn } from "@/lib/utils";

/**
 * Product image renderer.
 *
 * Every catalog image (local /products/... webp, remote https URLs from the
 * admin console, or data: URIs) is rendered with a plain <img> tag that hits
 * the static file directly — deliberately bypassing the /_next/image
 * optimizer. Reasons:
 *
 *  - the assets are already hand-optimised webp (20–70 KB each), so the
 *    optimizer adds latency without adding quality;
 *  - on-demand optimizer requests are the slowest path on a cold dev server
 *    and have been observed failing through the sandbox preview proxy, which
 *    left product cards empty on first load — exactly the "no images"
 *    symptom we need to avoid;
 *  - a direct <img> loads immediately, on any host, with zero extra hops.
 *
 * The `fill` mode reproduces next/image's absolute fill behaviour for
 * card/stage layouts; `sizes` is accepted for API compatibility and ignored.
 */
export function PImg({
  src,
  alt,
  className,
  sizes: _sizes,
  priority,
  fill = true,
  draggable = false,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  draggable?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={draggable}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={cn(fill ? "absolute inset-0 h-full w-full" : undefined, className)}
      style={style}
    />
  );
}

export default PImg;
