import type { CSSProperties } from "react";
import { getImageProps, type StaticImageData } from "next/image";

// The phone stylesheet selects the optimized version of wide mockup artwork.
export function backgroundStyle(
  image: StaticImageData,
  property = "--home-bg-image",
): CSSProperties {
  const { props } = getImageProps({ src: image, alt: "", width: 600 });
  return {
    "--phone-image": "url(" + props.src + ")",
    [property]: "var(--selected-phone-image, url(" + image.src + "))",
  } as CSSProperties;
}
