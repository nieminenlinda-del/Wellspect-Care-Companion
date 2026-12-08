import type { ReactNode } from "react";
import { Package } from "lucide-react";
import { publicUrl } from "@/lib/public-url";

/**
 * Product visual area with a clean neutral surface and a subtle placeholder
 * for products that do not have an official photo yet.
 */
export function ProductImage({
  src,
  name,
  className = "aspect-[4/3]",
}: {
  src?: string | undefined;
  name: string;
  className?: string;
}) {
  return (
    <div
      className={`border-border/60 flex w-full items-center justify-center overflow-hidden rounded-2xl border bg-white ${className}`}
    >
      {src ? (
        <img
          src={publicUrl(src)}
          alt={name}
          loading="lazy"
          className="size-full object-contain p-3 mix-blend-multiply"
        />
      ) : (
        <Package className="text-muted-foreground/40 size-10" aria-hidden="true" />
      )}
    </div>
  );
}

/**
 * Official wordmark, plus an optional plain-text suffix when the variant
 * has no wordmark of its own (LoFric Origo + “Sleeve”).
 *
 * `logoClassName` sets the logo height via font-size (1em). “Sleeve” is
 * matched to “Origo” in the wordmark beside it. That word’s cap is 186/315
 * of the image and its stem is 26/186 of the cap (about 0.14). Montserrat
 * Medium (500) has that same stem-to-cap ratio; SemiBold draws Sleeve
 * heavier than Origo. The suffix stays 0.894em so its cap and baseline still
 * meet Origo’s, and the colour is Origo’s #758cc6.
 */
export function ProductTitle({
  name,
  logo,
  logoSuffix,
  logoClassName,
  loading,
}: {
  name: string;
  logo?: string;
  logoSuffix?: string;
  /** Font-size classes. 1em is the rendered logo height. */
  logoClassName: string;
  loading?: "eager" | "lazy";
}): ReactNode {
  if (!logo) return name;
  return (
    <span className={`inline-flex max-w-full items-end gap-[0.09em] leading-none ${logoClassName}`}>
      <img
        src={publicUrl(logo)}
        alt=""
        loading={loading}
        className="h-[1em] w-auto max-w-full object-contain object-left"
      />
      {logoSuffix ? (
        <span
          className="leading-none tracking-normal whitespace-nowrap"
          style={{
            fontSize: "0.894em",
            fontWeight: 500,
            color: "#758cc6",
            // 1em here is the suffix font-size. Lift the line box so the
            // alphabetic baseline meets Origo’s.
            marginBottom: "calc(0.14634em / 0.894 - 0.155em)",
          }}
        >
          {logoSuffix}
        </span>
      ) : null}
    </span>
  );
}
