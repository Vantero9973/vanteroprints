import Image from "next/image";

// Shows a print photo without cropping it, whatever its shape.
//
// "natural": full width at the photo's own aspect ratio (product and club pages).
// "tile":    fits inside a 5:7 tile so grids line up; any spare space is the
//            page background, so there is no visible box around the photo.
// Wider than tall (with a little leeway), e.g. a landscape mockup.
export function isLandscape(image) {
  return Boolean(
    image?.width && image?.height && image.width > image.height * 1.05,
  );
}

export default function PrintImage({
  image,
  alt,
  sizes,
  priority = false,
  mode = "natural",
  maxHeight = "80vh",
}) {
  if (!image) {
    return (
      <div className="aspect-[5/7] w-full bg-sheet flex items-center justify-center">
        <span className="font-display text-6xl text-text-muted opacity-30">
          版
        </span>
      </div>
    );
  }

  const label = image.altText || alt || "";

  if (mode === "tile" || !image.width || !image.height) {
    return (
      <div className="aspect-[5/7] w-full relative">
        <Image
          src={image.url}
          alt={label}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain object-bottom"
        />
      </div>
    );
  }

  return (
    <Image
      src={image.url}
      alt={label}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      className="w-full h-auto object-contain"
      style={{ maxHeight }}
    />
  );
}
